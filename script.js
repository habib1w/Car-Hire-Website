/* =========================================================
   PRESTIGIO SUPERCAR HIRE
   script.js
========================================================= */


/* =========================================================
   WHATSAPP SETTINGS
========================================================= */

const CONFIG = {

    /*
        Replace this with Prestigio's real WhatsApp number.

        IMPORTANT:
        Use international format.
        Do not include:
        + signs
        spaces
        brackets

        Example UK number:

        07700 900123

        becomes:

        447700900123
    */

    whatsappNumber: "447000000000",

    defaultMessage:
        "Hi Prestigio, I'm interested in hiring a car. Could you tell me what's currently available?"
};


/* =========================================================
   CREATE WHATSAPP URL
========================================================= */

function createWhatsAppURL(message) {

    const finalMessage =
        message || CONFIG.defaultMessage;

    return (
        "https://wa.me/" +
        CONFIG.whatsappNumber +
        "?text=" +
        encodeURIComponent(finalMessage)
    );
}


/* =========================================================
   WHATSAPP LINKS
========================================================= */

const whatsappLinks =
    document.querySelectorAll(".whatsapp-link");


whatsappLinks.forEach((link) => {

    const car =
        link.dataset.car;


    /*
        If the button belongs to a particular car,
        create a personalised WhatsApp message.
    */

    if (car) {

        const message =
            `Hi Prestigio, I'm interested in the ${car}. ` +
            `Could you tell me about availability and pricing?`;


        link.href =
            createWhatsAppURL(message);

    }

    else {

        link.href =
            createWhatsAppURL();

    }


    link.target = "_blank";

    link.rel =
        "noopener noreferrer";

});


/* =========================================================
   STICKY NAVBAR
========================================================= */

const header =
    document.querySelector(".site-header");


function updateHeader() {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    }

    else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    updateHeader
);


updateHeader();


/* =========================================================
   MOBILE MENU
========================================================= */

const menuButton =
    document.querySelector(".menu");


const navigation =
    document.querySelector(".main-nav");


menuButton.addEventListener(
    "click",
    () => {

        const isOpen =
            navigation.classList.toggle("open");


        menuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

    }
);


/* =========================================================
   CLOSE MOBILE MENU WHEN LINK IS CLICKED
========================================================= */

const navigationLinks =
    navigation.querySelectorAll("a");


navigationLinks.forEach((link) => {

    link.addEventListener(
        "click",
        () => {

            navigation.classList.remove("open");


            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }
    );

});


/* =========================================================
   CLOSE MOBILE MENU IF USER CLICKS OUTSIDE
========================================================= */

document.addEventListener(
    "click",
    (event) => {

        const clickedInsideNavigation =
            navigation.contains(event.target);


        const clickedMenuButton =
            menuButton.contains(event.target);


        if (
            !clickedInsideNavigation &&
            !clickedMenuButton
        ) {

            navigation.classList.remove("open");


            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);


/* =========================================================
   SCROLL REVEAL ANIMATION
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );


                    /*
                        Stop observing once the animation
                        has happened.
                    */

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {

            threshold: 0.12,

            rootMargin:
                "0px 0px -40px 0px"

        }

    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


/* =========================================================
   CURRENT YEAR
========================================================= */

const yearElement =
    document.getElementById("year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* =========================================================
   SMOOTH INTERNAL NAVIGATION
========================================================= */

const internalLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


internalLinks.forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            const targetID =
                link.getAttribute("href");


            /*
                Ignore links that simply contain "#".
                These are currently used by WhatsApp
                before JavaScript replaces their URL.
            */

            if (
                !targetID ||
                targetID === "#"
            ) {

                return;

            }


            const target =
                document.querySelector(
                    targetID
                );


            if (!target) {

                return;

            }


            event.preventDefault();


            target.scrollIntoView({

                behaviour: "smooth",

                block: "start"

            });

        }
    );

});


/* =========================================================
   ESC KEY CLOSES MOBILE NAVIGATION
========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Escape") {

            navigation.classList.remove(
                "open"
            );


            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);


/* =========================================================
   OPTIONAL DEBUG MESSAGE

   You can remove this later.
========================================================= */

console.log(
    "Prestigio Supercar Hire website loaded."
);