/**
 * Maxificient Inc. - Website Functionality
 *
 * This file handles:
 * - Auto-scroll to top on page load/reload
 * - Mobile menu toggle functionality
 * - Automatic copyright year update
 * - Email spam protection
 *
 * NO NEED TO EDIT THIS FILE for content changes.
 * Edit HTML files for text content updates.
 */

/**
 * Ensures page always starts at top when loaded or refreshed
 * This provides consistent user experience
 */
function initializeScrollToTop() {
  // Scroll to top immediately on page load
  window.scrollTo(0, 0);

  // Scroll to top after all resources are loaded
  window.addEventListener("load", function () {
    setTimeout(function () {
      window.scrollTo(0, 0);
    }, 0);
  });

  // Scroll to top before page unload (navigation)
  window.addEventListener("beforeunload", function () {
    window.scrollTo(0, 0);
  });
}

// Initialize scroll behavior
initializeScrollToTop();

/**
 * Automatically updates copyright year in footer
 * No manual updates needed - always shows current year
 */
function updateCopyrightYear() {
  const footerYearElement = document.getElementById("footer-year");
  if (footerYearElement) {
    footerYearElement.textContent = new Date().getFullYear();
  }
}

updateCopyrightYear();

/**
 * Mobile menu functionality
 * Handles hamburger menu toggle for mobile devices
 */
function initializeMobileMenu() {
  const mobileMenuButton = document.getElementById("mobile-hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", function () {
      const isMenuOpen = mobileMenu.classList.contains("is-open");

      if (isMenuOpen) {
        // Close mobile menu
        mobileMenu.classList.remove("is-open");
        mobileMenuButton.classList.remove("is-open");
        mobileMenuButton.setAttribute("aria-expanded", "false");
        mobileMenuButton.setAttribute("aria-label", "Open menu");
      } else {
        // Open mobile menu
        mobileMenu.classList.add("is-open");
        mobileMenuButton.classList.add("is-open");
        mobileMenuButton.setAttribute("aria-expanded", "true");
        mobileMenuButton.setAttribute("aria-label", "Close menu");
      }
    });

    // Close mobile menu when menu links are clicked (except external links)
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (link.getAttribute("href").startsWith("#")) {
          mobileMenu.classList.remove("is-open");
          mobileMenuButton.classList.remove("is-open");
          mobileMenuButton.setAttribute("aria-expanded", "false");
          mobileMenuButton.setAttribute("aria-label", "Open menu");
        }
        // For external links (like login.html), let the browser navigate normally
      });
    });
  }
}

initializeMobileMenu();

/**
 * Email spam protection
 * Replaces placeholder text with actual email after page load
 * Helps prevent email harvesting by bots
 */
function initializeEmailProtection() {
  const emailPlaceholder = document.getElementById("email-placeholder");
  if (emailPlaceholder) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        emailPlaceholder.textContent = "info@maxificient.com";
      }, 450);
    });
  }
}

initializeEmailProtection();
