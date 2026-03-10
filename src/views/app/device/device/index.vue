<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate"> 新增设备 </a-button>
        <a-button type="primary" @click="handleDownload"> 模板下载 </a-button>
        <a-button type="primary" @click="triggerFileInput">
          <template #icon>
            <upload-outlined />
          </template>
          批量导入
        </a-button>
        <input ref="fileInput" type="file" style="display: none" @change="handleFileChange" />
      </template>
      <template #action="{ record }">
        <TableAction
          :actions="[
            // {
            //   icon: 'ant-design:login-outlined',
            //   tooltip: '登录',
            //   disabled: record.status === 1,
            //   // @ts-ignore
            //   onClick: handleLogin.bind(null, record),
            // },
            {
              icon: 'clarity:note-edit-line',
              tooltip: '编辑设备',
              onClick: handleEdit.bind(null, record),
            },
            {
              icon: 'ant-design:delete-outlined',
              tooltip: '删除设备',
              color: 'error',
              popConfirm: {
                title: '是否确认删除',
                confirm: handleDelete.bind(null, record),
              },
            },
          ]"
        />
      </template>
    </BasicTable>
    <DeviceModal @register="registerModal" @success="handleSuccess" />
  </div>
</template>
<script lang="ts">
  import { defineComponent, onUnmounted, unref, ref } from 'vue';

  import { BasicTable, useTable, TableAction } from '/@/components/Table';
  import { deviceList, deviceDel, deviceSync, uploadExcelApi } from '/@/api/app/device';
  import { UploadFileParams } from '/#/axios';
  import { useModal } from '/@/components/Modal';
  import DeviceModal from './DeviceModal.vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { columns, searchFormSchema } from './device.data';
  import { useTransitionSetting } from '/@/hooks/setting/useTransitionSetting';
  import { useAppStoreWithOut } from '/@/store/modules/app';
  import { Modal, Spin } from 'ant-design-vue';
  import { UploadOutlined } from '@ant-design/icons-vue';
  import { getConfigSettings } from '/@/api/app';
  import { useGlobSetting } from '/@/hooks/setting';

  export default defineComponent({
    name: 'DeviceManagement',
    components: { BasicTable, DeviceModal, TableAction, UploadOutlined, Spin },
    setup() {
      const [registerModal, { openModal }] = useModal();
      const { createMessage } = useMessage();
      const globSetting = useGlobSetting();
      const [registerTable, { reload }] = useTable({
        title: '设备列表',
        api: deviceList,
        columns,
        formConfig: {
          labelWidth: 120,
          schemas: searchFormSchema,
        },
        pagination: true,
        striped: false,
        useSearchForm: true,
        showTableSetting: true,
        bordered: true,
        showIndexColumn: false,
        canResize: false,
        actionColumn: {
          width: 120,
          title: '操作',
          dataIndex: 'action',
          slots: { customRender: 'action' },
          fixed: 'right',
        },
      });

      // 上传相关状态
      const fileInput = ref<HTMLInputElement>();

      // 触发文件选择
      function triggerFileInput() {
        fileInput.value?.click();
      }

      // 处理文件选择
      async function handleFileChange(event: Event) {
        const target = event.target as HTMLInputElement;
        const file = target.files?.[0];
        if (!file) return;

        const loading = createMessage.loading('上传中...', 0);

        try {
          const params: UploadFileParams = {
            file,
          };
          await uploadExcelApi(params);
          createMessage.success('批量导入成功！');
          reload();
        } finally {
          loading();
          // 重置文件输入，以便可以重复选择同一个文件
          target.value = '';
        }
      }

      function handleCreate() {
        openModal(true, {
          isUpdate: false,
        });
      }

      function handleDownload() {
        const a = document.createElement('a');
        a.href = globSetting.apiUrl + '/static/device/template?t=' + new Date().getTime();
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a); // 清理DOM
      }

      async function handleLogin() {
        const { getOpenPageLoading } = useTransitionSetting();
        const appStore = useAppStoreWithOut();
        if (unref(getOpenPageLoading)) {
          appStore.setPageLoadingAction(true);
        }
        let res: any = await getConfigSettings();
        if (res.ads_key) {
          // @ts-ignore
          window.electronApi.createChildWindow({ ads_key: res.ads_key });
        } else {
          Modal.error({
            title: '提示',
            content: '请配置AdsPower Browser key!',
          });
        }

        setTimeout(() => {
          appStore.setPageLoadingAction(false);
        }, 3000);
      }

      function handleEdit(record: Recordable) {
        console.log(record);
        openModal(true, {
          record,
          isUpdate: true,
        });
      }

      async function handleDelete(record: Recordable) {
        console.log(record);
        let res = await deviceDel(record.unique);
        createMessage.success(`删除成功！`);
        reload();
      }

      function handleSuccess() {
        reload();
      }

      async function handelSaveCookie(data: any) {
        console.log('Received cookie data:', data);
        let res = await deviceSync(data);
        createMessage.success(`登录成功！`);
        reload();
      }

      // 处理保存 Cookie 数据
      // @ts-ignore
      window.electronApi.receive('getRequestData', (data) => {
        // @ts-ignore
        handelSaveCookie(data);
      });

      // 监听文件下载成功还是失败
      // @ts-ignore
      window.electronApi.receive('onChangeFileResult', (data) => {
        if (data === 1) {
          createMessage.success(`文件下载成功！`);
        }
      });

      onUnmounted(() => {
        // @ts-ignore
        window.electronApi.clear();
      });

      return {
        registerTable,
        registerModal,
        handleCreate,
        handleEdit,
        handleDelete,
        handleSuccess,
        handleLogin,
        handleDownload,
        fileInput,
        triggerFileInput,
        handleFileChange,
      };
    },
  });
</script>
