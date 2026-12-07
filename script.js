var password = "";

var correctPassword = "0812";


function addNumber(number) {

    if (password.length < 4) {

        password = password + number;

        updateDots();

    }

}


function updateDots() {

    for (var i = 1; i <= 4; i++) {

        var dot = document.getElementById("dot" + i);

        if (i <= password.length) {

            dot.classList.add("filled");

        }

        else {

            dot.classList.remove("filled");

        }

    }

}


function clearPassword() {

    password = "";

    updateDots();

}


function checkPassword() {

    if (password === correctPassword) {

        password = "";

        updateDots();

        showPage("whyPage");

    }

    else {

        password = "";

        updateDots();

        showPage("wrongPage");

    }

}


function showPage(pageID) {

    var pages = document.querySelectorAll(".page");

    for (var i = 0; i < pages.length; i++) {

        pages[i].classList.remove("active");

    }

    document.getElementById(pageID).classList.add("active");

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


function moveNo(button) {

    button.style.position = "fixed";

    button.style.left =
        Math.random() * 70 + 10 + "%";

    button.style.top =
        Math.random() * 70 + 10 + "%";

}


function accepted() {

    var popup = document.createElement("div");

    popup.className = "celebration-overlay";

    popup.innerHTML = `

        <div class="celebration-box">

            <div class="kiss kiss-one">💋</div>
            <div class="kiss kiss-two">💗</div>
            <div class="kiss kiss-three">💋</div>
            <div class="kiss kiss-four">💕</div>

            <div class="celebration-main">
                😘💋
            </div>

            <h2>
                YAYYYY! ❤️
            </h2>

            <p>
                I KNEW IT! 🥺💕
                <br>
                You made me so happy! 💋
            </p>

        </div>

    `;

    document.body.appendChild(popup);

}