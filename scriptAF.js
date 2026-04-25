const fotos = document.querySelectorAll('.album img');
const moldeGrande = document.querySelector('.imagem-grande');
const imagemGrande = document.querySelector('.imagem-grande img');
const voltar = document.querySelector('.voltar');
const anterior = document.querySelector('.anterior');
const proximo = document.querySelector('.proximo');
const contador = document.querySelector('#contador');
const btnAleatorio = document.querySelector('#aleatorio');
let indiceAtivo = 0;

// 1. Função única para atualizar a imagem e o contador
function atualizarModal(indice) {
    indiceAtivo = indice;
    imagemGrande.src = fotos[indiceAtivo].src;
    contador.innerText = `${indiceAtivo + 1} / ${fotos.length}`;
}

// 2. Abrir o modal ao clicar em qualquer foto
fotos.forEach((foto, indice) => {
    foto.addEventListener('click', () => {
        moldeGrande.classList.add("active");
        atualizarModal(indice);
    });
});

// 3. Controles dos botões (Definidos apenas UMA vez fora do loop)
proximo.onclick = () => {
    indiceAtivo = (indiceAtivo + 1) % fotos.length; // Volta ao zero se chegar no fim
    atualizarModal(indiceAtivo);
};

anterior.onclick = () => {
    indiceAtivo = (indiceAtivo - 1 + fotos.length) % fotos.length; // Vai pro fim se for menor que zero
    atualizarModal(indiceAtivo);
};

voltar.onclick = () => {
    moldeGrande.classList.remove("active");
    imagemGrande.src = "";
};

// 4. Fechar ao clicar fora (no fundo)
moldeGrande.addEventListener('click', (evento) => {
    if (evento.target === moldeGrande) {
        voltar.click();
    }
});

// 5. Atalhos de teclado
document.addEventListener('keydown', (evento) => {
    if (!moldeGrande.classList.contains('active')) return; // Só executa se o modal estiver aberto

    if (evento.key === 'Escape') voltar.click();
    if (evento.key === 'ArrowRight') proximo.click();
    if (evento.key === 'ArrowLeft') anterior.click();
});


btnAleatorio.addEventListener('click', () => {
indiceAtivo = Math.floor(Math.random() * fotos.length);
moldeGrande.classList.add("active");
imagemGrande.src = fotos[indiceAtivo].src;
atualizarModal(indiceAtivo);
});