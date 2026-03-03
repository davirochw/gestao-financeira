# Gastos Residenciais

Sistema web de controle de gastos residenciais, desenvolvido como projeto full-stack com separação entre API e interface de usuário.

---

## Tecnologias utilizadas

**Back-end**
- C# com .NET 8
- ASP.NET Core Web API
- Entity Framework Core com SQLite
- FluentValidation
- Swagger / OpenAPI

**Front-end**
- React 18 com TypeScript
- React Router v6
- Axios
- React Hook Form
- CSS puro (sem frameworks de UI)

---

## Funcionalidades

- Cadastro de pessoas com validação de idade
- Cadastro de categorias com controle de finalidade (despesa, receita ou ambas)
- Registro de transações com regras de negócio aplicadas
- Relatório financeiro por pessoa com totais consolidados
- Relatório financeiro por categoria com totais consolidados

---

## Regras de negócio

| Regra | Descrição |
|---|---|
| Menor de idade | Pessoas com menos de 18 anos só podem ter transações do tipo **Despesa** |
| Compatibilidade | A categoria precisa ter finalidade compatível com o tipo da transação |
| Cascade delete | Ao remover uma pessoa, todas as suas transações são removidas automaticamente |
| Valor positivo | O valor de qualquer transação deve ser maior que zero |

---

## Como executar localmente

**Pré-requisitos:** .NET 8 SDK e Node.js 18+

**Back-end**
```bash
cd GastosResidenciais.API
dotnet restore
dotnet run
```
Disponível em `http://localhost:5000` — a documentação Swagger abre automaticamente.

**Front-end**
```bash
cd gastos-residenciais-web
npm install
npm run dev
```
Disponível em `http://localhost:5173`

O banco de dados SQLite (`gastos.db`) é criado automaticamente na primeira execução.

---

## Estrutura do projeto

```
/
├── GastosResidenciais.API/
│   ├── Controllers/       Endpoints REST
│   ├── Services/          Lógica de negócio
│   ├── Models/            Entidades do domínio
│   ├── DTOs/              Transferência de dados
│   ├── Validators/        Validação de entrada
│   ├── Data/              DbContext e configuração do EF Core
│   ├── Middleware/        Tratamento global de erros
│   └── Program.cs         Configuração da aplicação
│
└── gastos-residenciais-web/
    └── src/
        ├── components/    Componentes reutilizáveis
        ├── pages/         Páginas da aplicação
        ├── services/      Chamadas à API
        ├── types/         Tipos TypeScript
        ├── utils/         Funções utilitárias
        └── styles/        CSS global e design system
```

---

## Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| GET/POST | `/api/pessoas` | Listar e criar pessoas |
| GET/PUT/DELETE | `/api/pessoas/{id}` | Buscar, editar e remover pessoa |
| GET/POST | `/api/categorias` | Listar e criar categorias |
| GET/POST | `/api/transacoes` | Listar e criar transações |
| GET | `/api/relatorios/pessoas` | Relatório por pessoa |
| GET | `/api/relatorios/categorias` | Relatório por categoria |

---

## Decisões técnicas

**SQLite** foi escolhido para persistência por ser um banco embutido

**CSS puro com variáveis customizadas** foi utilizado no front-end sem dependência de frameworks de utilitários.

**FluentValidation** centraliza as validações de entrada no back-end, mantendo os controllers limpos e a lógica de validação isolada e testável.

**EF Core com Cascade Delete** garante integridade referencial sem necessidade de lógica manual para remoção de transações ao deletar uma pessoa.