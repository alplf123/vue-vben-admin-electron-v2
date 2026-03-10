<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate"> 新增任务 </a-button>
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
            {
              icon: 'ant-design:search-outlined',
              tooltip: '查看子任务',
              onClick: handleGetSubTask.bind(null, record),
            },
            {
              icon: 'ant-design:close-circle-outlined',
              tooltip: '取消任务',
              color: 'warning',
              popConfirm: {
                title: '是否确认取消',
                confirm: handleEdit.bind(null, record),
              },
            },
            {
              icon: 'ant-design:delete-outlined',
              tooltip: '删除任务',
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
    <TaskModal @register="registerModal" @success="handleSuccess" />
    <TasksModal @register="registerTasksModal" @success="handleSuccess" />
  </div>
</template>
<script lang="ts">
  import { defineComponent, onMounted, onUnmounted, ref } from 'vue';
  import { BasicTable, useTable, TableAction } from '/@/components/Table';
  import { taskList, taskDel, taskCel, uploadExcelApi } from '/@/api/app/task';
  import { UploadFileParams } from '/#/axios';
  import { useModal } from '/@/components/Modal';
  import TaskModal from './TaskModal.vue';
  import TasksModal from './TasksModal.vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { UploadOutlined } from '@ant-design/icons-vue';
  import { columns, searchFormSchema } from './index.data';
  import { useGlobSetting } from '/@/hooks/setting';

  export default defineComponent({
    name: 'DeviceManagement',
    components: { BasicTable, TaskModal, TableAction, TasksModal, UploadOutlined },
    setup() {
      const [registerModal, { openModal }] = useModal();
      const [registerTasksModal, tasksMethods] = useModal();
      // const modalData: any = useModal();
      // const registerTasksModal: any = modalData[0];
      // const openTasksModal: any = modalData[1].openModal;
      const globSetting = useGlobSetting();
      const { createMessage } = useMessage();
      const [registerTable, { reload }] = useTable({
        title: '任务列表',
        api: taskList,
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

      // 获取设备ID
      const machineId = ref('');
      // @ts-ignore
      window.electronApi.getMachineId().then((id) => {
        machineId.value = id;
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
          await uploadExcelApi(params, undefined, machineId.value);
          createMessage.success('批量导入成功！');
          reload();
        } finally {
          loading();
          // 重置文件输入，以便可以重复选择同一个文件
          target.value = '';
        }
      }

      onMounted(() => {
        // console.log(tasksMethods);
      });

      function handleCreate() {
        openModal(true, {
          isUpdate: false,
        });
      }

      function handleDownload() {
        const a = document.createElement('a');
        a.href = globSetting.apiUrl + '/static/task/template?t=' + new Date().getTime();
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a); // 清理DOM
      }

      function handleEdit(record: Recordable) {
        let res = taskCel(record.unique);
        createMessage.success(`取消成功！`);
        reload();
      }

      function handleGetSubTask(record: Recordable) {
        tasksMethods.openModal(true, {
          group: record.unique,
        });
      }

      async function handleDelete(record: Recordable) {
        // console.log(record);
        let res = await taskDel(record.unique);
        createMessage.success(`删除成功！`);
        reload();
      }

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

      function handleSuccess() {
        reload();
      }

      return {
        registerTable,
        registerModal,
        registerTasksModal,
        handleCreate,
        handleEdit,
        handleDelete,
        handleSuccess,
        handleGetSubTask,
        handleDownload,
        fileInput,
        triggerFileInput,
        handleFileChange,
        machineId,
      };
    },
  });
</script>
