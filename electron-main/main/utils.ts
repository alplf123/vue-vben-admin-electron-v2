import { app, BrowserWindow, screen, WebContentsView, session, Session, OnBeforeSendHeadersListenerDetails, net } from 'electron';
// import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import puppeteer from 'puppeteer-extra';
const axios = require("axios").default;

interface RequestData {
  [key: string]: string | object;
  name: string;
  avatar: string;
  headers: object;
  cookie: string;
  info: string;
}
let webViewWindow: BrowserWindow;
let webViewContent: WebContentsView;
let mainWindow: BrowserWindow = null;
let requestData: RequestData = {
  name: '',
  avatar: '',
  headers: {},
  cookie: '',
  info: ''
};
// 扩展程序的路径
const extensionPath = path.join(__dirname, './cthulhujs');
// 扩展程序的 ID
const extensionId = 'pmcpffnpjncfplinfnjebjoonbncnjfl';

function adsPowerOpen() {
    axios.post('http://127.0.0.1:50325/api/v2/browser-profile/start',{
      "profile_id": "k18ln0h5",
    },{'Authorization':'17bc218cf4d561e7355f4d0b65fa6c40'}).then((response) => {
      const res = response.data;
      console.log('adsPower Debugger URL:', res);
    }).catch((error) => {
      console.error('Error fetching adsPower Debugger URL:', error);
    });
}

export async function createChildWindow(url: string, mainWindow: any): Promise<void> {
  // adsPowerOpen();
  mainWindow = mainWindow;
  puppeteer.use(StealthPlugin());
  let browser = await puppeteer.launch({
    executablePath: '',
    headless: false,
    args: [
      `--disable-extensions-except=${extensionPath}`,
      `--load-extension=${extensionPath}`,
      '--start-maximized',
      '--disable-cache',
      '--no-sandbox',
      '--disable-web-security',
      '--disable-setuid-sandbox',
      // '--proxy-server=http://4b6076ab:e604edcb@res22.kookeey.info:28924'
    ]
  });
  let page = await browser.newPage()

  await page.setRequestInterception(true);

  // 请求拦截
  page.on('request', interceptedRequest => {
    if (interceptedRequest.url() && interceptedRequest?.url().includes('https://www.tiktok.com/passport/web/account/info')) {
      // console.log('requestHeaders----------------------------------------------------')
      let headers = interceptedRequest.headers();
      handleSetData('cookie', headers['cookie']);
      handleSetData('headers', { 'user-agent': headers['user-agent'] });
      handleSetData('info', getUrlParameters(interceptedRequest.url()));
      handleVerifyData(requestData);
    }
    interceptedRequest.continue(); // 继续请求
  });

  // 响应拦截
  page.on('response', response => {
    const url = response.url();
    if (url && url.includes('https://us.tiktok.com/passport/web/user/login')) {
      // 获取响应体数据
      response.buffer().then(body => {
        console.log('response-data*************************:', JSON.parse(body.toString())); // 或者使用其他方式处理 body，如 JSON.parse(body.toString()) 等
        let responseData = JSON.parse(body.toString());
        handleSetData('avatar', responseData?.data.avatar_url);
        handleSetData('name', responseData?.data.username);
        handleVerifyData(requestData);
      });
    }
  });
  await page.goto('ws://127.0.0.1:62460/devtools/browser/e4f6ce66-6a1f-42b7-af5d-53929725d30d');

  // 获取当前浏览器上下文并清除所有cookie
  const browserContext = page.browser().defaultBrowserContext();
  await browserContext.deleteCookie();

  // 清除本地存储
  await page.evaluate(() => {
    localStorage.clear();
  });
}

// export function createChildWindow1(url: string, mainWindow: any): void {
//   webViewWindow = new BrowserWindow({
//     width: 1200,
//     height: 800,
//     resizable: false,
//     show: true,
//     frame: true,
//     autoHideMenuBar: true,
//     center: true,
//     parent: mainWindow
//   })


//   // webview 内容
//   webViewContent = new WebContentsView({
//     webPreferences: {
//       webSecurity: true,
//       contextIsolation: false,
//       allowRunningInsecureContent: true
//     }
//   })

//   // webview 配置
//   webViewWindow.contentView.addChildView(webViewContent)
//   webViewContent.webContents.loadURL('https://www.tiktok.com/')
//   webViewContent.setBounds({ x: 0, y: 0, width: 1200, height: 800 })
//   webViewContent.webContents.openDevTools()

//   // webview清除session
//   const sessionInstance = webViewContent.webContents.session
//   console.log('----------------------------------')
//   sessionInstance.clearStorageData({ origin: 'https://www.tiktok.com' })
//   sessionInstance.cookies.get({ url: 'https://www.tiktok.com' })
//     .then((cookies) => {
//       console.log(cookies)
//       cookies.forEach((cookie) => {
//         session.defaultSession.cookies.remove('https://www.tiktok.com', cookie.name);
//       });
//     })
//     .catch(console.error);

//   // webview代理
//   // webViewWindow.webContents.session.setProxy({
//   //   proxyRules: 'socks5://127.0.0.1:1080'
//   // }).then(() => {
//   //   console.log('代理设置成功');
//   // }).catch(err => {
//   //   console.error('代理设置失败:', err);
//   // });


//   // webViewContent.webContents.setUserAgent(
//   //     'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'
//   //   )

//   webViewWindow.on('ready-to-show', () => {

