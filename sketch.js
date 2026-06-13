let trator;
let itens = [];

let vidas = 3;
let pontos = 0;

let nivel = 1;
let metaPontos = 10;

let esquerda = false;
let direita = false;

let pausado = false;
let gameOver = false;

let telaFase = false; // 🔥 nova tela de fase

function setup() {
  createCanvas(600, 400);
  resetGame();
}

function resetGame() {
  trator = { x: width / 2, y: height - 60 };
  itens = [];

  vidas = 3;
  pontos = 0;
  nivel = 1;
  metaPontos = 10;

  pausado = false;
  gameOver = false;
  telaFase = false;
}

function proximaFase() {
  nivel++;
  pontos = 0;
  metaPontos += 10;
  vidas++;

  itens = [];
  trator.x = width / 2;

  telaFase = true; // mostra tela de fase
}

function draw() {
  background(80, 200, 120);

  // 💀 GAME OVER
  if (gameOver) {
    fill(255, 0, 0);
    textAlign(CENTER);
    textSize(40);
    text("GAME OVER 💀", width / 2, height / 2);
    textSize(18);
    text("Pressione ESPAÇO para reiniciar", width / 2, height / 2 + 40);
    return;
  }

  // 🎉 TELA DE FASE
  if (telaFase) {
    fill(255, 255, 0);
    textAlign(CENTER);
    textSize(40);
    text("FASE CONCLUÍDA! 🎉", width / 2, height / 2);
    textSize(18);
    text("Pressione ESPAÇO para próxima fase", width / 2, height / 2 + 40);
    return;
  }

  // ⏸️ PAUSE
  if (pausado) {
    fill(255, 255, 0);
    textAlign(CENTER);
    textSize(40);
    text("JOGO PAUSADO ⏸️", width / 2, height / 2);
    textSize(18);
    text("Pressione L para voltar", width / 2, height / 2 + 40);
    return;
  }

  // chão
  fill(120, 70, 30);
  rect(0, height - 50, width, 50);

  let velocidade = 4 + nivel * 1.2;

  // movimento
  if (esquerda) trator.x -= 6;
  if (direita) trator.x += 6;

  // atravessar tela
  if (trator.x > width) trator.x = -40;
  if (trator.x < -40) trator.x = width;

  // trator
  fill(200, 0, 0);
  rect(trator.x, trator.y, 40, 30);

  // spawn
  if (random() < 0.04 + nivel * 0.01) {
    let tipo = random(["milho", "soja", "vaca", "pedra"]);
    itens.push({ x: random(width), y: 0, tipo: tipo });
  }

  // itens
  for (let i = 0; i < itens.length; i++) {
    let it = itens[i];
    it.y += velocidade;

    if (it.tipo === "milho") fill("yellow");
    if (it.tipo === "soja") fill("lightgreen");
    if (it.tipo === "vaca") fill("white");
    if (it.tipo === "pedra") fill("gray");

    ellipse(it.x, it.y, 25, 25);

    if (dist(it.x, it.y, trator.x, trator.y) < 30) {
      if (it.tipo === "milho") pontos += 2;
      if (it.tipo === "soja") pontos += 3;
      if (it.tipo === "vaca" || it.tipo === "pedra") vidas--;

      itens.splice(i, 1);
      i--;
    }

    if (it.y > height) {
      itens.splice(i, 1);
      i--;
    }
  }

  // HUD
  fill(0);
  textSize(16);
  textAlign(LEFT);
  text("Pontos: " + pontos, 10, 20);
  text("Vidas: " + vidas, 10, 40);
  text("Nível: " + nivel, 10, 60);
  text("Meta: " + metaPontos, 10, 80);

  // subir de fase
  if (pontos >= metaPontos) {
    proximaFase();
  }

  // morrer
  if (vidas <= 0) {
    gameOver = true;
  }
}

function keyPressed() {
  if (keyCode === LEFT_ARROW) esquerda = true;
  if (keyCode === RIGHT_ARROW) direita = true;

  if (key === "P" || key === "p") pausado = true;
  if (key === "L" || key === "l") pausado = false;

  // 🚀 CONTINUAR FASE OU REINICIAR
  if (key === " ") {
    if (gameOver) {
      resetGame();
    }

    if (telaFase) {
      telaFase = false; // continua jogo
    }
  }
}

function keyReleased() {
  if (keyCode === LEFT_ARROW) esquerda = false;
  if (keyCode === RIGHT_ARROW) direita = false;
}