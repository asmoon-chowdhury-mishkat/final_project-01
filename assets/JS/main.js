
$(window).scroll(function () {
    if ($(this).scrollTop() > 2) {
        $('.header-area').addClass('sticky')
    } else {
        $('.header-area').removeClass('sticky')
    }
});

$(window).scroll(function () {
    if ($(this).scroolTop() > 350) {
        $('#return').addClass('scroll-top')
    } else {
        $('#return').removeClass('scroll-top')
    }

    $('#return').click(function () {
        $('html, body').animate({
            scrollTop: 0
        }, 500)
    });
});

$(document).ready(function () {
    $('#nav').onePageNav({
        currentClass: 'current'
    });

    $('.counter-increase').counterUp({
        delay: 100,
        time: 10000
    });

    $('.image-popup').magnificPopup({
        type: 'image',
        gallery: {
            enabled: true
        }
    });

    $('.video-popup').magnificPopup({
        type: 'iframe',
    });

    $('.testimonials').slick({
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 3,
        dots: true,
        loop: true,
        autoplay: true,
        speed: 800,
        prevArrow: '<button type="button" class="slick-prev"><i class="fa-solid fa-angle-left"></i></button>',
        nextArrow: '<button type="button" class="slick-next"><i class="fa-solid fa-angle-right"></i></button>',
    });
});