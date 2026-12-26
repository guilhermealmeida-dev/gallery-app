# Contrato da API — PicNest

> **Documento:** `frontend/docs/architecture/api-contract.md`  
> **Projeto:** PicNest  
> **Status:** Em construção  
> **Objetivo:** Documentar como o Front-end se comunica com o Back-end, quais dados são enviados e recebidos e quais comportamentos precisam ser respeitados na integração.

---

## 1. O que é o contrato da API?

O contrato da API define como o Front-end e o Back-end se comunicam.

Ele documenta:
- Quais endpoints estão disponíveis.
- Quais informações devem ser enviadas.
- Quais informações são retornadas.
- Quais códigos HTTP podem ser recebidos.
- Como os erros são apresentados.

O objetivo é permitir que as duas partes trabalhem de forma independente, seguindo as mesmas definições.

## 2. Configuração conhecida

| Informação | Valor |
|---|---|
| Back-end | Node.js + TypeScript + Express |
| Banco de dados | PostgreSQL |
| Autenticação | JWT |
| Armazenamento do token | localStorage |
| Porta padrão observada | 4000 |
| URL local esperada | `http://localhost:4000` |

> A configuração efetiva depende das variáveis de ambiente do Back-end.

## 3. Autenticação

### 3.1. Endpoints identificados

As rotas abaixo foram identificadas em `backend/src/routes/auth-routes.ts`.

| Método | Endpoint | Finalidade |
|---|---|---|
| POST | `/auth/register` | Cadastrar usuário |
| POST | `/auth/login` | Autenticar usuário |
| GET | `/auth/confirm-email` | Confirmar e-mail |
| POST | `/auth/send-forgot-password` | Solicitar recuperação de senha |
| GET | `/auth/reset-password/validate` | Validar token de recuperação |
| POST | `/auth/reset-password` | Redefinir senha |

A existência das rotas no código foi identificada, mas isso não significa que todos os fluxos já foram testados de ponta a ponta.

### 3.2. Login

**Endpoint:** `POST /auth/login`

**Envio esperado:**

```json
{
  "email": "usuario@email.com",
  "password": "senha"
}
```

**Retorno observado na implementação de `loginUserService`:**

```json
{
  "token": "JWT",
  "user": {
    "id": "identificador",
    "name": "Nome do usuário",
    "email": "usuario@email.com",
    "avatar": null
  }
}
```

O serviço:
1. Procura o usuário pelo e-mail.
2. Verifica se o e-mail foi confirmado.
3. Compara a senha enviada com o hash armazenado.
4. Gera um JWT.
5. Retorna o token e os dados do usuário.

O controller responde com HTTP `200` quando o login é bem-sucedido.

**Observação:** o retorno real identificado no serviço contém `avatar`, enquanto a documentação consultada descreve `albuns`. Essa diferença precisa ser alinhada entre Front-end e Back-end.

### 3.3. Como funciona o JWT

JWT significa JSON Web Token.

É um token utilizado para identificar um usuário autenticado nas requisições seguintes.

Fluxo identificado:

1. O usuário informa e-mail e senha.
2. O Front-end envia os dados para `/auth/login`.
3. O Back-end valida as credenciais.
4. O Back-end gera e retorna um JWT.
5. O Front-end armazena o token.
6. O Front-end utiliza o token nas requisições que exigem autenticação.

O token é enviado no cabeçalho:

```http
Authorization: Bearer TOKEN
```

O middleware `authGuard` verifica o token e disponibiliza os dados do usuário em `request.user`.

O payload identificado contém:

```json
{
  "id": "identificador",
  "email": "usuario@email.com"
}
```

**Importante:** autenticação confirma quem é o usuário. Autorização determina quais recursos ele pode acessar.

### 3.4. Validação do JWT no Back-end

No arquivo `backend/src/utils/jwt.ts`, foram identificadas três funções:

- `jwtGenerateToken()`: gera o token.
- `jwtVerify()`: verifica a assinatura do token e recupera os dados.
- `jwtdecode()`: apenas decodifica o token, sem verificar sua assinatura.

A função de geração observada utiliza `jwt.sign()` sem configurar explicitamente `expiresIn`.

Portanto, ainda não identificamos uma expiração configurada nessa função.

### 3.5. Rotas protegidas

