(function ($) {
    "use strict";

    // Spinner
    $(window).on('load', function () {
        $('#spinner').removeClass('show');
    });
    setTimeout(function () { $('#spinner').removeClass('show'); }, 2500);


    // Scroll animations
    new WOW().init();


    // Sticky navbar
    var $nav = $('.navbar.fixed-top');
    var setNav = function () {
        var h = $('.top-bar').outerHeight();
        if (h) { document.documentElement.style.setProperty('--topbar-h', h + 'px'); }
        $nav.toggleClass('scrolled', $(window).scrollTop() > 10);
    };
    setNav();
    $(window).on('scroll resize load', setNav);


    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 400) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1200, 'easeInOutExpo');
        return false;
    });


    // Hero carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        autoplayTimeout: 7000,
        autoplayHoverPause: false,
        smartSpeed: 1200,
        animateOut: 'fadeOut',
        loop: true,
        nav: false,
        dots: true,
        items: 1,
        mouseDrag: false
    });


    // Counters
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        autoplayTimeout: 6000,
        smartSpeed: 900,
        margin: 28,
        loop: true,
        center: true,
        dots: false,
        nav: true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            992: { items: 3 }
        }
    });


    // Newsletter + contact form (demo feedback)
    $('form[data-demo]').on('submit', function (e) {
        e.preventDefault();
        var $btn = $(this).find('button[type="submit"]');
        var label = $btn.html();
        $btn.html('Thank you <i class="fa fa-check ms-2"></i>').prop('disabled', true);
        this.reset();
        setTimeout(function () { $btn.html(label).prop('disabled', false); }, 3500);
    });


    // Re-measure carousels once fonts/images have loaded
    $(window).on('load', function () {
        $('.owl-carousel').trigger('refresh.owl.carousel');
    });


    // Current year
    $('.js-year').text(new Date().getFullYear());

})(jQuery);
