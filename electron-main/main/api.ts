import http from './https';

export const browserProfileList = (params: any) => http.post('/browser-profile/list', params);

export const browserProfileStart = (params: any) => http.post('/browser-profile/start', params);

export const browserProfileCreate = (params: any) => http.post('/browser-profile/create', params);