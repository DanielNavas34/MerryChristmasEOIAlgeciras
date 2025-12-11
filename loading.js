document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const progressBar = document.getElementById('progressBar');
    const progressFill = progressBar.querySelector('.progress-fill');
    const progressText = document.getElementById('progressText');
    const loadingMessage = document.getElementById('loadingMessage');
    const loadingStatus = document.getElementById('loadingStatus');
    const timeCounter = document.getElementById('timeCounter');
    
    // Mensajes de carga divertidos
    const loadingMessages = [
        "Warming up the fireplace...",
        "Decorating the Christmas tree...",
        "Wrapping presents...",
        "Feeding the reindeer...",
        "Checking Santa's list...",
        "Baking Christmas cookies...",
        "Singing carols...",
        "Lighting up the lights...",
        "Preparing hot chocolate...",
        "Almost ready for Christmas magic!"
    ];
    
    // Estados de carga
    const loadingStates = [
        { percent: 10, status: "Initializing..." },
        { percent: 25, status: "Loading assets..." },
        { percent: 45, status: "Setting up decorations..." },
        { percent: 65, status: "Preparing animations..." },
        { percent: 80, status: "Almost there..." },
        { percent: 95, status: "Final touches..." },
        { percent: 100, status: "Ready!" }
    ];
    
    // Variables de control
    let progress = 0;
    let messageIndex = 0;
    let stateIndex = 0;
    let counter = 3;
    let isLoadingComplete = false;
    
    // Crear copos de nieve
    function createSnowflakes() {
        const container = document.querySelector('.loading-snowflakes');
        const snowflakeCount = 30;
        
        for (let i = 0; i < snowflakeCount; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake-loading';
            
            // Tamaño aleatorio
            const size = Math.random() * 10 + 5;
            snowflake.style.width = `${size}px`;
            snowflake.style.height = `${size}px`;
            snowflake.style.background = 'white';
            snowflake.style.borderRadius = '50%';
            snowflake.style.position = 'absolute';
            snowflake.style.left = `${Math.random() * 100}%`;
            snowflake.style.top = `${Math.random() * -20}%`;
            snowflake.style.opacity = `${Math.random() * 0.7 + 0.3}`;
            
            // Animación
            const duration = Math.random() * 10 + 10;
            const delay = Math.random() * 5;
            
            snowflake.style.animation = `snowfallLoading ${duration}s linear infinite`;
            snowflake.style.animationDelay = `${delay}s`;
            snowflake.style.pointerEvents = 'none';
            
            container.appendChild(snowflake);
        }
        
        // Crear keyframes para la animación
        if (!document.getElementById('snowfallLoadingKeyframes')) {
            const style = document.createElement('style');
            style.id = 'snowfallLoadingKeyframes';
            style.textContent = `
                @keyframes snowfallLoading {
                    0% {
                        transform: translateY(0) translateX(0) rotate(0deg);
                        opacity: var(--opacity);
                    }
                    100% {
                        transform: translateY(100vh) translateX(20px) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Actualizar barra de progreso
    function updateProgress(newProgress) {
        progress = newProgress;
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${Math.round(progress)}%`;
        
        // Actualizar estado si corresponde
        if (stateIndex < loadingStates.length - 1 && progress >= loadingStates[stateIndex + 1].percent) {
            stateIndex++;
            loadingStatus.textContent = loadingStates[stateIndex].status;
        }
    }
    
    // Cambiar mensaje de carga
    function changeLoadingMessage() {
        messageIndex = (messageIndex + 1) % loadingMessages.length;
        loadingMessage.textContent = loadingMessages[messageIndex];
        
        // Efecto de fade
        loadingMessage.style.opacity = '0';
        setTimeout(() => {
            loadingMessage.style.opacity = '1';
            loadingMessage.style.transition = 'opacity 0.5s ease';
        }, 10);
    }
    
    // Contador regresivo
    function updateCounter() {
        if (counter > 0) {
            counter--;
            timeCounter.textContent = counter;
            timeCounter.style.transform = 'scale(1.2)';
            
            setTimeout(() => {
                timeCounter.style.transform = 'scale(1)';
                timeCounter.style.transition = 'transform 0.3s ease';
            }, 150);
        }
    }
    
    // Simular carga
    function simulateLoading() {
        if (progress >= 100) {
            isLoadingComplete = true;
            
            // Efecto de finalización
            progressFill.style.background = 'linear-gradient(90deg, #00cc00, #00ff00, #00cc00)';
            progressFill.style.boxShadow = '0 0 15px rgba(0, 255, 0, 0.7)';
            
            // Cambiar último mensaje
            loadingMessage.textContent = "Merry Christmas! Entering...";
            loadingMessage.style.color = '#00ff00';
            
            // Esperar 1.5 segundos y redirigir
            setTimeout(() => {
                // Efecto de desvanecimiento
                document.querySelector('.loading-container').style.opacity = '0';
                document.querySelector('.loading-container').style.transition = 'opacity 0.8s ease';
                
                // Redirigir a la página principal
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 800);
            }, 1500);
            
            return;
        }
        
        // Incremento variable
        let increment;
        if (progress < 70) {
            increment = Math.random() * 15 + 5;
        } else if (progress < 90) {
            increment = Math.random() * 5 + 2;
        } else {
            increment = Math.random() * 2 + 0.5;
        }
        
        const newProgress = Math.min(100, progress + increment);
        updateProgress(newProgress);
        
        // Cambiar mensaje cada cierto progreso
        if (Math.floor(progress / 10) < Math.floor(newProgress / 10)) {
            changeLoadingMessage();
        }
        
        // Actualizar contador cuando llegue a cierto progreso
        if (progress < 30 && newProgress >= 30) {
            setInterval(updateCounter, 1000);
        }
        
        // Tiempo aleatorio para siguiente incremento
        const nextDelay = progress < 70 ? 
            Math.random() * 300 + 200 :
            Math.random() * 500 + 300;
        
        setTimeout(simulateLoading, nextDelay);
    }
    
    // Inicializar
    function init() {
        createSnowflakes();
        updateProgress(0);
        loadingStatus.textContent = loadingStates[0].status;
        
        // Iniciar simulación de carga
        setTimeout(() => {
            simulateLoading();
            setInterval(changeLoadingMessage, 4000);
        }, 1000);
        
        // Permitir saltar la carga con tecla ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !isLoadingComplete) {
                updateProgress(100);
                simulateLoading();
            }
        });
        
        // También permitir saltar con triple clic
        let clickCount = 0;
        document.querySelector('.loading-content').addEventListener('click', function() {
            clickCount++;
            if (clickCount >= 3 && !isLoadingComplete) {
                updateProgress(100);
                simulateLoading();
                clickCount = 0;
            }
            
            setTimeout(() => {
                clickCount = 0;
            }, 1000);
        });
    }
    
    init();
});