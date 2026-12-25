'use strict';

const { contextBridge, ipcRenderer } = require('electron');

const api = Object.freeze({
  app: Object.freeze({
    getVersion: () => ipcRenderer.invoke('app:get-version')
  })
});

contextBridge.exposeInMainWorld('oneMeet', api);
