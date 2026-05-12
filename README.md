# Sistema de Despesas Pessoais (SDP)

Uma API REST para gerenciar despesas pessoais, desenvolvida com Node.js, Express e Sequelize.

## 📋 Descrição

O Sistema de Despesas Pessoais é uma aplicação backend que permite aos usuários:
- ✅ Criar, ler, atualizar e deletar despesas
- 🏷️ Categorizar despesas (Alimentação, Transporte, Saúde, Lazer, etc.)
- 📅 Organizar despesas por data
- 🔍 Filtrar despesas por categoria
- 📊 Acompanhar o histórico de gastos

## 🛠️ Tecnologias

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MySQL** - Banco de dados
- **Sequelize** - ORM para Node.js
- **UUID** - Gerador de IDs únicos

## 📁 Estrutura do Projeto

```
src/
├── index.js                 # Ponto de entrada da aplicação
├── controller/
│   └── expenseController.js # Lógica de negócio das despesas
├── data/
│   └── database.js          # Configuração do banco de dados
├── models/
│   └── expenseModel.js      # Modelo de dados da despesa
└── view/
    └── expenseView.js       # Formatação das respostas
```

## 🚀 Como Começar

### Pré-requisitos
- Node.js (v14 ou superior)
- MySQL Server instalado e rodando
- npm ou yarn

### Instalação

1. **Clone o repositório ou acesse a pasta do projeto**
```bash
cd Sistema-de-Despesas-Pessoais
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
   - Edite o arquivo `src/data/database.js` com suas credenciais MySQL:
   ```javascript
   const sequelize = new Sequelize('database_name', 'username', 'password', {
       host: 'localhost',
       dialect: 'mysql'
   });
   ```

4. **Inicie o servidor**
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

## 📡 API Endpoints

### Listar Todas as Despesas
```
GET /expenses
```

**Parâmetros de Query (opcional):**
- `category` - Filtrar por categoria

**Resposta (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Supermercado",
      "amount": 150.50,
      "date": "2026-05-12T10:30:00.000Z",
      "category": "Alimentação",
      "description": "Compra semanal"
    }
  ]
}
```

### Obter Despesa por ID
```
GET /expenses/:id
```

**Parâmetros:**
- `id` - UUID da despesa

**Resposta (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Combustível",
    "amount": 85.00,
    "date": "2026-05-12T14:00:00.000Z",
    "category": "Transporte",
    "description": "Abastecimento"
  }
}
```

### Criar Nova Despesa
```
POST /expenses
```

**Body (JSON):**
```json
{
  "title": "Compra no Supermercado",
  "amount": 150.50,
  "date": "2026-05-12T10:30:00",
  "category": "Alimentação",
  "description": "Compra semanal de alimentos"
}
```

**Campos Obrigatórios:**
- `title` (string)
- `amount` (number > 0)
- `date` (string - ISO 8601)

**Campos Opcionais:**
- `category` (string)
- `description` (string)

**Resposta (201):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "title": "Compra no Supermercado",
    "amount": 150.50,
    "date": "2026-05-12T10:30:00.000Z",
    "category": "Alimentação",
    "description": "Compra semanal de alimentos"
  }
}
```

### Atualizar Despesa
```
PUT /expenses/:id
```

**Body (JSON):** - Mesmo formato do POST

**Resposta (200):** - Despesa atualizada

### Deletar Despesa
```
DELETE /expenses/:id
```

**Resposta (204):** - Sem conteúdo

## 📝 Exemplos de Uso

### Com cURL

**Criar despesa:**
```bash
curl -X POST http://localhost:3000/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Combustível",
    "amount": 85.00,
    "date": "2026-05-12",
    "category": "Transporte",
    "description": "Abastecimento do carro"
  }'
```

**Listar despesas:**
```bash
curl http://localhost:3000/expenses
```

**Filtrar por categoria:**
```bash
curl "http://localhost:3000/expenses?category=Alimentação"
```

**Obter uma despesa específica:**
```bash
curl http://localhost:3000/expenses/550e8400-e29b-41d4-a716-446655440000
```

## 🏷️ Categorias Sugeridas

- Alimentação
- Transporte
- Saúde
- Lazer
- Educação
- Utilidades
- Moradia
- Outros

## ⚠️ Códigos de Erro

- `400` - Requisição inválida (validação falhou)
- `404` - Despesa não encontrada
- `500` - Erro interno do servidor

## 📚 Dependências do Projeto

```json
{
  "express": "^5.2.1",       // Framework web
  "mysql2": "^3.22.3",       // Driver MySQL
  "sequelize": "^6.37.8",    // ORM
  "uuid": "^13.0.0"          // Gerador de IDs
}
```

## 🎓 Autor

Desenvolvido como atividade de Backend - SENAC-SC

## 📄 Licença

Este projeto está aberto para fins educacionais.
