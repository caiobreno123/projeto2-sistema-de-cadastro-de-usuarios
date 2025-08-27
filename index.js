const prompt = require("prompt-sync")();
const Usuario = require("./class/Usuario");

let continuar = true;
const usuarios = [];

while (continuar) {
  const nome = prompt("Digite o nome do usuário: ");
  const idade = parseInt(prompt("Digite a idade do usuário: "));
  const email = prompt("Digite o email do usuário: ");

  const respostaAtivo = prompt("Usuário ativo? [S/N]: ").trim().toUpperCase();
  if (respostaAtivo !== "S" && respostaAtivo !== "N") {
    console.log("Dado incorreto!");
    process.exit(1);
  }

  const user = new Usuario(nome, idade, email);
  user.ativo = respostaAtivo === "S";
  usuarios.push(user);

  const continuarResposta = prompt("Deseja adicionar outro usuário? [S/N]: ").trim().toUpperCase();
  if (continuarResposta !== "S" && continuarResposta !== "N") {
    console.log("Dado incorreto!");
    process.exit(1);
  }
  continuar = continuarResposta === "S";
}

usuarios.forEach((user) => user.mostrarDados());
Usuario.contarUsuarios();
