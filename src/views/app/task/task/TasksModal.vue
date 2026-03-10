<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :destroyOnClose="true"
    title="子任务"
    @ok="handleSubmit"
    :width="1400"
  >
    <BasicTable @register="registerTable" />
  </BasicModal>
</template>
<script lang="ts">
  import { defineComponent, ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicTable, useTable, TableAction } from '/@/components/Table';
  import { columnsTasks } from './index.data';
  import { tasks } from '/@/api/app/task';

  export default defineComponent({
    name: 'TasksModal',
    components: { BasicModal, BasicTable },
    emits: ['success', 'register'],
    setup(_, { emit }) {
      const params = ref({
        group: '',
      });

      const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
        params.value.group = data?.group;
      });

      const [registerTable, { reload }] = useTable({
        title: '子任务列表',
        api: tasks,
        columns: columnsTasks,
        pagination: true,
        striped: false,
        useSearchForm: false,
        showTableSetting: false,
        bordered: true,
        showIndexColumn: false,
        canResize: false,
        searchInfo: unref(params),
      });

      async function handleSubmit() {
        try {
          setModalProps({ confirmLoading: true });
          closeModal();
          emit('success');
        } finally {
          setModalProps({ confirmLoading: false });
        }
      }

      return { registerTable, registerModal, handleSubmit };
    },
  });
</script>
