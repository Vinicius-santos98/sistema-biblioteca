import { Livro } from "../models/Livro";

export class Biblioteca {
  private acervo: Livro[];

  constructor() {
    this.acervo = [];
  }

  public adicionarLivro(livro: Livro): void {
    const livroJaExiste: Livro | undefined = this.buscarLivroPorCodigo(livro.codigo);

    if (livroJaExiste !== undefined) {
      throw new Error(`Já existe um livro cadastrado com o código ${livro.codigo}.`);
    }

    this.acervo.push(livro);
    console.log(`Livro "${livro.titulo}" adicionado ao acervo com sucesso.`);
  }

  public registrarEmprestimo(codigo: number): void {
    const livro: Livro | undefined = this.buscarLivroPorCodigo(codigo);

    if (livro === undefined) {
      throw new Error(`Não foi encontrado nenhum livro com o código ${codigo}.`);
    }

    if (livro.disponivel === false) {
      throw new Error(`O livro "${livro.titulo}" já está emprestado.`);
    }

    livro.disponivel = false;
    console.log(`Empréstimo do livro "${livro.titulo}" registrado com sucesso.`);
  }

  public consultarDisponibilidade(codigo: number): boolean {
    const livro: Livro | undefined = this.buscarLivroPorCodigo(codigo);

    if (livro === undefined) {
      throw new Error(`Não foi encontrado nenhum livro com o código ${codigo}.`);
    }

    return livro.disponivel;
  }

  public listarAcervo(): void {
    console.log("\n===== ACERVO DA BIBLIOTECA =====");

    if (this.acervo.length === 0) {
      console.log("Nenhum livro cadastrado.");
      return;
    }

    this.acervo.forEach((livro: Livro): void => {
      const status: string = livro.disponivel ? "Disponível" : "Emprestado";

      console.log(
        `Código: ${livro.codigo} | Título: ${livro.titulo} | Autor: ${livro.autor} | Status: ${status}`
      );
    });
  }

  private buscarLivroPorCodigo(codigo: number): Livro | undefined {
    return this.acervo.find((livro: Livro): boolean => livro.codigo === codigo);
  }
}