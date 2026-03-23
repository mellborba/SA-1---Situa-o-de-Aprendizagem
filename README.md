# API SA 1 - Node.Js + Express
API REST com Node.js e Express para gerenciar tarefas (CRUD), utilizando
armazenamento em memória (array), aplicando regras de negócio e retornando os status HTTP
corretos.

## Pré-requisitos
- Node.js instalado

## Como rodar

### Instalar dependências
```bash
npm i
```

### Iniciar o servidor
```bash
node index.js
```

### Acessar
Abra o navegador em: `http://localhost:3000´

## Endpoints

| Método | Endpoints | Descrição|
|--------|-----------|----------|
| POST | `/task` | Cria uma nova task |
| GET | `/task` | Lista todas as task's |
| GET | `/task/:id` | Busca uma task pelo id |
| PUT | `/filmes/:id` | Atualiza o status da task |
| DELETE | `/filmes/:id` | Remove uma task |


## Tecnologias
- Node.Js
- Express

## Notas
- Os dados são armazenados em memória (reiniciar o servidor apaga tudo)
