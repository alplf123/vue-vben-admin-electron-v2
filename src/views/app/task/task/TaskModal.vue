<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :destroyOnClose="true"
    :title="getTitle"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts">
  import { defineComponent, ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { formSchema } from './index.data';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { deviceList, deviceGroupsList } from '/@/api/app/device';
  import { taskAdd } from '/@/api/app/task';

  export default defineComponent({
    name: 'DeptModal',
    components: { BasicModal, BasicForm },
    emits: ['success', 'register'],
    setup(_, { emit }) {
      const isUpdate = ref(true);
      const { createMessage } = useMessage();
      const machineId = ref('');
      const rowId = ref('');
      const [registerForm, { resetFields, setFieldsValue, updateSchema, validate }] = useForm({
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
        console.log(machineId.value);
        const treeData: any = await deviceList({ status: 'actived' });
        const treeDataGroups: any = await deviceGroupsList({});
        updateSchema([
          {
            field: 'devices',
            componentProps: {
              options: treeData.items,
              fieldNames: {
                label: 'bind_name',
                key: 'unique',
                value: 'unique',
              },
            },
          },
          {
            field: 'device_group',
            componentProps: {
              options: treeDataGroups.items,
              fieldNames: {
                label: 'name',
                key: 'unique',
                value: 'unique',
              },
            },
          },
          // {
          //   label: '视频主页',
          //   field: 'url',
          //   component: 'Input',
          //   componentProps: {
          //     style: { width: '100%' },
          //   },
          //   colProps: { span: 24 },
          //   ifShow: ({ values }) => {
          //     return values.task_type == 3;
          //   },
          //   required: true,
          // },
          // {
          //   label: '点赞用户名',
          //   field: 'reply_user',
          //   component: 'Input',
          //   componentProps: {
          //     style: { width: '100%' },
          //   },
          //   colProps: { span: 24 },
          //   ifShow: ({ values }) => {
          //     return values.task_type == 3;
          //   },
          //   required: true,
          // },
        ]);
      });

      const getTitle = computed(() => (!unref(isUpdate) ? '新增任务' : '编辑任务'));

      async function handleSubmit() {
        try {
          const values = await validate();
          setModalProps({ confirmLoading: true });
          // TODO custom api
          console.log(values);
          let params: any = Object.assign(
            {},
            {
              name: values.name,
              task_type: values.task_type,
              device_group: values.device_group,
              post_interval: values.post_interval,
              start_at: values.start_at,
              sort_by: values.sort_by,
              devices: values.devices,
            },
          );

          // if (localStorage.getItem('SYSTEM_SETTINGS')) {
          //   let systemSettings: any = JSON.parse(localStorage.getItem('SYSTEM_SETTINGS') as string)
          //   // @ts-ignore
          //   if (systemSettings.proxy_type && systemSettings.proxy_address) {
          //     let arr: [any] | [] = []
          //     arr.push(systemSettings.proxy_type+'://')
          //     if(systemSettings.proxy_account && systemSettings.proxy_pwd) arr.push(systemSettings.proxy_account+':'+systemSettings.proxy_pwd+'@')
          //     arr.push(systemSettings.proxy_address)
          //   }
          // }

          if (values.task_type == 1) {
            params.task_args = {
              items: {
                file: values.file_name,
                text: values.text,
              },
              allow_comment: values.allow_comment,
              visibility_type: values.visibility_type,
            };
          } else if (values.task_type == 2) {
            params.task_args = {
              comment_url: values.comment_url,
              level: values.level,
              comment_reply_user: values.comment_reply_user,
              reply_file: values.reply_file,
            };
          } else {
            params.task_args = {
              digg_url: values.digg_url,
              digg_reply_user: values.digg_reply_user,
            };
          }
          params.task_args = JSON.stringify(params.task_args);
          params.device_id = unref(machineId);
          let res = await taskAdd(params);
          console.log(res);
          createMessage.success(`添加成功！`);
          console.log(values);
          closeModal();
          emit('success');
        } finally {
          setModalProps({ confirmLoading: false });
        }
      }

      // 获取选择文件路径
      // @ts-ignore
      window.electronApi.receive('selected-file', async (data) => {
        const values = await validate();

        if (values.task_type == 1) {
          // @ts-ignore
          setFieldsValue({
            file_name: data,
          });
        } else {
          // @ts-ignore
          setFieldsValue({
            reply_file: data,
          });
        }
      });

      return { registerModal, registerForm, getTitle, handleSubmit };
    },
  });
</script>
