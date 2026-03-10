import { app, BrowserWindow, screen, ipcMain, dialog } from 'electron';
import is_dev from 'electron-is-dev';
import { join } from 'path';
import { PuppeteerChild } from './puppeteer.ts';
import path from 'path';
import Store from 'electron-store'
const { spawn } = require('child_process')
const { machineIdSync } = require('node-machine-id')


let mainWindow: BrowserWindow;
let childProcess: any = null;
const store = new Store();
class createWin {
  constructor() {
    const displayWorkAreaSize = screen.getAllDisplays()[0].workArea;
    mainWindow = new BrowserWindow({
      width: parseInt(`${displayWorkAreaSize.width * 0.85}`, 10),
      height: parseInt(`${displayWorkAreaSize.height * 0.85}`, 10),
      movable: true,
      autoHideMenuBar: true,
      show: false,
      center: true,
      resizable: true,
      // transparent: true,
      titleBarStyle: 'default',
      webPreferences: {
        devTools: true,
        contextIsolation: false,
        nodeIntegration: true,
        preload: path.join(__dirname, './preload.js')
      },
      backgroundColor: '#fff',
    });
    const URL = is_dev
      ? `http://localhost:${process.env.PORT}` // vite 启动的服务器地址
      : `file://${join(__dirname, '../index.html')}`; // vite 构建后的静态文件地址

    mainWindow.loadURL(URL);
    mainWindow.maximize();
    mainWindow.on('ready-to-show', () => {
      mainWindow.show();
      // mainWindow.webContents.openDevTools();
    });

    // 监听下载事件
  mainWindow.webContents.session.on('will-download', (event, item, webContents) => {
    // 获取文件名
    const fileName = item.getFilename();
    
    // 设置默认保存路径为系统下载目录
    // const savePath = path.join(app.getPath('downloads'), fileName);
    // item.setSavePath(savePath);

    // 监听下载进度
    item.on('updated', (event, state) => {
      if (state === 'progressing') {
        const progress = item.getReceivedBytes() / item.getTotalBytes();
        // console.log(`下载进度: ${Math.round(progress * 100)}%`);
      }
    });

    // 监听下载完成
    item.once('done', (event, state) => {
      if (state === 'completed') {
        console.log('文件下载成功');
        mainWindow.webContents.send('onChangeFileResult', 1);
      } else {
        console.log(`下载失败: ${state}`);
        mainWindow.webContents.send('onChangeFileResult', 0);
      }
    });
  });
  }
}

app.whenReady().then(() => new createWin());

const isFirstInstance = app.requestSingleInstanceLock();

if (!isFirstInstance) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      mainWindow.focus();
    }
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    new createWin();
  }
});


// ipc

// 创建子窗口
// @ts-ignore event占位
ipcMain.on('create-child-window', (event, arg) => {
  // isCookie = false
  // if (arg.type == 2) {
  //   agencyCookie = {
  //     __ml_storage__queue: null,
  //     MCN_SESSION_TOKEN: null,
  //     MCN_AUTH_CODE_KEY: null,
  //     MCN_AGENCY_REGISTER_INFO_KEY: null,
  //     MCN_AGENCY_BRIEF_INFO_KEY: null,
  //     wxNickname: null
  //   }
  // } else {
  //   agencyCookie = {}
  // }
  if (arg.ads_key) store.set('ads_key', arg.ads_key)
  new PuppeteerChild({
    mainWindow: mainWindow,
  });
})

ipcMain.on('open-file', (event, params) => {
  dialog.showOpenDialog({ filters: params, properties: ['openFile'] }).then(result => {
    if (!result.canceled) {
      mainWindow.webContents.send('selected-file', result.filePaths[0]);
    }
  }).catch(err => {
    console.error(err);
  });
})

ipcMain.on('launch-exe', (event, params) => {
  const machineId = machineIdSync(true);
  childProcess = spawn(path.join(__dirname, './jiayou_client/jyc.exe'), [machineId, params.token], { cwd: path.join(__dirname, './jiayou_client/') })

  childProcess.stdout.on('data', (data: any) => {
    // console.log(`stdout: ${data}`)
    // mainWindow.webContents.send('exe-output', data.toString())
  })

  childProcess.stderr.on('data', (data: any) => {
    // console.error(`error------：${data}`);
  });
})

ipcMain.handle('get-machine-id',() => {
  try {
    // 使用node-machine-id库获取系统唯一ID
    const machineId = machineIdSync(true);
    console.log('machineId:', machineId);
    return machineId;
  } catch (error) {
    // console.error('获取设备ID失败:', error);
    // 生成一个随机ID作为后备方案
    const fallbackId = 'device-' + Math.random().toString(36).substring(2, 15);
    return fallbackId;
  }
})
