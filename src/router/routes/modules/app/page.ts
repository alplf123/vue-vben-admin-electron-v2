import type { AppRouteModule } from '/@/router/types';

import { LAYOUT } from '/@/router/constant';

const account: AppRouteModule = {
  path: '/page',
  name: 'Page',
  component: LAYOUT,
  redirect: '/page/account-settings',
  meta: {
    orderNo: 2000,
    icon: 'ion:solution-outline',
    title: '设备管理',
    authority: ['super', 'admin', 'user'],
    hideMenu: true,
  },
  children: [
    {
      path: 'account-settings',
      name: 'AccountSettings',
      meta: {
        title: '个人设置',
        ignoreKeepAlive: false,
        authority: ['super', 'admin', 'user'],
      },
      component: () => import('/@/views/app/page/account/index.vue'),
    },
  ],
};

export default account;