//     // js 注入
//     // console.log('js----------------------------------------------------')
//     webViewContent.webContents.executeJavaScript(fs.readFileSync(path.join(__dirname, './stealth.min.js')))
//       .then((result: any) => {
//         console.log(1111111)
//         console.log(result)
//       }).catch((err: any) => {
//         console.log(222222222)
//         console.log(err)
//       })

//     // 加载扩展程序
//     // session.defaultSession.extensions.loadExtension(
//     //   path.join(__dirname, './CthulhuJs'),
//     //   // allowFileAccess is required to load the devtools extension on file:// URLs.
//     //   { allowFileAccess: true }
//     // )

//     // 请求拦截
//     const webContents = webViewWindow.webContents
//     webContents.session.webRequest.onBeforeSendHeaders((details, callback) => {
//       if (details.url && details?.url.includes('https://www.tiktok.com')) {
//         console.log('requestHeaders----------------------------------------------------')
//         handleSetData('cookie', details.requestHeaders.Cookie);
//         handleSetData('headers', { 'user-agent': details.requestHeaders['User-Agent'] });
//         handleSetData('info', getUrlParameters(details.url));
//         console.log(requestData);
//       }
//       if (details.url && details?.url.includes('https://www.tiktok.com/passport/web/account/info')) {
//         console.log('requestHeaders----------------------------------------------------')
//         handleSetData('cookie', details.requestHeaders.Cookie);
//         handleSetData('headers', { 'user-agent': details.requestHeaders['User-Agent'] });
//         handleSetData('info', getUrlParameters(details.url));
//         // mainWindow.webContents.send('getCookie', requestCookies)
//       }
//       // 可以通过调用 callback 来决定是否阻止请求
//       // callback({cancel: true}); // 阻止请求
//       callback({ cancel: false }); // 允许请求继续
//     })

//     // 响应拦截
//     // webContents.session.webRequest.onResponseStarted({ urls: [] }, (details: OnResponseStartedListenerDetails) => {

//     //   if (details.url && details?.url.includes('https://us.tiktok.com/passport/web/user/login') && details.method == 'POST') {
//     //     console.log('response----------------------------------------------------')
//     //     console.log(details)
//     //     interceptRequestRemote(webContents.session, details, callback, (data) => {
//     //       // data 为拦截到数据的字符串 如果是json字符串可以通过JSON.parse(data)转换
//     //       console.log('lanjie******************************')
//     //       console.log(data)
//     //     })
//     //   }
//     // })



//     // webContents.session.webRequest.onBeforeSendHeaders((details, callback) => {
//     //   // 请求的 url => details.url
//     //   // 请求的 method => details.method
//     //   // 选择我们需要拦截的方法或者url 
//     //   if (details.url && details?.url.includes('https://us.tiktok.com/passport/web/user/login') && details.method == 'POST') {

//     //     // todo拦截操作
//     //     interceptRequestRemote(webContents.session, details, callback, (data: any) => {
//     //       // data 为拦截到数据的字符串 如果是json字符串可以通过JSON.parse(data)转换
//     //       console.log('lanjie******************************')
//     //       console.log(data)
//     //     })
//     //   } else {
//     //     callback({ cancel: false });
//     //   }


//     // })

//   })
// }


const interceptRequestRemote = async (
  session: Session,
  request: OnBeforeSendHeadersListenerDetails,
  callback: (beforeSendResponse: any) => void,
  onIntercept: (data: any) => Promise<void>,
) => {
  const client = net.request({
    url: request.url,
    method: request.method,
    session: session,
    headers: request.requestHeaders,
  });

  if (request.uploadData) {
    // 还原参数
    for (const data of request.uploadData) {
      client.write(data.bytes);
      if (data.file) {
        client.write(data.file);
      }
    }
  }
  client.on('error', (err) => {
    console.error(`sess request error: ${request.url}`, err);
  });
  client.on('response', (response) => {
    let body: any = [];
    response.on('error', (err) => {
      console.error(`sess request response error: ${request.url}`, err);
    });
    response.on('data', (chunk) => {
      body.push(chunk);
    });
    response.on('end', async () => {
      const buffer: any = Buffer.concat(body);
      // 将Buffer转换为字符串
      const jsonString = buffer.toString('utf8');
      await onIntercept(jsonString);
      callback({
        statusCode: response.statusCode,
        headers: response.headers,
        data: buffer,
      });
    });
  });
  console.log(`sess request: ${request.url}`);
  client.end();
};

function getUrlParameters(url: string): { [key: string]: string | string[] } {

  const params: any = {
  };
  const queryString = url.split('?')[1];

  if (queryString) {

    const paramPairs = queryString.split('&');

    for (let i = 0; i < paramPairs.length; i++) {

      const pair = paramPairs[i].split('=');
      const key = decodeURIComponent(pair[0]);
      const value = decodeURIComponent(pair[1] || '');

      if (params[key]) {

        if (Array.isArray(params[key])) {

          params[key].push(value);
        } else {

          params[key] = [params[key], value];
        }
      } else {

        params[key] = value;
      }
    }
  }

  return params;
}


const handleSetData = (key: string, value: any) => {
  requestData[key] = value
}


const handleVerifyData = (data: RequestData) => {
  // 验证数据是否完整
  if (data.name && data.avatar && data.headers && data.cookie && data.info) {
    console.log('数据完整:', data);
    // 可以在这里进行后续操作，例如发送到主窗口等
    mainWindow.webContents.send('getRequestData', requestData)
  } else {
    console.log('数据不完整:', data);
  }
}