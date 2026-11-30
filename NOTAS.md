# Notas — Full Stack Open, Parte 1 (React)

## Conceitos

<!-- O que aprendi em cada seção, com minhas palavras. -->

### 1a — Introdução ao React

### 1b — JavaScript

### 1c — Estado de componente e event handlers

### 1d — Estado mais complexo e depuração

## Erros e soluções

### `sh: react-scripts: command not found`
- **Causa:** `npm audit fix --force` trocou o `react-scripts` pela versão `0.0.0` (vazia).
- **Solução:** `npm install react-scripts@5.0.1` e depois `npm start`.
- **Lição:** não usar `audit fix --force` em projeto Create React App; as vulnerabilidades
  são das ferramentas de build (ver com `npm audit --omit=dev`).

## Dúvidas para o 1:1

-
