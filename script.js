const cadastroArea = document.getElementById("cadastroArea");
const loginArea = document.getElementById("loginArea");

const cadastroForm = document.getElementById("cadastroForm");
const loginForm = document.getElementById("loginForm");

const cadastroUsuario = document.getElementById("cadastroUsuario");
const cadastroSenha = document.getElementById("cadastroSenha");
const confirmarSenha = document.getElementById("confirmarSenha");

const loginUsuario = document.getElementById("loginUsuario");
const loginSenha = document.getElementById("loginSenha");
const lembrar = document.getElementById("lembrar");

const mensagemCadastro = document.getElementById("mensagemCadastro");
const mensagemLogin = document.getElementById("mensagemLogin");

const irParaLogin = document.getElementById("irParaLogin");
const irParaCadastro = document.getElementById("irParaCadastro");

const paginaDestino = "https://cauerodriguesdarosa-debug.github.io/listaDeCompras/";

window.addEventListener("DOMContentLoaded", () => {
  const conta = buscarConta();
  const usuarioSalvo = localStorage.getItem("usuarioSalvo");

  if (usuarioSalvo) {
    loginUsuario.value = usuarioSalvo;
    lembrar.checked = true;
  }

  if (conta) {
    mostrarLogin();
  } else {
    mostrarCadastro();
  }
});

cadastroForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const usuario = cadastroUsuario.value.trim();
  const senha = cadastroSenha.value.trim();
  const senhaConfirmada = confirmarSenha.value.trim();

  limparMensagem(mensagemCadastro);

  if (usuario.length < 3) {
    mostrarMensagem(mensagemCadastro, "O usuário precisa ter pelo menos 3 caracteres.", "erro");
    return;
  }

  if (senha.length < 4) {
    mostrarMensagem(mensagemCadastro, "A senha precisa ter pelo menos 4 caracteres.", "erro");
    return;
  }

  if (senha !== senhaConfirmada) {
    mostrarMensagem(mensagemCadastro, "As senhas não são iguais.", "erro");
    return;
  }

  const conta = {
    usuario: usuario,
    senha: senha
  };

  localStorage.setItem("contaListaCompras", JSON.stringify(conta));
  localStorage.setItem("usuarioSalvo", usuario);

  mostrarMensagem(mensagemCadastro, "Conta criada e salva com sucesso! Agora faça login.", "sucesso");

  setTimeout(() => {
    mostrarLogin();
    loginUsuario.value = usuario;
    loginSenha.value = "";
    lembrar.checked = true;
  }, 700);
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const conta = buscarConta();
  const usuarioDigitado = loginUsuario.value.trim();
  const senhaDigitada = loginSenha.value.trim();

  limparMensagem(mensagemLogin);

  if (!conta) {
    mostrarMensagem(mensagemLogin, "Você precisa criar uma conta primeiro.", "erro");
    mostrarCadastro();
    return;
  }

  if (usuarioDigitado === conta.usuario && senhaDigitada === conta.senha) {
    localStorage.setItem("usuarioLogado", usuarioDigitado);
    sessionStorage.setItem("loginAtivo", "true");
    criarCookie("loginAtivo", "true", 7);

    if (lembrar.checked) {
      localStorage.setItem("usuarioSalvo", usuarioDigitado);
    } else {
      localStorage.removeItem("usuarioSalvo");
    }

    window.location.assign(paginaDestino);
    return;
  }

  mostrarMensagem(mensagemLogin, "Usuário ou senha incorretos.", "erro");
});

irParaLogin.addEventListener("click", mostrarLogin);
irParaCadastro.addEventListener("click", mostrarCadastro);

function buscarConta() {
  const contaJSON = localStorage.getItem("contaListaCompras");

  if (!contaJSON) {
    return null;
  }

  try {
    return JSON.parse(contaJSON);
  } catch (erro) {
    localStorage.removeItem("contaListaCompras");
    return null;
  }
}

function mostrarLogin() {
  cadastroArea.classList.add("escondido");
  loginArea.classList.remove("escondido");
  limparMensagem(mensagemCadastro);
}

function mostrarCadastro() {
  loginArea.classList.add("escondido");
  cadastroArea.classList.remove("escondido");
  limparMensagem(mensagemLogin);
}

function mostrarMensagem(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.className = "mensagem " + tipo;
}

function limparMensagem(elemento) {
  elemento.textContent = "";
  elemento.className = "mensagem";
}

function criarCookie(nome, valor, dias) {
  const data = new Date();
  data.setTime(data.getTime() + dias * 24 * 60 * 60 * 1000);

  document.cookie = `${nome}=${valor}; expires=${data.toUTCString()}; path=/`;
}
