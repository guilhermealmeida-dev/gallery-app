# Arquitetura de Software — PicNest

## 1. Visão Geral

O PicNest utiliza uma arquitetura cliente-servidor,
composta por uma aplicação web responsável pela
interface do usuário e uma API REST responsável
pelo processamento das operações e gerenciamento
dos recursos do sistema.

## 2. Componentes Principais

- Front-end: aplicação web desenvolvida com React,
  Vite e TypeScript.
- Back-end: API REST desenvolvida com Node.js,
  Express e TypeScript.
- Banco de Dados: PostgreSQL.
- Armazenamento de Imagens: Supabase Storage.

## 3. Comunicação

O Front-end se comunica com o Back-end por meio
de requisições HTTP à API REST.

O Back-end é responsável por processar as
solicitações, aplicar as regras de negócio e
interagir com o banco de dados e o armazenamento
de imagens.

## 4. Objetivo Arquitetural

Organizar o sistema em componentes com
responsabilidades bem definidas, facilitando
sua manutenção, evolução e integração.
