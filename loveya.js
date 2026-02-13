let klikniecia = 0;

const tak = document.getElementById("niemampomyslu");
const nie = document.getElementById("ulsymopmamein");
const pytanie = document.getElementById("iwasatepsteins");
const gif = document.getElementById("niepatrznato");
const przyciski = document.getElementById("andyouwerenot");
const plou = document.getElementById("plou");
const dzwiek = new Audio('plou.mp3');

const wybraltak = "ur gay, you know that, right?";

tak.onclick = () =>{
    gif.src = "urgay.gif";
    pytanie.textContent = wybraltak;
    przyciski.style.display = "none";
    document.title = "Love you my niga";
    document.getElementById("favicon").href = "jloveya.png";
};

nie.onclick = () =>{
    klikniecia++;

    if (klikniecia === 1) {
        tak.style.height = "60px";
        tak.style.width = "120px";
        nie.style.width = "140px";
        przyciski.style.gap = "2px";
        nie.style.transform = "translateY(30px)";
        nie.textContent = "you sure?";
    }

    else if (klikniecia === 2) {
        tak.style.height = "80px";
        tak.style.width = "160px";
        nie.textContent = "think about it";
        nie.style.height = "55px";
        nie.style.transform = "translateX(15px)";
    }

    else if (klikniecia === 3) {
        tak.style.height = "100px";
        tak.style.width = "180px";
        nie.style.height = "30px";
        nie.style.fontSize = "15px";
        nie.textContent = "come on pookie";
        nie.style.transform = "translateY(40px)";
    }

    else if (klikniecia === 4) {
        tak.style.height = "100px";
        tak.style.width = "220px";
        nie.style.height = "30px";
        nie.style.fontSize = "15px";
        nie.style.width = "60px";
        nie.textContent = "please";
        nie.style.transform = "translateX(-290px)";
    }

    else if (klikniecia === 5) {
        nie.style.opacity = "0%";
    }
};

plou.addEventListener('click', () => {
    dzwiek.play();
});