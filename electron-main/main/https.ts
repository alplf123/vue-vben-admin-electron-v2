import Store from 'electron-store'
const axios = require("axios").default;
const store = new Store();

function checkParams(params: any) {
  if (typeof params != 'object') return params
  for (let key in params) {
    const value = params[key]
    if (value === null || value === undefined || value === '') {
      delete params[key]
    }
  }
  return params
}

const axiosInstance = axios.create({
  baseURL: 'http://localhost:50325/api/v2',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Authorization': store.get('ads_key')
  },
});
// @ts-ignore
axiosInstance.interceptors.request.use((config: any) => {
  console.log('ads_key:',store.get('ads_key'))
  // 在发送请求之前做点什么
  console.log('request-config:', config);
  if (config.method === 'get') {
    config.params = checkParams(config.params);
  } else {
    config.data = checkParams(config.data);
  }
  return config;
})

axiosInstance.interceptors.response.use((response: any) => {
  // 对响应数据做点什么
  if (response.status !== 200) {
    return Promise.reject(new Error('请求失败，状态码：' + response.status));
  } else {
    if (response.data.code && response.data.code !== 0) {
      console.log(response.data)
      return Promise.reject(new Error('request error------------------------------------' + response.data.msg));
    }
    return response.data.data;
  }
}, (error: any) => {
  // 对响应错误做点什么
  return Promise.reject(error);
});

export default axiosInstance;