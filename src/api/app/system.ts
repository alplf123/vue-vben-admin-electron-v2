import { defHttp } from '/@/utils/http/axios';
import { GetAccountInfoModel, DeptListItem } from './model/systemModel';

enum Api {
  ACCOUNT_LIST = '/users',
  DEPTLIST = '/user/groups',
  ACCOUNT_ADD = '/users/create',
  ACCOUNT_DEL = '/users/79eb6eb0812b4e8b86d648579fa16310/delete',
  DEPT_ADD = '/user/groups/create',
}

// Get personal center-basic settings

export const accountList = (params: any) =>
  defHttp.post<GetAccountInfoModel>({ url: Api.ACCOUNT_LIST, params });

export const getDeptList = (params?: DeptListItem) =>
  defHttp.post<void>({ url: Api.DEPTLIST, params });

export const accountAdd = (params?: object) => defHttp.post<void>({ url: Api.ACCOUNT_ADD, params });

export const accountDel = (id: string) => defHttp.post<void>({ url: '/users/' + id + '/delete' });

export const accountEdit = (params: object, id: string) =>
  defHttp.post<void>({ url: '/users/' + id + '/update', params });

export const deptAdd = (params: any) => defHttp.post<void>({ url: Api.DEPT_ADD, params });

export const deptEdit = (params: object) =>
  defHttp.post<void>({ url: '/user/groups/update', params });

export const deptDel = (id: string) =>
  defHttp.post<void>({ url: '/user/groups/delete', params: { id } });
