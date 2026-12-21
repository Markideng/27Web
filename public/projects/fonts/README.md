# Fontes das ferramentas

As ferramentas em `public/projects/` usam as fontes desta pasta (`fonts.css`), em vez de carregá-las do Google Fonts.
Assim a página não envia o endereço IP de quem visita a um terceiro, e a política de segurança (CSP) pode bloquear qualquer
endereço de fora.

| Fonte | Usada em | Origem | Licença |
|---|---|---|---|
| Inter (variável, latin + latin-ext) | Miragi Flow, Valia Board | `@fontsource-variable/inter` | SIL OFL 1.1 (`OFL-Inter.txt`) |
| Anton (latin + latin-ext) | Valia Board | `@fontsource/anton` | SIL OFL 1.1 (`OFL-Anton.txt`) |
| Fraunces (variável com eixo opsz) | Fases da Lua | `@fontsource-variable/fraunces` | SIL OFL 1.1 (`OFL-Fraunces.txt`) |
| IBM Plex Sans 400/500/600 e Mono 400/500 | Fases da Lua | `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono` | SIL OFL 1.1 (`OFL-IBM-Plex-*.txt`) |
| Twemoji Country Flags | Fases da Lua (bandeiras) | `country-flag-emoji-polyfill` 0.1.10 | Código MIT; arte das bandeiras: Twemoji, CC BY 4.0 (`LICENSE-Twemoji-Country-Flags.md`) |

Crédito exigido pela CC BY 4.0: bandeiras © Twemoji (https://github.com/twitter/twemoji), CC BY 4.0. O crédito também aparece
no rodapé da página das Fases da Lua.

Por que Twemoji e não Noto Color Emoji: a versão do Noto no `@fontsource` usa o formato SVG-em-OpenType, que o Chrome não desenha
(as bandeiras ficam em branco). O Twemoji Country Flags é COLR e funciona no Chrome, Edge, Firefox e Safari. Ele só cobre bandeiras;
os outros emojis vêm do emoji do sistema de quem visita.

Só latin e latin-ext estão aqui (português, inglês e espanhol). Para outro alfabeto, copie o arquivo correspondente do pacote
`@fontsource` e acrescente o `@font-face` em `fonts.css`.
