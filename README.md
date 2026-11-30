# 🌱 Plantário

## 1. Sobre o projeto

O Plantário é uma aplicação desenvolvida para registrar e acompanhar o crescimento e os cuidados de plantas.

O sistema permite cadastrar plantas, consultar informações, atualizar dados e excluir registros. Também possibilita acompanhar o desenvolvimento de cada planta por meio de registros de crescimento e manter um histórico dos cuidados realizados.

O projeto é composto por uma API REST e uma interface web para interação com o usuário.

## 2. Tecnologias utilizadas

**Backend:**
- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- Uvicorn

**Frontend:**
- HTML5
- CSS3
- JavaScript

## 3. Estrutura do banco de dados

O sistema utiliza SQLite para armazenar os dados.

Atualmente, possui três modelos principais:

### Planta

Armazena as informações das plantas:

- `id`: identificador da planta;
- `nome`: nome da planta;
- `especie`: espécie da planta;
- `data_plantio`: data em que foi plantada;
- `local`: local onde a planta está.

### RegistroCrescimento

Armazena os registros de desenvolvimento de cada planta:

- `id_registro`: identificador do registro;
- `data_registro`: data em que o crescimento foi registrado;
- `altura`: altura registrada, quando informada;
- `descricao`: descrição do desenvolvimento;
- `planta_id`: identificador da planta relacionada.

### Cuidado

Armazena os cuidados realizados em cada planta:

- `id_cuidado`: identificador do cuidado;
- `tipo`: tipo de cuidado realizado;
- `descricao`: descrição do cuidado;
- `data_cuidado`: data em que o cuidado foi realizado;
- `planta_id`: identificador da planta relacionada.

Uma planta pode possuir vários registros de crescimento e vários cuidados.

## 4. Funcionalidades da API

### Cadastro e gerenciamento de plantas

| Método | Rota | Descrição |
|---|---|---|
| POST | `/plantas` | Cadastrar uma planta |
| GET | `/plantas` | Listar plantas |
| GET | `/plantas/{planta_id}` | Consultar uma planta |
| PUT | `/plantas/{planta_id}` | Atualizar uma planta |
| DELETE | `/plantas/{planta_id}` | Excluir uma planta |

### Registros de crescimento

| Método | Rota | Descrição |
|---|---|---|
| POST | `/plantas/{planta_id}/registros` | Cadastrar um registro |
| GET | `/plantas/{planta_id}/registros` | Listar registros de uma planta |
| GET | `/plantas/{planta_id}/registros/{registro_id}` | Consultar um registro |
| PUT | `/plantas/{planta_id}/registros/{registro_id}` | Atualizar um registro |
| DELETE | `/plantas/{planta_id}/registros/{registro_id}` | Excluir um registro |

### Cuidados com as plantas

| Método | Rota | Descrição |
|---|---|---|
| POST | `/plantas/{planta_id}/cuidados` | Cadastrar um cuidado |
| GET | `/plantas/{planta_id}/cuidados` | Listar cuidados de uma planta |
| GET | `/plantas/{planta_id}/cuidados/{cuidado_id}` | Consultar um cuidado |
| PUT | `/plantas/{planta_id}/cuidados/{cuidado_id}` | Atualizar um cuidado |
| DELETE | `/plantas/{planta_id}/cuidados/{cuidado_id}` | Excluir um cuidado |

## 5. Validações e regras de negócio

O sistema possui validações para garantir a consistência das informações cadastradas.

Entre elas:

- Campos de texto obrigatórios não podem ficar vazios;
- A data de plantio não pode ser futura;
- A data do registro de crescimento não pode ser futura;
- A altura não pode ser negativa;
- A descrição do registro não pode ficar vazia;
- Não é permitido cadastrar um registro de crescimento com data anterior à data de plantio da planta;
- A data do cuidado não pode ser futura;
- Os campos de texto obrigatórios dos cuidados não podem ficar vazios.

Quando uma planta ou um registro não é encontrado, a API retorna uma resposta de erro HTTP 404.

As informações inválidas são rejeitadas pela API, com respostas apropriadas.

## 6. Busca, filtros, ordenação e paginação

A listagem de plantas permite:

- Busca geral por nome, espécie ou local;
- Filtro por espécie;
- Ordenação por identificador, nome, espécie, data de plantio ou local;
- Ordenação crescente ou decrescente;
- Paginação dos resultados;
- Definição do limite de plantas por página.

Os parâmetros disponíveis são:

| Parâmetro | Descrição |
|---|---|
| `Busca_Geral` | Busca por nome, espécie ou local |
| `Por_Especie` | Filtra pela espécie |
| `Ordenar_Por` | Define o campo de ordenação |
| `Ordem` | Define a ordem crescente ou decrescente |
| `Pagina_Consulta` | Define a página consultada |
| `Limite_de_plantas` | Define a quantidade de plantas por página |

## 7. Interface web

O projeto possui uma interface desenvolvida com HTML, CSS e JavaScript.

A interface permite:

- Cadastrar novas plantas;
- Visualizar as plantas cadastradas;
- Editar e excluir plantas;
- Consultar os registros de crescimento;
- Cadastrar, editar e excluir registros de crescimento;
- Consultar os cuidados realizados;
- Cadastrar, editar e excluir cuidados.

A comunicação entre a interface e a API é realizada por meio de requisições HTTP utilizando JavaScript (`fetch`).

## 8. Banco de dados e persistência

O projeto utiliza SQLite para armazenar os dados.

A conexão com o banco é realizada por meio do SQLAlchemy. Dessa forma, os registros permanecem armazenados mesmo após o encerramento e a reinicialização do servidor.

## 9. Como executar o projeto

### Pré-requisitos

- Python instalado;
- Git instalado.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/angela1742/Plantario.git
```

Entre na pasta do projeto:

```bash
cd Plantario
```

Crie um ambiente virtual:

```bash
python3 -m venv .venv
```

Ative o ambiente virtual:

```bash
source .venv/bin/activate
```

Instale as dependências:

```bash
pip install fastapi uvicorn sqlalchemy pydantic
```

Inicie o servidor:

```bash
uvicorn main:app --reload
```

### Acessando a interface

Com o servidor da API em execução, abra o arquivo `frontend/index.html` em um navegador.

O frontend está configurado para realizar requisições à API no endereço:

```text
http://127.0.0.1:8000
```

Caso o navegador bloqueie as requisições por CORS, será necessário configurar a permissão de origem correspondente no backend.

## 10. Documentação da API

Após iniciar o servidor, a documentação interativa pode ser acessada pelo endereço:

```text
http://127.0.0.1:8000/docs
```

Nela é possível visualizar as rotas, consultar os parâmetros e testar as operações da API.

## 11. Estrutura dos arquivos

```text
Plantario/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── database.py
├── main.py
├── models.py
├── schemas.py
├── plantario.db
├── README.md
└── LICENSE
```

### Descrição dos arquivos

- `main.py`: implementação da API e suas rotas;
- `models.py`: modelos e relacionamentos do banco de dados;
- `schemas.py`: estruturas e validações dos dados;
- `database.py`: configuração da conexão com o banco de dados;
- `frontend/index.html`: estrutura da interface;
- `frontend/style.css`: estilos visuais da interface;
- `frontend/script.js`: funcionalidades e comunicação com a API;
- `plantario.db`: banco de dados SQLite.

---

Projeto acadêmico — Sistemas de Informação.
