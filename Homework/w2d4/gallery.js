const images =[
    {src: "https://images.unsplash.com/photo-1622899505135-694e8ccffce8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bmF0dXJlJTIwaW1hZ2VzfGVufDB8fDB8fHww",
    caption: "Mountain"},
    {src: "https://images.unsplash.com/photo-1584282479918-1ea22427dc0f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmF0dXJlJTIwcGhvdG9ncmFwaHl8ZW58MHx8MHx8fDA%3D",
    caption: "Forest"},
    {src: "https://images.unsplash.com/photo-1546587348-d12660c30c50?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8",
    caption: "Lake"},
    {src: "https://plus.unsplash.com/premium_photo-1675198764382-94d5c093df30?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bmF0dXJlJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D",
    caption: "Lake"},
    {src: "https://plus.unsplash.com/premium_photo-1661963188432-5de8a11f21a7?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YW5na29yJTIwd2F0fGVufDB8fDB8fHww",
    caption: "Angkor Wat Temple"},
    {src: "https://images.unsplash.com/photo-1540525080980-b97c4be3c779?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YW5na29yJTIwd2F0fGVufDB8fDB8fHww",
    caption: "Ta Prohm Temple"},
    {src: "https://www.advantour.com/img/japan/images/tokyo.jpg",
    caption: "Tokyo and Mount Fuji"},
    {src: "https://i.natgeofe.com/k/95d61645-a0c7-470f-b198-74a399dd5dfb/singapore-city_4x3.jpg",
    caption: "Singapore"},
    {src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhi3P1kV-R7-EPKwUuW5JTSU1Aq_CHggOYpQ&s",
    caption: "Switzerland"},
    {src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQspKxBNWavyWne0eb8C5NLOaJGlteQmil0ew&s",
    caption: "Netherland"}
]


const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');




const galleryGrid = document.querySelector('.gallery-grid');

images.forEach((image, index) => {
    const imageCard = document.createElement('div');
    imageCard.classList = 'image-card w-full h-full flex justify-center items-center overflow-hidden rounded-lg shadow-md cursor-pointer hover:scale-105 hover:shadow-lg transition-transform duration-300';
    imageCard.dataset.index = index.toString();

    const img = document.createElement('img');
    img.src = image.src;
    img.alt = image.caption;

    imageCard.appendChild(img);
    galleryGrid.appendChild(imageCard);

    imageCard.addEventListener('click', () => {
        console.log('clicked index:', index);
        openModal(index);
    });
}
)

const modal = document.getElementById("modal");
const modalImage = document.getElementById("modal-image");
const modalCaption = document.getElementById("modal-caption");
const imageCounter = document.getElementById("image-counter");
const closeBtn = document.querySelector(".close-btn");
let currentIndex = 0;

function openModal(index) {
    modal.classList.remove("is-hidden");
    currentIndex = index;
    modalImage.src = images[currentIndex].src;
    modalImage.alt = images[currentIndex].caption;
    modalCaption.textContent = images[currentIndex].caption;
    imageCounter.textContent = `${currentIndex + 1} / ${images.length}`;
}
function showPrev() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    openModal(currentIndex);
}
function showNext() {
    currentIndex = (currentIndex + 1) % images.length;
    openModal(currentIndex);
}
function closeModal() {
    modal.classList.add("is-hidden");
}
closeBtn.classList.add("cursor-pointer");
closeBtn.addEventListener("click", closeModal);
prevBtn.addEventListener("click", showPrev);
nextBtn.addEventListener("click", showNext);
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (modal.classList.contains("is-hidden")) {
        return;
    }
    if (event.key === "Escape") {
        closeModal();
    } else if (event.key === "ArrowLeft") {
        showPrev();
    } else if (event.key === "ArrowRight") {
        showNext();
    }
});
