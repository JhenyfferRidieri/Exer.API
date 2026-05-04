# Exer.API

API em Node.js com Express para CRUD de produtos.

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie a API:

```bash
npm start
```

A API ficara disponivel em:

```text
http://localhost:3000
```

## Endpoints

### GET /products

Lista todos os produtos.

### GET /products/:id

Busca um produto pelo ID.

### POST /products

Cria um produto.

Exemplo:

```json
{
  "name": "Monitor",
  "price": 900
}
```

Retorna `201` quando o preco e valido.

### PUT /products/:id

Atualiza um produto existente pelo ID.

Para testar a atividade, envie apenas o campo `price` no body:

```json
{
  "price": 150
}
```

Regras:

- Preco maior que zero: retorna `200`.
- Preco zero: retorna `400`.
- Preco negativo: retorna `400`.
- ID inexistente: retorna `404`.

### DELETE /products/:id

Remove um produto.

Retornos:

- Produto removido: `204`.
- ID inexistente: `404`.

## Thunder Client

Importe o arquivo `thunder-collection.json` no Thunder Client. Ele contem os endpoints GET, POST, PUT e DELETE organizados na pasta `Produtos CRUD`.

## Desafio: Controller em Node.js, C# e Java

Semelhancas:

- Todos recebem requisicoes HTTP.
- Todos chamam uma camada de service para aplicar regras de negocio.
- Todos retornam respostas HTTP com status code e dados em JSON.
- Todos organizam endpoints por recurso, como `products`.

Diferencas:

- Em Node.js com Express, o controller geralmente usa funcoes com `req` e `res`.
- Em C# com ASP.NET, o controller costuma ser uma classe que herda de `ControllerBase` e usa atributos como `[HttpGet]`, `[HttpPost]`, `[HttpPut]` e `[HttpDelete]`.
- Em Java com Spring Boot, o controller costuma ser uma classe anotada com `@RestController` e usa anotacoes como `@GetMapping`, `@PostMapping`, `@PutMapping` e `@DeleteMapping`.
- Node.js e mais flexivel e menos verboso. C# e Java normalmente usam tipagem forte, classes, DTOs e injecao de dependencia de forma mais estruturada.
