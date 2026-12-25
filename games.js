const games = [
    {
        name: "CatDimension",
        icon: "gameimages/CatDimensionIcon.png",
        cover: "gameimages/CatDimensionCover.png",
        comingSoon: true,

        platforms: [
            /*
            {
                name: "ZafiroStation",
                logo: "images/ZafiroStationLogo.svg",
                link: "https://app.notion.com/p/ZafiroStation-44182e3c2dea8097832aef6f42a18234"
            },
            */
            
        ]
    },

    {
        name: "Athen",
        icon: "gameimages/AthenIcon.png",
        cover: "gameimages/AthenCover.png",
        comingSoon: true,

        platforms: [
            /*
            {
                name: "Steam",
                logo: "images/StreamlineLogosSteamLogoSolid.svg",
                link: "https://store.steampowered.com/"
            },
            {
                name: "GOG",
                logo: "images/StreamlineLogosGogComLogo.svg",
                link: "https://www.gog.com/"
            }
            */
        ]
    }
];

const gamesList = document.querySelector(".games-list");

const gameModal = document.querySelector("#gameModal");
const gameCover = document.querySelector("#gameCover");
const gameName = document.querySelector("#gameName");
const gamePlatforms = document.querySelector("#gamePlatforms");
const modalClose = document.querySelector("#modalClose");

const comingSoon = document.querySelector("#comingSoon");

// Criação dos ícones dos jogos
games.forEach(game => {
    const button = document.createElement("button");
    const image = document.createElement("img");

    button.classList.add("game-card");
    button.type = "button";

    image.src = game.icon;
    image.alt = game.name;
    image.loading = "lazy";

    button.appendChild(image);
    gamesList.appendChild(button);

    // Abre a janela do jogo
    button.addEventListener("click", () => {

        comingSoon.style.display = game.comingSoon ? "block" : "none";

        gameCover.src = game.cover;
        gameCover.alt = game.name;

        gameName.textContent = game.name;

        gamePlatforms.innerHTML = "";

        // Cria as opções de lojas
        game.platforms.forEach(platform => {
            const option = document.createElement(
                platform.soon ? "span" : "a"
            );

            option.classList.add(
                platform.soon ? "platform-soon" : "platform-option"
            );

            const logo = document.createElement("img");

            logo.src = platform.logo;
            logo.alt = "";

            const text = document.createElement("span");

            text.textContent = platform.soon
                ? "Em breve"
                : platform.name;

            option.appendChild(logo);
            option.appendChild(text);

            if (!platform.soon) {
                option.href = platform.link;
                option.target = "_blank";
                option.rel = "noopener noreferrer";
            }

            gamePlatforms.appendChild(option);
        });

        gameModal.style.display = "flex";
    });
});

// Fecha pelo botão X
modalClose.addEventListener("click", () => {
    gameModal.style.display = "none";
});

// Fecha clicando fora da janela
gameModal.addEventListener("click", () => {
    gameModal.style.display = "none";
});

// Impede que clicar dentro da janela a feche
document.querySelector(".game-modal-content").addEventListener("click", event => {
    event.stopPropagation();
});

// Fecha usando a tecla ESC
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        gameModal.style.display = "none";
    }
});