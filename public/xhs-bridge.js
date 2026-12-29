(function (global) {
  'use strict';
  function hasXhsMiniTool() { return false; }
  function hasXhsAI() { return false; }
  function getClientVersion() { return 'web'; }
  function setStorage(key, value) {
    return new Promise(function (resolve) {
      try {
        global.localStorage.setItem(key, JSON.stringify(value));
        resolve({ ok: true });
      } catch (e) {
        resolve({ ok: false });
      }
    });
  }
  function getStorage(key) {
    return new Promise(function (resolve) {
      try {
        var raw = global.localStorage.getItem(key);
        resolve({ ok: true, data: raw ? JSON.parse(raw) : null });
      } catch (e) {
        resolve({ ok: false, data: null });
      }
    });
  }
  function applyWindowInfo() { return Promise.resolve(); }
  global.NomadXhs = {
    hasXhsMiniTool: hasXhsMiniTool,
    hasXhsAI: hasXhsAI,
    getClientVersion: getClientVersion,
    setStorage: setStorage,
    getStorage: getStorage,
    applyWindowInfo: applyWindowInfo
  };
})(window);
