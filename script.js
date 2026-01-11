let text = "I am a web developer...";
console.log(text.length);
let i = 0;
let speed = 250;

function type() {
    if (i < text.length) {
        document.querySelector('#par').textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
    }
}

type();