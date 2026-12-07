let slideAtual = 0;
const slides = document.querySelectorAll('.carrossel-slides .slide');
const dots = document.querySelectorAll('.carrossel-indicadores .dot');
let intervaloAutoPlay;

function mostrarSlide(index) {
    if (index >= slides.length) {
        slideAtual = 0;
    } else if (index < 0) {
        slideAtual = slides.length - 1;
    } else {
        slideAtual = index;
    }

    slides.forEach(slide => slide.classList.remove('ativo'));
    dots.forEach(dot => dot.classList.remove('ativo'));

    slides[slideAtual].classList.add('ativo');
    dots[slideAtual].classList.add('ativo');
}

function mudarSlide(direcao) {
    mostrarSlide(slideAtual + direcao);
    reiniciarAutoPlay();
}

function irParaSlide(index) {
    mostrarSlide(index);
    reiniciarAutoPlay();
}

function iniciarAutoPlay() {
    intervaloAutoPlay = setInterval(() => {
        mostrarSlide(slideAtual + 1);
    }, 4000); // Troca de imagem a cada 4 segundos
}

function reiniciarAutoPlay() {
    clearInterval(intervaloAutoPlay);
    iniciarAutoPlay();
}

// Inicia a troca automática ao carregar a página
iniciarAutoPlay();