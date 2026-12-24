// The install line gets a Copy button.
const install = document.querySelector<HTMLElement>('.install');
const code = install?.querySelector('code');
if (install && code) {
  const button = Object.assign(document.createElement('button'), { type: 'button', className: 'copy', textContent: 'Copy' });
  button.setAttribute('aria-live', 'polite');
  let back = 0;
  button.addEventListener('click', async () => {
    let said = 'Copied';
    try {
      await navigator.clipboard.writeText(code.textContent ?? '');
    } catch {
      getSelection()?.selectAllChildren(code);
      said = 'Selected, copy it now';
    }
    button.textContent = said;
    clearTimeout(back);
    back = window.setTimeout(() => (button.textContent = 'Copy'), 2000);
  });
  install.append(button);
}
