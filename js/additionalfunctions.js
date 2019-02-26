(function ($) {

  $.fn.listenClickOutside = function (options) {
    var element = this;
    var settings = $.extend ({
      event: "blur",
      debug: false,
    }, options);

    $(document).on ("click", function (clickevent) {
      if ($(element).has ($(clickevent.target)).length === 0 && !$(element).is ($(clickevent.target)))
      {
        $(element).trigger (settings.event);
      }
    });
  };

})(jQuery);

(function ($) {

  $.fn.elementToggleClass = function (options) {
    var trigger = this;
    if ($(trigger).hasClass ("-toggle-class-wired-")) { return; }

    var settings = $.extend ({
      target: $(trigger).attr ('data-toggle-target'),
      class: ($(trigger).attr ('data-toggle-class') || "open"),
      stopbubble: ($(trigger).attr ('data-toggle-stopbubble') || false),
    }, options);

    if (!settings.target || $(settings.target).length == 0) { return; }

    function triggerOnClick () {
      $(settings.target).toggleClass (settings.class);
      $(trigger).toggleClass (settings.class);
    }

    $(trigger).on ("click.toggleClass", function (clickevent) {
      if (settings.stopbubble != false) { clickevent.stopPropagation (); }
      triggerOnClick ();
    });

    $(settings.target).find ('a, button').not ($(trigger)).each (function (index, item) {
      $(item).on ("click.checkIfGotClass", function (clickevent) {

        if (!$(settings.target).hasClass (settings.class)) {
          clickevent.preventDefault ();
          triggerOnClick ();
        }
        /* else if (!$(item).hasClass ("dropdown-toggle")) {
          clickevent.stopPropagation ();
          triggerOnClick ();
        } */

      });
    });

    $(trigger).addClass ("-toggle-class-wired-");
  };

  $.fn.blurRemoveClass = function (options) {
    var element = this;
    var settings = $.extend ({
      class: ($(element).attr ('data-blur-removeclass') || "open"),
    }, options);

    $(element).listenClickOutside ();

    $(element).on ("blur.clickOutsideRemoveClass", function () {
      $(element).removeClass (settings.class);
    });

    $(element).addClass ("-blur-removeclass-wired-");
  };

  $.fn.clickAddClass = function (options) {
    var element = this;
    var settings = $.extend ({
      class: ($(element).attr ('data-click-addclass') || "open"),
    }, options);

    $(element).on ("click.clickAddClass", function () {
      $(element).addClass (settings.class);
    });

    $(element).addClass ("-click-addclass-wired-");
  };

  $.fn.breaklineAtBracket = function (options) {
    var element = this;
    if ($(element).hasClass ("-breakline-added-")) { return; }
    var settings = $.extend ({}, options);
    var content = $(element).html ();
    var brackpatt = /\([\w\W]+\)/g;
    var matches = content.match (brackpatt);
    if (matches && matches.length == 1)
    {
      $(element).html (content.replace (brackpatt, '<br />' + matches.join ()));
      $(element).addClass ("-breakline-added-");
    }
  };

  $(document).on ("ready.additionalFunctions", function () {

    $('.-js-toggle-class').each (function (index, item) {
      $(item).elementToggleClass ();
    });
  
    $('.-js-blur-removeclass').each (function (index, item) {
      $(item).blurRemoveClass ();
    });
  
    $('.-js-click-addclass').each (function (index, item) {
      $(item).clickAddClass ();
    });
  
    $('.-js-breakline-at-bracket').each (function (index, item) {
      $(item).breaklineAtBracket ();
    });
  });

})(jQuery);