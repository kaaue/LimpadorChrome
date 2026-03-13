document.addEventListener('DOMContentLoaded', () => {
  const historyCb = document.getElementById('history');
  const downloadsCb = document.getElementById('downloads');
  const cookiesCb = document.getElementById('cookies');
  const saveBtn = document.getElementById('saveBtn');
  const statusText = document.getElementById('status');

  // Carrega as opções salvas no storage local do Chrome
  chrome.storage.local.get(['clearHistory', 'clearDownloads', 'clearCookies'], (result) => {
    historyCb.checked = result.clearHistory || false;
    downloadsCb.checked = result.clearDownloads || false;
    cookiesCb.checked = result.clearCookies || false;
  });

  // Salva as opções ao clicar no botão
  saveBtn.addEventListener('click', () => {
    chrome.storage.local.set({
      clearHistory: historyCb.checked,
      clearDownloads: downloadsCb.checked,
      clearCookies: cookiesCb.checked
    }, () => {
      statusText.textContent = 'Salvo!';
      setTimeout(() => { statusText.textContent = ''; }, 2000);
    });
  });
});