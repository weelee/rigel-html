(function ($) {

  $.fn.elementToggleClass = function (options) {
    var trigger = this;
    if ($(trigger).hasClass ("-toggle-class-wired-")) { return; }

    var settings = $.extend ({
      target: $(trigger).attr ('data-toggle-target'),
      class: ($(trigger).attr ('data-toggle-class') || "open"),
    }, options);

    if (!settings.target || $(settings.target).length == 0) { return; }

    function triggerOnClick () {
      $(settings.target).toggleClass (settings.class);
      $(trigger).toggleClass (settings.class);
    }

    $(trigger).on ("click.toggleClass", function (clickevent) {
      triggerOnClick ();
    });

    $(settings.target).find ('a, button').not ($(trigger)).each (function (index, item) {
      $(item).on ("click.checkIfGotClass", function (clickevent) {
        if (!$(settings.target).hasClass (settings.class)) {
          clickevent.stopPropagation ();
          triggerOnClick ();
          return false;
        }
      });
    });
    
    $(trigger).addClass ("-toggle-class-wired-");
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
  
    $('.-js-breakline-at-bracket').each (function (index, item) {
      $(item).breaklineAtBracket ();
    });
  });

})(jQuery);