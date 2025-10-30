document.addEventListener('DOMContentLoaded', function() {
    
    
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                item.classList.toggle('active');
            });
        }
    });

    const toggleMonthly = document.getElementById('toggle-monthly');
    const toggleYearly = document.getElementById('toggle-yearly');
    const priceCards = document.querySelectorAll('.price-card');

    function updatePricing(isMonthly) {
        if (!priceCards.length) return;
        priceCards.forEach(card => {
            const priceElement = card.querySelector('.price-value');
            if (isMonthly) {
                priceElement.textContent = `${card.getAttribute('data-monthly')} / Mês`;
            } else {
                priceElement.textContent = `${card.getAttribute('data-yearly')} / Ano`;
            }
        });
        if (toggleMonthly && toggleYearly) {
            toggleMonthly.classList.toggle('active', isMonthly);
            toggleYearly.classList.toggle('active', !isMonthly);
        }
    }

    if (toggleMonthly && toggleYearly) {
        toggleMonthly.addEventListener('click', () => updatePricing(true));
        toggleYearly.addEventListener('click', () => updatePricing(false));
        updatePricing(true); 
    }

    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            button.classList.add('active');
            const targetElement = document.getElementById(targetTab);
            if(targetElement) targetElement.classList.add('active');
        });
    });

    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-image');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const closeBtn = document.querySelector('.close-btn');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            if (modal && modalImg) {
                modal.style.display = "block";
                modalImg.src = item.getAttribute('data-full-src');
            }
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (modal) modal.style.display = "none";
        });
    }

    if (modal) {
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        });
    }

    const track = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const slides = track ? Array.from(track.children) : [];
    
    let slideIndex = 0;

    const updateSlide = (direction) => {
        if (!track || slides.length === 0) return;

        const totalSlides = slides.length;
        const slideWidth = slides[0].offsetWidth; 
        const style = window.getComputedStyle(slides[0]);
        const slideMarginRight = parseInt(style.marginRight);
        const slideMarginLeft = parseInt(style.marginLeft);
        const totalSlideMovement = slideWidth + slideMarginRight + slideMarginLeft;


        if (direction === 'next') {
            slideIndex = (slideIndex + 1) % totalSlides;
        } else if (direction === 'prev') {
            slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
        }

        track.style.transform = `translateX(-${slideIndex * totalSlideMovement}px)`;
    };

    if (nextBtn) nextBtn.addEventListener('click', () => updateSlide('next'));
    if (prevBtn) prevBtn.addEventListener('click', () => updateSlide('prev'));

    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (formFeedback) {
                formFeedback.style.display = 'block';
                formFeedback.textContent = 'TRANSMISSÃO ENVIADA: Aguarde Confirmação da Matriz...';
            }
            
            setTimeout(() => {
                contactForm.reset();
                if (formFeedback) {
                    formFeedback.textContent = 'SUCESSO: Resposta Neural Recebida. Em breve um Alpha entrará em contato.';
                    formFeedback.style.backgroundColor = 'rgba(0, 255, 0, 0.2)';
                    formFeedback.style.borderColor = '#00FF00';
                    
                    setTimeout(() => {
                        formFeedback.style.display = 'none';
                        formFeedback.style.backgroundColor = 'rgba(0, 255, 0, 0.1)';
                    }, 5000);
                }
            }, 2000);
        });
    }

    const powerLevelInput = document.getElementById('power-level');
    const powerValueSpan = document.getElementById('power-value');
    const simStatus = document.getElementById('sim-status');
    const visualIndicator = document.getElementById('visual-indicator');
    const startSimulationBtn = document.getElementById('start-simulation-btn');
    let intervalId = null;

    function updateSimulation() {
        if (!powerLevelInput || !powerValueSpan || !visualIndicator) return;
        const value = powerLevelInput.value;
        powerValueSpan.textContent = `${value}%`;
        
        visualIndicator.style.boxShadow = `0 0 ${value / 5}px var(--accent-neon)`;
        visualIndicator.style.width = `${10 + value / 5}px`;
        visualIndicator.style.height = `${10 + value / 5}px`;
    }

    function startSimulation() {
        if (!powerLevelInput || !simStatus || !visualIndicator) return;
        
        if (intervalId) {
            clearInterval(intervalId);
        }

        simStatus.textContent = 'Calibrando...';
        const finalValue = parseInt(powerLevelInput.value);
        let currentValue = 0;
        
        intervalId = setInterval(() => {
            currentValue += 5;
            if (currentValue <= finalValue) {
               
                const percentage = currentValue / 100;
                const displayWidth = document.getElementById('simulation-display').clientWidth;
                
                visualIndicator.style.transform = `translate(${percentage * displayWidth - (visualIndicator.offsetWidth / 2)}px, -50%)`; 
                visualIndicator.style.boxShadow = `0 0 ${currentValue / 5}px var(--accent-neon)`;
            } else {
                clearInterval(intervalId);
                simStatus.textContent = `Calibração Completa (${finalValue}%)`;
            }
        }, 100);
    }
    
    if (powerLevelInput) {
        powerLevelInput.addEventListener('input', updateSimulation);
        updateSimulation(); 
    }
    if (startSimulationBtn) {
        startSimulationBtn.addEventListener('click', startSimulation);
    }

    document.querySelectorAll('.timeline-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.timeline-item').forEach(i => {
                if (i !== item) {
                    i.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });
    });

    const rotationSlider = document.getElementById('rotation-slider');
    const productModel = document.getElementById('product-model');
    const rotationValueDisplay = document.getElementById('rotation-value');
    
    function rotateProduct() {
        if (!rotationSlider || !productModel || !rotationValueDisplay) return;
        const value = rotationSlider.value;
        productModel.style.transform = `rotateY(${value}deg)`;
        rotationValueDisplay.textContent = `${value}°`;
    }

    if (rotationSlider) {
        rotationSlider.addEventListener('input', rotateProduct);
        rotateProduct();
    }

    const statsElements = document.querySelectorAll('.stat-value');
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseFloat(element.getAttribute('data-target'));
                const duration = 2000;
                let startTimestamp = null;

                const step = (timestamp) => {
                    if (!startTimestamp) startTimestamp = timestamp;
                    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                    
                    let currentValue;
                    if (target >= 10) { 
                        // Para números grandes (milhares)
                        currentValue = Math.floor(progress * target);
                        element.textContent = currentValue.toLocaleString('pt-BR');
                    } else { 
                        // Para números decimais (ratings, uptime)
                        currentValue = (progress * target).toFixed(2);
                        element.textContent = currentValue.replace('.', ',');
                    }
                    
                    if (progress < 1) {
                        window.requestAnimationFrame(step);
                    }
                };

                window.requestAnimationFrame(step);
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.5 }); 

    statsElements.forEach(element => observer.observe(element));

    const recForm = document.getElementById('recruitment-form');
    const nextStepBtn = document.querySelector('.next-step-btn');
    const prevStepBtn = document.querySelector('.prev-step-btn');
    const recFeedback = document.getElementById('rec-feedback');
    const steps = document.querySelectorAll('.step');

    if (nextStepBtn) {
        nextStepBtn.addEventListener('click', () => {
            const nome = document.getElementById('rec-nome');
            const key = document.getElementById('rec-key');
            
            if (nome && key && nome.value && key.value) {
                steps.forEach(step => step.classList.remove('active'));
                const step2 = document.querySelector(`[data-step="2"]`);
                if(step2) step2.classList.add('active');
            } else {
                alert('Preencha as credenciais primeiro.');
            }
        });
    }

    if (prevStepBtn) {
        prevStepBtn.addEventListener('click', () => {
            steps.forEach(step => step.classList.remove('active'));
            const step1 = document.querySelector(`[data-step="1"]`);
            if(step1) step1.classList.add('active');
        });
    }

    if (recForm) {
        recForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const answerInput = document.getElementById('aptitude-answer');
            if (!answerInput) return;

            const answer = answerInput.value.trim();
            const correctAnswer = '50135'; 
            
            recFeedback.style.display = 'block';

            if (answer === correctAnswer) {
                recFeedback.textContent = 'ACESSO CONCEDIDO! Sua aptidão lógica foi validada. Bem-vindo à Matriz.';
                recFeedback.style.backgroundColor = 'rgba(0, 255, 0, 0.2)';
                recFeedback.style.borderColor = '#00FF00';
                
                setTimeout(() => {
                    recForm.reset();
                    steps.forEach(step => step.classList.remove('active'));
                    document.querySelector(`[data-step="1"]`).classList.add('active');
                    recFeedback.style.display = 'none';
                }, 3000);
            } else {
                recFeedback.textContent = 'ACESSO NEGADO: Resposta incorreta. Tente novamente ou estude os fundamentos binários.';
                recFeedback.style.backgroundColor = 'rgba(255, 0, 0, 0.2)';
                recFeedback.style.borderColor = '#FF0000';
            }
        });
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Ajusta pela altura do header fixo
                    behavior: 'smooth'
                });
            }
        });
    });


   
    const chatbotBtn = document.getElementById('chatbot-button');
    const chatbotWindow = document.getElementById('chatbot-window');
    const closeChatBtn = document.querySelector('.close-chat-btn');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const chatBody = document.getElementById('chatbot-body');

    if (chatbotBtn) {
        chatbotBtn.addEventListener('click', () => {
            if (chatbotWindow) {
                chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
                if (chatbotWindow.style.display === 'flex' && userInput) {
                    userInput.focus();
                }
            }
        });
    }

    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', () => {
            if (chatbotWindow) {
                chatbotWindow.style.display = 'none';
            }
        });
    }

    function appendMessage(sender, text) {
        if (!chatBody) return;
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', `${sender}-message`);
        msgDiv.textContent = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function processUserInput() {
        if (!userInput || !chatBody) return;
        
        const text = userInput.value.trim();
        if (text === '') return;

        appendMessage('user', text);
        userInput.value = '';

        setTimeout(() => {
            const botResponse = generateBotResponse(text);
            appendMessage('bot', botResponse);
        }, 1200); 
    }
    
    if (sendBtn) sendBtn.addEventListener('click', processUserInput);
    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault(); // Evita quebra de linha em inputs
                processUserInput();
            }
        });
    }
    
    function generateBotResponse(text) {
        const lowerText = text.toLowerCase();

        if (lowerText.includes('olá') || lowerText.includes('oi') || lowerText.includes('suporte')) {
            return 'Bem-vindo(a) ao Suporte NEO-AI. Eu sou um modelo de IA de Nível 1. Por favor, descreva seu problema técnico com clareza. (Ex: "latência na rede", "não consigo logar", "problema no AR")';
        } 
        
        else if (lowerText.includes('latência') || lowerText.includes('lento') || lowerText.includes('desempenho')) {
            return 'Diagnóstico de Latência: 1. Reinicie seu roteador e o Núcleo. 2. Tente mudar o canal de frequência (5GHz recomendado). 3. Verifique o uso de banda em segundo plano. Se o problema for persistente, revise as Especificações de Conectividade na Seção 09.';
        } 
        
        else if (lowerText.includes('conexão') || lowerText.includes('conectar') || lowerText.includes('rede')) {
            return 'Falha de Conexão: 1. Certifique-se de que o cabo UQP (Universal Quantum Port) esteja firmemente inserido. 2. Verifique o status do seu LEO Satellite Link. 3. Se estiver usando Wi-Fi neural, tente esquecer a rede e reconectar.';
        } 
        
        else if (lowerText.includes('senha') || lowerText.includes('acesso') || lowerText.includes('logar')) {
            return 'Problema de Acesso: Para resetar a senha, use a função de "Recuperação Neural" na tela de login. Se não funcionar, confira se o seu Plano Alpha/Beta está ativo na Seção 08. Lembre-se, não forneça senhas aqui.';
        } 
        
        else if (lowerText.includes('hardware') || lowerText.includes('display') || lowerText.includes('tela') || lowerText.includes('ar')) {
            return 'Problema de Display/AR: 1. Tente a recalibração de potência no Simulador AR (Seção 07). 2. Verifique se há atualizações pendentes do Aura OS 4.1. 3. Se for um erro visual, limpe o sensor holográfico.';
        }
        
        else if (lowerText.includes('falar com humano') || lowerText.includes('nível 2') || lowerText.includes('não resolveu')) {
            return 'Entendido. Encaminhando para um Agente de Suporte de Nível 2. Por favor, preencha o formulário de Contato detalhado na Seção 14 para que possamos analisar sua matriz de dados diretamente.';
        } 
        
        else if (lowerText.includes('obrigado') || lowerText.includes('resolvido')) {
            return 'Missão concluída. Fico feliz em ter ajudado! Lembre-se, a Matriz está sempre evoluindo.';
        } 
        
        else {
            return 'Não consegui diagnosticar o problema com esta descrição. Por favor, use termos mais técnicos como: "conexão", "latência", "acesso" ou "display". Se o problema for complexo, consulte a seção "Dúvidas Frequentes" ou "Contato" para um Help Desk de Nível 2.';
        }
    }

});
