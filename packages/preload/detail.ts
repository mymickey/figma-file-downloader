function fireEvent(eventName: string, el: Element) {
  const event = new MouseEvent(eventName, {
    view: window,
    bubbles: true,
    cancelable: true
  });
  const r = el.dispatchEvent(event);
  return r
}

window.onload = function () {
  console.log('window onload')
  openMainMenu()
}

function openMainMenu() {
  console.log('do openMainMenu')
  let el = document.querySelector('[data-tooltip=main-menu]')
  el && fireEvent('mousedown', el)
  //document.querySelector('.js-fullscreen-prevent-event-capture [data-testid="dropdown-option-File"]')
}

// window.DebuggingHelpers.saveLocalCopy

// FigmaAppObj.toggleMenu(0,'keyboard','meta+/')