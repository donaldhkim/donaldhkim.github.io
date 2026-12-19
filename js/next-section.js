/* Down button: jumps to the next section below the one in view. */
(function ($) {
    "use strict";
    const ids = ['#about', '#experience', '#arrocore', '#books', '#curriculum', '#contact'];
    const $btn = $('.ss-go-next');
    if (!$btn.length) return;

    function nextTarget() {
        const y = $(window).scrollTop() + 10;
        for (const id of ids) {
            const $t = $(id);
            if ($t.length && $t.offset().top > y) return id;
        }
        return null;
    }

    function update() {
        const atBottom = $(window).scrollTop() + $(window).height() >= $(document).height() - 40;
        const id = nextTarget();
        $btn.toggleClass('is-hidden', !id || atBottom);
        if (id) $btn.attr('href', id);
    }

    $btn.on('click', function (e) {
        const id = nextTarget();
        if (!id) return;
        e.preventDefault();
        $('html, body').stop().animate({ scrollTop: $(id).offset().top }, 800, 'swing', function () {
            window.location.hash = id;
            update();
        });
    });

    $(window).on('scroll resize', update);
    update();
})(jQuery);