No arquivo `backend/src/routes/user-route.ts`, o middleware `authGuard` é aplicado ao roteador inteiro.

Isso significa que as rotas de usuário exigem autenticação.

Endpoints identificados:

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | `/user/me` | Consultar o perfil |
| PUT | `/user/me` | Atualizar o perfil |
| PUT | `/user/me/avatar` | Atualizar avatar |
| GET | `/user/me/avatar` | Consultar avatar |

O endpoint `/user/me` utiliza o identificador do usuário autenticado, obtido por `request.user.id`.

O Front-end não deve escolher livremente o ID do usuário para consultar esses dados.

## 4. Estratégia de armazenamento e envio do JWT

<badge color="success">Decisão confirmada com o Back-end</badge>

Foi definido que o Front-end receberá o JWT na resposta do login e armazenará o token no `localStorage` do navegador.

### 4.1. Fluxo da autenticação

1. O usuário informa e-mail e senha.
2. O Front-end envia as credenciais para `/auth/login`.
3. O Back-end valida os dados.
4. O Back-end retorna o JWT e os dados do usuário.
5. O Front-end armazena o token no `localStorage`.
6. Nas próximas requisições protegidas, o Front-end envia o token no cabeçalho `Authorization`.

### 4.2. Persistência da sessão

O `localStorage` mantém os dados armazenados mesmo após atualizar a página ou fechar e abrir novamente o navegador.

Isso permite que o Front-end recupere o token quando a aplicação for carregada novamente.

Entretanto, a existência do token no armazenamento não significa que ele ainda seja válido. O Back-end continua responsável por verificar sua assinatura e validade.

### 4.3. Cuidados de segurança

O `localStorage` pode ser acessado por JavaScript executado na aplicação. Por isso, uma vulnerabilidade XSS (Cross-Site Scripting) pode permitir que um script malicioso leia o token.

Cuidados necessários:
- Evitar inserir conteúdo não confiável diretamente no HTML.
- Não utilizar `localStorage` para armazenar senhas.
- Validar e tratar corretamente os dados recebidos.
- Evitar dependências vulneráveis.
- Manter as práticas de segurança da aplicação.

A escolha pelo `localStorage` foi confirmada, mas seus riscos precisam ser considerados na implementação.

### 4.4. Decisões ainda pendentes

- Definir o tempo de validade do JWT.
- Confirmar se haverá refresh token.
- Definir o comportamento do Front-end quando o token expirar.
- Definir como será realizado o logout e a limpeza do token.

## 5. Perfil e avatar

### 5.1. Consulta do perfil

O serviço `getUserService()` retorna:

```json
{
  "id": "identificador",
  "email": "usuario@email.com",
  "name": "Nome do usuário",
  "albuns": []
}
```

Foi identificado que `albuns` está temporariamente fixo como um array vazio nesse serviço.

### 5.2. Atualização do perfil

O serviço `updateUserService()` permite atualizar nome e/ou senha.

A senha é armazenada como hash utilizando bcrypt.

O retorno observado inclui os dados do usuário e seus álbuns.

### 5.3. Avatar

Foram identificadas duas operações:

- Atualização do avatar por `PUT /user/me/avatar`.
- Consulta do avatar por `GET /user/me/avatar`.

O serviço utiliza armazenamento compatível com S3 e recupera o arquivo como `Buffer`.

Os controllers retornam o conteúdo dentro de um objeto JSON:

```json
{
  "avatar": "conteúdo do arquivo"
}
```

**Ponto de atenção:** ainda precisamos confirmar como o conteúdo binário serializado chega ao navegador e qual será a melhor forma de convertê-lo em uma imagem exibível no Front-end.

Não devemos assumir que o Back-end retorna uma URL de imagem.

## 6. Formato de erros da API

Arquivo analisado: `backend/src/utils/error-response.ts`.

Foi identificado que todos os erros tratados pelo `errorResponse()` seguem esta estrutura:

```json
{
  "error": {
    "code": "identificador_do_erro",
    "message": "Mensagem do erro",
    "details": null
  }
}
```

### 6.1. Responsabilidade dos campos

| Campo | Significado |
|---|---|
| `error.code` | Identificador do erro |
| `error.message` | Mensagem descritiva |
| `error.details` | Informações adicionais, quando disponíveis |

