
const images = [
    "https://picsum.photos/id/10/800/400",
    "https://picsum.photos/id/20/800/400",
    "https://picsum.photos/id/30/800/400"
];

let currentIndex = 0;
const imgElement = document.getElementById('carouselImg');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

function updateImage() {
    imgElement.style.opacity = 0; // Fade out effect
    setTimeout(() => {
        imgElement.src = images[currentIndex];
        imgElement.style.opacity = 1; // Fade in
    }, 200);
}

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length; // Loops back to 0
    updateImage();
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length; // Loops to end
    updateImage();
});



const jokeText = document.getElementById('jokeText');
const jokeBtn = document.getElementById('fetchJokeBtn');

async function fetchJoke() {
    jokeText.innerText = "Loading funny stuff...";
    try {
        
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await response.json();
        
        jokeText.innerHTML = `<strong>${data.setup}</strong> <br> <em>${data.punchline}</em>`;
    } catch (error) {
        jokeText.innerText = "Failed to fetch joke. Check your internet!";
        console.error("Error:", error);
    }
}

jokeBtn.addEventListener('click', fetchJoke);


fetchJoke();