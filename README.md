# Cifra de César

Recurso educativo em desenvolvimento para acompanhar uma atividade de **cifra de César** do projeto de extensão **Números Primos e Criptografia**, na **UNIFESP**.

A proposta é disponibilizar uma página com um único objeto 3D interativo inspirado no disco físico da imagem de referência.

## Estado atual

Base inicial com Vite e TypeScript, página responsiva de apresentação e fotografia de referência. **Ainda não há modelo 3D, rotação ou cifragem implementados.** Não houve publicação do site; o repositório público é o ponto de partida do desenvolvimento.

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
npm run build
npm run preview
```

O build gera `dist/`. A base relativa configurada permite futura hospedagem em subdiretórios, como no GitHub Pages. Hospedagem e domínio ainda não foram configurados.

## Organização

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Estrutura e conteúdo da página inicial |
| `src/main.ts` | Entrada da aplicação e referência da imagem |
| `src/style.css` | Estilos responsivos |
| `cifra-de-cesar.jpeg` | Referência visual original, preservada |
| `docs/PROPOSTA.md` | Arquitetura sugerida, interação e etapas futuras |

## Próxima etapa

Construir dois discos concêntricos em Three.js: um alfabeto externo fixo e um interno móvel, com encaixe em 26 posições e controles equivalentes por mouse, toque e teclado. A recomendação e as convenções propostas estão em [docs/PROPOSTA.md](docs/PROPOSTA.md).

Projeto relacionado: [Guerra dos Primos](https://github.com/embertoni/Guerra-dos-Primos).

## Licença

Licença ainda não definida. A visibilidade pública não concede, por si só, uma licença de reutilização do código ou da fotografia. A escolha da licença fica para uma próxima decisão do responsável.
