/* -------------------------------------------------------------
 * PIZZA S25 Ultra Premium Launch Promo Landing Page JS Script
 * -------------------------------------------------------------
 * Author: Famous Pizza Web Designer & Interactive Architect
 * ------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================
     * 1. GNB Background Shift & Active States (ScrollSpy)
     * ========================================================== */
    const header = document.getElementById("main-header");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");

    const handleScrollEffects = () => {
        const scrollPos = window.scrollY;

        // Sticky GNB blur & background effect
        if (scrollPos > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // Active State Link Highlights (ScrollSpy)
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Offset for header height
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", handleScrollEffects);
    handleScrollEffects(); // Trigger once on load to establish correct state

    /* ==========================================================
     * 2. Mobile GNB Drawer Toggle
     * ========================================================== */
    const menuToggleBtn = document.getElementById("menu-toggle-btn");
    const mainNav = document.getElementById("main-nav");

    if (menuToggleBtn && mainNav) {
        menuToggleBtn.addEventListener("click", () => {
            mainNav.classList.toggle("open");
            const isOpen = mainNav.classList.contains("open");
            
            // Toggle toggle-icon between Menu & Close
            const icon = menuToggleBtn.querySelector("i");
            if (icon) {
                if (isOpen) {
                    icon.setAttribute("data-lucide", "x");
                } else {
                    icon.setAttribute("data-lucide", "menu");
                }
                lucide.createIcons();
            }
        });

        // Close GNB when link is clicked
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("open");
                const icon = menuToggleBtn.querySelector("i");
                if (icon) {
                    icon.setAttribute("data-lucide", "menu");
                    lucide.createIcons();
                }
            });
        });
    }

    /* ==========================================================
     * 3. Intersection Observer for Scroll Reveals
     * ========================================================== */
    const revealElements = document.querySelectorAll(".scroll-reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Stop observing once element is shown to prevent flickering
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================
     * 4. Camera 100x Space Zoom Parallax Interactive Effect
     * ========================================================== */
    const cameraSection = document.getElementById("camera");
    const zoomImg = document.getElementById("zoom-interactive-img");

    if (cameraSection && zoomImg) {
        window.addEventListener("scroll", () => {
            const sectionRect = cameraSection.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            // Check if camera section is currently visible in viewport
            if (sectionRect.top < viewportHeight && sectionRect.bottom > 0) {
                // Calculate scrolling ratio relative to viewport
                const scrolledDistance = viewportHeight - sectionRect.top;
                const totalScrollRange = viewportHeight + sectionRect.height;
                const scrollRatio = Math.min(Math.max(scrolledDistance / totalScrollRange, 0), 1);
                
                // Zoom scale range from 1 to 1.35
                const scaleVal = 1 + (scrollRatio * 0.35);
                zoomImg.style.transform = `scale(${scaleVal})`;
            }
        });
    }

    /* ==========================================================
     * 5. Interactive Form submission & micro animations
     * ========================================================== */
    const form = document.getElementById("pre-order-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            // Keep normal form validation active while executing callback.
        });
    }
});
