# Patas pelo Brasil

Projeto pessoal de portfólio de Michaela Galbiati: experiência conceitual para organizar uma viagem com pets. A modernização mantém React e os temas do blog original — destinos, custos e preparação — e os expande em uma aplicação multipágina com itinerários e simulação.

Os cenários, itinerários e valores iniciais são fictícios, não preços ou ofertas reais. O site não confirma regras de viagem, hospedagem ou transporte, não fornece orientação veterinária e não realiza reservas.

## Páginas

As rotas por hash funcionam em hospedagem estática sem configuração de redirecionamento de servidor. Cada página possui título, navegação, conteúdo próprio e acesso direto:

- `/#/` — início e resumo do planejamento da sessão.
- `/#/roteiros` — catálogo de três cenários, com seleção e lista de comparação.
- `/#/roteiros/serra`, `/#/roteiros/litoral`, `/#/roteiros/interior` — detalhes e itinerários dia a dia fictícios.
- `/#/comparar` — comparar duração, estilo e componentes do orçamento ilustrativo.
- `/#/orcamento` — orçamento editável: noites, hospedagem por noite, despesas por dia e transporte; validação de entradas.
- `/#/checklist` — preparação, progresso e reinício.
- `/#/sobre` — apresentação do projeto e escopo.
- Caminhos desconhecidos apresentam uma página de recuperação com links para voltar.

A seleção, o orçamento, as marcações e a lista de comparação são compartilhados entre as páginas em estado React. Voltar/avançar no navegador funciona; recarregar inicia uma nova sessão. Nenhum dado é persistido, enviado ou coletado.

## Executar e testar

```bash
npm ci
npm start
npm test -- --watchAll=false --runInBand
npm run build
```

Abra http://localhost:3000. Os testes exercitam rotas, detalhes, comparação, orçamento, checklist, navegação, foco e escopo.

A pasta `build/` contém a versão pública. **Use sempre `npm run build`**, pois o script pós-build exclui as cópias de mídias históricas da pasta pública. A versão não carrega imagens externas, vídeos, áudio, fontes ou componentes históricos. O código e mídias originais continuam preservados no Git.

Para publicar, use o comando de build `npm run build` e o diretório `build/`. Não há API, variáveis de ambiente obrigatórias, back-end ou integração de reservas.

## Escopo

Protótipo demonstrativo, não um serviço comercial. Os conteúdos históricos não fazem parte desta versão.
