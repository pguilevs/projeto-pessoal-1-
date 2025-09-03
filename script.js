window.addEventListener("load", () => {
  const iniciar = document.getElementById("iniciar");
  const intro = document.getElementById("intro");
  const jogo = document.getElementById("jogo");
  const imagem = document.getElementById("imagem");
  const simBtn = document.getElementById("sim");
  const naoBtn = document.getElementById("nao");
  const resultado = document.getElementById("resultado");

  const imagens = [
    "assets/img1.png",
    "assets/img2.png",
    "assets/img3.png",
    "assets/img4.png",
    "assets/img5.png",
    "assets/img6.png"
  ];

  const valores = [1, 2, 4, 8, 16, 32];

  let indice = 0;
  let respostas = []; 

  function mostrarImagem() {
    if (indice < imagens.length) {
      imagem.src = imagens[indice];
      jogo.style.display = "block";
      resultado.style.display = "none";
    } else {
      jogo.style.display = "none";
      resultado.style.display = "block";

      resultado.innerHTML = "";
      const titulo = document.createElement("h2");
      titulo.innerHTML = `<strong>A SUA RESPOSTA É: ${calcularNumero()}</strong>`;
      resultado.appendChild(titulo);

      const btnReiniciar = document.createElement("button");
      btnReiniciar.textContent = "Reiniciar Jogo";
      btnReiniciar.addEventListener("click", reiniciarJogo);
      resultado.appendChild(btnReiniciar);
    }
  }

  function reiniciarJogo() {
    resultado.style.display = "none"; 
    intro.style.display = "block"; 
    respostas = [];
    indice = 0;
  }

  function proximaImagem(resposta) {
    respostas.push(resposta); 
    indice++;
    mostrarImagem();
  }

  function calcularNumero() {
    let numero = 0;
    for (let i = 0; i < respostas.length; i++) {
      if (respostas[i]) {
        numero += valores[i];
      }
    }
    return numero;
  }

  iniciar.addEventListener("click", () => {
    intro.style.display = "none";
    indice = 0;
    respostas = [];
    mostrarImagem(); 
  });

  simBtn.addEventListener("click", () => proximaImagem(true));
  naoBtn.addEventListener("click", () => proximaImagem(false));
});
