/* Section arrows: up goes to the section above, down to the section below.
 * Both show as soon as the About section is reached. */
(function ($) {
    "use strict";
    const ids = ['#about', '#experience', '#arrocore', '#books', '#curriculum', '#contact'];
    const $wrap = $('.ss-go-top');
    const $next = $('.ss-go-next');
    const $prev = $('.ss-go-prev');
    if (!$wrap.length) return;

    function tops() {
        return ids.map(function (id) {
            const $t = $(id);
            return $t.length ? { id: id, top: Math.round($t.offset().top) } : null;
        }).filter(Boolean);
    }

    function nextTarget() {
        const y = $(window).scrollTop() + 10;
        const list = tops();
        for (let i = 0; i < list.length; i++) if (list[i].top > y) return list[i];
        return null;
    }

    function prevTarget() {
        const y = $(window).scrollTop() - 10;
        const list = tops();
        for (let i = list.length - 1; i >= 0; i--) if (list[i].top < y) return list[i];
        return { id: '#top', top: 0 };
    }

    function showFrom() {
        const $a = $('#about');
        return $a.length ? Math.max(100, $a.offset().top - 80) : 800;
    }

    function update() {
        const s = $(window).scrollTop();
        $wrap.toggleClass('link-is-visible', s >= showFrom());
        const atBottom = s + $(window).height() >= $(document).height() - 40;
        const n = nextTarget();
        $next.toggleClass('is-hidden', !n || atBottom);
        if (n) $next.attr('href', n.id);
        $prev.attr('href', prevTarget().id);
    }

    function go(t) {
        $('html, body').stop().animate({ scrollTop: t.top }, 800, 'swing', function () {
            if (t.id === '#top') history.replaceState(null, '', location.pathname + location.search);
            else window.location.hash = t.id;
            update();
        });
    }

    $next.on('click', function (e) {
        const t = nextTarget();
        if (!t) return;
        e.preventDefault();
        go(t);
    });

    $prev.on('click', function (e) {
        e.preventDefault();
        go(prevTarget());
    });

    // Phones: the arrows fade out after a moment without scrolling, so they
    // don't sit on top of text while reading. Any scroll or touch brings them back.
    const phone = window.matchMedia('(max-width: 800px)');
    let idleTimer = null;
    function wake() {
        $wrap.removeClass('is-idle');
        clearTimeout(idleTimer);
        if (phone.matches) idleTimer = setTimeout(function () { $wrap.addClass('is-idle'); }, 2500);
    }

    $(window).on('scroll resize load', update);
    $(window).on('scroll touchstart', wake);
    $wrap.on('click', 'a', wake);
    update();
})(jQuery);
