document.addEventListener("DOMContentLoaded", function () {
  // Floating Button Animation
  function initFloatingButtonAnimation() {
    // Find the floating button using its data attribute
    const floatingButton = document.querySelector(
      "[data-s-a789fc4f-7cbb-4730-a10a-a96285e28e3b]"
    );

    if (floatingButton) {
      // Store original styles
      const originalTransform = floatingButton.style.transform || "";
      const originalTransition = floatingButton.style.transition || "";
      const originalOpacity = floatingButton.style.opacity || "";

      // Show button after 2 seconds with animation
      setTimeout(() => {
        floatingButton.style.opacity = "1";
        floatingButton.style.transform = originalTransform || "translateY(0)";
      }, 2000);

      console.log("Floating button animation initialized");
    } else {
      console.warn("Floating button not found");
    }
  }

  // Initialize floating button animation
  initFloatingButtonAnimation();

  // Find all carousel elements
  const carousels = document.querySelectorAll('[data-type="carousel"]');

  carousels.forEach(function (carousel) {
    try {
      // Store original content in case of errors
      const originalHTML = carousel.innerHTML;

      // Add Swiper classes to elements that need them
      carousel.classList.add("swiper");

      // First, find the structure - we need to be more flexible as elements may differ
      const navContainer = carousel.querySelector("div:first-child"); // Container with buttons
      const prevBtn = carousel.querySelector('button[aria-label="Prev Slide"]');
      const nextBtn = carousel.querySelector('button[aria-label="Next Slide"]');

      // Find all possible slide containers
      const slideContainers = Array.from(
        carousel.querySelectorAll(
          'div[data-s-495e0c70-4c99-45e2-94b6-60f85ae5041e], div[style*="transform"]'
        )
      ).filter((container) => {
        // Only include containers that have image elements inside
        return container.querySelector(".image, img");
      });

      console.log(`Found ${slideContainers.length} slide containers`);

      if (slideContainers.length === 0) {
        console.error("No valid slide containers found");
        return;
      }

      // Create a wrapper element (required by Swiper)
      const wrapper = document.createElement("div");
      wrapper.className = "swiper-wrapper";
      wrapper.style.width = "100%";
      wrapper.style.height = "100%";

      // Process each slide
      slideContainers.forEach(function (slideContainer, index) {
        // Create a slide element
        const slide = document.createElement("div");
        slide.className = "swiper-slide";
        slide.style.width = "100%";
        slide.style.height = "100%";

        // Find the image element (may be nested in different levels)
        const imageContainer =
          slideContainer.querySelector(".image") || slideContainer;
        const img = slideContainer.querySelector("img");

        if (img) {
          // Create a new image container to ensure proper sizing
          const newImgContainer = document.createElement("div");
          newImgContainer.className = "swiper-slide-image-container";
          newImgContainer.style.width = "100%";
          newImgContainer.style.height = "100%";
          newImgContainer.style.overflow = "hidden";

          // Clone the image
          const newImg = img.cloneNode(true);
          newImg.style.width = "100%";
          newImg.style.height = "100%";
          newImg.style.objectFit = "cover";
          newImg.style.objectPosition = "center";
          newImg.style.display = "block";

          // Add image to container
          newImgContainer.appendChild(newImg);

          // Add container to slide
          slide.appendChild(newImgContainer);

          // Add slide to wrapper
          wrapper.appendChild(slide);
        }
      });

      // Clear carousel and rebuild it with Swiper structure
      carousel.innerHTML = "";

      if (navContainer) {
        carousel.appendChild(navContainer); // Re-add navigation buttons
      } else if (prevBtn && nextBtn) {
        // Create a new navigation container if needed
        const newNavContainer = document.createElement("div");
        newNavContainer.appendChild(prevBtn.cloneNode(true));
        newNavContainer.appendChild(nextBtn.cloneNode(true));
        carousel.appendChild(newNavContainer);
      }

      carousel.appendChild(wrapper); // Add the wrapper with slides

      // Add Swiper-specific CSS
      const style = document.createElement("style");
      style.textContent = `
        /* Ensure carousel container has position relative for button positioning */
        [data-type="carousel"].swiper {
          position: relative !important;
          width: 100% !important;
          height: 225px !important; /* Match the height from the CSS */
          overflow: hidden !important;
          display: block !important;
        }
        
        /* Make wrapper take full width and height */
        .swiper-wrapper {
          width: 100% !important;
          height: 100% !important;
          display: flex !important;
        }
        
        /* Make slides take full width */
        .swiper-slide {
          width: 100% !important;
          height: 100% !important;
          flex-shrink: 0 !important;
          display: block !important;
          position: relative !important;
          overflow: hidden !important;
        }
        
        /* Style for image containers */
        .swiper-slide-image-container {
          width: 100% !important;
          height: 100% !important;
          overflow: hidden !important;
          display: block !important;
          position: relative !important;
        }
        
        /* Make images fill slides */
        .swiper-slide img {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          object-position: center !important;
          display: block !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        
        /* Only ensure buttons are visible with proper z-index but preserve original styling */
        [data-type="carousel"] button {
          position: absolute !important;
          z-index: 99999 !important;
        }
        
        [data-type="carousel"] button[aria-label="Prev Slide"] {
          left: 10px !important;
        }
        
        [data-type="carousel"] button[aria-label="Next Slide"] {
          right: 10px !important;
        }
      `;
      document.head.appendChild(style);

      // Re-select navigation buttons after DOM changes
      const updatedPrevBtn = carousel.querySelector(
        'button[aria-label="Prev Slide"]'
      );
      const updatedNextBtn = carousel.querySelector(
        'button[aria-label="Next Slide"]'
      );

      // Initialize Swiper
      const swiper = new Swiper(carousel, {
        // Core settings
        direction: "horizontal",
        loop: true,
        slidesPerView: 1,
        spaceBetween: 0,
        speed: 800,
        allowTouchMove: false, // Disable swiping

        // Autoplay
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },

        // Navigation
        navigation: {
          nextEl: updatedNextBtn,
          prevEl: updatedPrevBtn,
        },
      });

      console.log("Swiper initialized successfully");

      // Debug event listeners
      if (updatedPrevBtn) {
        updatedPrevBtn.addEventListener("click", function () {
          console.log("Prev button clicked");
          swiper.slidePrev();
        });
      }

      if (updatedNextBtn) {
        updatedNextBtn.addEventListener("click", function () {
          console.log("Next button clicked");
          swiper.slideNext();
        });
      }
    } catch (error) {
      console.error("Error setting up carousel:", error);
      // We don't restore original HTML here because that would need a clone of it before modifications
    }
  });
});
