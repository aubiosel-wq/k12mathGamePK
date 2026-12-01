for (const block of document.querySelectorAll('pre > code')) {
  const wrapper = document.createElement('div');
  wrapper.className = 'copy-area';
  const button = document.createElement('button');
  button.className = 'button check-button';
  button.type = 'button';
  const isPrompt = block.classList.contains('language-text');
  const english = isPrompt && Boolean(block.closest('.prompt-library'));
  button.textContent = english ? 'Copy prompt' : isPrompt ? '复制英文提示词' : '复制代码';
  if (english) {
    const heading = block.parentElement.previousElementSibling;
    const number = heading?.id.match(/^agent-(\d+)$/)?.[1];
    if (number) button.setAttribute('aria-label', `Copy Agent ${number} prompt`);
  }
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  wrapper.append(button, status);
  block.parentElement.before(wrapper);
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(block.textContent);
      status.textContent = english ? 'Copied' : '已复制';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(block);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = english ? 'Prompt selected. Use your copy shortcut.' : '已选中文本，可以手动复制。';
    }
  });
}
