console.log("from ddcolor2.js")

const colArray2 = [["red","#ff0000"], ["green","#00ff00"], ["yellow","#ffff00"], ["purple","#1f35a9"]]
const pbFillDropdown2 = document.querySelector("#pbFillDropdown2")
console.log(btn);

const ddColor2 = document.querySelector("#ddColor2")
console.log(ddColor2);

function addColors2() {
    ddColor2.innerHTML = "";
    colArray2.forEach(fillDropdown2);
    console.log("Colors added to dropdown 2 ");
}

function fillDropdown2(item) {
    const el = document.createElement("option");
    el.textContent = item[0]
    el.value = item[1];
    ddColor2.appendChild(el)
}

function fillDropdownObj(item) {
    const el = document.createElement("option");
    el.textContent = item.name
    el.value = item.id;
    ddColor2.appendChild(el)
    console.log(item)
    console.log(el.value)
    console.log(item.toString())
}

pbFillDropdown2.addEventListener('click', addColors2);
ddColor2.addEventListener('change', setBackgroundColor)
