# Cifra de César

Recurso educativo em desenvolvimento para acompanhar uma atividade de **cifra de César** do projeto de extensão **Números Primos e Criptografia**, na **UNIFESP**.

A página disponibiliza um único objeto 3D interativo inspirado no disco físico da imagem de referência.

## Estado atual

Primeira versão 3D implementada com Vite, TypeScript e Three.js. O disco é reconstruído por código, com espessura, eixo, letras e seta nas cores da fotografia. O alfabeto externo é fixo; o interno gira com encaixe em 26 posições. A aplicação roda inteiramente no navegador, sem contas ou banco de dados. Hospedagem ainda não configurada.

## Usar o disco

- Em **Girar disco**, arraste a parte interna com mouse ou um dedo. O giro altera a chave em passos de uma letra. Com foco no disco, use as setas esquerda/direita ou `Home` para zerar.
- Os botões **Letra anterior**, **Próxima letra** e **Zerar deslocamento**, além do seletor de chave, controlam o mesmo estado. Após 25, o próximo passo retorna a 0.
- Em **Inspecionar 3D**, arraste para movimentar a câmera. Use a roda do mouse, dois dedos ou os botões de zoom para aproximar e afastar. A câmera tem limites e não altera a chave.
- **Restaurar visão** reposiciona a câmera sem zerar a chave. **Zerar deslocamento** não altera a câmera.
- Escolha uma **Letra original** para destacar seu par no disco e ler a correspondência fora do canvas. Com chave 3, A corresponde a D, X a A e Z a C.
- Sem WebGL, a fotografia substitui a cena e os controles de correspondência continuam funcionando. Não há rotação automática ou animação contínua.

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

O build gera `dist/`. A base relativa configurada permite futura hospedagem em subdiretórios, como no GitHub Pages. Hospedagem e domínio ainda não foram configurados.

## Organização

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Estrutura e conteúdo da página inicial |
| `src/main.ts` | Estado da atividade e integração dos controles HTML com a cena |
| `src/cipher/caesar.ts` | Alfabeto, deslocamento e convenção de rotação |
| `src/scene/disc.ts` | Geometria e texturas dos discos |
| `src/scene/viewer.ts` | Câmera, giro por arraste, zoom e recuperação sem WebGL |
| `src/style.css` | Estilos responsivos |
| `tests/cipher.test.mjs` | Convenção matemática, ciclos e alinhamento angular |
| `cifra-de-cesar.jpeg` | Referência visual original, preservada |
| `docs/PROPOSTA.md` | Arquitetura sugerida, interação e etapas futuras |

## Próxima etapa

Validar o recurso com os participantes e decidir se haverá entrada de mensagens e conferência de respostas. Veja a [proposta e seu estado de implementação](docs/PROPOSTA.md) e o [registro de validação](docs/VALIDACAO.md).

Projeto relacionado: [Guerra dos Primos](https://github.com/embertoni/Guerra-dos-Primos).

## Licença

Licença ainda não definida. A visibilidade pública não concede, por si só, uma licença de reutilização do código ou da fotografia. A escolha da licença fica para uma próxima decisão do responsável.
