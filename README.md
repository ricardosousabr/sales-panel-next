# 🏢 ConstruPrime — Edifício Aurora

> Painel de vendas em tempo real para o empreendimento mais charmoso da cidade.  
> Clique num apartamento. Registre uma venda. Torça pelo 100%.

```
  ┌────┬────┬────┬────┐
  │ 10A│ 10B│ 10C│ 10D│  ← cobertura (a mais cara, claro)
  ├────┼────┼────┼────┤
  │  9A│  9B│  9C│  9D│
  ├────┼────┼────┼────┤
  │ ...│ ...│ ...│ ...│
  ├────┼────┼────┼────┤
  │  1A│  1B│  1C│  1D│  ← andar térreo (piscina logo ali)
  └────┴────┴────┴────┘
     🟢 livre  🔴 vendido  🟡 reservado
```

---

## ✨ O que esse negócio faz?

É um dashboard de vendas imobiliárias com visual de mapa do metrô — você enxerga de uma vez só o estado de todos os 40 apartamentos do Edifício Aurora (10 andares × 4 unidades) e pode:

- **Registrar** uma venda na hora, sem sair da tela
- **Reservar / liberar** unidades enquanto o cliente ainda está no estande
- **Acompanhar** métricas ao vivo: unidades vendidas, disponíveis, reservadas e receita total
- **Revisar** as últimas vendas com data e hora certinha

---

## 🗺️ Tour rápido pela interface

<details>
<summary><strong>🃏 Cards de métricas</strong> — os números que o diretor vai pedir toda segunda</summary>

| Card | O que mostra |
|---|---|
| **Vendidas** | Quantas unidades já fecharam contrato |
| **Disponíveis** | Quantas ainda estão esperando um dono |
| **Reservadas** | Quantas estão em negociação |
| **Receita** | Total em R$ já garantido (em milhões, porque soa melhor) |

</details>

<details>
<summary><strong>🏗️ Mapa do edifício</strong> — onde a mágica acontece</summary>

Cada quadradinho colorido é um apartamento. Clique num deles para ver os detalhes e executar ações. A barra de progresso no rodapé vai enchendo conforme as vendas acontecem — e tem aquela animaçãozinha satisfatória quando ela avança.

- 🟢 **Verde** → disponível, bora vender
- 🔴 **Vermelho** → vendido, missão cumprida
- 🟡 **Âmbar** → reservado, cliente pensando

</details>

<details>
<summary><strong>📋 Painel de detalhes</strong> — tudo sobre o apê selecionado</summary>

Ao clicar em uma unidade você vê: andar, área em m², preço, status e nome do comprador (se houver). As ações disponíveis dependem do estado atual:

| Status | Ações disponíveis |
|---|---|
| Disponível | Registrar venda |
| Reservado | Confirmar venda · Liberar unidade |
| Vendido | Cancelar venda |

> ⚠️ Ações destrutivas pedem confirmação — porque dedão gordo em tela de celular é uma realidade.

</details>

<details>
<summary><strong>🕐 Últimas vendas</strong> — o histórico que não deixa mentir</summary>

Lista das vendas mais recentes com nome do comprador, unidade e data/hora exata. Útil para saber quem fechou o negócio enquanto você estava no café.

</details>

---

## 🛠️ Stack

| Camada | Tecnologia |
|---|---|
| Frontend | [Next.js 16](https://nextjs.org) + [React 19](https://react.dev) |
| Estilo | [Tailwind CSS v4](https://tailwindcss.com) |
| Tipagem | TypeScript |
| Testes | Jest + Testing Library |
| Backend | Spring Boot 3 (repo `sales-panel`) |
| Banco | PostgreSQL 17 via Docker |
| Fonte | Geist (a mesma do Vercel, sim) |

---

## 🚀 Rodando o projeto

### Pré-requisitos

- Node.js 20+
- Yarn
- Docker (para o banco)
- Java 21+ (para o backend)

### 1 · Suba o banco de dados

```bash
# Na raiz de /dev (onde fica o docker-compose.yml)
docker compose up -d
```

Isso sobe um PostgreSQL 17 com banco `sales_panel`, usuário `sales_user` e senha `sales_pass` na porta `5432`.

### 2 · Suba o backend

```bash
cd ../sales-panel
./mvnw spring-boot:run
```

API disponível em `http://localhost:8080`.

### 3 · Suba o frontend

```bash
cd sales-panel-next
yarn dev
```

Abra [http://localhost:3000](http://localhost:3000) e seja feliz. 🎉

---

## 🧪 Testes

```bash
yarn test
```

45 testes cobrindo todos os componentes. Passe antes de abrir PR — o pipeline agradece.

<details>
<summary>Ver o que está coberto</summary>

| Arquivo de teste | O que verifica |
|---|---|
| `SalesPanel.test.tsx` | Fluxo completo: selecionar unidade, preencher comprador, vender |
| `UnitDetails.test.tsx` | Renderização por status, confirmação de ações destrutivas |
| `BuildingView.test.tsx` | Grid de unidades, seleção, barra de progresso |
| `RecentSales.test.tsx` | Lista de vendas, estado vazio, formatação de valores |
| `MetricCard.test.tsx` | Renderização de labels e valores |
| `Header.test.tsx` | Branding e informações do edifício |
| `ErrorBanner.test.tsx` | Exibição de erro e botão de retry |

</details>

---

## 📁 Estrutura do projeto

```
sales-panel-next/
├── app/
│   ├── _components/          # Todos os componentes da UI
│   │   ├── __tests__/        # Testes unitários por componente
│   │   ├── BuildingView.tsx  # Mapa interativo do edifício
│   │   ├── UnitDetails.tsx   # Painel lateral de detalhes
│   │   ├── SalesPanel.tsx    # Orquestrador principal (client)
│   │   ├── RecentSales.tsx   # Histórico de vendas
│   │   ├── MetricCard.tsx    # Card de KPI
│   │   ├── Header.tsx        # Cabeçalho com branding
│   │   └── ErrorBanner.tsx   # Banner de erro com retry
│   ├── _lib/
│   │   ├── api.ts            # Client HTTP + tipos da API
│   │   └── constants.ts      # Labels e classes de status
│   ├── layout.tsx            # Layout raiz (fonte, metadata)
│   ├── page.tsx              # Server component — fetch inicial
│   └── loading.tsx           # Tela de carregamento
└── ...config files
```

---

## 🔌 API esperada

O frontend consome os seguintes endpoints do backend:

```
GET  /api/units                    → lista todas as unidades
POST /api/units/:id/sell           → { buyer: string }
POST /api/units/:id/release        → libera reserva
POST /api/units/:id/cancel         → cancela venda

GET  /api/dashboard/metrics        → { sold, available, reserved, revenue }
GET  /api/dashboard/recent-sales   → últimas vendas com timestamp
```

---

## 🤝 Contribuindo

1. Crie uma branch (`git checkout -b feat/minha-feature`)
2. Faça suas alterações
3. Rode os testes (`yarn test`)
4. Abra um PR com descrição clara do que mudou

---

<div align="center">
  <sub>Feito com ☕ e muita vontade de vender apartamento.</sub>
</div>
