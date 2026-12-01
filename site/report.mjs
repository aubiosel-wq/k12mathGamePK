for (const block of document.querySelectorAll('pre > code')) {
  const wrapper = document.createElement('div');
  wrapper.className = 'copy-area';
  const button = document.createElement('button');
  button.className = 'button check-button';
  button.type = 'button';
  const isPrompt = block.classList.contains('language-text');
  button.textContent = isPrompt ? '复制英文提示词' : '复制代码';
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  wrapper.append(button, status);
  block.parentElement.before(wrapper);
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(block.textContent);
      status.textContent = '已复制';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(block);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = '已选中文本，可以手动复制。';
    }
  });
}