O status HTTP é definido separadamente por `error.status`.

### 6.2. Tratamento no Front-end

O Axios disponibiliza as informações da resposta de erro em:

- `error.response.status`: código HTTP.
- `error.response.data`: conteúdo JSON retornado pela API.
- `error.response.data.error.code`: identificador do erro.
- `error.response.data.error.message`: mensagem.
- `error.response.data.error.details`: detalhes adicionais.

Assim, o Front-end poderá identificar o tipo de erro e apresentar uma mensagem adequada ao usuário.

### 6.3. Erros identificados

| Situação | Status identificado |
|---|---:|
| Credenciais inválidas | 401 |
| Usuário não encontrado | 404 |
| E-mail não confirmado | 403 |
| Token inválido | 400 |
| Usuário não autenticado | 401 |
| Limite de solicitações excedido | 429 |
| Erro interno | 500 |

**Pontos de atenção:**
- Foi encontrada uma divergência na definição de status do erro de e-mail já cadastrado: a implementação observada utiliza `400`, enquanto a documentação consultada indica `409`.
- Também precisamos avaliar se token inválido deve utilizar `401`, em vez de `400`.

## 7. Fluxo de comunicação entre Front-end e Back-end

O fluxo geral de uma requisição autenticada será:

1. O usuário realiza uma ação no Front-end.
2. O Front-end chama o serviço responsável pela operação.
3. O serviço envia a requisição HTTP para o Back-end.
4. O token JWT é enviado quando a rota exige autenticação.
5. O Back-end executa as validações e regras de negócio.
6. O Back-end consulta ou modifica os dados necessários.
7. A API retorna uma resposta de sucesso ou erro.
8. O Front-end interpreta a resposta e atualiza a interface.

Responsabilidades:

| Camada | Responsabilidade |
|---|---|
| Página | Apresentar a interface e interagir com o usuário |
| Componente | Construir partes reutilizáveis da interface |
| Serviço | Realizar chamadas à API |
| Contexto de autenticação | Compartilhar o estado da sessão |
| Back-end | Validar requisições e executar regras de negócio |
| Banco de dados | Persistir informações |
| Storage | Armazenar arquivos e imagens |

## 8. Impacto na arquitetura do Front-end

As informações levantadas serão utilizadas para implementar:

| Elemento | Responsabilidade |
|---|---|
| Cliente Axios | Centralizar a comunicação HTTP |
| Serviço de autenticação | Realizar login, cadastro e operações de autenticação |
| AuthContext | Compartilhar o usuário e o estado da autenticação |
| AuthProvider | Disponibilizar o contexto para a aplicação |
| ProtectedRoute | Restringir páginas que exigem autenticação |
| Tipos TypeScript | Representar os dados recebidos e enviados |

A proteção das rotas no React serve para controlar a navegação. A segurança real dos dados continua sendo responsabilidade do Back-end, que precisa validar o token nas requisições protegidas.

## 9. Decisões pendentes com o Back-end

### 9.1. Expiração e renovação do token

- Qual será o tempo de validade do JWT?
- Existe ou será implementado um refresh token?
- O que acontece quando o token expira?
- O usuário precisará fazer login novamente?

### 9.2. Google OAuth

- A autenticação com Google já está implementada?
- Qual será o fluxo de comunicação com o Front-end?
- Como o token ou a sessão será entregue ao navegador?

### 9.3. Avatar

- O Back-end pretende retornar o avatar como Buffer serializado, URL ou outro formato?
- Existe algum endpoint ou estratégia planejada para disponibilizar a imagem?

### 9.4. Alinhamento da documentação

- Corrigir a divergência entre `avatar` e `albuns` no retorno do login.
- Confirmar o status HTTP para e-mail já cadastrado.
- Avaliar o status HTTP para token inválido.

---

## 10. Próxima etapa

Após confirmar as decisões pendentes, avançar para a implementação da autenticação no Front-end.

Ordem planejada:

1. Configurar o cliente Axios.
2. Criar os tipos de autenticação.
3. Implementar o serviço de autenticação.
4. Criar o AuthContext e o AuthProvider.
5. Implementar a recuperação da sessão pelo `localStorage`.
6. Implementar a proteção das rotas.
7. Integrar as telas de login e cadastro com a API.
8. Testar os fluxos de autenticação.

