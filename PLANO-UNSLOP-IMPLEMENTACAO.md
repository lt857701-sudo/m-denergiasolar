# Plano de implementação unslop — M&D Energia Solar

**Status:** executado na home e na calculadora  
**Stack:** React + Vite  
**Direção:** empresa regional de engenharia elétrica e energia solar; comunicação técnica, clara e próxima; azul de engenharia e amarelo solar como acento; fotos reais de obra; assinatura baseada em consumo, imóvel e região.

## Passes executados

### 1. Espaçamento e ritmo

Mantida a ordem original das seções e ajustados os espaçamentos dos títulos de seção, dos cards de solução e dos cards regionais. O atendimento regional deixou de ser uma grade de caixas com altura artificial e passou a usar linhas discretas, dando mais espaço ao conteúdo sem criar blocos repetitivos.

### 2. Cor e superfícies

A paleta azul, amarela e neutra foi preservada. As sombras dos cards de solução foram removidas e a calculadora ficou como o único elemento com elevação mais perceptível, reforçando sua importância. O amarelo permanece concentrado na marca, na palavra “solar” da hero e nos pontos de ação.

### 3. Ícones e detalhes

Nenhum ícone decorativo novo foi adicionado. Os ícones Lucide existentes foram preservados, com tratamento mais silencioso. A calculadora continua usando o ícone solar como detalhe de produto, sem transformar cada bloco em um badge.

### 4. Copy

A home agora usa textos mais específicos ao trabalho da M&D: “Projetos pensados para duas regiões”, “O projeto começa pelos seus dados”, “Um caminho claro para decidir” e “Cada projeto começa no diagnóstico”. A calculadora deixou de repetir “descubra sua economia” e passou a comunicar estimativa inicial, consumo e localização. Os links das soluções foram ajustados para “Conversar sobre este cenário”, pois as rotas atuais levam ao contato.

### 5. Tipografia

Eyebrows deixaram de usar caixa alta e tracking amplo. Títulos e elementos de interface receberam pesos mais contidos, com menos aparência de anúncio genérico. O tracking negativo dos títulos foi suavizado e o output da calculadora passou a usar sentence case.

### 6. Layout e hierarquia

A estrutura e a ordem das seções foram preservadas. A grade de quatro soluções continua responsiva, mas sem o rótulo repetitivo “Energia fotovoltaica” em todos os cards. A calculadora continua ao lado do conteúdo explicativo no desktop e empilhada no mobile.

### 7. Visual e motion

A fotografia real do instalador na hero foi preservada. Não foram adicionados gradientes, blobs, números de prova social ou imagens inventadas. O hover dos botões deixou de elevar o componente e passou a limitar-se a mudanças de superfície, cor e borda.

## Segundo passe executado — 10 de dezembro de 2026

O CTA do header ficou mais silencioso, com contorno neutro, mantendo o CTA principal da hero como foco. A ação secundária da hero e da calculadora passou de “Calcular minha economia” para “Ver estimativa”, reduzindo promessa e repetição. “Sua economia” foi substituído por “Sua estimativa” no fluxo explicativo da calculadora.

A grade de soluções passou a usar composição editorial assimétrica no desktop: 7/5 colunas na primeira linha e 5/7 na segunda, preservando duas colunas no tablet e uma no mobile. As fotos de residencial/rural e comercial/industrial receberam proporções diferentes dentro da grade para reduzir o efeito de quatro cards clonados.

## Validação

- `npm run build` executado com sucesso.
- Prerender executado pelo `postbuild`.
- Prévia Vite respondendo com HTTP 200.
- Home reaberta na prévia após os dois passes e copy nova confirmada no HTML rastreável.
- Troca da calculadora para o modo “Valor da conta” testada no navegador; campos condicionais foram exibidos corretamente.
- Nenhuma chamada de orçamento, contato ou envio externo foi executada durante o teste.

## Arquivos alterados

- `src/pages/HomePage.jsx`
- `src/components/SolarCalculatorSection.jsx`
- `src/components/SiteChrome.jsx`
- `src/styles/global.css`

A referência de processo usada foi a skill **unslop**, de Damir Sokolovsky, licenciada sob CC BY 4.0.
