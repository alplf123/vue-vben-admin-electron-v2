<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit">
    <BasicForm @register="registerForm" @field-value-change="handleFieldChange" />
  </BasicModal>
</template>
<script lang="ts">
import { defineComponent, ref, computed, unref } from 'vue';
import { BasicModal, useModalInner } from '/@/components/Modal';
import { BasicForm, useForm } from '/@/components/Form/index';
import { formSchema } from './device.data';
import { useMessage } from '/@/hooks/web/useMessage';
import { deviceGroupsList, deviceAdd, deviceEdit, proxyList } from '/@/api/app/device';
import { access } from 'fs';

export default defineComponent({
  name: 'DeptModal',
  components: { BasicModal, BasicForm },
  emits: ['success', 'register'],
  setup(_, { emit }) {
    const isUpdate = ref(true);
    const { createMessage } = useMessage();
    const rowId = ref('');
    const machineId = ref('');
    const treeDataGroups = ref([]);
    const [registerForm, { resetFields, setFieldsValue, updateSchema, validate, getFieldsValue }] = useForm({
      labelWidth: 100,
      schemas: formSchema,
      showActionButtonGroup: false,
    });

    const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
      resetFields();
      setModalProps({ confirmLoading: false });
      isUpdate.value = !!data?.isUpdate;

      // @ts-ignore
      machineId.value = await window.electronApi.getMachineId();

      const treeData: any = await deviceGroupsList({});
      const proxyData: any = await proxyList({});
      updateSchema([
        {
          field: 'group',
          componentProps: {
            options: treeData.items,
            fieldNames: {
              label: 'name',
              key: 'unique',
              value: 'unique',
            },
          },
        },
        {
          field: 'proxy',
          componentProps: {
            options: proxyData.items,
            fieldNames: {
              label: 'name',
              key: 'unique',
              value: 'name',
            },
          },
        },
      ]);

      if (unref(isUpdate)) {
        rowId.value = data.record.unique;

        const formData = {
          ...data.record,
          name: data.record.bind_name,
          pwd: data.record.bind_pwd,
          group: data.record.group.unique,
          status: data.record.status,
        };

        // 解析 verify_args 并设置到表单中
        if (data.record.verify_args) {
          try {
            const verifyArgs = JSON.parse(data.record.verify_args);
            if (data.record.verify_type === 'email') {
              formData.type = verifyArgs.type;
              formData.email = verifyArgs.email;
              if (verifyArgs.args) {
                formData.access_token = verifyArgs.args.access_token;
                formData.outlook_device_id = verifyArgs.args.outlook_device_id;
              }
            } else if (data.record.verify_type === '2fa') {
              formData.secret = verifyArgs.secret;
            }
          } catch (e) {
            console.error('解析 verify_args 失败:', e);
          }
        }

        setFieldsValue(formData);
      }
    });

    const getTitle = computed(() => (!unref(isUpdate) ? '新增设备' : '编辑设备'));

    function handleFieldChange(key, value) {
      const values = getFieldsValue();
      if(key == 'verify_type' && value != 'email') {
        values.type = '';
      }
      console.log("handleFieldChange", key, value, values);
      setFieldsValue({
        ...values
      });
    }

    async function handleSubmit() {
      try {
        const values = await validate();
        setModalProps({ confirmLoading: true });
        // TODO custom api
        let res: any = null;
        values.region = 'US';
        // values.device_id = unref(machineId);


        if (values.verify_type == 'email') {
          let args = {
            access_token: values.access_token,
            outlook_device_id: values.outlook_device_id,
          }
          values.verify_args = {
            type: values.type,
            args,
            email: values.email,
          }
          delete values.type;
          delete values.access_token;
          delete values.outlook_device_id;
          delete values.email;
        } else {
          values.verify_args = {
            secret: values.secret,
          }
          delete values.secret;
        }

        values.verify_args = JSON.stringify(values.verify_args);


        if (unref(isUpdate)) {
          res = await deviceEdit({
            ...values,
            id: rowId.value,
          });
          createMessage.success(`编辑成功！`);
        } else {
          res = await deviceAdd(values);
          createMessage.success(`添加成功！`);
        }

        closeModal();
        emit('success');
      } finally {
        setModalProps({ confirmLoading: false });
      }
    }

    return { registerModal, registerForm, getTitle, handleSubmit, handleFieldChange };
  },
});
</script>
