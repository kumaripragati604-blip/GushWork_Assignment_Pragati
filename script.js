// Carousel Image Array - Exactly matching your filenames
const carouselImages = [
    'assets/Rectangle 42108-1.png',
    'assets/Background Shape-1.png',
    'assets/BIS-Hallmark-Color.png'
];

let currentIndex = 0;
const displayImg = document.getElementById('mainImage');
const nxtBtn = document.getElementById('nextBtn');
const prvBtn = document.getElementById('prevBtn');

// Function to update image with a simple fade effect
function changeImage(index) {
    displayImg.style.opacity = 0;
    setTimeout(() => {
        currentIndex = index;
        displayImg.src = carouselImages[currentIndex];
        displayImg.style.opacity = 1;
    }, 200);
}

nxtBtn.addEventListener('click', () => {
    let nextIdx = (currentIndex + 1) % carouselImages.length;
    changeImage(nextIdx);
});

prvBtn.addEventListener('click', () => {
    let prevIdx = (currentIndex - 1 + carouselImages.length) % carouselImages.length;
    changeImage(prevIdx);
});

// Sticky Header Logic (Requirement: Appear after 1st fold)
const stickyHeader = document.querySelector('.header-sticky');
window.addEventListener('scroll', () => {
    if (window.scrollY > window.innerHeight) {
        stickyHeader.classList.add('active');
    } else {
        stickyHeader.classList.remove('active');
    }
});