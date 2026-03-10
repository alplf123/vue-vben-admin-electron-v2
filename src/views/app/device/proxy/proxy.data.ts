import { BasicColumn } from '/@/components/Table';
import { FormSchema } from '/@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  // {
  //   title: 'id',
  //   dataIndex: 'unique',
  //   width: 300,
  // },
  {
    title: '代理名称',
    dataIndex: 'name',
    align: 'left',
  },
  {
    title: '代理',
    dataIndex: 'proxy',
  },
  {
    title: '创建人',
    dataIndex: 'creator',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'name',
    label: '代理名称',
    component: 'Input',
    colProps: { span: 8 },
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'name',
    label: '代理名称',
    component: 'Input',
    required: true,
    colProps: { span: 24 },
  },
    {
    field: 'proxy',
    label: '代理',
    component: 'InputTextArea',
    componentProps: {
      rows: 4
    },
    required: true,
    colProps: { span: 24 },
  },
];
