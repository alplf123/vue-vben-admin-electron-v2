<template>
  <ConfigProvider :locale="getAntdLocale">
    <AppProvider>
      <RouterView />
    </AppProvider>
  </ConfigProvider>
</template>

<script lang="ts" setup>
  import { ConfigProvider } from 'ant-design-vue';
  import { AppProvider } from '/@/components/Application';
  import { useTitle } from '/@/hooks/web/useTitle';
  import { useLocale } from '/@/locales/useLocale';
  import { getToken } from '/@/utils/auth';
  import { useUserStore } from '/@/store/modules/user';

  import 'dayjs/locale/zh-cn';
  // support Multi-language
  const { getAntdLocale } = useLocale();
  const userStore = useUserStore();

  // Listening to page changes and dynamically changing site titles
  useTitle();

  function init() {
    let token = getToken();
    const { unique } = userStore.getUserInfo || {};
    if (token && unique) {
      // @ts-ignore
      window.electronApi.launchExe({ unique, token });
    }
  }
  init();
</script>
