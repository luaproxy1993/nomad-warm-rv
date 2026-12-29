(function (global) {
  'use strict';

  var PATHS = {
    rotate: "<g transform=\"rotate(-30 12 12)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"8.2\" y=\"6\" width=\"7.6\" height=\"12\"/><path d=\"M11 15.5h2\"/></g><path d=\"M15.8 2.2c3.6.7 5.9 3.2 6.2 6.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path fill=\"currentColor\" d=\"M19.5 7.6l2.6 3.1 1.9-3.6z\"/><g transform=\"rotate(180 12 12)\"><path d=\"M15.8 2.2c3.6.7 5.9 3.2 6.2 6.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path fill=\"currentColor\" d=\"M19.5 7.6l2.6 3.1 1.9-3.6z\"/></g>",
    speaker: '<path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zM14 4.23v2.06a6 6 0 0 1 0 11.42v2.06a8 8 0 0 0 0-15.54z"/>',
    music: '<path fill="currentColor" d="M9 18a3 3 0 1 1-2-2.83V5h12v10a3 3 0 1 1-2-2.83V8H9v10z"/>',
    play: '<path fill="currentColor" d="M7 5l12 7-12 7V5z"/>',
    pause: '<path fill="currentColor" d="M6 5h4v14H6V5zm8 0h4v14h-4V5z"/>',
    prev: '<path fill="currentColor" d="M6 5h2.5v14H6V5zm4 7l8-7v14l-8-7z"/>',
    next: '<path fill="currentColor" d="M15.5 5H18v14h-2.5V5zM6 5l8 7-8 7V5z"/>',
    menu: '<path fill="currentColor" d="M3 5h18v3H3V5zm0 5.5h18v3H3v-3zM3 16h18v3H3v-3z"/>',
    crosshair: '<path fill="currentColor" d="M11 2h2v4h-2V2zm0 16h2v4h-2v-4zM2 11h4v2H2v-2zm16 0h4v2h-4v-2zM7 7h10v10H7V7zm2 2v6h6V9H9zm2 2h2v2h-2v-2z"/>',
    close: '<path fill="currentColor" d="M5 6.4L6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z"/>',
    check: '<path fill="currentColor" d="M4 12.5l2-2 3.8 3.8L18 6l2 2-10.2 10.3L4 12.5z"/>',
    plus: '<path fill="currentColor" d="M10.5 4h3v6.5H20v3h-6.5V20h-3v-6.5H4v-3h6.5V4z"/>',
    minus: '<path fill="currentColor" d="M4 10.5h16v3H4v-3z"/>',
    crate: '<path fill="currentColor" d="M3 5h18v14H3V5zm2 2v3h14V7H5zm0 5v5h6v-5H5zm8 0v5h6v-5h-6z"/>',
    meal: '<path fill="currentColor" d="M4 11h16v2h-1l-1.5 6h-11L5 13H4v-2zm3-5h2v4H7V6zm4-2h2v6h-2V4zm4 2h2v4h-2V6z"/>',
    coffee: '<path fill="currentColor" d="M4 7h12v2h3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-3v3H4V7zm12 4v2h2.5v-2H16zM3 19h14v2H3v-2z"/>',
    terminal: '<path fill="currentColor" d="M2 4h20v13H2V4zm2 2v9h7V6H4zm9 0v9h7V6h-7zM7 19h10v2H7v-2z"/>',
    console: '<path fill="currentColor" d="M3 4h18v16H3V4zm2 2v12h14V6H5zm2 2h4v4H7V8zm6 0h4v2h-4V8zm0 4h4v2h-4v-2zm-6 3h10v2H7v-2z"/>',
    cat: '<path fill="currentColor" d="M4 4l4 4h8l4-4v11l-3 5H7l-3-5V4zm4 7v2h2v-2H8zm6 0v2h2v-2h-2zm-3 3v2h2v-2h-2z"/>',
    mirror: '<path fill="currentColor" d="M5 3h14v18H5V3zm2 2v14h10V5H7zm2 2l4 4-1.4 1.4-4-4L9 7zm3 5l3 3-1.4 1.4-3-3L12 12z"/>',
    drone: '<path fill="currentColor" d="M2 6h6v2H6v2h3l1 2h4l1-2h3V8h-2V6h6v2h-2v4h-3l-2 4h-6l-2-4H4V8H2V6zm7 12h6v2H9v-2z"/>',
    radio: '<path fill="currentColor" d="M16 3l2 1.2L11.5 9H20v11H4V9h4.5L16 3zM6 11v7h12v-7H6zm2 2h5v3H8v-3zm7 0h2v2h-2v-2z"/>',
    mic: '<path fill="currentColor" d="M9 3h6v9a3 3 0 0 1-6 0V3zm-3 9h2a4 4 0 0 0 8 0h2a6 6 0 0 1-5 5.91V20h3v2H8v-2h3v-2.09A6 6 0 0 1 6 12z"/>',
    chat: '<path fill="currentColor" d="M3 4h18v13H9l-4 4v-4H3V4zm3 4v2h12V8H6zm0 4v2h8v-2H6z"/>',
    fish: '<path fill="currentColor" d="M2 12l4-4v2.5c2.2-2.2 5.4-3.5 9-3.5 3 0 5.5 1.8 7 5-1.5 3.2-4 5-7 5-3.6 0-6.8-1.3-9-3.5V16l-4-4zm14-1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',
    battery: '<path fill="currentColor" d="M3 7h16v3h2v4h-2v3H3V7zm2 2v6h12V9H5zm2 1h3v4H7v-4zm4 0h3v4h-3v-4z"/>',
    bag: '<path fill="currentColor" d="M8 4h8l-1.5 3h-5L8 4zM6 8h12l2 12H4L6 8zm5 3v2h-1.5v1.5H11v1h1.5V17H11v1h2v-1h1.5v-2.5H13v-1h1.5V12H13v-1h-2z"/>',
    lantern: '<path fill="currentColor" d="M9 3h6v2h2v12h-2v2H9v-2H7V5h2V3zm0 4v8h6V7H9zm2 2h2v4h-2V9z"/>',
    heat: '<path fill="currentColor" d="M6 17h12v3H6v-3zm1-12h2v9H7V5zm4-2h2v11h-2V3zm4 2h2v9h-2V5z"/>',
    bulb: '<path fill="currentColor" d="M8 3h8v8l-2 3h-4l-2-3V3zm2 13h4v2h-4v-2zm1 3h2v2h-2v-2z"/>',
    rain: '<path fill="currentColor" d="M4 11V7h16v4H4zm2 3h2l-1 5H5l1-5zm5 0h2l-1 5h-2l1-5zm5 0h2l-1 5h-2l1-5z"/>',
    star: '<path fill="currentColor" d="M12 2l3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1L12 2z"/>',
    flame: '<path fill="currentColor" d="M12 2c3 3.5 6 6.5 6 11a6 6 0 1 1-12 0c0-2.5 1.2-5 3-7 0 2 1 3 2 3 0-3 1-5 1-7z"/>',
    moon: '<path fill="currentColor" d="M14 3a8.5 8.5 0 1 0 7 13.3A7 7 0 0 1 14 3z"/>',
    wipe: '<path fill="currentColor" d="M4 14l8-8 8 8-4 4H8l-4-4zm0 5h16v2H4v-2z"/>',
    radar: '<path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 2a8 8 0 0 1 7.75 6H13V4.06c-.33-.04-.66-.06-1-.06zm-1 0.06V12h6.94A8 8 0 1 1 11 4.06z"/>',
    trash: '<path fill="currentColor" d="M6 5h12v2H6V5zm2-2h8v2H8V3zM6 8h12l-1 13H7L6 8zm3 3v7h2v-7H9zm4 0v7h2v-7h-2z"/>'
  };

  function svg(name, size) {
    var s = size || 16;
    var p = PATHS[name] || PATHS.crosshair;
    return '<svg class="ui-ico" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' + p + '</svg>';
  }

  function createEl(name, size) {
    var span = document.createElement('span');
    span.className = 'ui-ico-wrap';
    span.innerHTML = svg(name, size);
    return span;
  }

  global.NomadIcons = {
    svg: svg,
    createEl: createEl
  };
})(window);
