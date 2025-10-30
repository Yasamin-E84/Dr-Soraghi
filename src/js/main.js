// #region banner-animation
document.addEventListener("DOMContentLoaded", () => {
  const bannerText = document.querySelector(".banner-text");
  const bannerImg = document.querySelector(".banner-img");

  setTimeout(() => {
    bannerText.classList.remove("opacity-0", "translate-y-20");
    setTimeout(() => {
      bannerImg.classList.remove("opacity-0", "translate-y-20");
    }, 500);
  }, 100);
});
// #endregion banner-animation
// #region information-animation
document.addEventListener("DOMContentLoaded", function () {
  const cards = Array.from(
    document.querySelectorAll(".information-center .info-card")
  );
  if (!cards.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        const index = cards.indexOf(target);
        const delay = Math.min(Math.max(index, 0), 3) * 100; // 0,100,200,300 ms
        setTimeout(() => {
          target.classList.remove(
            "opacity-0",
            "translate-y-6",
            "translate-x-6"
          );
          target.classList.add("opacity-100", "translate-y-0", "translate-x-0");
        }, delay);
        obs.unobserve(target);
      });
    },
    {
      threshold: 0.2,
    }
  );

  cards.forEach((card) => observer.observe(card));
});

// #endregion information-animation
// #region services-animation
(function () {
  const grid = document.querySelector(".services-center");
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll(".service-card"));
  // ensure initial state (in case CSS didn't)
  cards.forEach((c) => {
    c.style.opacity = "0";
    c.style.transform = "translateY(20px)";
  });

  const getCols = () => {
    const cols = getComputedStyle(grid).gridTemplateColumns;
    return cols ? cols.split(" ").length : 1;
  };

  const buildOrder = (n, cols) => {
    const rows = Math.ceil(n / cols);
    const order = [];
    for (let r = 0; r < rows; r++) {
      for (let c = cols - 1; c >= 0; c--) {
        const idx = r * cols + c;
        if (idx < n) order.push(idx);
      }
    }
    return order;
  };

  const animate = () => {
    const cols = getCols();
    const order = buildOrder(cards.length, cols);
    order.forEach((idx, i) => {
      const el = cards[idx];
      setTimeout(() => {
        el.style.transition =
          "transform 600ms cubic-bezier(.2,.8,.2,1), opacity 600ms ease";
        el.style.transform = "translateY(0)";
        el.style.opacity = "1";
      }, i * 150);
    });
  };

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate();
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  io.observe(grid);

  // optional: re-run if layout changes (e.g., after resize) before animation has run
  let animated = false;
  const originalAnimate = animate;
  window.addEventListener("resize", () => {
    // if not animated yet, reset and nothing else; when scrolled into view, columns will be recalculated
  });
})();

// #endregion information-animation
// #region about-animation
 (function () {
      const options = { root: null, rootMargin: '0px', threshold: 0.2 };
      const io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = parseInt(el.dataset.delay || 0, 10);
        el.style.transitionDelay = delay + 'ms';
        el.style.transform = 'translateY(0)';
        el.style.opacity = '1';
        observer.unobserve(el);
      });
      }, options);

      document.querySelectorAll('[data-animate]').forEach(el => {
      // ensure starting state (in case Tailwind classes are purged or not applied yet)
      el.style.transform = 'translateY(20px)';
      el.style.opacity = '0';
      el.style.willChange = 'transform, opacity';
      io.observe(el);
      });
    })();
  
// #endregion about-animation
