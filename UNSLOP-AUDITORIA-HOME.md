# Auditoria unslop — M&D Energia Solar

**Data:** 10 de dezembro de 2026  
**Escopo:** home atual em React + Vite, com leitura da prévia publicada e revisão de `HomePage.jsx`, `SolarCalculatorSection.jsx`, `SiteChrome.jsx` e `global.css`. Nenhum arquivo de produção foi alterado nesta auditoria.

## Diagnóstico geral

A base já está profissional: a hero usa uma imagem real do trabalho, a proposta é local e específica, a calculadora tem premissas explícitas e não há sinais fortes de “produto de IA” como gradientes neon, blobs, métricas inventadas, emojis ou badges artificiais. O que ainda dá aparência de template é principalmente a repetição de padrões: eyebrow em caixa alta, quatro cards com a mesma receita, muitos blocos com borda/sombra e títulos abstratos que poderiam pertencer a qualquer empresa de serviços.

## Pontos concretos de ajuste

### 1. Hero — boa imagem, excesso de camada de marketing

- `ENGENHARIA ELÉTRICA E ENERGIA SOLAR` em caixa alta e com tracking é o padrão mais evidente de landing page genérica. Transformar em uma frase curta, como “Atendimento regional em SC e MS”, ou remover a linha.
- O título está forte e específico, mas ocupa grande parte da tela. Reduzir um nível a escala/peso e deixar a frase respirar dará mais autoridade técnica.
- Dois botões mais três provas logo abaixo criam uma sequência visual muito carregada. Manter um CTA principal e transformar o segundo em link de apoio, ou deixar as provas para a seção seguinte.
- A imagem da hero funciona porque mostra a atividade real. Preservar o enquadramento e evitar adicionar novos efeitos, selos ou números sobre ela.

### 2. Header — marca pequena e navegação com cara de template

- A combinação logo circular + wordmark funciona, mas o logo fica visualmente pequeno em relação ao CTA amarelo. Reequilibrar a escala, sem aumentar a altura do header.
- O CTA do header compete com o CTA da hero. Usar uma hierarquia mais silenciosa no header — texto/link ou botão menos dominante — ajudará a página a ter um único foco.
- O tema escuro é uma decisão grande para um site de serviço local e hoje parece um recurso paralelo. Validar se ele é realmente necessário; se não for, removê-lo reduz inconsistência de marca e manutenção.

### 3. Eyebrows e tipografia — principal sinal de UI gerada

- Há muitos rótulos em caixa alta com tracking: hero, atendimento regional, soluções, por que a M&D, projetos e calculadora. Usar sentence case e reservar o amarelo para poucos momentos cria uma voz mais madura.
- A tipografia usa muitos pesos altos de Manrope (`700/800`) e letter-spacing negativo agressivo em títulos. Reduzir o peso para 500–700 e suavizar o tracking deixa a comunicação mais técnica e menos “anúncio de SaaS”.
- Evitar repetir a fórmula “eyebrow + título abstrato + parágrafo” em todas as seções. Algumas seções podem começar diretamente pelo título ou por uma frase factual.

### 4. Atendimento regional — conteúdo bom, tratamento ainda genérico

- A informação local é um dos ativos mais fortes da home. Porém, os dois cards têm o mesmo peso, o mesmo fundo e a mesma estrutura, parecendo componentes clonados.
- Transformar a região em uma decisão editorial: uma coluna principal com Campos Novos-SC e uma linha secundária para Nova Alvorada do Sul-MS, ou duas linhas com um detalhe local concreto em cada uma.
- Substituir “Energia solar onde você está” por uma promessa mais verificável, por exemplo “Projetos pensados para as duas regiões onde atuamos”.

### 5. Calculadora — funcional, mas comprimida e com copy repetida

