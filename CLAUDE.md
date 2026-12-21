# Regras de trabalho neste repositório

## Economia de tokens
- Faça o trabalho direto, sem subagentes, quando for pequeno (menos de ~10 chamadas de ferramenta) ou depender do contexto da conversa.
- Delegue só buscas amplas ou leituras grandes cujo resultado bruto não precisa ser visto:
  - busca/leitura de arquivos → agente `explorador` (Haiku, só leitura; `.claude/agents/explorador.md`);
  - páginas web → `web-fetch`;
  - código em vários arquivos → agente `implementador` (Sonnet; `.claude/agents/implementador.md`).
- Os agentes já têm modelo, ferramentas e formato de retorno fixos no próprio arquivo: não repita essas regras no brief.
- A verificação final de algo importante fica com o agente principal.
- Brief curto ao subagente: objetivo, caminhos de arquivo (não conteúdo), limites, formato e tamanho máximo do retorno (até ~300 palavras).
- Não releia arquivos recém-editados; use Grep e leitura por trecho; filtre saídas com `tail`/`grep`.

## Testes
- NÃO tirar prints/screenshots para conferir a interface: a Emílly analisa ela mesma.
- Conferir só com `npm run build` (e, se preciso, um teste sem imagem que verifique erros no console).
- Para ela ver: deixar `npx vite --port 5173 --host` rodando e passar o link do preview da Vercel do branch `Front` (sai no status do commit no GitHub depois do push).

## Git
- Trabalhar no branch `Front`. Subir para `master` só quando ela pedir na mensagem.
- Commits como EmillySatiro (mesmo e-mail dos commits anteriores), sem atribuição ao Claude.
- Nunca salvar vídeos no repositório.

## Design
- Seções do portfólio usam só as fontes do site: Anton, Inter e Archivo. Os mini-sites da Vitrine (`src/vitrine/<projeto>/`) podem usar as fontes da referência deles.
- Não usar fotos reais dela; o avatar em pixel art pode.
