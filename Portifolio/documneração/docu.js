document.addEventListener('DOMContentLoaded', () => {
    const slidesContainer = document.querySelector('.slides');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const currentSlideSpan = document.getElementById('current-slide');
    const totalSlidesSpan = document.getElementById('total-slides');
    const progressBar = document.getElementById('progress-bar');
    
    let currentSlideIndex = 0;
    const totalSlides = slides.length;
    
    totalSlidesSpan.textContent = totalSlides;

    /**
     * Atualiza a posição dos slides, o número da página e a barra de progresso.
     */
    function updateSlidePosition() {
        // Move o contêiner de slides para mostrar o slide ativo
        slidesContainer.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        
        // Atualiza o número da página no rodapé (ABNT)
        currentSlideSpan.textContent = currentSlideIndex + 1;
        
        // Atualiza a barra de progresso
        const progress = ((currentSlideIndex + 1) / totalSlides) * 100;
        progressBar.style.width = `${progress}%`;
    }

    /**
     * Navega para o próximo slide.
     */
    function goToNextSlide() {
        if (currentSlideIndex < totalSlides - 1) {
            currentSlideIndex++;
        } else {
            // Volta ao primeiro slide ao final (loop)
            currentSlideIndex = 0; 
        }
        updateSlidePosition();
    }

    /**
     * Navega para o slide anterior.
     */
    function goToPrevSlide() {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
        } else {
            // Vai para o último slide ao voltar do primeiro (loop)
            currentSlideIndex = totalSlides - 1; 
        }
        updateSlidePosition();
    }

    // Event Listeners para botões
    nextBtn.addEventListener('click', goToNextSlide);
    prevBtn.addEventListener('click', goToPrevSlide);
    
    // Adiciona navegação pelo teclado (setas)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            goToNextSlide();
        } else if (e.key === 'ArrowLeft') {
            goToPrevSlide();
        }
    });

    // Inicializa a posição do slide e a barra de progresso
    updateSlidePosition();
});