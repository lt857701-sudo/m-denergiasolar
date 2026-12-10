# Plano de implementação da copy e do SEO local

## 1. Objetivo do projeto

Transformar o site da M&D Energia Solar em uma presença comercial e localmente relevante para pessoas e empresas de Campos Novos-SC e Nova Alvorada do Sul-MS.

A página inicial deve conduzir o visitante para uma destas ações:

- Solicitar um orçamento.
- Enviar a conta de energia para avaliação.
- Calcular uma estimativa inicial.
- Conhecer uma solução adequada ao tipo de imóvel.

A comunicação deve permanecer profissional, direta e próxima. O site não deve prometer economia, payback, quantidade de clientes, homologação ou resultados que não estejam documentados.

## 2. Decisões de posicionamento

A headline principal recomendada será:

> Energia solar para sua casa, empresa ou propriedade rural

O subheadline deve explicar o serviço e inserir as duas áreas atendidas:

> A M&D Energia Solar projeta e instala sistemas fotovoltaicos em Campos Novos-SC e Nova Alvorada do Sul-MS. O projeto parte do seu consumo, do imóvel e do objetivo que você quer alcançar.

A proposta central será “projeto dimensionado a partir da realidade do imóvel”, e não apenas “instalação de placas”. Isso diferencia a M&D e cria ligação entre a copy, a calculadora, as soluções e o processo comercial.

## 3. Arquitetura de páginas

### Fase 1 — Página inicial `/`

A home será a página principal de conversão e receberá a maior parte da copy enviada.

Ordem recomendada das seções:

1. Hero com H1, subheadline, CTA principal, CTA da calculadora e microprovas.
2. Bloco “Energia solar onde você está”, com os dois municípios atendidos.
3. Calculadora solar.
4. Soluções para residencial, comercial, industrial e rural.
5. Bloco “Por que a M&D”, focado em diagnóstico, dimensionamento e implantação.
6. Processo em quatro etapas.
7. Projetos realizados na região.
8. FAQ visível.
9. CTA final.

A home deve ter apenas um H1. Os blocos seguintes devem usar H2 e os cards devem usar H3.

### Fase 2 — Páginas locais

Criar duas páginas com conteúdo próprio, não apenas uma cópia da home:

- `/energia-solar-campos-novos-sc`
- `/energia-solar-nova-alvorada-do-sul-ms`

Cada página deve conter:

- H1 com energia solar e o município.
- Introdução específica para a cidade.
- Tipos de imóvel atendidos.
- Serviços realmente oferecidos na localidade.
- Projetos ou provas que possam ser publicados.
- Processo de avaliação.
- FAQ local próprio.
- CTA para WhatsApp ou formulário, usando o número confirmado para a cidade.
- Links para soluções, projetos e contato.

Não publicar uma página local com conteúdo genérico apenas para criar URLs. Se a M&D ainda não tiver informações suficientes sobre uma das cidades, a rota deve aguardar a confirmação comercial ou receber `noindex` até ficar completa.

### Fase 3 — Soluções por intenção

Manter `/solucoes` como página de entrada e evoluir os quatro tipos de solução:

- `/solucoes/residencial`
- `/solucoes/comercial`
- `/solucoes/industrial`
- `/solucoes/rural`

Cada página deve explicar o problema do público, os fatores analisados, o que a M&D entrega e qual é o próximo passo. A página industrial só deve ser publicada se a empresa realmente atender esse tipo de projeto.

### Fase 4 — Projetos e prova

Evoluir `/projetos` para cards ou páginas de detalhe. Publicar somente dados autorizados:

- Nome do projeto ou cliente.
- Cidade.
- Tipo de imóvel.
- Fotos autorizadas.
- Potência e equipamentos confirmados.
- Depoimento autorizado, se houver.

O projeto “Sistema fotovoltaico em Campos Novos” pode mencionar os 10 módulos WEG de 585 W e o inversor WEG de 5 kW somente após confirmação documental. A instalação da Supresul deve ser publicada com autorização para uso do nome e das imagens.

### Fase 5 — Páginas institucionais e conversão

Atualizar:

