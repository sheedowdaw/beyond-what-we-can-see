function showLight(type) {
    var img = document.getElementById("light-img");
    var text = document.getElementById("light-text");

    if (type == "infrared") {
        img.src = "images/infrared.jpg";
        img.alt = "Space seen in infrared light";
        text.innerHTML = "Infrared is heat. It goes through dust clouds, so we can see baby stars hiding inside.";
    } else if (type == "radio") {
        img.src = "images/radio.jpg";
        img.alt = "A galaxy seen in radio waves";
        text.innerHTML = "Radio waves are very long. They show us faraway galaxies and the glow left from the early universe.";
    } else if (type == "xray") {
        img.src = "images/xray.jpg";
        img.alt = "A black hole seen in X-rays";
        text.innerHTML = "X-rays come from very hot places, like gas falling into a black hole.";
    }

    img.style.display = "block";
}

var facts = [
    "Light from the Sun takes about 8 minutes to reach Earth.",
    "A light-year is about 9.5 trillion kilometers.",
    "When you see a faraway star, you see how it looked long ago.",
    "The Milky Way has hundreds of billions of stars.",
    "The universe is about 13.8 billion years old."
];

function newFact() {
    var number = Math.floor(Math.random() * facts.length);
    document.getElementById("fact").innerHTML = facts[number];
}