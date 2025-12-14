const images = [
    "images/flower1.png",
    "images/flower2.png",
];

let index = 0;

function changeImage() {
   index = (index + 1) % images.length;
    document.getElementById("slide").src = images[index];
}

setInterval(changeImage, 3000);