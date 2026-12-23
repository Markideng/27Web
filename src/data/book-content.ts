// Textos do livro usados no site. Fonte PT: manuscrito K17 (Glossário, Sumário,
// "O que levar deste livro", "Sobre o autor"). Os títulos em inglês dos capítulos
// devem ser conferidos com a edição em inglês e colados aqui.
import type { Lang } from './site';

export const VOCAB: Record<Lang, { term: string; def: string; ch: string }[]> = {
  pt: [
    { term: 'Valia', ch: 'Cap. 7', def: 'A referência de Valor declarada por escrito antes de medir: para quem vale e em qual prazo. É o combinado em contrato ou meta ou, na falta deles, o estado atual. É o ponto zero da régua.' },
    { term: 'Euvalia', ch: 'Cap. 7', def: 'O efeito concreto acima da Valia e fora da tolerância: ganho real, verificado depois da ação. Promessa não é Euvalia, nem excesso que ninguém usa.' },
    { term: 'Disvalia', ch: 'Cap. 7', def: 'O Valor com sinal negativo: o resultado que cai abaixo da Valia ou contraria os valores declarados — mesmo que tenha melhorado em relação ao passado.' },
    { term: 'Matriz Valia', ch: 'Cap. 16', def: 'A folha em que se pondera, por escrito, o que tem naturezas diferentes: uma coluna por esfera, o que se quer de +5 a +1, a Disvalia de −1 a −4 e o limite na linha −5. Assinada e datada antes do resultado.' },
    { term: 'Índice Valia', ch: 'Cap. 17', def: 'A raiz cúbica do produto das três fases do Método Valia: um número entre 0 e 2, em que 1 é a referência. Lê-se sempre depois dos três números que o formam.' },
    { term: 'Método Valia', ch: 'Parte V', def: 'O processo proposto no livro, em três fases — mercado, dentro da empresa e função. Mais um método do que uma fórmula.' },
  ],
  en: [
    { term: 'Valia', ch: 'Ch. 7', def: 'The reference of Value declared in writing before you measure: for whom it holds and by when. It is what was agreed in a contract or target or, failing that, the current state. It is the zero of the yardstick.' },
    { term: 'Euvalia', ch: 'Ch. 7', def: 'The concrete effect above Valia and outside the tolerance: a real gain, verified after the action. A promise is not Euvalia, and neither is excess nobody uses.' },
    { term: 'Disvalia', ch: 'Ch. 7', def: 'Value with a negative sign: the result that falls below Valia or goes against the declared values — even when it improved on the past.' },
    { term: 'Valia Matrix', ch: 'Ch. 16', def: 'The sheet where things of different natures are weighed in writing: one column per sphere, what you want from +5 to +1, the Disvalia from −1 to −4 and the limit on row −5. Signed and dated before the result.' },
    { term: 'Valia Index', ch: 'Ch. 17', def: 'The cube root of the product of the three phases of the Valia Method: a number between 0 and 2, where 1 is the reference. Always read after the three numbers that make it.' },
    { term: 'Valia Method', ch: 'Part V', def: 'The process the book proposes, in three phases — market, inside the company, and function. More a method than a formula.' },
  ],
};

export const CONTENTS: Record<Lang, { part: string; chapters: string[] }[]> = {
  pt: [
    { part: 'Prólogo — O mural', chapters: [] },
    { part: 'Parte I — O problema', chapters: ['A palavra maior que qualquer slide', 'Quando a soma das partes é menor que o todo'] },
    { part: 'Parte II — De onde vem o Valor', chapters: ['A volta da concha ao token', 'O Valor sem etiqueta', 'O preço é um valor, não o Valor', 'Teste da retirada'] },
    { part: 'Parte III — O espectro: Valia, Euvalia, Disvalia', chapters: ['A régua: acima, no ponto, abaixo', 'Quem declara a referência', 'O sistema trabalhando para o sistema', 'A experiência mede primeiro o negativo', 'A Via Negativa'] },
    { part: 'Parte IV — As ferramentas que existem', chapters: ['O valor de uma ferramenta está no uso', 'A matriz furada', 'A boa intenção não garante Valor'] },
    { part: 'Parte V — A proposta', chapters: ['Conflitos: tipos, partes, prazos, consequências', 'A Matriz Valia: o simples complexo', 'O Índice Valia: sem GPS, use o Sol', 'Nem todo problema é prego'] },
    { part: 'Parte VI — O futuro do Valor', chapters: ['Inteligência obediente', 'Ninguém apertou o botão', 'O trabalho, a escassez e a porta de entrada'] },
    { part: 'Epílogo — O mural, seis meses depois', chapters: [] },
  ],
  // RASCUNHO: conferir com os títulos da edição em inglês.
  en: [
    { part: 'Prologue — The mural', chapters: [] },
    { part: 'Part I — The problem', chapters: ['A word bigger than any slide', 'When the sum of the parts is less than the whole'] },
    { part: 'Part II — Where Value comes from', chapters: ['From the shell to the token and back', 'Value without a price tag', 'Price is a value, not the Value', 'The removal test'] },
    { part: 'Part III — The spectrum: Valia, Euvalia, Disvalia', chapters: ['The yardstick: above, on the mark, below', 'Who declares the reference', 'The system working for the system', 'Experience measures the negative first', 'The Via Negativa'] },
    { part: 'Part IV — The tools that exist', chapters: ['A tool’s value is in its use', 'The leaky matrix', 'Good intentions don’t guarantee Value'] },
    { part: 'Part V — The proposal', chapters: ['Conflicts: types, parties, deadlines, consequences', 'The Valia Matrix: simple and complex', 'The Valia Index: no GPS, use the Sun', 'Not every problem is a nail'] },
    { part: 'Part VI — The future of Value', chapters: ['Obedient intelligence', 'Nobody pressed the button', 'Work, scarcity and the entry door'] },
    { part: 'Epilogue — The mural, six months later', chapters: [] },
  ],
};

