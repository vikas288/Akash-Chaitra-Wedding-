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
              'id="preWeddingYouTube" ' +
              'src="https://www.youtube.com/embed/QmwCtRuIkx8?enablejsapi=1&si=CFSmISbK3tbjQkg9" ' +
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

    // Track background music state
    var musicWasPlaying = false;

    // Load YouTube IFrame API
    function loadYouTubeAPI() {

      if (window.YT && window.YT.Player) {
        createPlayer();
        return;
      }

      var previousCallback = window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = function () {

        if (typeof previousCallback === 'function') {
          previousCallback();
        }

        createPlayer();
      };

      if (!document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      )) {

        var script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';

        document.head.appendChild(script);
      }
    }

    // Initialize YouTube player
    function createPlayer() {

      var iframe = document.getElementById('preWeddingYouTube');

      if (!iframe || iframe.dataset.playerInitialized) {
        return;
      }

      iframe.dataset.playerInitialized = 'true';

      new YT.Player(iframe, {

        events: {

          onStateChange: function (event) {

            // VIDEO PLAYING: Pause background music
            if (event.data === YT.PlayerState.PLAYING) {

              if (RH.audio && RH.audio.playing()) {
                musicWasPlaying = true;
                RH.audio.toggle();
              }

            }

            // VIDEO PAUSED OR ENDED: Resume background music
            if (
              event.data === YT.PlayerState.PAUSED ||
              event.data === YT.PlayerState.ENDED
            ) {

              if (
                musicWasPlaying &&
                RH.audio &&
                !RH.audio.playing()
              ) {
                RH.audio.toggle();
              }

              musicWasPlaying = false;
            }

          }

        }

      });

    }

    loadYouTubeAPI();

    RH.onLang(function () {
      // Keep the component compatible with language changes.
    });

  };

})();