- O card recebeu compactações sucessivas no CSS e agora usa labels de 11px, auxiliares ocultos e controles muito baixos. Isso reduz a aparência genérica, mas começa a prejudicar legibilidade e percepção de qualidade.
- Há repetição de “Descubra sua economia” no título da seção, no título do card e no botão. Trocar uma ocorrência por “Estime o sistema para o seu consumo” e outra por “Ver estimativa” cria hierarquia.
- A calculadora tem campos suficientes para uma estimativa inicial, mas apresenta muitos controles antes do resultado. Priorizar consumo, localização e tipo de imóvel; mover perguntas secundárias para uma etapa posterior ou deixá-las claramente opcionais.
- A projeção deve continuar identificada como estimativa. Evitar qualquer título que prometa “economizar” antes de o usuário informar dados suficientes.

### 6. Soluções — trecho mais próximo de um template

- Quatro cards iguais, com imagem, “Energia fotovoltaica”, título, descrição e link, formam exatamente o padrão de feature grid genérico.
- Manter as fotos reais, mas variar a composição: um destaque maior para residencial/comercial e uma lista mais compacta para industrial/rural, ou apresentar os quatro como escolhas de contexto sem quatro caixas idênticas.
- Remover a repetição de “Energia fotovoltaica” em cada card; o título da seção já estabelece o assunto.
- Os links hoje levam a `/contato`. Se não houver páginas específicas para cada solução, trocar “Conhecer solução” por “Conversar sobre este cenário” para alinhar expectativa.

### 7. “Por que a M&D” e projetos — claims ainda abstratos

- “Clareza antes, durante e depois”, “Experiência aplicada em cada detalhe” e “acompanhamento próximo” são corretos, mas intercambiáveis com qualquer instaladora.
- Substituir abstrações por evidências do processo já existente: leitura da fatura, conferência do imóvel, dimensionamento, proposta com equipamentos e cronograma.
- A frase sobre “projetos que podem ser apresentados com dados e imagens autorizados” é honesta, mas soa defensiva. Enquanto não houver portfólio autorizado, usar uma chamada de processo técnico em vez de prometer experiência visual.

### 8. Superfícies, bordas e sombras

- A paleta azul/amarela é coerente e não há gradiente neon. Ainda assim, quase todas as áreas importantes viram cards com `border`, `border-radius` e sombra; isso cria uma página de blocos intercambiáveis.
- Usar mais separadores, tipografia e espaço em branco — e menos caixas — especialmente no atendimento regional, na calculadora e no processo.
- Reservar a sombra mais profunda para a calculadora, que é a ferramenta principal. Cards de solução e locais podem usar apenas linha sutil ou fundo alternado.

### 9. Motion e detalhes

- O hover com subida de botão é aceitável, mas não deve ser ampliado para cards ou imagens. Manter transições em cor/superfície e respeitar `prefers-reduced-motion`.
- O carregamento da calculadora pode usar o estado atual sem adicionar animações decorativas; a única animação necessária é indicar processamento real.

## Direção unslop em cinco linhas

- **Produto:** uma empresa regional de engenharia elétrica e energia solar que transforma consumo e imóvel em um projeto executável.
- **Caráter:** técnico, claro e próximo; menos promessa publicitária, mais decisão bem explicada.
- **Mundo/material:** sol sobre telhado, quadro elétrico, obra limpa, propriedade rural e atendimento de cidade pequena — materiais reais, não efeitos digitais.
- **Momentos visuais:** a mão do instalador na obra, a leitura da fatura, o mapa das duas regiões e o antes/depois da decisão, sem números inventados.
- **Assinatura visual:** azul de engenharia + amarelo solar usado com parcimônia, linhas de projeto, fotos reais e uma composição editorial com menos cards repetidos.

## Ordem recomendada para o próximo passe

1. Tipografia e eyebrows: reduzir caixa alta, tracking e pesos.
2. Hierarquia de CTA da hero e header.
3. Reorganização do bloco de soluções para quebrar a grade de quatro cards iguais.
4. Refinamento da calculadora sem reduzir legibilidade; eliminar repetição de copy.
5. Troca de claims abstratos por evidências do processo.
6. Redução seletiva de bordas e sombras, preservando a calculadora como elemento principal.
7. Revisão mobile específica após o passe desktop.

A referência de sinais e tokens usada nesta análise é a skill **unslop**, de Damir Sokolovsky, CC BY 4.0.
