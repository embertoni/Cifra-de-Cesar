# Cifra de César

Recurso educativo em desenvolvimento para acompanhar uma atividade de **cifra de César** do projeto de extensão **Números Primos e Criptografia**, na **UNIFESP**.

A página disponibiliza um único objeto 3D interativo inspirado no disco físico da imagem de referência.

## Estado atual

Primeira versão 3D implementada com Vite, TypeScript e Three.js. O disco é reconstruído por código, com espessura, eixo, letras e seta nas cores da fotografia. O alfabeto externo é fixo; o interno gira com encaixe em 26 posições. A aplicação roda inteiramente no navegador, sem contas ou banco de dados. O repositório está preparado para Cloudflare Workers Static Assets; a conexão com a conta e o primeiro deploy devem ser confirmados no painel.

## Usar o disco

- Arraste com o botão esquerdo do mouse ou um dedo para inspecionar o objeto. Não há modos de interação.
- Use o scroll sobre o cenário para girar o disco interno em passos de uma letra. O scroll não altera o zoom. Com foco no disco, use as setas esquerda/direita ou `Home` para zerar.
- O painel **Explore o deslocamento** flutua à direita, fora da área do disco. No celular, fica na parte inferior. Os botões **−1**, **+1**, **Zerar** e o seletor controlam a mesma chave. Após 25, o próximo passo retorna a 0.
- Os botões de zoom e **Restaurar visão** ficam no canto superior esquerdo. Restaurar reposiciona a câmera sem zerar a chave. Zerar não altera a câmera.
- Escolha uma **Letra cifrada** para destacar seu par no disco e descobrir a original. Com chave 3, D revela A, A revela X e C revela Z. Ao mudar a chave, a letra cifrada selecionada permanece e a original é recalculada.
- Sem WebGL, a fotografia substitui a cena e os controles de correspondência continuam funcionando. Não há rotação automática ou animação contínua.
- A janela fixa **Como usar** reúne as instruções e pode ser expandida ou recolhida.

A versão atual explora letras individuais. Entrada de mensagens e conferência de respostas ficam para uma etapa posterior, após definir seu papel na atividade presencial.

![Disco físico de cifra de César](cifra-de-cesar.jpeg)

## Executar localmente

Requisitos: Node.js 24 ou superior e npm. As versões resolvidas estão no `package-lock.json`.

```sh
npm ci
npm run dev
```

Abra o endereço informado pelo Vite, normalmente http://127.0.0.1:5173. Para encerrar, use `Ctrl+C`.

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

O build gera `dist/`. A base relativa configurada permite também servir em subdiretórios.

## Deploy na Cloudflare

`wrangler.jsonc` publica somente `dist/` como Static Assets do Worker `cifra-de-cesar`. O Wrangler tem versão exata no `package.json` e no lockfile. Não é necessário servidor Node em produção nem um script de Worker: o 3D é executado no navegador. Como não há rotas internas, não é configurado fallback de SPA.

Validação local sem publicar:

```sh
npm ci
npm test
npm run build
npx wrangler deploy --dry-run --outdir .wrangler/dry-run
```

### Configurar a integração com GitHub

Na mesma conta Cloudflare usada pelo Guerra dos Primos, crie um novo Worker em **Workers & Pages**, escolhendo a integração com GitHub. Caso o repositório não apareça, autorize o acesso a `embertoni/Cifra-de-Cesar` na instalação GitHub da Cloudflare.

| Campo | Valor |
| --- | --- |
| Repositório | `embertoni/Cifra-de-Cesar` |
| Branch de produção | `main` |
| Diretório raiz | Raiz do repositório |
| Nome do Worker | `cifra-de-cesar` |
| Build command | `npm ci && npm test && npm run build` |
| Deploy command | `npx wrangler deploy` |
| Variável de build | `NODE_VERSION=24` |
| Variável de build | `SKIP_DEPENDENCY_INSTALL=true` |

As variáveis evitam divergência de Node e instalação duplicada das dependências. Salve e execute o primeiro deploy. A integração deve passar a publicar os próximos pushes de `main`. Confira na URL `workers.dev` retornada pela Cloudflare se o disco carrega, o scroll gira o anel e os controles funcionam no celular. Um domínio próprio é opcional e pode ser adicionado depois.

O GitHub Actions verifica testes, build e o dry-run de empacotamento, sem publicar. A publicação automática é responsabilidade do Workers Builds, após a conexão acima. O dry-run não exige token de produção; a autenticação do deploy pela integração é configurada no painel da Cloudflare. Não é necessário cadastrar um token da Cloudflare no GitHub Actions para esse fluxo.

Alternativa de publicação manual pela CLI, com autenticação na conta correta:

```sh
npx wrangler login
npx wrangler deploy
```

Referências: [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) e [Static Assets](https://developers.cloudflare.com/workers/static-assets/).

## Organização

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Estrutura e conteúdo da página inicial |
| `src/main.ts` | Estado da atividade e integração dos controles HTML com a cena |
| `src/cipher/caesar.ts` | Alfabeto, deslocamento e convenção de rotação |
| `src/scene/disc.ts` | Geometria e texturas dos discos |
| `src/scene/viewer.ts` | Câmera por arraste, giro por scroll, zoom e recuperação sem WebGL |
| `src/style.css` | Estilos responsivos |
| `tests/cipher.test.mjs` | Convenção matemática, ciclos e alinhamento angular |
| `cifra-de-cesar.jpeg` | Referência visual original, preservada |
| `docs/PROPOSTA.md` | Arquitetura sugerida, interação e etapas futuras |
| `wrangler.jsonc` | Configuração de publicação dos arquivos estáticos |

## Próxima etapa

Validar o recurso com os participantes e decidir se haverá entrada de mensagens e conferência de respostas. Veja a [proposta e seu estado de implementação](docs/PROPOSTA.md) e o [registro de validação](docs/VALIDACAO.md).

Projeto relacionado: [Guerra dos Primos](https://github.com/embertoni/Guerra-dos-Primos).

## Licença

Licença ainda não definida. A visibilidade pública não concede, por si só, uma licença de reutilização do código ou da fotografia. A escolha da licença fica para uma próxima decisão do responsável.
