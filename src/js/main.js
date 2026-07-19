!function ($) {
    "use strict";

    var $stickyMenu = $(".menu-sticky");
    var $window = $(window);

    // Sticky header on scroll + reveal sections when they enter the viewport
    $window.on("scroll", function () {
        var scrollTop = $window.scrollTop();

        if (scrollTop < 1) {
            $stickyMenu.removeClass("sticky");
        } else {
            $stickyMenu.addClass("sticky");
        }

        $("section").each(function () {
            if (scrollTop >= $(this).offset().top - $("#rs-header").outerHeight()) {
                $(this).addClass("loaded");
            }
        });
    });

    // Off-canvas menu toggle
    $(".canvasmenu-trigger, .menu-canvas-layer, .menu-canvas-close").click(function () {
        $(this).parents("html").toggleClass("menu-is-open");
    });

    // Off-canvas submenu (has-clid) expand/collapse
    $(".offcanvas-menu .offcanvas-menu-inner ul.nav-menu .has-clid > a").click(function (e) {
        e.preventDefault();
        $(this).parent(".has-clid").toggleClass("highlight");
    });

    // Auto-updating copyright year
    var currentYear = new Date().getFullYear();
    $("#year").text(currentYear);
    setInterval(function () {
        var year = new Date().getFullYear();
        if (year !== currentYear) {
            $("#year").text(year);
            currentYear = year;
        }
    }, 1000);

}(jQuery);