- `/sobre`: posicionamento, forma de trabalho e área de atendimento.
- `/como-funciona`: se for transformada em rota própria, usar conteúdo completo do processo.
- `/contato`: formulário curto, cidades, canais confirmados e expectativa de resposta.
- `/simulador`: página dedicada à calculadora, com contexto SEO próprio e links para orçamento.

## 4. Mapa de SEO por página

### Home

- Title: `Energia Solar em SC e MS | M&D Energia Solar`
- Meta description: `Projetos e instalação de energia solar em Campos Novos-SC e Nova Alvorada do Sul-MS. Avalie seu consumo e solicite uma proposta para sua casa ou empresa.`
- H1: `Energia solar para sua casa, empresa ou propriedade rural`
- Intenções: energia solar em Campos Novos, energia solar em Nova Alvorada do Sul, instalação de energia solar, sistema fotovoltaico.

### Campos Novos

- Title sugerido: `Energia Solar em Campos Novos-SC | M&D Energia Solar`
- Meta description: `Projetos fotovoltaicos, instalações elétricas e orçamento de energia solar para casas, empresas e propriedades rurais em Campos Novos-SC.`
- H1: `Energia solar em Campos Novos-SC`

### Nova Alvorada do Sul

- Title sugerido: `Energia Solar em Nova Alvorada do Sul-MS | M&D Energia Solar`
- Meta description: `Soluções de energia solar para casas, empresas e propriedades em Nova Alvorada do Sul-MS. Envie sua conta e solicite uma avaliação.`
- H1: `Energia solar em Nova Alvorada do Sul-MS`

### Soluções

- Title: `Soluções de Energia Solar | M&D Energia Solar`
- H1: `Energia solar para diferentes tipos de imóvel`

### Projetos

- Title: `Projetos de Energia Solar | M&D Energia Solar`
- H1: `Energia solar instalada na região`

### Contato

- Title: `Orçamento de Energia Solar | M&D Energia Solar`
- H1: `Solicite uma avaliação do seu projeto`

Os títulos devem ficar entre aproximadamente 30 e 60 caracteres. As descrições devem ficar próximas de 150 caracteres, sem repetir palavras-chave artificialmente.

## 5. SEO técnico obrigatório

### Metadados por rota

Criar um componente ou utilitário de metadados que defina por rota:

- `title`.
- `description`.
- `canonical`.
- `og:type`.
- `og:title`.
- `og:description`.
- `og:url`.
- `og:image`.
- `og:site_name`.
- `twitter:card`.
- `twitter:title`.
- `twitter:description`.
- `twitter:image`.

O domínio público real precisa ser confirmado antes de preencher canonical, `og:url`, sitemap e URLs absolutas. Não usar a URL interna de prévia como canonical.

### HTML inicial e indexação

A aplicação atual é React client-side e o `index.html` inicial contém apenas o mount do React. Para SEO profissional, o plano deve adotar uma destas soluções:

1. Prerender estático das rotas públicas durante o build.
2. SSR, se o ambiente de publicação escolhido suportar essa arquitetura.
3. Geração de HTML estático por rota, preservando a interatividade da calculadora no cliente.

A opção recomendada para este projeto é prerender estático das páginas públicas, porque a maior parte do conteúdo é institucional, as rotas são conhecidas e a calculadora pode continuar hidratando no navegador.

O HTML inicial deve conter texto real da página, H1, H2, links internos e metadados. Apenas alterar o DOM depois do carregamento não será considerado suficiente.

### Sitemap e robots

Criar ou configurar:

- `/sitemap.xml` com as rotas públicas indexáveis.
- `/robots.txt` permitindo rastreamento público e apontando para o sitemap.
- `noindex` para rotas temporárias, páginas incompletas ou resultados de busca internos.
- Canonical único por URL.

O sitemap só deve incluir páginas prontas, com conteúdo real e CTA funcional.

### Dados estruturados

Implementar JSON-LD somente com dados confirmados:

- `LocalBusiness` ou tipo empresarial equivalente para a M&D.
- `Organization` com logo e redes sociais confirmadas.
- `Service` para energia solar residencial, comercial, industrial e rural quando aplicável.
- `FAQPage` apenas para perguntas e respostas realmente visíveis na página.
- `BreadcrumbList` nas páginas internas.
- `ImageObject` ou campos de imagem quando houver URL pública definitiva.

