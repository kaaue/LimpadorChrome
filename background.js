chrome.runtime.onStartup.addListener(() => {
  // Busca as preferências salvas pelo usuário
  chrome.storage.local.get(['clearHistory', 'clearDownloads', 'clearCookies'], (result) => {
    
    // Objeto que define os tipos de dados a serem removidos
    const dataToRemove = {};

    if (result.clearHistory) dataToRemove.history = true;
    if (result.clearDownloads) dataToRemove.downloads = true;
    if (result.clearCookies) dataToRemove.cookies = true;

    // Se houver pelo menos uma opção marcada, executa a limpeza
    if (Object.keys(dataToRemove).length > 0) {
      
      // { "since": 0 } significa limpar desde o início dos tempos
      chrome.browsingData.remove({ "since": 0 }, dataToRemove, () => {
        console.log("Dados de navegação limpos com sucesso no startup.");
      });
    }
  });
});