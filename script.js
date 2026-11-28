
const slides = [
    {
    title: "GANG OF LOS KIELTOS",
    description: "A NEW WORLD. YOUR OWN STORY.",
    image: "images/hero.jpg"
},
    {
        title: "CHARACTERS",
        description: "MEET THE PEOPLE OF OUR WORLD.",
        image: "images/characters.jpg"
    },
    {
        title: "GAMEPLAY",
        description: "DISCOVER YOUR OWN ADVENTURE.",
        image: "images/gameplay.jpg"
    }
];

let currentSlide = 0;

const hero = document.querySelector(".hero");
const title = document.getElementById("gameTitle");
const description = document.getElementById("gameDescription");
const number = document.getElementById("slideNumber");
const thumbnails = document.querySelectorAll(".thumb");

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    const slide = slides[currentSlide];

    title.textContent = slide.title;
    description.textContent = slide.description;

    number.textContent =
        `0${currentSlide + 1} / 0${slides.length}`;

    hero.style.backgroundImage = `
        linear-gradient(0deg, #171024 0%, transparent 75%),
        linear-gradient(90deg, #17102490, transparent),
        url("${slide.image}")
    `;

    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle(
            "active",
            i === currentSlide
        );
    });
}

document.getElementById("next").addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

document.getElementById("prev").addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

thumbnails.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
        showSlide(index);
    });
});
const glitchLogo = document.getElementById("glitchLogo");

if (glitchLogo) {
    glitchLogo.addEventListener("click", function(event) {
        event.preventDefault();

        if (glitchLogo.classList.contains("active")) return;

        glitchLogo.classList.add("active");

        setTimeout(() => {
            glitchLogo.classList.remove("active");
        }, 850);
    });
}
