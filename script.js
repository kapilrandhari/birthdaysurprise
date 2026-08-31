let currentPage = 1;


/* =========================
   CHANGE PAGE
========================= */

function goTo(pageNumber) {

    document
        .querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove("active");

        });


    document
        .getElementById(`page${pageNumber}`)
        .classList.add("active");


    document
        .querySelectorAll(".dot")
        .forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === pageNumber - 1
            );

        });


    currentPage = pageNumber;

}


/* =========================
   RESTART
========================= */

function restart() {

    goTo(1);

}


/* =========================
   CONFETTI
========================= */

function confetti() {

    const canvas =
        document.getElementById("confetti");

    const ctx =
        canvas.getContext("2d");


    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;


    const pieces =
        Array.from(
            { length: 180 },
            () => ({

                x:
                    Math.random()
                    * canvas.width,

                y:
                    -20 -
                    Math.random()
                    * canvas.height,

                size:
                    4 +
                    Math.random()
                    * 8,

                speed:
                    2 +
                    Math.random()
                    * 5,

                angle:
                    Math.random()
                    * Math.PI * 2,

                spin:
                    -.15 +
                    Math.random()
                    * .3,

                hue:
                    Math.random()
                    * 360

            })
        );


    let frame = 0;


    function draw() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        pieces.forEach(p => {

            p.y += p.speed;

            p.angle += p.spin;


            ctx.save();

            ctx.translate(
                p.x,
                p.y
            );

            ctx.rotate(p.angle);


            ctx.fillStyle =
                `hsl(
                    ${p.hue},
                    90%,
                    70%
                )`;


            ctx.fillRect(

                -p.size / 2,

                -p.size / 2,

                p.size,

                p.size

            );


            ctx.restore();

        });


        frame++;


        if (frame < 240) {

            requestAnimationFrame(draw);

        } else {

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

        }

    }


    draw();

}
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const popupEmoji = document.getElementById("popupEmoji");


function sayYes() {

    popupEmoji.textContent = "🎉";

    popupTitle.textContent = "Yay! 💗";

    popupText.textContent =
        "I knew you would say yes! Your birthday surprise is waiting for you. ✨";

    popup.classList.add("show");

}


function sayNo() {

    popupEmoji.textContent = "🥺";

    popupTitle.textContent = "Are you sure?";

    popupText.textContent =
        "Come on Labanga... there's something special waiting for you! 💕";

    popup.classList.add("show");

}


function closePopup() {

    popup.classList.remove("show");

}


/* =========================
   WINDOW RESIZE
========================= */

window.addEventListener(
    "resize",
    () => {

        const canvas =
            document.getElementById(
                "confetti"
            );

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;

    }
    
   
);
