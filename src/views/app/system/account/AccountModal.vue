<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :destroyOnClose="true"
    :title="getTitle"
    :width="700"
    @ok="handleSubmit"
  >
    <a-row>
      <a-col :span="14">
        <BasicForm @register="registerForm" />
      </a-col>
      <a-col :span="10">
        <div class="change-avatar">
          <div class="mb-2">头像</div>
          <CropperAvatar
            :uploadApi="uploadApi"
            :value="avatar"
            btnText="更换头像"
            :btnProps="{ preIcon: 'ant-design:cloud-upload-outlined' }"
            @change="updateAvatar"
            width="150"
          />
        </div>
      </a-col>
    </a-row>
  </BasicModal>
</template>
<script lang="ts">
  import { defineComponent, ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { accountFormSchema } from './account.data';
  import { getDeptList, accountAdd, accountEdit } from '../../../../api/app/system';
  import { useUserStore } from '/@/store/modules/user';
  import { uploadApi } from '/@/api/app/index';
  import { CropperAvatar } from '/@/components/Cropper';
  import { Row, Col } from 'ant-design-vue';
  import CryptoJS from 'crypto-js';

  export default defineComponent({
    name: 'AccountModal',
    components: {
      BasicModal,
      BasicForm,
      CropperAvatar,
      ARow: Row,
      ACol: Col,
    },
    emits: ['success', 'register'],
    setup(_, { emit }) {
      const isUpdate = ref(true);
      const rowId = ref('');
      const userStore = useUserStore();
      const avatarFrom = ref('');

      const [registerForm, { setFieldsValue, updateSchema, resetFields, validate }] = useForm({
        labelWidth: 100,
        schemas: accountFormSchema,
        showActionButtonGroup: false,
      });

      const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
        resetFields();
        setModalProps({ confirmLoading: false });
        isUpdate.value = !!data?.isUpdate;

        const treeData: any = await getDeptList();
        updateSchema([
          {
            field: 'pwd',
            required: !unref(isUpdate),
          },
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
        ]);

        if (unref(isUpdate)) {
          rowId.value = data.record.unique;
          setFieldsValue({
            avatar: data.record.avatar,
            desc: data.record.desc,
            name: data.record.name,
            phone: data.record.phone,
            role: data.record.role,
            status: data.record.status,
            group: data.record.group.unique,
          });
          avatar.value = data.record.avatar;
        }
      });

      const avatar = ref('');

      const getTitle = computed(() => (!unref(isUpdate) ? '新增账号' : '编辑账号'));

      async function handleSubmit() {
        try {
          const values = await validate();
          setModalProps({ confirmLoading: true });
          // TODO custom api
          values.avatar = avatarFrom.value;
          if (values.pwd) {
            values.pwd = CryptoJS.MD5(values.pwd).toString();
          }
          let res: any = null;
          if (unref(isUpdate)) {
            res = await accountEdit(values, rowId.value);
          } else {
            res = await accountAdd(values);
          }
          console.log(res, values);
          closeModal();
          emit('success', { isUpdate: unref(isUpdate), values: { ...values, id: rowId.value } });
        } finally {
          setModalProps({ confirmLoading: false });
        }
      }

      function updateAvatar(data: any) {
        avatarFrom.value = data.url;
      }

      function handleUpdateValue(val: string) {
        // console.log(val)
      }

      return {
        registerModal,
        registerForm,
        updateAvatar,
        handleUpdateValue,
        uploadApi: uploadApi as any,
        avatar,
        getTitle,
        handleSubmit,
      };
    },
  });
</script>
<style lang="less" scoped>
  .change-avatar {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    img {
      display: block;
      margin-bottom: 15px;
      border-radius: 50%;
    }
  }
</style>
