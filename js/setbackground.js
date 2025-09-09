"use strict";

let inp = document.querySelector(".inpColor");
console.log(inp);

let pbCol = document.querySelector(".pbSetColor");
console.log(pbCol);

let inpColorValue = document.querySelector(".inpColorValue");
console.log(inpColorValue);

const inpColorPicker = document.getElementById("inpColorPicker")
console.log(inpColorPicker);

const pTags = document.getElementsByTagName('p');
console.log(pTags);

const pArray = Array.from(pTags);

const pbIncreaseFont = document.querySelector(".pbIncreaseFont");
const pbDecreaseFont = document.querySelector(".pbDecreaseFont");

pbCol.textContent = "Tryk mig for set color";

let bdy = document.querySelector("body");
console.log(bdy);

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
    console.log("fra setbackground.js")
}

function increaseFont() {
    pArray.forEach(p => {
        let fontSize = window.getComputedStyle(p).fontSize; // fx "16px"
        let size = parseFloat(fontSize); // 16
        size++;
        p.style.fontSize = size + 'px';
    })
}

function decreaseFont() {
    pArray.forEach(p => {
        let fontSize = window.getComputedStyle(p).fontSize; // fx "16px"
        let size = parseFloat(fontSize); // 16
        size--;
        p.style.fontSize = size + 'px';
    })
}

pbCol.addEventListener('click', setBackgroundColor);

document.addEventListener('keyup', setBackgroundColor)

inpColorPicker.addEventListener('input', useColorPicker)

pbIncreaseFont.addEventListener('click', increaseFont)
pbDecreaseFont.addEventListener('click', decreaseFont)


