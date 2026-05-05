import { Livro } from "./models/Livro";
import { Biblioteca } from "./services/Biblioteca";

function cadastrarLivros(biblioteca: Biblioteca): void {
  const livro1: Livro = new Livro(1, "Dom Casmurro", "Machado de Assis", true);
  const livro2: Livro = new Livro(2, "O Pequeno Príncipe", "Antoine de Saint-Exupéry", true);
  const livro3: Livro = new Livro(3, "A Revolução dos Bichos", "George Orwell", true);

  biblioteca.adicionarLivro(livro1);
  biblioteca.adicionarLivro(livro2);
  biblioteca.adicionarLivro(livro3);
}

function registrarEmprestimoDeTeste(biblioteca: Biblioteca): void {
  const codigoLivro: number = 2;

  biblioteca.registrarEmprestimo(codigoLivro);
}

function consultarDisponibilidadeDeTeste(
  biblioteca: Biblioteca,
  codigoLivro: number
): void {
  const disponivel: boolean = biblioteca.consultarDisponibilidade(codigoLivro);

  if (disponivel) {
    console.log(`O livro de código ${codigoLivro} está disponível.`);
  } else {
    console.log(`O livro de código ${codigoLivro} está emprestado.`);
  }
}

function executarSistema(): void {
  const biblioteca: Biblioteca = new Biblioteca();

  try {
    console.log("Sistema de Gerenciamento de Biblioteca iniciado.\n");

    cadastrarLivros(biblioteca);

    biblioteca.listarAcervo();

    console.log("\n===== REGISTRANDO EMPRÉSTIMO =====");
    registrarEmprestimoDeTeste(biblioteca);

    biblioteca.listarAcervo();

    console.log("\n===== CONSULTANDO DISPONIBILIDADE =====");
    consultarDisponibilidadeDeTeste(biblioteca, 1);
    consultarDisponibilidadeDeTeste(biblioteca, 2);

    console.log("\n===== TESTANDO ERRO COM LIVRO INEXISTENTE =====");
    consultarDisponibilidadeDeTeste(biblioteca, 99);
  } catch (erro: unknown) {
    if (erro instanceof Error) {
      console.log(`Erro: ${erro.message}`);
    } else {
      console.log("Ocorreu um erro desconhecido.");
    }
  }
}

executarSistema();