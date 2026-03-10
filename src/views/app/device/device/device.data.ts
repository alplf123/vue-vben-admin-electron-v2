import { BasicColumn } from '/@/components/Table';
import { FormSchema } from '/@/components/Table';
import { h } from 'vue';
import { Image, Tag } from 'ant-design-vue';

const colors: string[] = ['pink', 'red', 'orange', 'green', 'cyan', 'blue', 'purple'];
export const columns: BasicColumn[] = [
  // {
  //   title: 'ID',
  //   dataIndex: 'unique',
  //   width: 220,
  // },
  {
    title: '绑定账号',
    dataIndex: 'bind_name',
    width: 120,
  },
  {
    title: '绑定密码',
    dataIndex: 'bind_pwd',
    width: 120,
  },
  {
    title: '头像',
    dataIndex: 'avatar',
    width: 120,
    customRender: ({ record }) => {
      return h(Image, {
        src: record.avatar || '',
        width: '40px',
        height: '40px',
        fallback:
          'data:image/png;base64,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',
      });
    },
  },
  {
    title: '分组',
    dataIndex: 'group',
    width: 120,
    customRender: ({ record }) => {
      return h(
        Tag,
        {
          color: colors[Math.floor(Math.random() * (6 - 0 + 1)) + 0],
        },
        [h('span', null, record.group?.name)],
      );
    },
  },
  {
    title: '设备ID',
    dataIndex: 'device_id',
    width: 120,
  },
  {
    title: '操作系统',
    dataIndex: 'os',
    width: 120,
  },
  {
    title: '所属平台',
    dataIndex: 'platform',
    customRender: ({ record }) => {
      return h(
        Tag,
        {
          color: colors[Math.floor(Math.random() * (6 - 0 + 1)) + 0],
        },
        [
          h(
            'span',
            null,
            record.platform == 'pc' ? '网页端' : record.platform == 'mobile' ? '移动端' : '未知',
          ),
        ],
      );
    },
    width: 120,
  },
  {
    title: '区域',
    dataIndex: 'region',
    width: 120,
  },
  {
    title: '验证类型',
    dataIndex: 'verify_type',
    width: 120,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    customRender: ({ record }) => {
      return h(
        Tag,
        {
          color:
            record.status == 'inactived'
              ? 'default'
              : record.status == 'actived'
              ? 'success'
              : record.status == 'expired'
              ? 'warning'
              : record.status == 'baned'
              ? 'error'
              : 'error',
        },
        [
          h(
            'span',
            null,
            record.status == 'inactived'
              ? '待激活'
              : record.status == 'actived'
              ? '已激活'
              : record.status == 'expired'
              ? '已过期'
              : record.status == 'baned'
              ? '禁用'
              : '已失效',
          ),
        ],
      );
    },
  },
  {
    title: '同步时间',
    dataIndex: 'sync_at',
    width: 120,
  },
  {
    title: '最近使用时间',
    dataIndex: 'last_use_at',
    width: 120,
  },
  {
    title: '优先级',
    dataIndex: 'priority',
    width: 120,
  },
  {
    title: '使用次数',
    dataIndex: 'used',
    width: 120,
  },
  {
    title: '创建人',
    dataIndex: 'creator',
    width: 120,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'name',
    label: '绑定账号',
    component: 'Input',
    colProps: { span: 8 },
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'name',
    label: '绑定账号',
    component: 'Input',
    required: true,
    colProps: { span: 24 },
  },
  {
    label: '绑定密码',
    field: 'pwd',
    component: 'Input',
    required: true,
    colProps: { span: 24 },
  },
  {
    label: '操作系统',
    field: 'os',
    component: 'Select',
    componentProps: {
      options: [
        { id: 'windows', value: 'windows' },
        { id: 'android', value: 'android' },
      ],
      fieldNames: {
        label: 'value',
        key: 'id',
        value: 'id',
      },
    },
    colProps: { span: 24 },
    required: true,
  },
  {
    label: '所属平台',
    field: 'platform',
    component: 'Select',
    componentProps: {
      options: [
        { id: 'pc', value: '网页端' },
        { id: 'mobile', value: '移动端' },
      ],
      fieldNames: {
        label: 'value',
        key: 'id',
        value: 'id',
      },
    },
    colProps: { span: 24 },
    required: true,
  },
  {
    label: '是否禁用',
    field: 'baned',
    component: 'Switch',
    defaultValue: false,
    componentProps: {
      checkedValue: true,
      unCheckedValue: false,
    },
    colProps: { span: 24 },
    required: true,
  },
  {
    label: '优先级',
    field: 'priority',
    defaultValue: 1,
    component: 'InputNumber',
    colProps: { span: 24 },
    componentProps: {
      min: 0,
    },
    required: true,
  },
  {
    field: 'verify_type',
    label: '验证类型',
    component: 'Select',
    componentProps: {
      options: [
        { id: 'email', value: 'email' },
        { id: '2fa', value: '2fa' },
      ],
      fieldNames: {
        label: 'value',
        key: 'id',
        value: 'id',
      },
      // onChange(v1, v2, v3) {
      //   console.log(v1, v2, v3);
      // },
    },
    colProps: { span: 24 },
    required: true,
  },
  {
    field: 'type',
    label: '邮箱类型',
    component: 'Select',
    componentProps: {
      options: [{ id: 'outlook', value: 'outlook' }],
      fieldNames: {
        label: 'value',
        key: 'id',
        value: 'id',
      },
    },
    colProps: { span: 24 },
    required: true,
    ifShow: ({ values }) => {
      return values.verify_type == 'email';
    },
  },
  {
    field: 'email',
    label: '邮箱',
    component: 'Input',
    colProps: { span: 24 },
    required: true,
    ifShow: ({ values }) => {
      return values.verify_type == 'email';
    },
  },
  {
    field: 'access_token',
    label: 'AccessToken',
    component: 'Input',
    colProps: { span: 24 },
    required: true,
    ifShow: ({ values }) => {
      return values.type == 'outlook';
    },
  },
  {
    field: 'outlook_device_id',
    label: '设备ID',
    component: 'Input',
    colProps: { span: 24 },
    required: true,
    ifShow: ({ values }) => {
      return values.type == 'outlook';
    },
  },
  {
    field: 'secret',
    label: '密钥',
    component: 'Input',
    colProps: { span: 24 },
    required: true,
    ifShow: ({ values }) => {
      return values.verify_type == '2fa';
    },
  },
  {
    field: 'proxy',
    label: '代理',
    component: 'Select',
    colProps: { span: 24 },
    required: true,
  },
  {
    field: 'group',
    label: '分组',
    component: 'Select',
    colProps: { span: 24 },
  },
];