Não publicar telefone, CNPJ, endereço, coordenadas, horário ou perfil social inventado. O schema local depende das confirmações do checklist comercial.

## 6. Links internos e conversão

A navegação principal deve continuar curta:

- Início.
- Soluções.
- Projetos.
- Como funciona.
- Sobre a M&D.
- Solicitar orçamento.

A home deve apontar para as páginas locais com âncoras descritivas, como “Conhecer energia solar em Campos Novos”. As páginas locais devem apontar para soluções, projetos e contato.

Cada seção comercial deve ter apenas um CTA principal. O CTA da calculadora deve continuar sendo “Calcular minha economia”. Após o resultado, usar “Receber avaliação do meu projeto” ou “Receber orçamento real”, conforme o destino efetivamente configurado.

## 7. Ajustes da calculadora na nova copy

A calculadora deve usar a linguagem da copy:

- `Quanto você paga de energia por mês?`
- `Qual é o consumo médio mensal em kWh?`
- `Onde está localizado o imóvel?`
- `Qual é o tipo de imóvel?`
- Residencial, comercial, rural e industrial.
- `Você já tem um sistema solar?`

O resultado deve permanecer identificado como estimativa inicial. O texto abaixo do resultado deve explicar que o projeto final depende do consumo, telhado, estrutura, equipamentos e condições de instalação.

A entrada da calculadora não deve ser tratada como conteúdo SEO principal. O conteúdo indexável deve existir fora do estado interativo, com texto explicando o serviço, as cidades e o processo.

## 8. Ordem prática de execução

### Parte 1 — Preparação e decisões

Confirmar domínio público, telefones de cada cidade, endereço, CNPJ, redes sociais, homologação, cidades atendidas e autorizações de projetos.

### Parte 2 — Modelo de conteúdo

Criar dados estruturados para navegação, cidades, soluções, projetos, FAQs e metadados. Evitar manter toda a copy em JSX monolítico.

### Parte 3 — Home

Implementar a copy da home na ordem definida. Atualizar H1, hero, localização, calculadora, soluções, processo, prova, FAQ e CTA final.

### Parte 4 — Páginas locais

Criar as duas páginas municipais com conteúdo único, links e CTAs corretos. Validar se cada página representa atendimento real.

### Parte 5 — Soluções e projetos

Separar as soluções em páginas úteis e transformar os projetos autorizados em prova navegável.

### Parte 6 — SEO técnico

Implementar metadados por rota, prerender, canonical, Open Graph, Twitter Card, JSON-LD, sitemap e robots.

### Parte 7 — Conversão

Conectar todos os CTAs ao formulário ou WhatsApp correto. Criar mensagens com cidade, tipo de imóvel e objetivo do visitante.

### Parte 8 — Validação

Testar desktop, mobile, links, formulários, uploads, calculadora, HTML sem JavaScript, sitemap, robots, status 404, metadados e dados estruturados.

## 9. Critérios de aceite

O trabalho será considerado pronto quando:

- A home tiver um H1 único e a copy aprovada.
- As duas cidades aparecerem na primeira tela ou no primeiro bloco de conteúdo.
- Existirem páginas locais com conteúdo realmente diferente.
- Todos os CTAs tiverem destinos funcionais.
- O conteúdo principal estiver disponível no HTML inicial prerenderizado.
- Cada rota indexável tiver title, description, canonical e Open Graph próprios.
- O sitemap listar somente rotas prontas.
- O FAQ visível corresponder ao FAQ estruturado.
- Nenhum número comercial, endereço, telefone, projeto ou promessa estiver sem confirmação.
- A calculadora continuar funcional e declarar suas premissas.
- A versão mobile mantiver leitura, hierarquia e velocidade adequadas.

## 10. Pendências que bloqueiam a publicação

Antes da publicação, confirmar:

- Número de WhatsApp de Campos Novos.
- Número de WhatsApp de Nova Alvorada do Sul.
- Domínio público definitivo.
- Instagram e Facebook oficiais.
- Razão social e CNPJ, se serão exibidos.
- Endereço operacional e cadastral.
- Execução de homologação pela M&D.
- Autorização para nomes, fotos e dados dos clientes.
- Lista real de cidades atendidas além das duas cidades principais.
- Destino final de cada formulário e CTA.
