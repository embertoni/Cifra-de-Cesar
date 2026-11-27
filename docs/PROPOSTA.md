# Proposta de desenvolvimento

Este documento registra a proposta com a interação revisada: modelo geométrico, câmera limitada por arraste, giro por scroll em 26 posições, teclado, controles HTML, destaque de uma letra e fallback sem WebGL. A entrada de mensagens e a publicação do site continuam como etapas futuras. Veja o [registro de validação](VALIDACAO.md).

## Objetivo

Usar um único objeto 3D como apoio à atividade presencial: os participantes observam a correspondência entre dois alfabetos e manipulam o deslocamento. Priorizar a leitura das letras e o entendimento do mecanismo antes de detalhes de acabamento.

## O que a referência permite observar

A fotografia mostra um objeto cinza com dois alfabetos concêntricos: letras externas laranja, internas brancas, um eixo central e uma seta amarela. A fotografia orienta aparência e proporções, mas não determina medidas exatas nem o mecanismo das peças. O modelo inicial será uma reconstrução geométrica aproximada, não uma digitalização fiel.

## Arquitetura adotada

- Manter Vite e TypeScript, já presentes nesta base. TypeScript também é usado no projeto Guerra dos Primos.
- Three.js direto implementa a cena e OrbitControls controla a inspeção. Reavaliar React se a interface crescer ou houver necessidade concreta de compartilhar componentes com o outro projeto.
- Gerar os discos por código, com geometrias simples e grupos separados para partes fixa e móvel. Isso facilita mudar proporções, cores e alfabetos. Se surgir um arquivo CAD ou um GLB com as partes separadas, avaliar seu reaproveitamento.
- Separar o estado matemático (`shift`, inteiro de 0 a 25) da cena. A rotação visual deve derivar desse valor, nunca ser a fonte da chave.
- `src/cipher/` contém regras e `src/scene/` contém geometria e interação. Os controles HTML e seu estado estão integrados em `src/main.ts`; extrair `src/ui/` caso essa camada cresça.
- Manter tudo no navegador. O escopo inicial dispensa servidor de aplicação, contas e banco de dados.

## Primeira versão 3D

1. Exibir o disco quase de frente, com leve inclinação para evidenciar a espessura e preservar a leitura. Usar cinza, laranja, branco e amarelo da referência.
2. Permitir inspecionar o objeto e aproximar a câmera com limites que evitem perder o disco de vista. Incluir “Restaurar visão”.
3. Manter o anel externo fixo. O scroll sobre o cenário ajusta a chave, encaixando em múltiplos de `360 / 26` graus.
4. Arrastar com o botão esquerdo ou um dedo inspeciona a câmera. O zoom usa os botões do canto superior esquerdo. Não há alternância de modos; o scroll não controla a câmera.
5. Oferecer botões “−1”, “+1” e “Zerar”, além de seletor HTML da chave, acessíveis por teclado. Identificar cada alfabeto com texto, sem depender só da cor. Manter o painel flutuante à direita em desktop e na parte inferior em celular, reservando uma área livre para o disco. Reunir instruções numa janela fixa recolhível.
6. Mostrar a chave e ao menos uma correspondência textual fora do canvas. Se WebGL não estiver disponível, exibir a referência e uma explicação legível.

## Convenção matemática proposta

Adotar `ABCDEFGHIJKLMNOPQRSTUVWXYZ`, índices de 0 a 25, anel externo como texto original e interno como texto cifrado. A chave positiva `k` faz `E(x) = (x + k) mod 26`; a inversa é `D(x) = (x - k + 26) mod 26`. Com `k = 3`, A corresponde a D, X a A e Z a C. Com `k = 0`, os alfabetos coincidem.

Essa convenção é uma proposta pedagógica; a orientação aparente do giro depende da câmera e da ordenação das letras. Validar a correspondência A → D com chave 3 antes de decidir o sinal da rotação. A posição fotografada não deve fixar a chave inicial.

## Depois de validar o disco

- Destacar um par de letras escolhido pelos participantes.
- Adicionar entrada de mensagem e alternância entre cifrar e decifrar, se isso contribuir para a dinâmica presencial. Evitar revelar respostas automaticamente antes de definir como a atividade será conduzida.
- Definir explicitamente o tratamento de acentos e cedilha: por exemplo, normalizar letras para A–Z e preservar espaços e pontuação. Não normalizar silenciosamente sem explicar na interface.
- Avaliar projeção em sala, uso no celular, contraste e preferência por movimento reduzido.
- Só então escolher hospedagem estática e publicar o site.

## Critérios para validar a próxima entrega

- Há um único objeto composto pelas partes do disco, com letras legíveis em desktop e celular.
- Existem exatamente 26 posições; voltar ou avançar 26 vezes retorna ao estado inicial.
- A chave 3 representa A → D, X → A e Z → C na cena e no texto.
- O scroll e os controles HTML alteram o mesmo estado; o arraste por mouse ou toque movimenta apenas a câmera.
- O usuário consegue restaurar a visão e zerar a chave independentemente.
- O conteúdo continua compreensível sem renderização 3D.

## Pontos para a atividade orientar

Antes de implementar cifragem de mensagens, definir se o recurso ficará projetado para a turma ou será manipulado individualmente, e se o objetivo é apenas reproduzir o disco físico ou também conferir respostas. Essas escolhas não impedem começar pelo modelo e pelos controles básicos.

## Referências técnicas

- [Three.js: documentação](https://threejs.org/docs/)
- [Vite: guia](https://vite.dev/guide/)
- [Guerra dos Primos](https://github.com/embertoni/Guerra-dos-Primos)
