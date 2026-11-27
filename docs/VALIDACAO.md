# Validação da primeira versão 3D

## Verificações reproduzíveis

```sh
npm ci
npm test
npm run build
```

Os quatro testes matemáticos verificam os pares A → D, X → A e Z → C na chave 3, a reversibilidade de todas as 676 combinações de chave/letra, o retorno após voltas completas e o alinhamento angular entre a letra externa e a cifrada. O build inclui verificação de TypeScript. O GitHub Actions executa testes e build.

## Revisão no navegador

Executada em 27/11/2026, com renderização WebGL disponível:

- Revisão visual do objeto em desktop e em viewport móvel de 390 × 844: letras, espessura, cores, seta e pares alinhados. A chave 3 alinha visualmente D interno com A externo.
- Seleção das letras A, X e Z na chave 3 confirmou D, A e C nos controles textuais.
- Vinte e seis cliques em “Próxima letra” retornaram à chave 0; voltar de 0 chegou a 25. Setas do teclado compartilham o estado.
- Na versão inicial, arraste e modos separados controlavam a interação. A revisão abaixo substitui esse comportamento.
- Layout móvel sem rolagem horizontal e com contexto de movimento reduzido. Não há animações automáticas nem loop contínuo de renderização.
- Contexto com criação de WebGL bloqueada exibiu a fotografia e continuou produzindo A → D na chave 3 pelos controles HTML.

A emulação de toque não substitui a avaliação em celulares físicos e projetores da atividade. A legibilidade e a dinâmica pedagógica devem ser revisadas com os participantes antes de acrescentar entrada de mensagens. O build informa o tamanho do módulo 3D (aproximadamente 140 kB comprimido) e emite o aviso padrão de chunk acima de 500 kB sem compressão.

## Revisão do layout e dos comandos

Também validada em 27/11/2026:

- Header único, cenário amplo, painel flutuante à direita e instruções fixas recolhíveis. Revisão visual em 1440 × 900 e 390 × 844; no celular o painel fica abaixo do disco.
- Um evento de scroll de mouse avança uma posição. A captura do canvas após o scroll é idêntica à captura ao selecionar a mesma chave pelo painel, confirmando que não houve mudança de câmera ou zoom.
- O arraste com botão esquerdo muda a câmera e preserva a chave, sem seletor de modos.
- Restaurar visão recupera a captura original do disco mantendo a chave. O botão de aproximação muda a imagem sem alterar a chave.
- A janela “Como usar” expande e recolhe. Os controles de zoom permanecem no canto superior esquerdo.

## Seleção da letra cifrada

O painel agora recebe a letra cifrada e mostra a original, calculada com o deslocamento inverso. No navegador, a chave 3 confirmou D → A, A → X e C → Z. Ao alterar a chave de 3 para 4 mantendo D selecionado, a original passou de A para Z. O destaque da cena usa a posição da original para alinhar o par correto.

O trecho “Cifrada · anel interno” foi removido. A disposição foi conferida em desktop de 1440 pixels e telas estreitas de 390 e 320 pixels: painel à direita em desktop e na parte inferior em celular, sem cobrir a área do disco e sem rolagem horizontal.

## Preparação do deploy Cloudflare

Em 27/11/2026, o Wrangler 4.169.0 foi instalado com versão exata e lockfile atualizado. Foram adicionados `wrangler.jsonc` para servir `dist/`, `.wrangler/` ao `.gitignore` e validação por dry-run no GitHub Actions.

Testes e build passaram. `npx wrangler deploy --dry-run --outdir .wrangler/dry-run` concluiu com sucesso, reconhecendo seis arquivos estáticos. Nenhum site foi publicado por esse comando.

`npx wrangler whoami` confirmou ausência de autenticação local. A conexão do repositório no Workers Builds, configuração das variáveis e execução do primeiro deploy permanecem no painel da conta Cloudflare, conforme o README. Não foram criadas credenciais nem configurado um domínio.
