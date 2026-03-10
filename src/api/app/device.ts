import { UploadApiResult } from './model/uploadModel';
import { defHttp } from '/@/utils/http/axios';
import { UploadFileParams } from '/#/axios';
import { useGlobSetting } from '/@/hooks/setting';

const { uploadUrl = '' } = useGlobSetting();

export const deviceList = (params: any) => defHttp.post<void>({ url: '/tiktok/devices', params });

export const deviceAdd = (params: any) =>
  defHttp.post<void>({ url: '/tiktok/devices/create', params });

export const deviceEdit = (params: any) =>
  defHttp.post<void>({ url: '/tiktok/devices/update', params });

export const deviceDel = (id: any) =>
  defHttp.post<void>({ url: '/tiktok/devices/delete', params: { id } });

export const deviceGroupsList = (params: any) =>
  defHttp.post<void>({ url: '/tiktok/groups', params });

export const deviceGroupsAdd = (params: any) =>
  defHttp.post<void>({ url: '/tiktok/groups/create', params });

export const deviceGroupsEdit = (params: any) =>
  defHttp.post<void>({ url: '/tiktok/groups/update', params });

export const deviceGroupsDel = (id: any) =>
  defHttp.post<void>({ url: '/tiktok/groups/delete', params: { id } });

export const deviceSync = (params: any) =>
  defHttp.post<void>({ url: '/tiktok/devices/sync', params });

export const proxyList = (params: any) => defHttp.post<void>({ url: '/proxy', params });

export const proxyAdd = (params: any) => defHttp.post<void>({ url: '/proxy/create', params });

export const proxyDel = (id: any) => defHttp.post<void>({ url: '/proxy/delete', params: { id } });

export const proxyEdit = (params: any) => defHttp.post<void>({ url: '/proxy/update', params });

export function uploadExcelApi(
  params: UploadFileParams,
  onUploadProgress: (progressEvent: ProgressEvent) => void = () => {},
) {
  return defHttp.uploadFile<void>(
    {
      url: '/tiktok/devices/batch',
      onUploadProgress,
    },
    params,
  );
}
