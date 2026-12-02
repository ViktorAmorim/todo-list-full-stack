# Todo List Full Stack

Aplicação full stack de **Lista de Tarefas** com API REST em Node.js/Express e interface web em HTML, CSS e JavaScript puro.

Você pode rodar o projeto **sem instalar banco de dados** (modo em memória, ideal para testar rápido) ou **conectado ao MySQL** (persistência real).

---

## Sumário

- [Funcionalidades](#funcionalidades)
- [Guia Rápido: Executar sem Banco de Dados (Em Memória)](#guia-rápido-executar-sem-banco-de-dados-em-memória)
- [Executar com Banco de Dados (MySQL)](#executar-com-banco-de-dados-mysql)
- [Como Executar o Frontend e Usar a Aplicação Completa](#como-executar-o-frontend-e-usar-a-aplicação-completa)
- [Como Testar a Aplicação Completa](#como-testar-a-aplicação-completa)
- [Endpoints da API](#endpoints-da-api)
- [Tecnologias e Estrutura do Projeto](#tecnologias-e-estrutura-do-projeto)
- [Scripts e ESLint](#scripts-e-eslint)
- [Licença](#licença)

---

## Funcionalidades

- **Listar tarefas**: exibe todas as tarefas cadastradas com título, data de criação formatada (`pt-BR`) e status.
- **Criar tarefa**: adiciona novas tarefas com status inicial `"pendente"` e data de criação em UTC (`created_at`).
- **Atualizar tarefa**: permite editar o título inline (clicando no ícone de lápis e pressionando `Enter`) e alterar o status entre `pendente`, `em andamento` e `concluida`.
- **Remover tarefa**: exclui uma tarefa pelo seu `id`.
- **Validação de entrada**: middlewares verificam a presença e o preenchimento dos campos `title` e `status`.

---

## Guia Rápido: Executar sem Banco de Dados (Em Memória)

Ideal se você **não quer instalar ou configurar o MySQL** e só deseja testar a aplicação funcionando de ponta a ponta.

> **Pré-requisito único:** [Node.js](https://nodejs.org/) instalado.
>
> **Observação:** neste modo, as tarefas ficam armazenadas na memória RAM do servidor. Ao reiniciar o backend, a lista volta a ficar vazia.

### 1. Instalar as dependências do backend

```bash
cd backend
npm install
```

### 2. Iniciar o backend em modo memória

Não é necessário criar o arquivo `.env` nem configurar banco de dados:

```bash
# Modo desenvolvimento (reinicia ao salvar arquivos)
npm run dev:memory

# Ou modo padrão
npm run start:memory
```

Quando subir, você verá no terminal:

```text
Server running in 3333 [in-memory (sem MySQL)]
```

*(Opcional)* Se preferir controlar isso pelo arquivo `backend/.env`, basta definir `USE_IN_MEMORY=true` e rodar `npm run dev` ou `npm start`.

Agora siga para a seção [Como Executar o Frontend e Usar a Aplicação Completa](#como-executar-o-frontend-e-usar-a-aplicação-completa).

---

## Executar com Banco de Dados (MySQL)

Use este modo se quiser persistência real dos dados em um servidor **MySQL**.

### 1. Criar o banco e a tabela

Execute o SQL abaixo no seu servidor MySQL:

```sql
CREATE DATABASE IF NOT EXISTS todo_list;
USE todo_list;

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL,
  created_at VARCHAR(255) NOT NULL
);
```

### 2. Instalar dependências e configurar o `.env`

```bash
cd backend
npm install
```

Crie o arquivo `backend/.env` com base em `backend/.env.example`:

```env
PORT=3333
MYSQL_HOST=localhost
MYSQL_USER=seu_usuario
MYSQL_PASSWORD=sua_senha
MYSQL_DB=todo_list
USE_IN_MEMORY=false
```

> Se `PORT` não for definida, o servidor usa a porta `3333` por padrão.

### 3. Iniciar o backend conectado ao MySQL

```bash
# Modo desenvolvimento (com nodemon)
npm run dev

# Modo produção
npm start
```

Quando subir, você verá no terminal:

```text
Server running in 3333 [MySQL]
```

---

## Como Executar o Frontend e Usar a Aplicação Completa

Com o backend rodando na porta `3333` (seja em **modo memória** ou **modo MySQL**), abra o frontend usando **uma** das opções abaixo:

- **Opção 1 — Abrir direto no navegador:** dê um duplo clique no arquivo `frontend/index.html`.
- **Opção 2 — VS Code Live Server:** abra a pasta do projeto no VS Code, clique com o botão direito em `frontend/index.html` e selecione **Open with Live Server**.
- **Opção 3 — Servidor estático pelo terminal (em outro terminal, na raiz do projeto):**
  ```bash
  npx serve frontend
  ```
  *(ou `python -m http.server 5500 --directory frontend` e acesse `http://localhost:5500`)*

> O frontend consome a API em `http://localhost:3333/tasks` (configurado em `frontend/js/script.js`). Mantenha o terminal do backend aberto enquanto utiliza a página.

---

## Como Testar a Aplicação Completa

### 1. Teste End-to-End pela Interface Web

Com o backend e o frontend abertos:

1. **Criar tarefa:** digite um título no campo `"Adicionar tarefa"` e clique em **`+`** (ou pressione `Enter`). A tarefa deve aparecer na tabela com status `pendente` e data formatada.
2. **Alterar status:** mude o seletor de status da tarefa para `em andamento` ou `concluida`.
3. **Editar título:** clique no botão de edição (ícone de lápis), altere o texto no campo que aparecer e pressione **`Enter`**.
4. **Excluir tarefa:** clique no botão de lixeira e confirme que a linha é removida.
5. **Persistência (conforme o modo):**
   - No **modo memória**, recarregue a página (`F5`): os dados continuam aparecendo enquanto o servidor Node estiver rodando (e zeram se você reiniciar o backend).
   - No **modo MySQL**, mesmo reiniciando o backend os dados permanecem salvos no banco.

### 2. Teste Direto da API (Terminal)

Com o backend rodando em `http://localhost:3333`:

#### Linux / macOS / Git Bash (`curl`)

```bash
# 1. Listar tarefas
curl http://localhost:3333/tasks

# 2. Criar uma tarefa
curl -X POST http://localhost:3333/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\": \"Estudar Node.js\"}"

# 3. Atualizar a tarefa de id 1
curl -X PUT http://localhost:3333/tasks/1 \
  -H "Content-Type: application/json" \
  -d "{\"title\": \"Estudar Express\", \"status\": \"em andamento\"}"

# 4. Testar validação (deve retornar HTTP 400)
curl -i -X POST http://localhost:3333/tasks \
  -H "Content-Type: application/json" \
  -d "{}"

# 5. Remover a tarefa de id 1
curl -X DELETE http://localhost:3333/tasks/1
```

#### Windows PowerShell

```powershell
# 1. Listar tarefas
Invoke-RestMethod -Uri "http://localhost:3333/tasks"

# 2. Criar uma tarefa
Invoke-RestMethod -Uri "http://localhost:3333/tasks" -Method Post -ContentType "application/json" -Body '{"title":"Estudar Node.js"}'

# 3. Atualizar a tarefa de id 1
Invoke-RestMethod -Uri "http://localhost:3333/tasks/1" -Method Put -ContentType "application/json" -Body '{"title":"Estudar Express","status":"em andamento"}'

# 4. Remover a tarefa de id 1
Invoke-RestMethod -Uri "http://localhost:3333/tasks/1" -Method Delete
```

---

## Endpoints da API

| Método | Rota | Descrição | Corpo esperado (JSON) | Resposta |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/tasks` | Lista todas as tarefas | — | `200 OK` (array de tarefas) |
| `POST` | `/tasks` | Cria uma nova tarefa | `{ "title": "Minha tarefa" }` | `201 Created` (`{ "insertId": ... }`) |
| `PUT` | `/tasks/:id` | Atualiza título e status | `{ "title": "Novo título", "status": "em andamento" }` | `204 No Content` |
| `DELETE` | `/tasks/:id` | Remove uma tarefa | — | `204 No Content` |

### Validações

- `POST /tasks`: requer o campo `title` presente e não vazio (retorna `400 Bad Request` caso contrário).
- `PUT /tasks/:id`: requer os campos `title` e `status` presentes e não vazios (retorna `400 Bad Request` caso contrário).

---

## Tecnologias e Estrutura do Projeto

### Tecnologias
- **Backend:** Node.js, Express (`^4.18.2`), MySQL2 (`^3.5.0`), CORS (`^2.8.5`), Dotenv (`^16.3.1`), Nodemon (`^2.0.22`), ESLint (`^8.44.0`)
- **Frontend:** HTML5, CSS3 (fonte *Urbanist*), JavaScript (Vanilla) com `fetch` API e Material Symbols Outlined

### Estrutura de Pastas

```text
todo-list-full-stack/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── .eslintrc.json
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── router.js
│       ├── server.js
│       ├── controllers/
│       │   └── tasksController.js
│       ├── middlewares/
│       │   └── tasksMiddleware.js
│       └── models/
│           ├── connection.js
│           └── tasksModel.js
└── frontend/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

---

## Scripts e ESLint

### Scripts disponíveis (`backend/package.json`)

- `npm run dev:memory`: inicia o backend com `nodemon` em **modo memória** (sem MySQL).
- `npm run start:memory`: inicia o backend com `node` em **modo memória** (sem MySQL).
- `npm run dev`: inicia o backend com `nodemon` conectado ao **MySQL**.
- `npm start`: inicia o backend com `node` conectado ao **MySQL**.
- `npm run lint`: executa o ESLint em `backend/src`.
- `npm test`: ainda não há suíte de testes automatizados configurada.

### Estilo de código (ESLint)

Configurado em `backend/.eslintrc.json` (base `eslint:recommended`):
- Quebra de linha estilo Windows (`CRLF`)
- Aspas duplas (`"`)
- Ponto e vírgula obrigatório (`;`)

---

## Licença

Este projeto utiliza a licença **ISC** conforme especificado em `backend/package.json`.