> **Observação:** este documento registra o que foi identificado no código analisado e as decisões confirmadas com o responsável pelo Back-end. Itens ainda não confirmados devem permanecer como pendências, e não como funcionalidades garantidas.












---------

# Contrato da API — PicNest

> **Documento:** API Contract  
> **Versão:** 1.0  
> **Status:** Em análise  
> **Módulo:** Autenticação  
> **Responsabilidade:** Registrar os contratos de comunicação entre Front-end e Back-end.

---

## 1. O que é um contrato de API?

O contrato de uma API define como o Front-end e o Back-end devem se comunicar.

Ele especifica:

- Quais endpoints estão disponíveis.
- Quais métodos HTTP devem ser utilizados.
- Quais informações devem ser enviadas.
- Quais informações serão recebidas.
- Quais respostas e erros podem ocorrer.

O Front-end deve respeitar esse contrato ao realizar as requisições para o Back-end.

## 2. Configuração conhecida da API

| Informação | Valor |
|---|---|
| Tecnologia | Node.js + Express |
| Formato de comunicação | JSON |
| Host padrão | localhost |
| Porta padrão | 4000 |
| URL base esperada | http://localhost:4000 |
| Prefixo de autenticação | `/auth` |

**Observação:** host e porta foram identificados no `server.ts`. Os valores podem ser alterados pelas configurações de ambiente.

## 3. Autenticação — Login

### Endpoint

| Propriedade | Valor |
|---|---|
| Método HTTP | POST |
| Caminho | `/auth/login` |
| Content-Type | `application/json` |
| Autenticação prévia | Não exige |
| Resposta de sucesso | HTTP 200 |

**Finalidade:** autenticar um usuário utilizando e-mail e senha.

### 3.1. Dados enviados — Request Body

Schema: `AuthenticateInputSchema`

```json
{
  "email": "usuario@email.com",
  "password": "123456"
}
```

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `email` | string (email) | Sim | E-mail do usuário |
| `password` | string (password) | Sim | Senha de acesso |

### 3.2. Resposta de sucesso — Response Body

Schema: `AuthenticateOutputSchema`

```json
{
  "token": "JWT_RECEBIDO_DA_API",
  "user": {
    "id": "uuid-do-usuario",
    "name": "João Silva",
    "email": "joao@email.com",
    "albuns": []
  }
}
```

| Campo | Tipo | Descrição |
|---|---|---|
| `token` | string | Token JWT utilizado nas próximas requisições |
| `user` | object | Dados do usuário autenticado |

### 3.3. Dados do usuário — UserOutputSchema

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string (UUID) | Identificador único do usuário |
| `name` | string | Nome do usuário |
| `email` | string (email) | E-mail cadastrado |
| `albuns` | array | Álbuns associados ao usuário |

### 3.4. Estrutura dos álbuns — AlbumOutputSchema

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string (UUID) | Identificador do álbum |
| `name` | string | Nome do álbum |
| `userid` | string (UUID) | Identificador do usuário proprietário |

**Observação:** o schema do usuário documenta o campo `albuns` dentro da resposta de autenticação. Ainda precisamos verificar se a implementação real retorna essa lista no login.

## 4. Possíveis respostas de erro

| HTTP | Código / situação | Significado |
|---|---|---|
| 400 | `schema_validator` | Dados enviados inválidos ou incompletos |
| 401 | `invalid_credentials` | E-mail ou senha incorretos |
| 403 | `user_not_verified` | Conta ainda não verificada |
| 500 | `InternalServerError` | Erro interno do servidor |

O Front-end deverá tratar essas respostas e apresentar mensagens adequadas ao usuário.

## 5. Comportamento esperado no Front-end

Após o usuário clicar em Entrar:

1. O Front-end coleta o e-mail e a senha.
2. Envia os dados para `POST /auth/login`.
3. Aguarda a resposta da API.
4. Em caso de sucesso, recebe `token` e `user`.
5. Utiliza as informações recebidas para estabelecer a sessão do usuário.
6. Em caso de erro, apresenta uma mensagem adequada.

**Importante:** a estratégia de armazenamento do JWT e de persistência da sessão ainda não foi definida.

## 6. Relação com a arquitetura Front-end

O contrato servirá de referência para implementar:

