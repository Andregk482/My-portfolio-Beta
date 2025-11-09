

document.addEventListener('DOMContentLoaded', () => {


    window.toggleTheme = function() {
        const root = document.documentElement;
        const checkbox = document.getElementById('themeSwitch'); 
        
        if (!checkbox) return; 

        if (checkbox.checked) {
            root.style.setProperty('--background', 'black');
            root.style.setProperty('--text-color', 'white');
            root.style.setProperty('--text', '#ffffff');
        } else {
            root.style.setProperty('--background', 'white');
            root.style.setProperty('--text-color', 'black');
            root.style.setProperty('--text', '#000000');
        }
    }
    
    toggleTheme(); 

    const cards = document.querySelectorAll(".projectCard");
    const leftArrow = document.querySelector(".carousel-arrow.leftArrow");
    const rightArrow = document.querySelector(".carousel-arrow.rightArrow");
    let active = 0; 

    function updateCarousel() {
        cards.forEach((card, i) => {
            card.className = "card projectCard"; 
            
            const diff = (i - active + cards.length) % cards.length;
            
            if (diff === 0) card.classList.add("active");
            else if (diff === 1) card.classList.add("right1");
            else if (diff === 2) card.classList.add("right2");
            else if (diff === cards.length - 1) card.classList.add("left1");
            else if (diff === cards.length - 2) card.classList.add("left2");
        });
    }

    if (cards.length > 0) {
        updateCarousel(); 

        if (leftArrow) {
            leftArrow.addEventListener("click", () => {
                active = (active - 1 + cards.length) % cards.length;
                updateCarousel();
            });
        }
        
        if (rightArrow) {
            rightArrow.addEventListener("click", () => {
                active = (active + 1) % cards.length;
                updateCarousel();
            });
        }
    }



    document.querySelectorAll(".splitText").forEach(element => {
        const text = element.textContent;
        const letters = text.split("");

        element.innerHTML = "";

        letters.forEach((letter) => {
            const span = document.createElement("span");
            span.textContent = letter;

            if (letter.trim() !== "") {
                span.classList.add("glowing-letter");
            }

            element.appendChild(span);
        });
    });


    const highlightElement = document.querySelector('.highlightName');

    if (highlightElement) {
        const textsToType = ["André Santos", "FullStack Developer", "Bug Destroyer"]; 
        const typeSpeed = 100;
        const eraseSpeed = 50;
        const pauseAfterType = 5000;
        const pauseAfterErase = 3000;

        let currentTextIndex = 0;
        let currentCharIndex = 0;
        let isErasing = false;

        function typingLoop() {
            const currentText = textsToType[currentTextIndex];
            let waitTime;

            if (isErasing) {
                highlightElement.textContent = currentText.substring(0, currentCharIndex - 1);
                currentCharIndex--;

                waitTime = eraseSpeed;

                if (currentCharIndex === 0) {
                    isErasing = false;
                    currentTextIndex = (currentTextIndex + 1) % textsToType.length;
                    waitTime = pauseAfterErase;
                }
            } else {
                highlightElement.textContent = currentText.substring(0, currentCharIndex + 1);
                currentCharIndex++;

                waitTime = typeSpeed;

                if (currentCharIndex === currentText.length) {
                    isErasing = true;
                    waitTime = pauseAfterType;
                }
            }

            setTimeout(typingLoop, waitTime);
        }

        setTimeout(typingLoop, 1000);
    }
});