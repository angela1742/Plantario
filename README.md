# 🌱 Plantário

## 1. Sobre o projeto

O **Plantário** é uma aplicação web desenvolvida para registrar e acompanhar o desenvolvimento e os cuidados de plantas.

O sistema permite cadastrar, consultar, atualizar e excluir plantas. Também possibilita registrar informações sobre o crescimento e os cuidados de cada planta.

O projeto é composto por uma API REST desenvolvida em Python com FastAPI e um frontend desenvolvido com HTML, CSS e JavaScript.

## 2. Tecnologias utilizadas

### Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- Uvicorn

### Frontend
- HTML
- CSS
- JavaScript

## 3. Estrutura do banco de dados

O sistema utiliza SQLite para armazenar os dados e SQLAlchemy para realizar o mapeamento das tabelas.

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

Ao excluir uma planta, seus registros de crescimento e cuidados associados também são excluídos.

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
| POST | `/plantas/{planta_id}/registros` | Cadastrar um registro de crescimento |
| GET | `/plantas/{planta_id}/registros` | Listar os registros de uma planta |
| GET | `/plantas/{planta_id}/registros/{registro_id}` | Consultar um registro |
| PUT | `/plantas/{planta_id}/registros/{registro_id}` | Atualizar um registro |
| DELETE | `/plantas/{planta_id}/registros/{registro_id}` | Excluir um registro |

### Cuidados

| Método | Rota | Descrição |
|---|---|---|
| POST | `/plantas/{planta_id}/cuidados` | Cadastrar um cuidado |
| GET | `/plantas/{planta_id}/cuidados` | Listar os cuidados de uma planta |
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
- A API verifica a existência da planta antes de cadastrar registros ou cuidados.

Quando uma planta, registro ou cuidado não é encontrado, a API retorna uma resposta de erro HTTP 404.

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

## 7. Frontend

O frontend foi desenvolvido com HTML, CSS e JavaScript.

A interface permite:

- Cadastrar plantas;
- Visualizar as plantas cadastradas;
- Atualizar informações das plantas;
- Excluir plantas;
- Cadastrar e consultar registros de crescimento;
- Cadastrar e consultar cuidados;
- Realizar operações por meio da comunicação com a API REST;
- Apresentar mensagens de retorno das operações.

O JavaScript utiliza requisições HTTP para consumir os endpoints da API.

## 8. Banco de dados e persistência

O projeto utiliza SQLite como banco de dados.

A conexão é realizada por meio do SQLAlchemy, que permite a comunicação entre a aplicação Python e as tabelas do banco.

Na execução local, os dados ficam armazenados no arquivo SQLite do projeto.

Na publicação gratuita do Render, o armazenamento local não possui garantia de persistência após reinicializações ou novas implantações do serviço.

## 9. Publicação

O projeto está disponível publicamente na internet.

### Frontend — GitHub Pages

https://angela1742.github.io/Plantario/

### Backend — Render

https://plantario-api-jrce.onrender.com

### Documentação interativa da API

https://plantario-api-jrce.onrender.com/docs

A API e o frontend estão publicados separadamente e se comunicam por meio de requisições HTTP.

## 10. Como executar o projeto localmente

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
pip install -r requirements.txt
```

Inicie o servidor:

```bash
uvicorn main:app --reload
```

A API estará disponível localmente em:

```text
http://127.0.0.1:8000
```

A documentação interativa poderá ser acessada em:

```text
http://127.0.0.1:8000/docs
```

## 11. Estrutura dos arquivos

- `main.py`: implementação da API e suas rotas;
- `models.py`: modelos e relacionamentos do banco de dados;
- `schemas.py`: estruturas e validações dos dados;
- `database.py`: configuração da conexão com o banco de dados;
- `requirements.txt`: dependências do projeto;
- `index.html`: estrutura do frontend;
- `style.css`: estilização do frontend;
- `script.js`: comunicação do frontend com a API;
- `frontend/`: diretório que contém os arquivos do frontend.

---

**Projeto acadêmico — Sistemas de Informação.**
