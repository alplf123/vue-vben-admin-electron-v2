import { UploadApiResult } from './model/uploadModel';
import { defHttp } from '/@/utils/http/axios';
import { UploadFileParams } from '/#/axios';
import { useGlobSetting } from '/@/hooks/setting';

const { uploadUrl = '' } = useGlobSetting();

/**
 * @description: Upload interface
 */
export function uploadApi(
  params: UploadFileParams,
  onUploadProgress: (progressEvent: ProgressEvent) => void,
) {
  return defHttp.uploadFile<UploadApiResult>(
    {
      url: '/user/avatar',
      onUploadProgress,
    },
    params,
  );
}

export function uploadVideoApi(
  params: UploadFileParams,
  onUploadProgress: (progressEvent: ProgressEvent) => void,
) {
  return defHttp.uploadFile<UploadApiResult>(
    {
      url: uploadUrl + '/task/video',
      onUploadProgress,
    },
    params,
  );
}

export function uploadCommentApi(
  params: UploadFileParams,
  onUploadProgress: (progressEvent: ProgressEvent) => void,
) {
  return defHttp.uploadFile<UploadApiResult>(
    {
      url: uploadUrl + '/task/comment',
      onUploadProgress,
    },
    params,
  );
}

export const AccountSettings = (params: any) => defHttp.post<void>({ url: '/user/update', params });

export const getConfigSettings = () => defHttp.post<void>({ url: '/user/setting' });

export const ConfigSettingsUpdate = (data: any) =>
  defHttp.post<void>({ url: '/user/setting/update', data });
