let log = (m) => console.log(m);

const arrDisplayErrors = ["NaN", "undefined", "null", "OutOfBounds", "Infinity", "-Infinity"];

const add = function(n1, n2) {
    let sum = n1 + n2;
    return sum;
};

const subtract = function(minu, subtra) {
    let diff = minu - subtra;
    return diff;
};

const multiply = function(mpcand, mplier) {
    let product = mpcand * mplier;
    return product;
};

const divide = function(ddend, dvisor) {
    let quotient = ddend / dvisor;
    return quotient;
};

const operate = function(operation, n1, n2) {
    let result = operation(n1, n2);
    return +result.toPrecision(12);
};

const operations = {"+":add, "-":subtract, "x":multiply, "/":divide};

//--------------------------------//--------------------------------//

let divNumPad = document.getElementById("div-numpad");
let divOpPad = document.getElementById("div-oppad");

let arrNumPad = [];
let arrOpPad = [];

for (let i = 1; i <= 12; i++) {
    arrNumPad[i] = document.createElement("button");

    let btnTxt = i === 10 ? "0"
                : i === 11 ? "."
                : i === 12 ? "+/-"
                : `${i}`;
    arrNumPad[i].textContent = btnTxt;

    divNumPad.appendChild(arrNumPad[i]);
}

for (let i = 0; i < 7; i++) {
    arrOpPad[i] = document.createElement("button");
    
    let btnTxt = i === 0 ? "+"
                : i === 1 ? "-"
                : i === 2 ? "x"
                : i === 3 ? "/"
                : i === 4 ? "<-"
                : i === 5 ? "AC"
                : i === 6 ? "="
                : `${i}`;
    arrOpPad[i].textContent = btnTxt;

    if (i === 6) {
        arrOpPad[i].style.height = "193px";
    }

    divOpPad.appendChild(arrOpPad[i]);
}

//--------------------------------//--------------------------------//

let divScreen = document.getElementById("div-screen");
let pUI = document.getElementById("p-UI");
let pRecent = document.getElementById("p-recent");

let storedValues = {
    iv:undefined,   //inputValue : number the user enters
    wv:undefined,   //workingValue : number we operate on
    op:undefined    //operator : the last user selected operator
};

function writeRecent() {
    let wvText = storedValues.wv === undefined ? "" : storedValues.wv;
    let ivText = storedValues.iv === undefined ? "" : storedValues.iv;
    let opText = storedValues.op === undefined ? "" : storedValues.op;

    return pRecent.textContent = `${wvText} ${opText} ${ivText}`;
}

function writeHistory(func) {
    let divHistory = document.getElementById("div-history");
    let pHistory = document.createElement("p");
    
    pHistory.textContent = func === "equals" ? `${pRecent.textContent} = ${storedValues.iv}` : `${pRecent.textContent} = ${storedValues.wv}`;
    divHistory.appendChild(pHistory);
}

function writeNumToDisplay(btn) {
    if (btn.textContent === "+/-" || arrDisplayErrors.includes(pUI.textContent)) {
        return;
    }

    if (pUI.textContent.length >= 16) {
        return;
    }

    pUI.textContent += btn.textContent;

    storedValues.iv = +pUI.textContent;
    writeRecent();
    log(storedValues);
}

function clearAll() {
    storedValues.iv = undefined;
    storedValues.wv = undefined;
    storedValues.op = undefined;
    pUI.textContent = "";
    pRecent.textContent = "";
    log(storedValues);
}

function operateOnClick(btn) {
    if (storedValues.iv === undefined || arrDisplayErrors.includes(pUI.textContent)) {
        return;
    }

    if (storedValues.op !== undefined) {
        storedValues.wv = operate(operations[(storedValues.op)], storedValues.wv, storedValues.iv)
        storedValues.op = btn.textContent;
        storedValues.iv = undefined;
        writeHistory("operateOnClick");
    } else {
        storedValues.op = btn.textContent;
        storedValues.wv = storedValues.iv;
        storedValues.iv = undefined;
    }

    pUI.textContent = "";
    writeRecent();
    log(storedValues);
}

function equals() {
    if (arrDisplayErrors.includes(pUI.textContent)) {
        return;
    }

    if (storedValues.iv !== undefined && storedValues.wv !== undefined && storedValues.op !== undefined) {
        storedValues.iv = operate(operations[(storedValues.op)], storedValues.wv, storedValues.iv);
        writeHistory("equals");
        storedValues.wv = undefined;
        storedValues.op = undefined;
        pUI.textContent = storedValues.iv;
    }
    
    writeRecent();
    log(storedValues);
}

