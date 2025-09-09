let inp = document.querySelector(".inpColor");
console.log(inp);

let pbCol = document.querySelector(".pbSetColor");
console.log(pbCol);

let inpColorValue = document.querySelector(".inpColorValue");
console.log(inpColorValue);

const inpColorPicker = document.getElementById("inpColorPicker")

pbCol.textContent = "Tryk mig for set color";

let bdy = document.querySelector("body");
console.log(bdy);

const pTags = document.getElementsByTagName('p');

const pArray = Array.from(pTags);
function useColorPicker(){
    let col = inp.value;
    console.log(col);
    inpColorValue.value = bdy.style.backgroundColor;
    bdy.style.backgroundColor = col;
    pbCol.style.color = col;
}
function setBackgroundColor() {
    let col = inpColorPicker.value;
    console.log(col);
    inpColorValue.value = bdy.style.backgroundColor;
    bdy.style.backgroundColor = col;
    pbCol.style.color = col;
}

function increaseFont(element) {
    let fontSize = element.style.fontSize;
    console.log(fontSize)
}


pbCol.addEventListener('click', setBackgroundColor);

document.addEventListener('keyup', setBackgroundColor)

inpColorPicker.addEventlistener('input', useColorPicker)