- Serviço de autenticação (`auth service`): responsável pelas requisições de login.
- Tipos TypeScript: representam os dados enviados e recebidos.
- AuthContext: poderá compartilhar os dados da sessão entre componentes.
- ProtectedRoute: controlará a navegação para páginas protegidas.

Esses componentes ainda precisam ser implementados.

## 7. Arquivos de referência do Back-end

| Arquivo | Responsabilidade |
|---|---|
| `src/routes/auth-routes.ts` | Definição das rotas de autenticação |
| `src/app.ts` | Registro das rotas na aplicação |
| `src/server.ts` | Inicialização do servidor |
| `docs/paths/auth/sign-in.json` | Documentação do endpoint de login |
| `docs/schemas/auth-schema.json` | Schemas de entrada e saída da autenticação |
| `docs/schemas/user-schema.json` | Estrutura dos dados do usuário e dos álbuns |

## 8. Pendências de validação

- [ ] Conferir se a implementação do login corresponde à documentação.
- [ ] Verificar a resposta real do endpoint.
- [ ] Confirmar como o JWT é enviado nas próximas requisições.
- [ ] Identificar a estratégia de persistência da sessão.
- [ ] Verificar se o login retorna os álbuns do usuário.
- [ ] Documentar os demais endpoints de autenticação.

---

**Regra de manutenção:** sempre que um contrato da API for analisado ou alterado, atualizar este documento para manter o Front-end alinhado ao Back-end.



# Contrato da API — PicNest

> **Documento:** `frontend/docs/architecture/api-contract.md`  
> **Projeto:** PicNest  
> **Status:** Em construção  
> **Objetivo:** Documentar como o Front-end se comunica com o Back-end, quais dados são enviados e recebidos e quais comportamentos precisam ser respeitados na integração.

---

## 1. O que é o contrato da API?

O contrato da API define como o Front-end e o Back-end se comunicam.

Ele documenta:
- Quais endpoints estão disponíveis.
- Quais informações devem ser enviadas.
- Quais informações são retornadas.
- Quais códigos HTTP podem ser recebidos.
- Como os erros são apresentados.

O objetivo é permitir que as duas partes trabalhem de forma independente, mas seguindo as mesmas definições.

## 2. Configuração conhecida

| Informação | Valor |
|---|---|
| Back-end | Node.js + TypeScript + Express |
| Banco de dados | PostgreSQL |
| Autenticação | JWT |
| Porta padrão observada | 4000 |
| URL local esperada | `http://localhost:4000` |

> A configuração efetiva depende das variáveis de ambiente do Back-end.

## 3. Autenticação

### 3.1. Endpoints identificados

As rotas abaixo foram identificadas em `backend/src/routes/auth-routes.ts`.

| Método | Endpoint | Finalidade |
|---|---|---|
| POST | `/auth/register` | Cadastrar usuário |
| POST | `/auth/login` | Autenticar usuário |
| GET | `/auth/confirm-email` | Confirmar e-mail |
| POST | `/auth/send-forgot-password` | Solicitar recuperação de senha |
| GET | `/auth/reset-password/validate` | Validar token de recuperação |
| POST | `/auth/reset-password` | Redefinir senha |

A existência das rotas no código foi identificada, mas isso não significa que todos os fluxos já foram testados de ponta a ponta.

### 3.2. Login

**Endpoint:** `POST /auth/login`

**Envio esperado:**

```json
{
  "email": "usuario@email.com",
  "password": "senha"
}
```

**Retorno observado na implementação de `loginUserService`:**

```json
{
  "token": "JWT",
  "user": {
    "id": "identificador",
    "name": "Nome do usuário",
    "email": "usuario@email.com",
    "avatar": null
  }
}
```

O serviço:
1. Procura o usuário pelo e-mail.
2. Verifica se o e-mail foi confirmado.
3. Compara a senha enviada com o hash armazenado.
4. Gera um JWT.
5. Retorna o token e os dados do usuário.

O controller responde com HTTP `200` quando o login é bem-sucedido.

**Observação:** o retorno real identificado no serviço contém `avatar`, enquanto a documentação consultada descreve `albuns`. Essa diferença precisa ser alinhada entre Front-end e Back-end.

### 3.3. Como funciona o JWT

JWT significa JSON Web Token.

