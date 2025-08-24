document.addEventListener("DOMContentLoaded", () => {
  // --- Element Selections ---
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItemWrappers = document.querySelectorAll(
    ".portfolio-item-wrapper"
  );
  const lightbox = document.getElementById("lightbox");
  const lightboxVideo = document.getElementById("lightbox-video");
  const closeBtn = document.querySelector(".close-btn");

  // --- Filter Logic ---
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      portfolioItemWrappers.forEach((item) => {
        const itemCategories = item.getAttribute("data-category").split(" ");

        if (filterValue === "all" || itemCategories.includes(filterValue)) {
          item.classList.remove("hide");
        } else {
          item.classList.add("hide");
        }
      });
    });
  });

  // --- Intersection Observer for Auto-playing Videos ---
  const videoObserverOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.4,
  };

  const videoObserverCallback = (entries, observer) => {
    entries.forEach((entry) => {
      const video = entry.target.querySelector("video");
      if (entry.isIntersecting) {
        video.play().catch((error) => {
          console.log("Autoplay prevented: ", error);
        });
      } else {
        video.pause();
      }
    });
  };

  const videoObserver = new IntersectionObserver(
    videoObserverCallback,
    videoObserverOptions
  );
  portfolioItemWrappers.forEach((item) => videoObserver.observe(item));

  // --- Lightbox Logic ---
  portfolioItemWrappers.forEach((itemWrapper) => {
    itemWrapper.addEventListener("click", () => {
      const videoSrc = itemWrapper.getAttribute("data-video-src");
      if (videoSrc) {
        lightboxVideo.src = videoSrc;
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });

  // --- Lightbox Close Functionality ---
  const closeLightbox = () => {
    lightbox.classList.remove("active");
    lightboxVideo.pause();
    lightboxVideo.src = "";
    document.body.style.overflow = "auto";
  };

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
});
