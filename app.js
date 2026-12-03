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

// Release links update from published metadata; static links remain a fallback.
async function refreshLauncherDownloads(){
 try{
  const response=await fetch('https://raw.githubusercontent.com/Igorekmakarek/catarena-downloads/main/launcher.json?t='+Date.now(),{cache:'no-store'});if(!response.ok)return;const release=await response.json();
  const platforms={windows:'windows-x64',macos:/Intel/i.test(navigator.userAgent)?'macos-x64':'macos-arm64'};
  for(const link of document.querySelectorAll('.download-link')){
   const item=release.platforms?.[platforms[link.dataset.platform]];if(!item)continue;const url=new URL(item.url);if(url.protocol!=='https:'||url.host!=='github.com'||!url.pathname.startsWith('/Igorekmakarek/catarena-downloads/releases/download/'))continue;
   link.href=url.href;const detail=link.closest('article')?.querySelector('.architecture');if(detail)detail.textContent=(link.dataset.platform==='windows'?'Windows 64-bit':'Apple Silicon и Intel')+' · '+Math.ceil(item.bytes/1048576)+' МБ';
  }
 }catch{ /* Keep last published direct download links. */ }
}
refreshLauncherDownloads();
