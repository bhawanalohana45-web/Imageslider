$(document).ready(function () {

    let currentSlide = 0;
    let slides = $(".slide");

    slides.eq(currentSlide).show();

    setInterval(function () {

        slides.eq(currentSlide).fadeOut(1000);

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        slides.eq(currentSlide).fadeIn(1000);

    }, 3000);

});