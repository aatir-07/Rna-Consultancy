// ================= AOS INITIALIZATION =================

AOS.init({

    duration: 1000,
    once: true,
    offset: 100

});

// ================= HERO TEXT ANIMATION =================

const heroTitle = document.querySelector(".hero-left h1");
const heroText = document.querySelector(".hero-left p");
const heroButtons = document.querySelector(".hero-buttons");

window.addEventListener("load", () => {

    if(heroTitle){

        heroTitle.style.opacity = "0";
        heroTitle.style.transform = "translateY(40px)";

        setTimeout(() => {

            heroTitle.style.transition = "1s";
            heroTitle.style.opacity = "1";
            heroTitle.style.transform = "translateY(0)";

        }, 300);

    }

    if(heroText){

        heroText.style.opacity = "0";
        heroText.style.transform = "translateY(40px)";

        setTimeout(() => {

            heroText.style.transition = "1s";
            heroText.style.opacity = "1";
            heroText.style.transform = "translateY(0)";

        }, 700);

    }

    if(heroButtons){

        heroButtons.style.opacity = "0";
        heroButtons.style.transform = "translateY(40px)";

        setTimeout(() => {

            heroButtons.style.transition = "1s";
            heroButtons.style.opacity = "1";
            heroButtons.style.transform = "translateY(0)";

        }, 1000);

    }

});

// ================= SERVICE CARD HOVER EFFECT =================

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.02)";
        card.style.boxShadow = "0 15px 40px rgba(37,99,235,0.3)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";
        card.style.boxShadow = "none";

    });

});

// ================= COUNTER POP EFFECT =================

const counterBoxes = document.querySelectorAll(".counter-box");

counterBoxes.forEach((box) => {

    box.addEventListener("mouseenter", () => {

        box.style.transform = "scale(1.05)";
        box.style.transition = "0.4s";

    });

    box.addEventListener("mouseleave", () => {

        box.style.transform = "scale(1)";

    });

});

// ================= PROCESS BOX ANIMATION =================

const processBoxes = document.querySelectorAll(".process-box");

processBoxes.forEach((box, index) => {

    box.style.opacity = "0";
    box.style.transform = "translateY(50px)";

    setTimeout(() => {

        box.style.transition = "0.8s";
        box.style.opacity = "1";
        box.style.transform = "translateY(0)";

    }, index * 200);

});

// ================= TESTIMONIAL FADE ANIMATION =================

const testimonials = document.querySelectorAll(".testimonial-card");

testimonials.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";
        card.style.transition = "0.4s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

// ================= FLOATING HERO IMAGE =================

const heroImg = document.querySelector(".hero-right img");

if(heroImg){

    let floatY = 0;

    setInterval(() => {

        floatY += 0.05;

        heroImg.style.transform =
            `translateY(${Math.sin(floatY) * 10}px)`;

    }, 20);

}

// ================= BUTTON GLOW EFFECT =================

const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {

    btn.addEventListener("mouseenter", () => {

        btn.style.boxShadow =
            "0 0 25px rgba(59,130,246,0.6)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.boxShadow = "none";

    });

});

// ================= SCROLL REVEAL =================

const revealItems = document.querySelectorAll(
    ".about, .services, .process, .counter, .testimonials, .contact"
);

window.addEventListener("scroll", () => {

    revealItems.forEach((item) => {

        const windowHeight = window.innerHeight;
        const revealTop = item.getBoundingClientRect().top;
        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            item.classList.add("active-section");

        }

    });

});

// ================= PARALLAX EFFECT =================

window.addEventListener("scroll", () => {

    const scrollValue = window.scrollY;

    const heroSection = document.querySelector(".hero");

    if(heroSection){

        heroSection.style.backgroundPositionY =
            scrollValue * 0.4 + "px";

    }

});

// ================= MOUSE MOVE GLOW EFFECT =================

document.addEventListener("mousemove", (e) => {

    const glow = document.querySelector(".cursor-glow");

    if(glow){

        glow.style.left = e.pageX + "px";
        glow.style.top = e.pageY + "px";

    }

});

// ================= LOADER FADE =================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader-wrapper");

    if(loader){

        loader.style.transition = "0.6s";
        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 600);

    }

});

// ================= NAVBAR LINK HOVER EFFECT =================

const navItems = document.querySelectorAll(".navbar a");

navItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {

        item.style.color = "#60a5fa";

    });

    item.addEventListener("mouseleave", () => {

        item.style.color = "#ffffff";

    });

});

// ================= WHATSAPP BUTTON ANIMATION =================

const whatsappBtn = document.querySelector(".whatsapp");

if(whatsappBtn){

    setInterval(() => {

        whatsappBtn.style.transform = "scale(1.1)";

        setTimeout(() => {

            whatsappBtn.style.transform = "scale(1)";

        }, 500);

    }, 3000);

}

// ================= END =================