/**
 * @description: Login interface parameters
 */
export interface LoginParams {
  name: string;
  pwd: string;
  captcha_id: string;
  captcha: string;
}

export interface RoleInfo {
  roleName: string;
  value: string;
}

/**
 * @description: Get user information return value
 */
export interface GetUserInfoModel {
  avatar: string;
  created_at: string;
  creator: string;
  desc: string;
  group: object;
  name: string;
  phone: string;
  role: number;
  status: string;
  unique: string;
}

/**
 * @description: Login interface return value
 */
export interface LoginResultModel {
  token: string;
  user: GetUserInfoModel;
}

interface RoleList {
  id: number;
  value: string;
  name: string;
}

export const roleList: RoleList[] = [
  {
    id: 1,
    value: 'super',
    name: '超级管理员',
  },
  {
    id: 2,
    value: 'admin',
    name: '组长',
  },
  {
    id: 3,
    value: 'user',
    name: '组员',
  },
];
