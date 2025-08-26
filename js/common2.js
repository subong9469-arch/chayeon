$(function () {
    // 헤더 bg
    $(window).scroll('scroll', function () {
        if ($(window).scrollTop() > 0) {
            $('.navwrap').addClass('scrolled');
        } else {
            $('.navwrap').removeClass('scrolled');
        }
    });

    // 헤더
    $('.mainmenu').mouseenter(function (e) {
        e.preventDefault()
        $('.submenu').show();
        $('.navwrap').addClass('long')
    })
    $('.navwrap').mouseleave(function () {
        $('.submenu').hide();
        $('.navwrap').removeClass('long')
    })
    $(window).on('scroll', function () {
        if ($(window).scrollTop() > 0) {
            $('.mainlogoa').show();
            $('.mainlogo').hide();
            $('.last-nav').addClass('size')
            $('.navwrap').addClass('size')
            $('.submenu').addClass('size')

        }
        else {
            $('.mainlogoa').hide();
            $('.mainlogo').show();
            $('.last-nav').removeClass('size')
            $('.navwrap').removeClass('size')
            $('.submenu').removeClass('size')

        }
    })

    $('.mainmenu').mouseenter(function (e) {
        e.preventDefault()
        $('.submenu').show();
        $('.navwrap').addClass('long')
    })
    $('.navwrap').mouseleave(function () {
        $('.submenu').hide();
        $('.navwrap').removeClass('long')
    })
    $(window).on('scroll', function () {
        if ($(window).scrollTop() > 0) {
            $('.mainlogoa').show();
            $('.mainlogo').hide();
            $('.last-nav').addClass('size')
            $('.navwrap').addClass('size')
            $('.submenu').addClass('size')

        }
        else {
            $('.mainlogoa').hide();
            $('.mainlogo').show();
            $('.last-nav').removeClass('size')
            $('.navwrap').removeClass('size')
            $('.submenu').removeClass('size')

        }
    })


    // gotop
    $(window).scroll(function () {
        console.log($(window).scrollTop())

        if ($(window).scrollTop() >= 600) {
            $('.gotop').fadeIn()
        } else {
            $('.gotop').fadeOut()
        }
    })
    $('.gotop').click(function (e) {
        e.preventDefault()
        $('html,body').stop().animate({
            scrollTop: 0
        }, 600)
    })
    // 푸터등장 -> 버튼이 위에서 고정
    var $btn = $('.gotop');
    var offsetBottom = 230;
    var defaultBottom = 30;

    $(window).on('scroll resize', function () {
        var scrollTop = $(window).scrollTop();
        var winHeight = $(window).height();
        var docHeight = $(document).height();
        var remaining = docHeight - (scrollTop + winHeight);

        if (remaining <= offsetBottom) {

            $btn.css('bottom', offsetBottom - remaining + defaultBottom + 'px');
        } else {
            $btn.css('bottom', defaultBottom + 'px');
        }
    });

})