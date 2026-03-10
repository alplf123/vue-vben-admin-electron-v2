import { FormSchema } from '/@/components/Form/index';

export interface ListItem {
  key: string;
  title: string;
  description: string;
  extra?: string;
  avatar?: string;
  color?: string;
}

// tab的list
export const settingList = [
  {
    key: '1',
    name: '基本设置',
    component: 'BaseSetting',
  },
  // {
  //   key: '2',
  //   name: '系统设置',
  //   component: 'SecureSetting',
  // },
];

// 基础设置 form
export const baseSetschemas: FormSchema[] = [
  {
    field: 'name',
    component: 'Input',
    label: '用户名',
    colProps: { span: 18 },
    required: true,
  },
  {
    field: 'pwd',
    component: 'InputPassword',
    label: '密码',
    colProps: { span: 18 },
  },
  {
    field: 'phone',
    component: 'Input',
    label: '手机号',
    colProps: { span: 18 },
  },
  {
    label: '备注',
    field: 'desc',
    component: 'InputTextArea',
    colProps: { span: 18 },
  },
];

// 安全设置 list
export const secureSettingList: FormSchema[] = [
  {
    field: 'ads_key',
    component: 'Input',
    label: 'AdsPower Browser KEY',
    colProps: { span: 18 },
  },
  {
    field: 'proxy',
    component: 'Input',
    label: '代理',
    colProps: { span: 18 },
  },
];

// 账号绑定 list
export const accountBindList: ListItem[] = [
  {
    key: '1',
    title: '绑定淘宝',
    description: '当前未绑定淘宝账号',
    extra: '绑定',
    avatar: 'ri:taobao-fill',
    color: '#ff4000',
  },
  {
    key: '2',
    title: '绑定支付宝',
    description: '当前未绑定支付宝账号',
    extra: '绑定',
    avatar: 'fa-brands:alipay',
    color: '#2eabff',
  },
  {
    key: '3',
    title: '绑定钉钉',
    description: '当前未绑定钉钉账号',
    extra: '绑定',
    avatar: 'ri:dingding-fill',
    color: '#2eabff',
  },
];

// 新消息通知 list
export const msgNotifyList: ListItem[] = [
  {
    key: '1',
    title: '账户密码',
    description: '其他用户的消息将以站内信的形式通知',
  },
  {
    key: '2',
    title: '系统消息',
    description: '系统消息将以站内信的形式通知',
  },
  {
    key: '3',
    title: '待办任务',
    description: '待办任务将以站内信的形式通知',
  },
];
