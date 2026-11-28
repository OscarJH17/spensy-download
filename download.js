const storeUrl = document.querySelector('#copy-url');
const copyButton = document.querySelector('#copy-link');
const copyStatus = document.querySelector('#copy-status');

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(storeUrl.value);
    copyStatus.textContent = 'Link copied. Paste it into your browser.';
  } catch {
    storeUrl.focus();
    storeUrl.select();
    copyStatus.textContent = 'Select Copy, then paste the link into your browser.';
  }
});
