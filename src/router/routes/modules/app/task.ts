import type { AppRouteModule } from '/@/router/types';

import { LAYOUT } from '/@/router/constant';
import { t } from '/@/hooks/web/useI18n';

const account: AppRouteModule = {
  path: '/task',
  name: 'Task',
  component: LAYOUT,
  redirect: '/task/list',
  meta: {
    orderNo: 2000,
    icon: 'ion:bar-chart-outline',
    title: '任务管理',
    authority: ['super', 'admin', 'user'],
  },
  children: [
    {
      path: 'list',
      name: 'TaskManagement',
      meta: {
        title: '任务列表',
        ignoreKeepAlive: false,
        authority: ['super', 'admin', 'user'],
      },
      component: () => import('/@/views/app/task/task/index.vue'),
    },
  ],
};

export default account;
