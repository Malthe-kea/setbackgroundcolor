const colArray = ["red", "green", "yellow", "blue", "orange"]

const btn = document.querySelector("#pbFillDropdown")
console.log(btn);

const ddColor = document.querySelector("#ddColor")
console.log(ddColor);

let bdy = document.querySelector("body");
console.log(bdy);

function addColors() {
    ddColor.innerHTML = "";
    colArray.forEach(fillDropdown);
    console.log("Colors added to dropdown");
}

function fillDropdown(item) {
    const el = document.createElement("option");
    el.textContent = item;
    ddColor.appendChild(el)
}

function setBackgroundColor() {
    const selindex = ddColor.selectedIndex;
    const selectedOption = ddColor.options[selindex];
    const color = selectedOption.innerText;
    console.log(color);
    bdy.style.backgroundColor = color;
}

btn.addEventListener('click', addColors);
ddColor.addEventListener('change', setBackgroundColor)
