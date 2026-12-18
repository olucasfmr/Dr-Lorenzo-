# Site Dr. Lorenzo Zachariades — Design

Data: 18/12/2026

## Intenção

Site institucional de página única para o Dr. Lorenzo Zachariades, especialista em Harmonização Facial (HOF) em Salvador, BA (Instagram @dr.zachariads). O público principal é **quem ainda não conhece o doutor**: o site precisa convencer, mostrando autoridade, o Método Z e resultados, antes de levar ao agendamento pelo WhatsApp (+55 71 9165-9080).

## Objetivos

- Passar confiança e exclusividade a quem não conhece o doutor.
- Apresentar o **Método Z** como assinatura do profissional.
- Levar ao agendamento pelo WhatsApp em qualquer ponto da página.
- Ficar pronta para trocar os placeholders por logo, fotos, endereço e identidade final.

## Fora do escopo (v1)

- Blog, páginas separadas por procedimento, painel administrativo.
- Formulário com backend, agendamento online, pagamentos.
- Publicação (hospedagem ainda não definida; o site roda localmente).

## O que o site não pode ser

- Promessa de resultado ou linguagem sensacionalista: os conselhos profissionais restringem esse tipo de publicidade.
- Pesado ou travado no celular por causa das animações.
- Uma cópia genérica que esconda a marca própria (Método Z, Z-Lips).

## Decisões do briefing

| Tema | Decisão |
|---|---|
| Objetivo | Convencer quem não conhece |
| Marca | "Dr. Lorenzo Zachariades", com o Método Z como assinatura |
| Estrutura | Página única com âncoras |
| Paleta | Nude e rosado da referência |
| Antes/depois | Slider comparativo (arrastar), com aviso legal |
| Seções de prova | Sobre o doutor, Método Z, Depoimentos, FAQ |
| Especialidades | Uma aba por procedimento: Full Face, Botox, Z-Lips |
| Contato | Botão flutuante de WhatsApp com mensagem pronta |
| Tom | Luxo e exclusividade |
| Animação | Cinemática |
| Imagens | Placeholders neutros com rótulo |
| Hospedagem | Ainda não definida |
| Layout | Base fiel à referência, com as seções novas no mesmo estilo |
| Tipografia | Serifa elegante nos títulos e sans no texto |
| Logo provisória | Monograma LZ em linha fina + nome |

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger. Fontes via `next/font` (minha escolha: Cormorant Garamond nos títulos, Inter no texto).

## Abordagens consideradas (animação)

1. **GSAP + ScrollTrigger (escolhida):** parallax, revelação de textos e hero animado com controle fino. Custa uma dependência de ~50kb.
2. **Framer Motion:** integra bem com React, mas é menos preciso em parallax e sequências longas.
3. **CSS puro:** sem dependências, mas o efeito cinemático fica limitado.

Escolhida pelo cliente: GSAP, porque o tom "cinemático" pede sequências ligadas à rolagem. Todas as animações respeitam `prefers-reduced-motion`; nesse caso o conteúdo aparece sem movimento.

## Estrutura da página (de cima para baixo)

1. **Barra superior:** WhatsApp e cidade (Salvador, BA).
2. **Cabeçalho:** menu à esquerda (Início, Especialidades, Sobre), monograma LZ ao centro, menu à direita (Método Z, Resultados, Contato). No celular vira menu hambúrguer. Fica fixo ao rolar.
3. **Hero:** título em serifa no tom de luxo, subtítulo, botão "Agendar avaliação" (WhatsApp) e placeholder da foto do doutor à direita, com fundo em parallax.
4. **Cards sobrepostos ao hero** (como na referência): Full Face, Botox, Z-Lips e Método Z, cada um com ícone em linha fina e frase curta, levando à âncora da seção.
5. **Resultados:** título "Sem corte e sem cirurgia" adaptado ao tom. Slider comparativo com alça de arrastar (mouse, toque e teclado), alguns casos navegáveis e aviso: "Resultados variam de pessoa para pessoa. Imagens publicadas com autorização do paciente."
6. **Especialidades:** abas Full Face, Botox e Z-Lips. Cada aba mostra placeholder de imagem, descrição, indicações, duração média e botão de agendamento com o procedimento já na mensagem do WhatsApp.
7. **Método Z:** etapas numeradas (ex.: Avaliação, Planejamento, Aplicação, Acompanhamento) reveladas em sequência na rolagem.
8. **Sobre o doutor:** placeholder de foto, formação, especialização em HOF e campo para o número de registro no conselho.
9. **Depoimentos:** carrossel com depoimentos de exemplo, claramente provisórios.
10. **FAQ:** acordeão acessível (dor, duração, recuperação, cuidados).
11. **Contato:** endereço provisório "Salvador, BA", espaço para o mapa, horário provisório e botão de WhatsApp.
12. **Rodapé:** logo, links, Instagram, registro profissional e direitos.
13. **Botão flutuante de WhatsApp** fixo no canto, com mensagem pronta.

## Conteúdo e placeholders

- Todos os textos ficam em um único arquivo de conteúdo (`content`), para trocar sem mexer nos componentes.
- As imagens são blocos nude com rótulo (ex.: "Foto do doutor", "Antes — Z-Lips") e proporções fixas, para não deslocar o layout quando chegarem as fotos reais.
- O registro profissional, o endereço e os depoimentos são marcados como provisórios no conteúdo.

## Processo de construção

1. **Image to UI:** reproduzir a base da referência (cabeçalho, hero, cards, carrossel, abas, cards de especialidade) e comparar renderizado com a imagem.
2. **UI-UX Pro Max:** refinar a paleta, a tipografia e a acessibilidade, e criar as seções novas no mesmo sistema.
3. Camada de animação com GSAP.
4. Verificação no navegador, no desktop e no celular.

## Requisitos de qualidade

- Responsivo do celular (375px) ao desktop.
- Contraste AA nos textos sobre fundos nude.
- Navegação por teclado no slider, nas abas, no FAQ e no menu.
- Imagens com `next/image` e tamanhos reservados.
- Metadados de SEO local: nome, especialidade e Salvador.

## Fica a critério do construtor

- Ícones em linha fina, valores exatos da paleta e escala tipográfica.
- Textos provisórios no tom de luxo, sem prometer resultados.
- Duração e coreografia das animações, dentro do tom cinemático.
- Organização de pastas e componentes.

## Pendências do cliente

Logo final, identidade visual, fotos do doutor e dos procedimentos, endereço, registro profissional, depoimentos reais, hospedagem e domínio.
