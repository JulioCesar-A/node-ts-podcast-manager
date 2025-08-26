# Aplicação: Podcast Manager

[![Node.js](https://img.shields.io/badge/Node.js-22+-green?logo=node.js)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![API Version](https://img.shields.io/badge/API-v1-brightgreen)](routes.ts)

## 📝 Descrição

Aplicação estilo similar a plataformas de streaming (Netflix, YouTube, etc.) desenvolvida em **Node.js puro + Typescript**, **sem o uso de frameworks como o Express** aonde seja possível centralizar os episódios de podcasts.

> 💡 Este projeto é uma implementação manual de uma API REST usando apenas módulos nativos do Node.js, como http, url e fs.

---

## 📦 Tecnologias

| Tecnologia | Descrição |
|----------|-----------|
| **Node.js** | Runtime usado para executar a API |
| **TypeScript** | Tipagem estática para maior segurança e manutenibilidade |

---

## 🧱 Arquitetura: Node.js Puro

Este projeto **não usa Express, Fastify ou qualquer framework**.  
Tudo é feito com **módulos nativos do Node.js**, demonstrando como construir uma API do zero.

### Módulos principais usados

| Módulo | Uso no projeto |
|-------|----------------|
| `http` | Criação do servidor e tratamento de requisições |
| `url` | Parse de URLs e extração de parâmetros de rota |
| `fs` | Leitura e escrita de dados em arquivo (ex: `repositories/podcasts.json`) |
| `utils` | Formatação de strings |
| `path` | Manipulação segura de caminhos de arquivos |

---

## 🛠️ Ferramentas de Desenvolvimento

| Ferramenta | Uso |
|----------|-----|
| [TypeScript](https://www.typescriptlang.org/) | Compilação e tipagem estática |
| [tsx](https://github.com/esbuild-kit/tsx) | Execução direta de arquivos `.ts` sem compilar antes |
| [tsup](https://tsup.egoist.dev/) | Compilação rápida com `esbuild` para produção |
---

## 🛠️ Scripts da Aplicação

| Script | Uso |
|----------|-----|
| `npm run dev` | Inicia o servidor com `tsx` (modo desenvolvimento) |
| `npm run watch` | O mesmo que o script acima, mas com o modo watch ativo |
| `npm run dist` | Compila com `tsup` para a pasta `dist |
| `npm run exec:dist` | Roda a versão compilada |

---

## 🚀 Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/JulioCesar-A/node-ts-podcast-manager.git
cd node-ts-podcast-manager
```

### 2. Instalar dependências
```bash
npm install
```

### Configuração

> A aplicação utiliza de arquivo `.env` para configuração da porta do localhost, sendo essa variável de ambiente configurável.

```bash
cp .env.example .env
```

> **Aviso**: Crie um arquivo `.env` baseado em `.env.example` para personalizar a configuração. 

> ⚙️ A porta pode ser personalizada no arquivo `.env`.  
> Variável: `PORT=5000`  
> Valor padrão: `3333`.

### 3. Rodar em desenvolvimento

```bash
npm run dev
```

### Demonstração

- **API rodando**: `http://localhost:3333`

---

## 🔄 Rotas da API

| Método | Rota | Descrição | 
|----------|-----------|-----------|
| GET | `api/v1/podcasts` | Lista todos os podcasts |
| GET | `api/v1/podcasts?podcastName=` | Lista podcasts e filtra de acordo com o nome |
| PATCH | `api/v1/podcasts/:videoId` | Atualiza a marcação de tempo `stoppedAt` de um podcast existente |
| POST | `api/v1/podcasts` | Cria um novo podcast |
| DELETE | `api/v1/podcasts/:videoId` | Remove um podcast |

### Versionamento da API

A API utiliza versionamento de rotas para garantir **estabilidade e compatibilidade** à medida que novas funcionalidades são adicionadas.

Todas as rotas seguem o padrão:

**api/versão/recurso**

### Exemplos de Requisição

- #### **Rota:** `POST api/v1/podcasts`:

```json
{
    "podcastName": "inteligência ltda",
    "episode": "bibi bailas 451",
    "link": "https://www.youtube.com/watch?v=8aYmcJMwMYo",
    "categories": ["educational", "interview", "science"],
    "stoppedAt": "32:15"
}
```

- **Resposta esperada (201 - CREATED)**

```json
{
    "podcastName": "inteligência ltda",
    "episode": "bibi bailas 451",
    "link": "https://www.youtube.com/watch?v=8aYmcJMwMYo",
    "categories": [
      "educational",
      "interview",
      "science"
    ],
    "videoId": "8aYmcJMwMYo",
    "cover": "https://i.ytimg.com/vi/8aYmcJMwMYo/maxresdefault.jpg",
    "stoppedAt": "32:15"
}
```

> As propriedades `cover` e `videoId` são extraídas do link

---

- #### **Rota:** `GET api/v1/podcasts`
    - **Query Opcional**: `podcastName` → filtra por título do podcast
> Se não passar `podcastName`: retorna todos os podcasts

> Se passar `podcastName`: retorna apenas os que contêm o termo no podcastName

**🔹 Exemplo 1: Listar todos os podcasts**
- Requisição: **`GET api/v1/podcasts`**

- **Resposta esperada (200 - OK)**
```json
[
  {
    "podcastName": "inteligência ltda",
    "episode": "bibi bailas 451",
    "link": "https://www.youtube.com/watch?v=8aYmcJMwMYo",
    "categories": ["educational", "interview", "science"],
    "videoId": "8aYmcJMwMYo",
    "cover": "https://i.ytimg.com/vi/8aYmcJMwMYo/maxresdefault.jpg",
    "stoppedAt": "32:15"
  },
  {
    "podcastName": "amiga, faz parte",
    "episode": "ana beatriz barbosa 37",
    "link": "https://www.youtube.com/watch?v=aJkc6WwHnZI",
    "categories": ["health", "interview", "psychology"],
    "videoId": "aJkc6WwHnZI",
    "cover": "https://i.ytimg.com/vi/aJkc6WwHnZI/maxresdefault.jpg",
    "stoppedAt": "50:00"
  },
  {
    "podcastName": "pod delas",
    "episode": "felca e wanessa wolf",
    "link": "https://www.youtube.com/watch?v=Rb6KXvzGBHg",
    "categories": ["comedy", "interview"],
    "videoId": "Rb6KXvzGBHg",
    "cover": "https://i.ytimg.com/vi/Rb6KXvzGBHg/maxresdefault.jpg",
    "stoppedAt": "00:00:00"
  }
]
```

**🔹 Exemplo 2: Filtrar por nome - `podcastName`**

- Requisição: **`GET api/v1/podcasts?podcastName=pod%20delas`**

- **Resposta esperada (200 - OK)**

```json
[
  {
    "podcastName": "pod delas",
    "episode": "felca e wanessa wolf",
    "link": "https://www.youtube.com/watch?v=Rb6KXvzGBHg",
    "categories": ["comedy", "interview"],
    "videoId": "Rb6KXvzGBHg",
    "cover": "https://i.ytimg.com/vi/Rb6KXvzGBHg/maxresdefault.jpg",
    "stoppedAt": "00:00:00"
  }
]
```

---

- #### **Rota:** `PATCH api/v1/podcasts/:videoId`

- Requisição: **`PATCH api/v1/podcasts/Rb6KXvzGBHg`**

```json
{
    "stoppedAt": "45:10"
}
```

- **Resposta esperada (200 - OK)**

```json
{
    "podcastName": "pod delas",
    "episode": "felca e wanessa wolf",
    "link": "https://www.youtube.com/watch?v=Rb6KXvzGBHg",
    "categories": ["comedy", "interview"],
    "videoId": "Rb6KXvzGBHg",
    "cover": "https://i.ytimg.com/vi/Rb6KXvzGBHg/maxresdefault.jpg",
    "stoppedAt": "45:10"
}
```

---

- #### **Rota:** `DELETE api/v1/podcasts/:videoId`

- Requisição: **`DELETE api/v1/podcasts/Rb6KXvzGBHg`**

- **Resposta esperada (204 - NO CONTENT)**

---

## 📁 Estrutura do Projeto

```
node-ts-podcast-manager/
├── src/
│   ├── models/                     
│   │   ├── podcast-model.ts        # Estrutura principal do podcast (com videoId, cover, etc.)
│   │   └── podcast-model-transfer.ts
│   ├── repositories/               # Camada de persistência
│   │   ├── podcast-repository.ts     # Lê/escreve em podcasts.json (usa fs)
│   │   └── podcasts.json             # Dados armazenados (simula um banco simples)
│   ├── services/                   # Lógica de negócio
│   │   ├── delete-podcast-service.ts   # Remove podcast pelo videoId
│   │   ├── filter-episodes-service.ts  # Filtra por podcastName
│   │   ├── insert-podcast-service.ts   # Valida e insere novo podcast
│   │   ├── list-episodes-service.ts    # Retorna todos os episódios
│   │   └── patch-episodes-service.ts   # Atualiza campo stoppedAt ou outros
│   ├── controllers/                # Interface entre rotas e serviços
│   │   └── podcast-controller.ts     # Chama serviços e retorna respostas HTTP (com status)
│   ├── routes/                     
│   │   └── routes.ts               # Define as rotas da API (GET, POST, etc.)
│   ├── utils/                      # Funções reutilizáveis
│   │   ├── categories.ts             # Lista de categorias válidas
│   │   ├── content-type.ts           # Define Content-Type da resposta
│   │   ├── http-methods.ts           # Constantes: 'GET', 'POST'
│   │   ├── podcast-utilities.ts      # Extrai videoId do YouTube, gera URL da capa
│   │   └── status-code.ts            # Constantes: 200, 201, 404
│   ├── app.ts                      # Conecta rotas e controllers
│   └── server.ts                   # Inicia servidor com http.createServer() e .env
├── .env.example                    
├── tsup.config.ts                  # Config do build
├── tsconfig.json                   
├── .gitignore                      
├── package.json                    
├── LICENSE
└── README.md
```

---

## 📄 Licença

Este projeto está licenciado sob a MIT License.  
Veja o arquivo [LICENSE](LICENSE) para detalhes.

---

## 🧪 Contribuições

Sinta-se à vontade para abrir uma _issue_ ou _pull request_.  
Ideias: adicionar paginação, busca por categoria, validação de link do YouTube.