/** "O que levar deste livro" (página depois do Cap. 18), resumido. */
export const TAKEAWAY: Record<Lang, { title: string; text: string }[]> = {
  pt: [
    { title: 'Antes: um filtro', text: 'Veja se a decisão cabe numa das doze condições do Capítulo 18. Se couber, guarde a Matriz e o Índice. A referência e o −5 continuam valendo.' },
    { title: '1. Declarar', text: 'Escreva contra o que vai medir — a Valia — e o que não pode acontecer — o −5. Com nome e data, antes de medir.' },
    { title: '2. Ponderar', text: 'Ponha o que importa na Matriz Valia, do +5 ao −5, com a Disvalia de cada desejo na mesma coluna. Assine e date antes do resultado.' },
    { title: '3. Ler', text: 'Se a pergunta for “vale a pena investir?”, ponha as três fases em linha antes de olhar o Índice. Fase abaixo de 1: alguém, com nome, diz se aceita a perda.' },
    { title: 'Depois', text: 'Mantenha a decisão corrigível: premissas à vista, sinais acompanhados, data para rever.' },
  ],
  en: [
    { title: 'First: a filter', text: 'Check whether the decision fits one of the twelve conditions in Chapter 18. If it does, put the Matrix and the Index away. The reference and the −5 still apply.' },
    { title: '1. Declare', text: 'Write what you will measure against — Valia — and what must not happen — the −5. With a name and a date, before you measure.' },
    { title: '2. Weigh', text: 'Put what matters on the Valia Matrix, from +5 to −5, with the Disvalia of each wish in the same column. Sign and date it before the result.' },
    { title: '3. Read', text: 'If the question is “is it worth investing?”, line up the three phases before you look at the Index. A phase below 1: someone, by name, says whether they accept the loss.' },
    { title: 'Afterwards', text: 'Keep the decision correctable: assumptions in sight, signals tracked, a date to review.' },
  ],
};

export const ABOUT: Record<Lang, string[]> = {
  pt: [
    '**Marki Deng Schatzmann** é o nome de publicação de um profissional brasileiro com mais de trinta anos de indústria, entre qualidade, engenharia de produto e de processo, marketing e consultoria. Atuou como consultor em mais de cinquenta empresas, no Brasil e nos Estados Unidos.',
    'O Schatzmann veio da bisavó. Com ele, o autor não herdou fortuna nenhuma, só a pergunta que deu origem a este livro: o que é, de fato, Valor?',
    'Este é o primeiro livro do autor. Ele levou mais tempo do que deveria porque, na matriz de prioridades do próprio autor, correr esteve acima de escrever durante boa parte do período — o que está documentado no Capítulo 16 e é, de longe, o exemplo mais honesto do livro.',
  ],
  en: [
    '**Marki Deng Schatzmann** is the pen name of a Brazilian professional with more than thirty years in industry, across quality, product and process engineering, marketing and consulting. He has worked as a consultant for more than fifty companies, in Brazil and the United States.',
    'The Schatzmann came from his great-grandmother. With it he inherited no fortune at all, only the question that started this book: what, in fact, is Value?',
    'This is his first book. It took longer than it should have because, on the author’s own priority matrix, running ranked above writing for much of the time — which is documented in Chapter 16 and is, by far, the most honest example in the book.',
  ],
};
