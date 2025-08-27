class Usuario {
  static totalUsuarios = 0;

  #ativo = false;

  constructor(nome, idade, email) {
    this.nome = nome;
    this.idade = idade;
    this.email = email;
    Usuario.totalUsuarios++;
  }

  get boasVindas() {
    return `Bem-vindo, ${this.nome}!`;
  }

  get ativo() {
    return this.#ativo;
  }

  set ativo(valor) {
    if (typeof valor === "boolean") {
      this.#ativo = valor;
    }
  }

  mostrarDados() {
    console.log(this.boasVindas);
    console.log(`Nome: ${this.nome}`);
    console.log(`Idade: ${this.idade}`);
    console.log(`Email: ${this.email}`);
    console.log(`Ativo: ${this.#ativo}`);
    console.log("==========================");
  }

  static contarUsuarios() {
    console.log(`Total de usuários criados: ${Usuario.totalUsuarios}`);
  }
}

module.exports = Usuario;
