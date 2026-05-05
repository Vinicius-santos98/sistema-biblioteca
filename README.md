# Sistema de Gerenciamento de Biblioteca

Este projeto foi desenvolvido em TypeScript para simular o gerenciamento simples de uma biblioteca pública.

## Funcionalidades

- Cadastrar livros no acervo.
- Registrar empréstimos de livros.
- Consultar a disponibilidade de um livro.
- Tratar erros, como:
  - Tentar emprestar livro inexistente.
  - Tentar consultar livro inexistente.
  - Tentar cadastrar livro com código repetido.
  - Tentar emprestar livro que já está emprestado.

## Estrutura do Projeto

```txt
sistema-biblioteca/
│
├── src/
│   ├── models/
│   │   └── Livro.ts
│   │
│   ├── services/
│   │   └── Biblioteca.ts
│   │
│   └── index.ts
│
├── package.json
├── tsconfig.json
└── README.md