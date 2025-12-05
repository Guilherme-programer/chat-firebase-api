# 💬 Chat API - Backend Firebase

Este é o backend de um sistema de chat completo, implementado com **Firebase Functions (Express + TypeScript)**, **Firestore** para persistência, **Firebase Authentication (JWT)** para controle de acesso e **Firebase Realtime Database** para comunicação em tempo real (WebSockets-like).

## 🚀 Requisitos

* Node.js (LTS recomendado)
* Conta Firebase e projeto configurado
* Firebase CLI instalado globalmente (`npm install -g firebase-tools`)

## 🛠️ Instalação e Setup

1.  **Clone o repositório:**
    ```bash
    git clone <seu-repositorio>
    cd <seu-repositorio>
    ```

2.  **Entre na pasta das Functions e instale as dependências:**
    ```bash
    cd functions
    npm install
    ```

3.  **Login no Firebase:**
    ```bash
    firebase login
    ```

4.  **Associe o projeto (se não estiver associado):**
    ```bash
    firebase use --add
    # Selecione seu projeto na lista
    ```

5.  **Configure as Regras de Segurança:**
    Copie os arquivos `firestore.rules` e `database.rules` para a raiz do seu projeto Firebase.
    *Isso é crucial para o controle de permissões.*

## 💻 Como Rodar em Modo Local

Use o **Firebase Emulators** para rodar a API e os serviços localmente.

1.  **Inicie os Emuladores:**
    ```bash
    firebase emulators:start
    ```
2.  A API REST estará disponível em:
    `http://localhost:5001/<seu-projeto-id>/us-central1/api`

## 🧪 Testando a API REST (Postman / cURL)

### 1. Criar Usuário

* **Endpoint:** `POST /users`
* **Corpo (JSON):**
    ```json
    {
      "name": "Nome do Usuário",
      "login": "usuario.teste",
      "password": "senhaSegura123"
    }
    ```

### 2. Login

* **Endpoint:** `POST /users/login`
* **Corpo (JSON):**
    ```json
    {
      "login": "usuario.teste",
      "password": "senhaSegura123"
    }
    ```
* **Resposta:** Retorna `{ "token": "seu.jwt.aqui" }`. **Use este token em todos os pedidos protegidos.**

### 3. Criar Sala (Protegido)

* **Endpoint:** `POST /rooms`
* **Header:** `Authorization: Bearer <seu.jwt.aqui>`
* **Corpo (JSON):**
    ```json
    {
      "name": "Sala Pública de Teste",
      "description": "Uma sala para todos",
      "type": "public"
    }
    ```
    *O `ownerId` é extraído do token JWT.*

### 4. Documentação Swagger/OpenAPI

A documentação completa dos endpoints está disponível em:
`http://localhost:5001/<REDES>/us-central1/api/docs`

## ⚡ Comunicação em Tempo Real (Realtime Database)

O Realtime Database (RTDB) é usado para transmitir mensagens instantaneamente.

### 1. Estrutura de Mensagens no RTDB

As mensagens de salas e mensagens diretas são escritas no Firestore, mas *replicadas* para a seguinte estrutura no RTDB (para otimizar a latência de tempo real):