É um token utilizado para identificar um usuário autenticado nas requisições seguintes.

Fluxo identificado:

1. O usuário informa e-mail e senha.
2. O Front-end envia os dados para `/auth/login`.
3. O Back-end valida as credenciais.
4. O Back-end gera e retorna um JWT.
5. O Front-end utiliza o token nas requisições que exigem autenticação.

O token é enviado no cabeçalho:

```http
Authorization: Bearer TOKEN
```

O middleware `authGuard` verifica o token e disponibiliza os dados do usuário em `request.user`.

O payload identificado contém:

```json
{
  "id": "identificador",
  "email": "usuario@email.com"
}
```

**Importante:** autenticação confirma quem é o usuário. Autorização determina quais recursos ele pode acessar.

### 3.4. Validação do JWT no Back-end

No arquivo `backend/src/utils/jwt.ts`, foram identificadas três funções:

- `jwtGenerateToken()`: gera o token.
- `jwtVerify()`: verifica a assinatura do token e recupera os dados.
- `jwtdecode()`: apenas decodifica o token, sem verificar sua assinatura.

A função de geração observada utiliza `jwt.sign()` sem configurar explicitamente `expiresIn`.

Portanto, ainda não identificamos uma expiração configurada nessa função.

### 3.5. Rotas protegidas

No arquivo `backend/src/routes/user-route.ts`, o middleware `authGuard` é aplicado ao roteador inteiro.

Isso significa que as rotas de usuário exigem autenticação.

Endpoints identificados:

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | `/user/me` | Consultar o perfil |
| PUT | `/user/me` | Atualizar o perfil |
| PUT | `/user/me/avatar` | Atualizar avatar |
| GET | `/user/me/avatar` | Consultar avatar |

O endpoint `/user/me` utiliza o identificador do usuário autenticado, obtido por `request.user.id`.

O Front-end não deve escolher livremente o ID do usuário para consultar esses dados.

## 4. Perfil e avatar

### 4.1. Consulta do perfil

O serviço `getUserService()` retorna:

```json
{
  "id": "identificador",
  "email": "usuario@email.com",
  "name": "Nome do usuário",
  "albuns": []
}
```

Foi identificado que `albuns` está temporariamente fixo como um array vazio nesse serviço.

### 4.2. Atualização do perfil

O serviço `updateUserService()` permite atualizar nome e/ou senha.

A senha é armazenada como hash utilizando bcrypt.

O retorno observado inclui os dados do usuário e seus álbuns.

### 4.3. Avatar

Foram identificadas duas operações:

- Atualização do avatar por `PUT /user/me/avatar`.
- Consulta do avatar por `GET /user/me/avatar`.

O serviço utiliza armazenamento compatível com S3 e recupera o arquivo como `Buffer`.

Os controllers retornam o conteúdo dentro de um objeto JSON:

```json
{
  "avatar": "conteúdo do arquivo"
}
```

**Ponto de atenção:** ainda precisamos confirmar como o conteúdo binário serializado chega ao navegador e qual será a melhor forma de convertê-lo em uma imagem exibível no Front-end.

Não devemos assumir que o Back-end retorna uma URL de imagem.

## 5. Formato de erros da API

Arquivo analisado: `backend/src/utils/error-response.ts`.

Foi identificado que todos os erros tratados pelo `errorResponse()` seguem esta estrutura:

```json
{
  "error": {
    "code": "identificador_do_erro",
    "message": "Mensagem do erro",
    "details": null
  }
}
```

### 5.1. Responsabilidade dos campos

| Campo | Significado |
|---|---|
| `error.code` | Identificador do erro |
| `error.message` | Mensagem descritiva |
| `error.details` | Informações adicionais, quando disponíveis |

O status HTTP é definido separadamente por `error.status`.

### 5.2. Tratamento no Front-end

O Axios disponibiliza as informações da resposta de erro em:

- `error.response.status`: código HTTP.
- `error.response.data`: conteúdo JSON retornado pela API.
- `error.response.data.error.code`: identificador do erro.
- `error.response.data.error.message`: mensagem.
- `error.response.data.error.details`: detalhes adicionais.

Assim, o Front-end poderá identificar o tipo de erro e apresentar uma mensagem adequada ao usuário.

### 5.3. Erros identificados

