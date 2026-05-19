let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

// Կոճակներով թերթելու ֆունկցիա
function changeSlide(direction) {
    updateSlider(currentSlide + direction);
}

// Կետիկներով թերթելու ֆունկցիա
function currentDot(index) {
    updateSlider(index);
}

// Սլայդերի թարմացման հիմնական տրամաբանությունը
function updateSlider(index) {
    // Հեռացնում ենք ակտիվ դասերը հին նկարից և կետիկից
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide = index;

    // Եթե վերջից առաջ ենք գնում -> անցնել առաջինին
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    // Եթե սկզբից հետ ենք գնում -> անցնել վերջինին
    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    // Ավելացնում ենք ակտիվ դասերը նոր նկարին և կետիկին
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}