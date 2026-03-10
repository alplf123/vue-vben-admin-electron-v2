import { contextBridge } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

const channels: any = []

// Custom APIs for renderer
const api = {
  receive: (channel, func) => {
    channels.push(channel)
    // @ts-ignore event占位
    electronAPI.ipcRenderer.on(channel, (event, ...args) => func(...args))
  },
  createChildWindow: (params) => {
    electronAPI.ipcRenderer.send('create-child-window', params)
  },
  clear: () => {
    channels.forEach((event) => {
      electronAPI.ipcRenderer.removeAllListeners(event)
    })
  },
  openFile: (params) => {
    electronAPI.ipcRenderer.send('open-file', params)
  },
  launchExe: (params) => {
    electronAPI.ipcRenderer.send('launch-exe', params)
  },
  getMachineId: async () => {
    try {
      const result = await electronAPI.ipcRenderer.invoke('get-machine-id');
      return result;
    } catch (error) {
      throw error;
    }
  }
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electronApi', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electronApi = api
}
