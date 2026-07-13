# 📝 Aplicação de Tarefas (To-Do List)

Uma aplicação robusta de gerenciamento de tarefas desenvolvida em **React**, explorando conceitos avançados como gerenciamento de estado global, roteamento entre páginas e persistência de dados local.

## 🚀 Tecnologias e Recursos Utilizados

* **React.js** (Componentes funcionais e Hooks)
* **React Router v6** (Navegação dinâmica entre as páginas `Home` e `Adicionar Tarefa`)
* **Context API** (Gerenciamento de estado global compartilhado entre componentes)
* **Hooks utilizados**: `useState`, `useEffect` e `useContext`
* **Local Storage**: Persistência das tarefas diretamente no navegador do usuário (os dados não somem ao atualizar a página)
* **Operações CRUD**: Criação (Create), Leitura (Read) e Exclusão (Delete) de tarefas, além de alteração de status.

## 💻 Como executar o projeto

Siga os passos abaixo para rodar a aplicação localmente no seu computador:

1. Clone o repositório para a sua máquina:

   ```bash

   git clone [https://github.com/wergiley/aplicacao-de-tarefas.git](https://github.com/wergiley/aplicacao-de-tarefas.git)

Acesse a pasta do projeto:

Bash
cd aplicacao-de-tarefas
Instale todas as dependências necessárias:

Bash
npm install
Inicie o servidor de desenvolvimento:

Bash
npm start

O navegador abrirá automaticamente no endereço local.

📂 Estrutura de Pastas Principal
Plaintext
src/
├── context/
│   └── TaskContext.jsx  # Gerenciamento do estado global e localStorage
├── pages/
│   ├── AddTask.jsx      # Tela com formulário para criar tarefas
│   └── Home.jsx         # Tela inicial que lista e gerencia as tarefas
├── App.js               # Configuração das Rotas (React Router) e Provedor do Contexto
└── index.js             # Ponto de entrada da aplicação.
