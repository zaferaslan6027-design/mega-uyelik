window.electronAPI = {
  ipcInvoke: (channel, data) => window.ipcRenderer?.invoke(channel, data),
  ipcSend: (channel, data) => window.ipcRenderer?.send(channel, data),
  ipcOn: (channel, callback) => window.ipcRenderer?.on(channel, (event, data) => callback(data))
};
