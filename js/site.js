/* Portfolio interactions — theme, navigation, reveal, contact form */
(function () {
    "use strict";

    var root = document.documentElement;
    var STORAGE_KEY = "theme";

    /* ---------------------------------------------------------------- theme */
    var stored = null;
    try {
        stored = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
        stored = null;
    }

    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(stored || (prefersDark ? "dark" : "light"));

    function setTheme(theme) {
        root.setAttribute("data-theme", theme);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", theme === "dark" ? "#070b16" : "#ffffff");
    }

    var themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            setTheme(next);
            try {
                localStorage.setItem(STORAGE_KEY, next);
            } catch (e) { /* storage blocked */ }
        });
    }

    /* ------------------------------------------------------------------ nav */
    var nav = document.getElementById("nav");
    var navLinks = document.getElementById("navLinks");
    var burger = document.getElementById("burger");
    var toTop = document.getElementById("toTop");
    var scrollBar = document.getElementById("scrollBar");

    if (burger && navLinks) {
        burger.addEventListener("click", function () {
            var open = navLinks.classList.toggle("is-open");
            burger.setAttribute("aria-expanded", open ? "true" : "false");
            burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        });

        navLinks.addEventListener("click", function (event) {
            if (event.target.tagName === "A") {
                navLinks.classList.remove("is-open");
                burger.setAttribute("aria-expanded", "false");
            }
        });
    }

    function onScroll() {
        var y = window.scrollY || window.pageYOffset;
        if (nav) nav.classList.toggle("is-stuck", y > 8);
        if (toTop) toTop.classList.toggle("is-visible", y > 600);

        if (scrollBar) {
            var max = document.documentElement.scrollHeight - window.innerHeight;
            var pct = max > 0 ? (y / max) * 100 : 0;
            scrollBar.style.width = pct.toFixed(2) + "%";
        }

        highlightSection();
    }

    window.addEventListener("scroll", onScroll, { passive: true });

    if (toTop) {
        toTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ------------------------------------------------------- active section */
    var sections = Array.prototype.slice.call(
        document.querySelectorAll("main section[id]")
    );
    var linkMap = {};
    Array.prototype.forEach.call(
        document.querySelectorAll('.nav__links a[href^="#"]'),
        function (link) {
            linkMap[link.getAttribute("href").slice(1)] = link;
        }
    );

    function highlightSection() {
        var probe = window.innerHeight * 0.32;
        var current = null;

        sections.forEach(function (section) {
            var top = section.getBoundingClientRect().top;
            if (top <= probe) current = section.id;
        });

        Object.keys(linkMap).forEach(function (id) {
            linkMap[id].classList.toggle("is-active", id === current);
        });
    }

    /* --------------------------------------------------------------- reveal */
    var revealables = document.querySelectorAll(
        ".card, .skills__group, .timeline li, .edu, .stat, .about__text, .facts, .contact__form, .contact__text"
    );

    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-in");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        );

        Array.prototype.forEach.call(revealables, function (el, i) {
            el.classList.add("reveal");
            el.style.transitionDelay = Math.min(i % 6, 5) * 60 + "ms";
            observer.observe(el);
        });
    }

    /* ---------------------------------------------------------- contact form */
    var form = document.getElementById("contactForm");

    if (form) {
        var fields = {
            name: form.querySelector("#name"),
            email: form.querySelector("#email"),
            subject: form.querySelector("#subject"),
            message: form.querySelector("#message")
        };

        var note = document.getElementById("successMessage");
        var submitBtn = document.getElementById("submitBtn");

        function errorFor(key, text) {
            var box = document.getElementById(key + "Error");
            if (box) box.textContent = text || "";
            var field = fields[key].closest(".field");
            if (field) field.classList.toggle("has-error", Boolean(text));
        }

        function validate() {
            var ok = true;
            var values = {
                name: fields.name.value.trim(),
                email: fields.email.value.trim(),
                subject: fields.subject.value.trim(),
                message: fields.message.value.trim()
            };

            if (values.name.length < 2) {
                errorFor("name", "Please enter your name.");
                ok = false;
            } else {
                errorFor("name");
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
                errorFor("email", "Please enter a valid email address.");
                ok = false;
            } else {
                errorFor("email");
            }

            if (values.subject.length < 3) {
                errorFor("subject", "Add a short subject.");
                ok = false;
            } else {
                errorFor("subject");
            }

            if (values.message.length < 10) {
                errorFor("message", "A little more detail, please (10+ characters).");
                ok = false;
            } else {
                errorFor("message");
            }

            return ok;
        }

        Object.keys(fields).forEach(function (key) {
            fields[key].addEventListener("input", function () {
                errorFor(key);
            });
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!validate()) return;

            note.hidden = true;
            note.classList.remove("is-error");
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending…";

            function mailtoLink() {
                var subject = encodeURIComponent(
                    fields.subject.value.trim() || "Message from your portfolio"
                );
                var body = encodeURIComponent(
                    "Name: " + fields.name.value.trim() + "\n" +
                    "Email: " + fields.email.value.trim() + "\n\n" +
                    fields.message.value.trim()
                );
                return "mailto:eng.hassantantawy@gmail.com?subject=" + subject + "&body=" + body;
            }

            function done(message, isError) {
                note.textContent = message + " ";
                note.hidden = false;
                note.classList.toggle("is-error", Boolean(isError));

                if (isError) {
                    var link = document.createElement("a");
                    link.href = mailtoLink();
                    link.className = "form__link";
                    link.textContent = "Send it by email instead";
                    note.appendChild(link);
                }

                submitBtn.disabled = false;
                submitBtn.textContent = "Send message";
            }

            if (typeof emailjs === "undefined") {
                done("The mail service did not load.", true);
                return;
            }

            emailjs.init("e5gZOFDvJ2mimdmGG");
            emailjs
                .sendForm("service_gvuoqca", "template_xm4mofv", form)
                .then(function () {
                    form.reset();
                    done("Thanks — your message is on its way. I usually reply within a day.", false);
                })
                .catch(function (error) {
                    console.error("EmailJS failed:", error);
                    done("Something went wrong while sending.", true);
                });
        });
    }

    /* ---------------------------------------------------------------- misc */
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    onScroll();
})();
