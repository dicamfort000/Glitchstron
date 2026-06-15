document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    
    let currentSlide = 0;

    // Функція, яка оновлює видимість слайдів та активну смужку
    function updateSlider(index) {
        // Прибираємо активні класи з усіх слайдів та дотсів
        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        // Додаємо активний клас потрібному слайду та дотсу
        slides[index].classList.add("active");
        dots[index].classList.add("active");
    }

    // Обробка кліку на кнопку "Вперед"
    nextBtn.addEventListener("click", function() {
        currentSlide++;
        if (currentSlide >= slides.length) {
            currentSlide = 0; // Повертаємося на початок, якщо слайди закінчились
        }
        updateSlider(currentSlide);
    });

    // Обробка кліку на кнопку "Назад"
    prevBtn.addEventListener("click", function() {
        currentSlide--;
        if (currentSlide < 0) {
            currentSlide = slides.length - 1; // Переходимо на останній слайд, якщо гортаємо назад із першого
        }
        updateSlider(currentSlide);
    });

    // Обробка кліків по самих смужках (дотсах)
    dots.forEach((dot, index) => {
        dot.addEventListener("click", function() {
            currentSlide = index;
            updateSlider(currentSlide);
        });
    });

    // Автоматичне перемикання слайдів кожні 5 секунд
    setInterval(function() {
        currentSlide++;
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }
        updateSlider(currentSlide);
    }, 5000);
});

document.addEventListener("DOMContentLoaded", () => {
    // Мапінг: який клас блоку відкриває яку сторінку
    const pages = [
        { className: ".cat-action", url: "action.html" },
        { className: ".cat-shooter", url: "shooter.html" },
        { className: ".cat-racing", url: "racing.html" },
        { className: ".cat-strategy", url: "strategy.html" },
        { className: ".cat-simulation", url: "simulation.html" },
        { className: ".cat-other", url: "other.html" }
    ];

    // Навішуємо клік на кожен рідний блок
    pages.forEach(item => {
        const block = document.querySelector(item.className);
        if (block) {
            // Робимо, щоб при наведенні мишкою з'являвся вказівний палець (курсор-ручка)
            block.style.cursor = "pointer";
            
            // Сама логіка переходу на іншу сторінку
            block.addEventListener("click", () => {
                window.location.href = item.url;
            });
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const gamesContainer = document.getElementById('games-container');

    const games = [
        "Cyberpunk 2077", "Grand Theft Auto VI", "Dying Light 2: Stay Human", "The Witcher 3: Wild Hunt", 
        "S.T.A.L.K.E.R. 2: Heart of Chornobyl", "Fallout 4", "Elden Ring", "Red Dead Redemption 2", 
        "God of War: Ragnarök", "Marvel's Spider-Man 2", "Ghost of Tsushima", "Resident Evil 4 Remake", 
        "Alan Wake 2", "The Last of Us Part I", "Uncharted: Legacy of Thieves", "Assassin's Creed Mirage", 
        "Star Wars Jedi: Survivor", "Horizon Forbidden West", "Hogwarts Legacy", "Control: Ultimate Edition", 
        "Death Stranding Director's Cut", "Days Gone", "Devil May Cry 5", "Cyberpunk 2077: Phantom Liberty", 
        "Grand Theft Auto V", "Red Dead Redemption", "Mafia: Definitive Edition", "Watch Dogs: Legion", 
        "Just Cause 4", "Far Cry 6", "Crysis Remastered", "Metro Exodus", "Doom Eternal", 
        "Wolfenstein II: The New Colossus", "BioShock Infinite", "Dishonored 2", "Hitman 3", 
        "Batman: Arkham Knight", "Tomb Raider: Definitive Trilogy", "Monster Hunter: Wilds", 
        "Sekiro: Shadows Die Twice", "Armored Core VI: Fires of Rubicon", "Lies of P", "Dead Island 2", 
        "Remnant II", "Helldivers 2", "Warhammer 40,000: Space Marine 2", "Ghostrunner 2", 
        "Prototype 2", "Mad Max"
    ];

    gamesContainer.innerHTML = games.map((game, index) => {
        // Генеруємо випадкову ціну від 199 до 1499
        const price = (Math.floor(Math.random() * (1500 - 200) / 100) * 100 + 199) + " грн";
        
        // Генеруємо посилання на картинку з назвою гри
        const imgUrl = `https://placehold.co/300x400/2c3e50/white?text=${encodeURIComponent(game)}`;

        return `
            <div class="game-card-3">
                <div class="game-cover-3" style="background-image: url('${imgUrl}'); background-size: cover; background-position: center;"></div>
                <div class="game-info-3">
                    <h3 class="game-name-3">${game}</h3>
                    <p class="game-platform-3">PC &bull; Ключ</p>
                    <div class="game-bottom-3">
                        <span class="game-price-3">${price}</span>
                        <button class="cart-btn-3">&#128722;</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
});

