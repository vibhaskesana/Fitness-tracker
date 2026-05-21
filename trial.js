document.addEventListener("DOMContentLoaded", () => {
    const menuIcon = document.getElementById("menu-icon");
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".navbar a");
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    const header = document.querySelector("header");
    const faqItems = document.querySelectorAll(".faq-item");

    if (menuIcon) {
        menuIcon.addEventListener("click", () => {
            navbar.classList.toggle("active");
            menuIcon.classList.toggle("active");
        });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (window.innerWidth < 768) {
                navbar.classList.remove("active");
                menuIcon.classList.remove("active");
            }
        });
    });

    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
            if (window.innerWidth < 768) {
                navbar.classList.remove("active");
                menuIcon.classList.remove("active");
            }
        });
    });

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            body.classList.toggle("light-mode");
            header.classList.toggle("light-mode");
            themeToggle.classList.toggle("ph-moon");
            themeToggle.classList.toggle("ph-sun");
        });
    }

    if (window.jQuery) {
        $(".trainer-slider").owlCarousel({
            loop: true,
            margin: 10,
            nav: true,
            dots: false,
            autoplay: true,
            autoplayTimeout: 5000,
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                1000: { items: 3 },
                1200: { items: 4 }
            }
        });
    }

    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        if (question && answer) {
            question.addEventListener("click", () => {
                item.classList.toggle("active");
                answer.style.display = answer.style.display === "block" ? "none" : "block";
            });
        }
    });
});
    // Cookie Consent Functionality
    document.addEventListener('DOMContentLoaded', function() {
        const cookieConsent = document.getElementById('cookieConsent');
        const acceptCookies = document.getElementById('acceptCookies');
        const declineCookies = document.getElementById('declineCookies');
        
        // Check if cookie consent was already given
        if (!getCookie('cookieConsent')) {
            // Show banner after a short delay
            setTimeout(() => {
                cookieConsent.classList.add('show');
            }, 1000);
        }
        
        // Accept cookies
        acceptCookies.addEventListener('click', function() {
            setCookie('cookieConsent', 'accepted', 365);
            cookieConsent.classList.remove('show');
            // You can add additional tracking cookies here if needed
        });
        
        // Decline cookies
        declineCookies.addEventListener('click', function() {
            setCookie('cookieConsent', 'declined', 30);
            cookieConsent.classList.remove('show');
            // Delete any non-essential cookies if they were set
            deleteCookie('_ga');
            deleteCookie('_gid');
            deleteCookie('_gat');
        });
        
        // Make sure the cookie functions are defined (they should be from previous implementation)
        function setCookie(name, value, days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            const expires = "expires=" + date.toUTCString();
            document.cookie = name + "=" + value + ";" + expires + ";path=/";
        }
        
        function getCookie(name) {
            const cookieName = name + "=";
            const decodedCookie = decodeURIComponent(document.cookie);
            const cookieArray = decodedCookie.split(';');
            for(let i = 0; i < cookieArray.length; i++) {
                let cookie = cookieArray[i];
                while (cookie.charAt(0) === ' ') {
                    cookie = cookie.substring(1);
                }
                if (cookie.indexOf(cookieName) === 0) {
                    return cookie.substring(cookieName.length, cookie.length);
                }
            }
            return "";
        }
        
        function deleteCookie(name) {
            document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        }
    });