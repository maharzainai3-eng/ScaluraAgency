(function () {
  var videos = document.querySelectorAll(".showcase-loop-video");
  if (!videos.length) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  videos.forEach(function (video) {
    var figure = video.closest("figure") || video.parentNode;
    var toggle = figure ? figure.querySelector(".showcase-loop-toggle") : null;
    var userPaused = reduce;

    function syncToggle() {
      if (!toggle) return;
      var paused = video.paused;
      toggle.setAttribute("aria-pressed", paused ? "true" : "false");
      toggle.textContent = paused ? "Play example" : "Pause example";
    }

    function playLoop() {
      if (userPaused) return;
      video.preload = "auto";
      var play = video.play();
      if (play && play.then) {
        play.then(syncToggle).catch(syncToggle);
      } else {
        syncToggle();
      }
    }

    video.addEventListener("play", syncToggle);
    video.addEventListener("pause", syncToggle);
    video.addEventListener("ended", syncToggle);
    syncToggle();

    if (toggle) {
      toggle.addEventListener("click", function () {
        if (video.paused) {
          userPaused = false;
          playLoop();
        } else {
          userPaused = true;
          video.pause();
        }
      });
    }

    if (reduce) {
      video.pause();
      syncToggle();
      return;
    }

    if (!("IntersectionObserver" in window)) {
      playLoop();
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) playLoop();
        else video.pause();
      });
    }, { rootMargin: "200px 0px", threshold: 0.15 });
    io.observe(video);
  });
})();
