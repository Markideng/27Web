/**
 * Formulário de contato do markideng.com → Google Sheets.
 *
 * Como publicar (uma vez):
 * 1. Crie uma planilha no Google Sheets chamada "Contatos markideng".
 * 2. Na planilha: Extensões → Apps Script. Apague o que estiver lá e cole este arquivo.
 * 3. Implantar → Nova implantação → tipo "App da Web".
 *    Executar como: Eu. Quem pode acessar: Qualquer pessoa.
 * 4. Copie a URL que termina em /exec.
 * 5. No site, em src/data/site.ts, cole a URL em CONTACT_ENDPOINT e publique.
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Data', 'Nome', 'E-mail', 'Organização', 'Motivo', 'Mensagem', 'Idioma', 'Página']);
  }
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { d = {}; }
  sheet.appendRow([
    new Date(), d.name || '', d.email || '', d.org || '', d.reason || '',
    d.message || '', d.lang || '', d.page || '',
  ]);
  return ContentService.createTextOutput('ok');
}
