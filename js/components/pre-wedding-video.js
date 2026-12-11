(function () {
  'use strict';

  var RH = window.RH;

  RH.components.preWeddingVideo = function (mount) {

    var view = RH.el(
      '<section class="plate prefilm" id="pre-wedding-film">' +
        RH.plateArt(24) +
        '<div class="plate__inner prefilm__inner" data-seq="260">' +

          RH.ornament(true) +

          '<p class="prefilm__eyebrow">Our Beautiful Journey</p>' +

          '<h2 class="prefilm__title">A Love Story in Motion</h2>' +

          '<p class="prefilm__intro">' +
            'A story of two hearts, captured before forever begins.' +
          '</p>' +

          '<div class="prefilm__frame">' +

            '<iframe ' +
              'src="https://www.youtube.com/embed/QmwCtRuIkx8?si=CFSmISbK3tbjQkg9" ' +
              'title="Akash and Chaitra Pre-Wedding Film" ' +
              'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
              'allowfullscreen>' +
            '</iframe>' +

          '</div>' +

          '<p class="prefilm__caption">' +
            'With love, Akash & Chaitra ❤️' +
          '</p>' +

        '</div>' +
      '</section>'
    );

    mount.appendChild(view);

    RH.onLang(function () {
      // Keep the component compatible with language changes.
    });

  };

})();