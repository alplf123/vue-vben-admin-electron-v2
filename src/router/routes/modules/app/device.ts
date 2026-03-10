import type { AppRouteModule } from '/@/router/types';

import { LAYOUT } from '/@/router/constant';
import { t } from '/@/hooks/web/useI18n';

const account: AppRouteModule = {
  path: '/device',
  name: 'Device',
  component: LAYOUT,
  redirect: '/device/list',
  meta: {
    orderNo: 2000,
    icon: 'ion:desktop-outline',
    title: '设备管理',
    authority: ['super', 'admin', 'user'],
  },
  children: [
    {
      path: 'list',
      name: 'ListManagement',
      meta: {
        title: '设备列表',
        ignoreKeepAlive: false,
        authority: ['super', 'admin', 'user'],
      },
      component: () => import('/@/views/app/device/device/index.vue'),
    },
    {
      path: 'devicedept',
      name: 'DeviceDeptManagement',
      meta: {
        title: '设备分组',
        ignoreKeepAlive: true,
        authority: ['super', 'admin', 'user'],
      },
      component: () => import('/@/views/app/device/dept/index.vue'),
    },
    {
      path: 'deviceproxy',
      name: 'DeviceProxyManagement',
      meta: {
        title: '代理管理',
        ignoreKeepAlive: true,
        authority: ['super', 'admin', 'user'],
      },
      component: () => import('/@/views/app/device/proxy/index.vue'),
    },
  ],
};

export default account;
