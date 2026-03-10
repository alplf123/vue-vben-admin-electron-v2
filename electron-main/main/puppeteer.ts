import { app, BrowserWindow, screen, WebContentsView, session, Session, OnBeforeSendHeadersListenerDetails, net } from 'electron';
import puppeteer from 'puppeteer-extra';
import { browserProfileList, browserProfileStart, browserProfileCreate } from './api';

interface RequestData {
  [key: string]: string | object;
  name: string;
  avatar: string;
  headers: object;
  cookie: string;
  info: string;
}

interface PuppeteerData {
  mainWindow: BrowserWindow | null;
}

export class PuppeteerChild {
  requestData: RequestData = {
    name: '',
    avatar: '',
    headers: {},
    cookie: '',
    info: ''
  };
  mainWindow: BrowserWindow | null = null;
  wsUrl: string = '';
  browser: puppeteer.Browser | null = null;
  constructor(data: PuppeteerData) {
    this.init(data);
    
  }

  async init(data: PuppeteerData) {
    this.mainWindow = data.mainWindow;
    await this.getAdsPowerWsUrl();
    await this.createPuppeteerChild();
  }

  getUrlParameters(url: string): { [key: string]: string | string[] } {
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

  handleSetData(key: string, value: any) {
    this.requestData[key] = value
  }

  async handleVerifyData(data: RequestData) {
    // 验证数据是否完整
    if (data.name && data.avatar && data.headers && data.cookie && data.info) {
      console.log('data:', data);
      // 可以在这里进行后续操作，例如发送到主窗口等
      this.mainWindow.webContents.send('getRequestData', this.requestData);
      await this.browser.close();
    } else {
      console.log('data:', data);
    }
  }

  async getAdsPowerWsUrl() {
    let params = {
      page: 1,
      limit: 10
    };
    let environmentList = await browserProfileList(params);
    if (environmentList.list.length === 0) {
      let createParams = {
        "name": 'jiayou',
        "group_id": "0",
        "user_proxy_config": {
          "proxy_soft": 'no_proxy',
        },
        "fingerprint_config": {
          "browser_kernel_config": {
            "version": "latest",
            "type": "chrome"
          },
          "automatic_timezone": "1",
          "flash": "block",
          "scan_port_type": "1",
          "location": "ask",
          "location_switch": "1",
          "accuracy": "1000",
          "canvas": "0",
          "webgl": "0",
          "webgl_image": "0",
          "audio": "0",
          "longitude": "180",
          "latitude": "90",
          "webrtc": "local",
          "do_not_track": "true",
          "hardware_concurrency": "default",
          "device_memory": "default",
          "gpu": "2",
          "mac_address_config": {
            "model": "1",
            "address": ""
          },
          "random_ua": {
            "ua_system_version": ["Windows"]
          }
        }
      };
      let createRes = await browserProfileCreate(createParams);
      environmentList = await browserProfileList(params);
    }
    let startParams = {
      profile_id: environmentList.list[0].profile_id,
      launch_args: [
        '--start-maximized',
        '--disable-cache',
        '--no-sandbox',
        '--disable-web-security',
        '--disable-setuid-sandbox',
      ],
      last_opened_tabs: "0",
      proxy_detection: "0",
      delete_cache: "1"
    };
    let browserProfileStartRes = await browserProfileStart(startParams);
    this.wsUrl = browserProfileStartRes.ws.puppeteer;
  }

  async createPuppeteerChild() {
    // puppeteer.defaultArgs({
    //   headless: false,
    //   args: [
    //     '--start-maximized',
    //     '--disable-cache',
    //     '--no-sandbox',
    //     '--disable-web-security',
    //     '--disable-setuid-sandbox',
    //     // '--proxy-server=http://4b6076ab:e604edcb@res22.kookeey.info:28924'
    //   ]
    // })
    this.browser = await puppeteer.connect({
      browserWSEndpoint: this.wsUrl
    });

    const pages = await this.browser.pages();
    console.log(pages)
    const page = pages[0];

    // 请求拦截
    await page.setRequestInterception(true);
    page.on('request', (interceptedRequest: puppeteer.HTTPRequest) => {
      if (interceptedRequest.url() && interceptedRequest?.url().includes('/web/account/info')) {
        let headers = interceptedRequest.headers();
        this.handleSetData('cookie', headers['cookie']);
        this.handleSetData('headers', JSON.stringify({ 'user-agent': headers['user-agent'] }));
        this.handleSetData('info', JSON.stringify(this.getUrlParameters(interceptedRequest.url())));
        this.handleVerifyData(this.requestData);
      }
      interceptedRequest.continue(); // 继续请求
    });

    // 响应拦截
    page.on('response', response => {
      const url = response.url();
      if (url && url.includes('/web/user/login')) {
        // 获取响应体数据
        response.buffer().then(body => {
          let responseData = JSON.parse(body.toString());
          this.handleSetData('avatar', responseData?.data.avatar_url);
          this.handleSetData('name', responseData?.data.username);
          this.handleVerifyData(this.requestData);
        });
      }
    });
    await page.goto('https://www.tiktok.com');
    // 获取当前浏览器上下文并清除所有cookie
    const browserContext = page.browser().defaultBrowserContext();
    await browserContext.deleteCookie();

    // 清除本地存储
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
      document.cookie = "";
    });
  }
}