Entre os casos observados no Back-end:

| Situação | Status identificado |
|---|---:|
| Credenciais inválidas | 401 |
| Usuário não encontrado | 404 |
| E-mail não confirmado | 403 |
| Token inválido | 400 |
| Usuário não autenticado | 401 |
| Limite de solicitações excedido | 429 |
| Erro interno | 500 |

**Ponto de atenção:** foi encontrada uma divergência na definição de status do erro de e-mail já cadastrado: a implementação observada utiliza `400`, enquanto a documentação consultada indica `409`.

Também precisamos avaliar se token inválido deve utilizar `401`, em vez de `400`.

## 6. Fluxo de comunicação entre Front-end e Back-end

O fluxo geral de uma requisição autenticada será:

1. O usuário realiza uma ação no Front-end.
2. O Front-end chama o serviço responsável pela operação.
3. O serviço envia a requisição HTTP para o Back-end.
4. O Back-end executa as validações e regras de negócio.
5. O Back-end consulta ou modifica os dados necessários.
6. A API retorna uma resposta de sucesso ou erro.
7. O Front-end interpreta a resposta e atualiza a interface.

Responsabilidades:

| Camada | Responsabilidade |
|---|---|
| Página | Apresentar a interface e interagir com o usuário |
| Componente | Construir partes reutilizáveis da interface |
| Serviço | Realizar chamadas à API |
| Contexto de autenticação | Compartilhar o estado da sessão |
| Back-end | Validar requisições e executar regras de negócio |
| Banco de dados | Persistir informações |
| Storage | Armazenar arquivos e imagens |

## 7. Impacto na arquitetura do Front-end

As informações levantadas serão utilizadas para implementar:

| Elemento | Responsabilidade |
|---|---|
| Serviço de autenticação | Realizar login, cadastro e operações de autenticação |
| Cliente Axios | Centralizar a comunicação HTTP |
| AuthContext | Compartilhar o usuário e o estado da autenticação |
| AuthProvider | Disponibilizar o contexto para a aplicação |
| ProtectedRoute | Restringir páginas que exigem autenticação |
| Tipos TypeScript | Representar os dados recebidos e enviados |

A proteção das rotas no React serve para controlar a navegação. A segurança real dos dados continua sendo responsabilidade do Back-end, que precisa validar o token nas requisições protegidas.

## 8. Decisões pendentes com o Back-end

Os pontos abaixo ainda precisam ser confirmados antes de finalizar a arquitetura de autenticação.

### 8.1. Armazenamento e persistência do JWT

- O Back-end utilizará cookies `HttpOnly`?
- Ou retornará o JWT para o Front-end armazenar?
- Como a sessão será mantida após atualizar a página?

Essa decisão influencia diretamente a implementação do AuthContext e do cliente Axios.

### 8.2. Expiração e renovação do token

- Qual será o tempo de validade do JWT?
- Existe ou será implementado um refresh token?
- O que acontece quando o token expira?
- O usuário precisará fazer login novamente?

### 8.3. Google OAuth

- A autenticação com Google já está implementada?
- Qual será o fluxo de comunicação com o Front-end?
- Como o token ou a sessão será entregue ao navegador?

### 8.4. Avatar

- O Back-end pretende retornar o avatar como Buffer serializado, URL ou outro formato?
- Existe algum endpoint ou estratégia planejada para disponibilizar a imagem?

### 8.5. Alinhamento da documentação

- Corrigir a divergência entre `avatar` e `albuns` no retorno do login.
- Confirmar o status HTTP para e-mail já cadastrado.
- Avaliar o status HTTP para token inválido.

---

## 9. Próxima etapa

Após confirmar as decisões pendentes com o responsável pelo Back-end, avançar para a implementação da autenticação no Front-end.

Ordem planejada:

1. Definir a estratégia de sessão.
2. Configurar o cliente Axios.
3. Criar os tipos de autenticação.
4. Implementar o serviço de autenticação.
5. Criar o AuthContext e o AuthProvider.
6. Implementar a proteção das rotas.
7. Integrar as telas de login e cadastro com a API.
8. Testar os fluxos de autenticação.

> **Observação:** este documento registra o que foi identificado no código analisado até o momento. Itens ainda não confirmados devem permanecer como pendências, e não como funcionalidades garantidas.