function eraseLast() {
    if (arrDisplayErrors.includes(pUI.textContent)) {
        return;
    }

    if (pUI.textContent !== "") {
        pUI.textContent = pUI.textContent.slice(0,-1);
        storedValues.iv = pUI.textContent === "" ? undefined : +pUI.textContent;
    }
    writeRecent();
    log(storedValues);
}

function changeSignProperty() {
    if (arrDisplayErrors.includes(pUI.textContent)) {
        return;
    }
    
    if (pUI.textContent !== "") {
        storedValues.iv *= -1;
        pUI.textContent = storedValues.iv;
    }
    writeRecent();
    log(storedValues);
}

arrNumPad.forEach((e) => {e.onclick = () => writeNumToDisplay(e)});
arrOpPad[5].onclick = () => clearAll();
arrOpPad[4].onclick = () => eraseLast();
arrOpPad[3].onclick = () => operateOnClick(arrOpPad[3]);
arrOpPad[2].onclick = () => operateOnClick(arrOpPad[2]);
arrOpPad[1].onclick = () => operateOnClick(arrOpPad[1]);
arrOpPad[0].onclick = () => operateOnClick(arrOpPad[0]);
arrOpPad[6].onclick = () => equals();
arrNumPad[12].onclick = () => changeSignProperty();

//--------------------------------//--------------------------------//

document.addEventListener("keyup", (e) => {
    switch (e.key) {
        case "+":
            arrOpPad[0].click();
            break;
        case "-":
            arrOpPad[1].click();
            break;
        case "*":
        case "x":
            arrOpPad[2].click();
            break;
        case "/":
            arrOpPad[3].click();
            break;
        case "Backspace":
        case "Delete":
            arrOpPad[4].click();
            break;
        case "Escape":
            arrOpPad[5].click();
            break;
        case "Enter":
        case "=":
            arrOpPad[6].click();
            break;
        case ".":
            arrNumPad[11].click();
            break;
        case "c":
            arrNumPad[12].click();
            break;
        default:
            break;
    }

    if (!isNaN(e.key)) {
        if (e.key == 0) {
            arrNumPad[10].click();
        }
        else {
            arrNumPad[e.key].click();
        }
    }
    log(e.key);
});


//--------------------------------//--------------------------------//

function openTab(evnt, tabId) {
    let tabContent = document.getElementsByClassName("tabContent");
    let tabLinks = document.getElementsByClassName("tabLinks");

    for (let i = 0; i < tabContent.length; i++) {
        tabContent[i].style.display = "none";
    }

    for (let i = 0; i < tabLinks.length; i++) {
        tabLinks[i].className = tabLinks[i].className.replace(" active", "");
    }

    document.getElementById(tabId).style.display = "block";
    evnt.currentTarget.className += " active";
}

document.getElementById("btn-tab-description").click();

//--------------------------------//--------------------------------//

let selectTheme = document.getElementById("select-themes");
let arrThemes = {};

arrThemes.pinkVanilla = `
    --main-bg-image: url("./background_images/pink_vanilla_ice.png");
    --bg-repeat: round;
    --main-bg-color: #f5e5e5;
    --button-color: #f2c5d3;
    --button-hover-color: #f9d1be;
    --calc-font-color: #f5c19e;
    --border-color: #e0aed4;
    --screen-border-color: #cc6ab5;
`;

arrThemes.matcha = `
    --main-bg-image: url("./background_images/matcha_set1.png"), url("./background_images/matcha_set2.png");
    --bg-repeat: repeat;
    --main-bg-color: #e4c9b4;
    --button-color: #c1e1a8;
    --button-hover-color: #f9f5ec;
    --calc-font-color: #b3d99b;
    --border-color: #e7f2d4;
    --screen-border-color: #9bc05c;
`;

arrThemes.bubblegum = `
    --main-bg-image: url("./background_images/dripping_gum2.png");
    --bg-repeat: repeat-x;
    --main-bg-color: #a8d3e1;
    --button-color: #ffb84d;
    --button-hover-color: #f9e5a4;
    --calc-font-color: #ff6e61;
    --border-color: #f2a1b0;
    --screen-border-color: #ec7d92;
`;

arrThemes.caramel = `
    --main-bg-image: url("./background_images/dripping_choc2.png");
    --bg-repeat: round;
    --main-bg-color: #d9b68c;
    --button-color: #e7b84b;
    --button-hover-color: #f5c199;
    --calc-font-color: #6f4c3e;
    --border-color: #c78b3d;
    --screen-border-color: #c78125;
`;

selectTheme.addEventListener("change", (e) => {
    document.querySelector(":root").style.cssText = arrThemes[e.target.value];
});
