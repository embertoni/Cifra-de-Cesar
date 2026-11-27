# Validação da primeira versão 3D

## Verificações reproduzíveis

```sh
npm ci
npm test
npm run build
```

Os quatro testes matemáticos verificam os pares A → D, X → A e Z → C na chave 3, a reversibilidade de todas as 676 combinações de chave/letra, o retorno após voltas completas, o encaixe do arraste e o alinhamento angular entre a letra externa e a cifrada. O build inclui verificação de TypeScript. O GitHub Actions executa testes e build.

## Revisão no navegador

Executada em 27/11/2026, com renderização WebGL disponível:

- Revisão visual do objeto em desktop e em viewport móvel de 390 × 844: letras, espessura, cores, seta e pares alinhados. A chave 3 alinha visualmente D interno com A externo.
- Seleção das letras A, X e Z na chave 3 confirmou D, A e C nos controles textuais.
- Vinte e seis cliques em “Próxima letra” retornaram à chave 0; voltar de 0 chegou a 25. Setas do teclado compartilham o estado.
- Arraste real por mouse e eventos de toque em contexto móvel mudaram a chave. O modo de inspeção alterou a câmera sem mudar a chave; restaurar a visão preservou a chave.
- Layout móvel sem rolagem horizontal e com contexto de movimento reduzido. Não há animações automáticas nem loop contínuo de renderização.
- Contexto com criação de WebGL bloqueada exibiu a fotografia e continuou produzindo A → D na chave 3 pelos controles HTML.

A emulação de toque não substitui a avaliação em celulares físicos e projetores da atividade. A legibilidade e a dinâmica pedagógica devem ser revisadas com os participantes antes de acrescentar entrada de mensagens. O build informa o tamanho do módulo 3D (aproximadamente 140 kB comprimido) e emite o aviso padrão de chunk acima de 500 kB sem compressão.
