const toast = document.querySelector('#toast');
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200);
}
document.querySelector('#share').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(location.href.split('#')[0]); notify('Ссылка скопирована'); }
  catch { notify('Скопируйте адрес страницы из адресной строки'); }
});
const platform = navigator.userAgentData?.platform || navigator.platform || '';
const recommended = /Mac/i.test(platform) ? 'macos-card' : /Win/i.test(platform) ? 'windows-card' : null;
if (recommended) document.getElementById(recommended).classList.add('recommended');
