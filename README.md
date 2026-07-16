# DAG Distribuidor — frontend institucional e catálogo B2B

Redesign frontend-only da DAG Distribuidor, empresa do Grupo J. Sleiman S.A. especializada na distribuição de higiene e beleza no Ceará. O projeto usa Angular 20 com renderização no servidor (SSR), hidratação no cliente, componentes standalone e dados simulados.

> Este repositório é uma demonstração de interface. Autenticação, preços, estoque, pedidos, revistas, lojas e métricas são mocks e não devem ser tratados como dados comerciais oficiais.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm 10+

## Executar localmente

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

## Build e SSR

```bash
npm run build
npm run serve:ssr:dag-distribuidor
```

O build de produção é gerado em `dist/dag-distribuidor/`. Após iniciá-lo, acesse `http://localhost:4000` (ou a porta informada pelo processo).

## Testes

```bash
npm test
```

Para uma validação rápida antes de entregar:

```bash
npm run build
```

Execute também uma auditoria Lighthouse nas rotas principais, incluindo viewport móvel, com atenção a acessibilidade, SEO, LCP, INP e CLS.

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/` | Home institucional |
| `/nossa-historia` | História, prêmios e linha do tempo |
| `/revista` | Revista digital e edições anteriores |
| `/nossos-produtos` | Catálogo B2B com login simulado |
| `/nossas-lojas` | Unidades, horários e cobertura |

As rotas externas “Trabalhe Conosco” e “Merchant” abrem em uma nova aba.

## Arquitetura

```text
src/app/
├── core/       # configuração, modelos, SEO, analytics e serviços mockados
├── features/   # páginas lazy-loaded por rota
├── shared/     # componentes reutilizáveis
└── theme/      # tokens SCSS e preset PrimeNG da marca
public/
├── assets/     # badges e placeholders vetoriais
├── LogoDag.svg
├── LogoDagWhite.svg
├── llms.txt
├── robots.txt
└── sitemap.xml
```

O projeto adota:

- Angular standalone, signals, novo control flow e `@defer`;
- SSR e hidratação para conteúdo indexável;
- PrimeNG com preset próprio baseado em Aura;
- SCSS e custom properties como fonte única dos tokens DAG;
- componentes com `ChangeDetectionStrategy.OnPush`;
- imagens raster via `NgOptimizedImage`, com dimensões explícitas;
- conteúdo principal em pt-BR e estrutura preparada para extração de strings.

## O que é mockado

- Usuários, token local e estados de autenticação;
- catálogo, categorias, marcas, preços, estoque e carrinho;
- revistas e capas;
- lojas, coordenadas, horários e cobertura;
- banners, fotos, logos de marcas e certificados;
- checkout, compartilhamento e contatos comerciais.

Os números institucionais ficam centralizados em `src/app/core/config/brand-stats.ts`. Antes de publicar, confirme os valores canônicos — em especial ano de fundação e tempo de mercado — com a DAG.

## Integrações reais

### API, autenticação e catálogo

Substitua `MockAuthService`, `MockProductService`, `MagazineService` e `MockImageService` por adaptadores HTTP que preservem os modelos públicos usados pelos componentes. O catálogo anônimo deve continuar renderizando taxonomia e produtos no SSR, mantendo preço, estoque e compra restritos à sessão autenticada.

Não use o token fake de `localStorage` como base para autenticação real. Em produção, prefira sessão segura com cookie `HttpOnly`, `Secure` e `SameSite`, proteção CSRF e autorização validada no servidor.

### Imagens e CMS

O `MockImageService` concentra URLs, textos alternativos e dimensões. Troque as URLs por um CDN/CMS, mantendo `width`, `height`, `sizes`, `srcset` e texto alternativo para evitar regressões de CLS e acessibilidade.

Os arquivos `LogoDag.svg`, `LogoDagWhite.svg` e `dag-mobile-image.png` vieram do brand kit oficial fornecido para o redesign. Embora tenham extensão SVG, os logos encapsulam bitmaps; para impressão ou escala extrema, solicite os vetores originais ao cliente.

O hero editorial `dag-hero-editorial.jpg` foi criado especificamente para este protótipo e otimizado de aproximadamente 1,95 MB para 228 KB. Revise licenciamento e aprovação de campanha antes da publicação.

### Analytics

Configure o ID do Microsoft Clarity no arquivo de ambiente usado pela aplicação. O ID deve permanecer vazio em desenvolvimento e nunca ser hardcoded em serviços ou componentes. O carregamento ocorre apenas no browser.

O helper de data layer é o ponto de integração para GTM/GA4. Revise nomes, consentimento, retenção e dados pessoais antes de habilitar analytics. O stub do Hotjar segue a mesma regra: somente após consentimento e com ID vindo do ambiente.

### Mapas, links e dados institucionais

Antes do deploy, substitua o mapa mockado por uma incorporação oficial, valide coordenadas, telefones, horários, CNPJ, e-mail, endereços, links sociais e URLs das lojas. Atualize também os objetos JSON-LD.

## SEO e arquivos públicos

- `public/robots.txt` permite indexação e declara explicitamente os crawlers de busca e IA solicitados;
- `public/sitemap.xml` lista as cinco rotas públicas;
- `public/llms.txt` resume a entidade e aponta para páginas centrais;
- metadados, canonical e JSON-LD são gerenciados por rota no SSR.

O domínio usado nos arquivos públicos é `https://www.dagdistribuidor.com.br`. Ajuste-o em `robots.txt`, `sitemap.xml`, `llms.txt`, canonical e JSON-LD caso o domínio oficial de produção seja diferente.

## Assets provisórios

Os badges de App Store/Google Play e o QR code são placeholders vetoriais para desenvolvimento. Antes de publicar:

1. substitua os badges pelos assets oficiais fornecidos pela Apple e Google;
2. gere um QR code real apontando para uma landing page HTTPS controlada pela DAG;
3. confirme os destinos do app (`id1454807131` no iOS e `sb.dag` no Android);
4. substitua fotos e logos de terceiros por arquivos licenciados e otimizados.

## Checklist de produção

- Confirmar dados institucionais, lojas, contatos e CNPJ;
- integrar API e autenticação segura;
- trocar todos os placeholders e validar direitos de imagem;
- configurar analytics com consentimento;
- validar canonical, JSON-LD, sitemap e domínio;
- executar testes, build SSR e Lighthouse em todas as rotas;
- validar navegação por teclado, leitor de tela e `prefers-reduced-motion`;
- revisar contraste WCAG 2.2 AA e metas de Core Web Vitals.
