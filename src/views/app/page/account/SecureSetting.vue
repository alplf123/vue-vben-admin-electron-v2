<template>
  <CollapseContainer title="系统设置" :canExpan="false">
    <a-row :gutter="24">
      <a-col :span="14">
        <BasicForm @register="register" />
      </a-col>
    </a-row>
    <Button style="margin-top: 300px" type="primary" @click="handleSubmit"> 保 存 </Button>
  </CollapseContainer>
</template>
<script lang="ts">
  import { Button, Row, Col } from 'ant-design-vue';
  import { defineComponent, onMounted } from 'vue';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { CollapseContainer } from '/@/components/Container';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { secureSettingList } from './data';
  import { getConfigSettings, ConfigSettingsUpdate } from '/@/api/app';

  export default defineComponent({
    components: {
      BasicForm,
      CollapseContainer,
      Button,
      ARow: Row,
      ACol: Col,
    },
    setup() {
      const { createMessage } = useMessage();

      const [register, { setFieldsValue, getFieldsValue }] = useForm({
        labelWidth: 200,
        schemas: secureSettingList,
        showActionButtonGroup: false,
      });

      onMounted(async () => {
        let res = await getConfigSettings();
        setFieldsValue(res);
      });

      return {
        register,
        handleSubmit: async () => {
          let data = getFieldsValue();
          console.log(data);
          let res = await ConfigSettingsUpdate(data);
          createMessage.success('更新成功！');
        },
      };
    },
  });
</script>

<style lang="less" scoped>
  .change-avatar {
    img {
      display: block;
      margin-bottom: 15px;
      border-radius: 50%;
    }
  }
</style>
