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
 *
 * Para trocar este código depois, sem mudar a URL: Implantar → Gerenciar implantações →
 * lápis na implantação existente → Versão: "Nova versão" → Implantar.
 * (Uma "Nova implantação" cria outra URL e o site deixa de enviar.)
 *
 * Defesas deste script (a URL /exec é pública, qualquer um pode enviar dados a ela):
 * - Fórmulas: texto que começa com = + - @ vira texto simples (ninguém injeta fórmula na planilha).
 * - Tamanho: cada campo tem limite; a planilha para de receber em MAX_LINHAS.
 * - Consentimento e e-mail válidos são obrigatórios.
 * - Campo-isca "website" (invisível no site): robôs preenchem, pessoas não. Se vier preenchido, descarta.
 * - Fila única (LockService) e uma mensagem por e-mail a cada 60 s.
 */

var MAX_LINHAS = 5000;
var LIMITES = { name: 100, email: 150, org: 150, reason: 80, message: 2000, lang: 8, page: 100 };
var CABECALHO = ['Data', 'Nome', 'E-mail', 'Organização', 'Motivo', 'Mensagem', 'Idioma', 'Página'];

/** Limpa o texto e impede que a planilha o trate como fórmula. */
function safe(valor, max) {
  var s = String(valor == null ? '' : valor)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '') // caracteres de controle (mantém \t e \n)
    .trim()
    .slice(0, max);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function resposta(texto) {
  return ContentService.createTextOutput(texto);
}

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return resposta('invalid'); }
  if (!d || typeof d !== 'object') return resposta('invalid');

  // Campo-isca: robôs preenchem. Responde "ok" para não dar pista.
  if (d.website) return resposta('ok');

  var nome = safe(d.name, LIMITES.name);
  var email = String(d.email == null ? '' : d.email).trim().slice(0, LIMITES.email);
  var mensagem = safe(d.message, LIMITES.message);
  // O e-mail não pode começar por = + - @ ' (início de fórmula); "+" e "-" no meio são normais.
  var emailValido = /^[^\s@=+\-'][^\s@]{0,63}@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (d.consent !== 'on' || !nome || !mensagem || !emailValido) return resposta('invalid');

  // Uma mensagem por e-mail a cada 60 s.
  var cache = CacheService.getScriptCache();
  var chave = 'c_' + Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, email.toLowerCase())
  );
  if (cache.get(chave)) return resposta('ok');

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return resposta('busy');
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(CABECALHO);
    if (sheet.getLastRow() >= MAX_LINHAS) return resposta('full');
    sheet.appendRow([
      new Date(), nome, email, safe(d.org, LIMITES.org), safe(d.reason, LIMITES.reason),
      mensagem, safe(d.lang, LIMITES.lang), safe(d.page, LIMITES.page),
    ]);
    cache.put(chave, '1', 60);
  } finally {
    lock.releaseLock();
  }
  return resposta('ok');
}
