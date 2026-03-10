import { ElectronAPI } from '@electron-toolkit/preload'

export interface Api {
  receive: (channel, func) => Promise<void>
  createChildWindow: (params) => Promise<vodi>
  clear: () => Promise<void>
  openFile: (params) => Promise<void>
  launchExe: (params) => promise<void>
}

declare global {
  interface Window {
    electron: ElectronAPI
    electronApi: Api
  }
}
