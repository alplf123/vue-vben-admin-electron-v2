import { UploadApiResult } from './model/uploadModel';
import { defHttp } from '/@/utils/http/axios';
import { UploadFileParams } from '/#/axios';
import { useGlobSetting } from '/@/hooks/setting';

const { uploadUrl = '' } = useGlobSetting();

export const taskList = (params: any) => defHttp.post<void>({ url: '/task/groups', params });

export const taskAdd = (params: any) => defHttp.post<void>({ url: '/task/groups/create', params });

export const taskDel = (id: any) =>
  defHttp.post<void>({ url: '/task/groups/delete', params: { id } });

export const taskCel = (id: any) =>
  defHttp.post<void>({ url: '/task/groups/cancel', params: { id } });

export const tasks = (params: any) => defHttp.post<void>({ url: '/task/groups/tasks', params });

export function uploadExcelApi(
  params: UploadFileParams,
  onUploadProgress: (progressEvent: ProgressEvent) => void = () => {},
  deviceId?: string,
) {
  // 如果提供了 deviceId，则将其添加到表单数据中
  if (deviceId) {
    if (!params.data) {
      params.data = {};
    }
    params.data.device_id = deviceId;
  }
  return defHttp.uploadFile<void>(
    {
      url: '/task/groups/batch',
      onUploadProgress,
    },
    params,
  );
}
