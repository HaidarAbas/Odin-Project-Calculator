let log = (m) => console.log(m);

const arrDisplayErrors = ["NaN", "undefined", "null", "OutOfBounds"];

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
                : i === 12 ? "="
                : `${i}`;
    arrNumPad[i].textContent = btnTxt;

    divNumPad.appendChild(arrNumPad[i]);
}

for (let i = 0; i < 5; i++) {
    arrOpPad[i] = document.createElement("button");
    
    let btnTxt = i === 0 ? "+"
                : i === 1 ? "-"
                : i === 2 ? "x"
                : i === 3 ? "/"
                : i === 4 ? "AC"
                : `${i}`;
    arrOpPad[i].textContent = btnTxt;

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
    if (btn.textContent === "=" || arrDisplayErrors.includes(pUI.textContent)) {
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

arrNumPad.forEach((e) => {e.onclick = () => writeNumToDisplay(e)});
arrOpPad[4].onclick = () => clearAll();
arrOpPad[3].onclick = () => operateOnClick(arrOpPad[3]);
arrOpPad[2].onclick = () => operateOnClick(arrOpPad[2]);
arrOpPad[1].onclick = () => operateOnClick(arrOpPad[1]);
arrOpPad[0].onclick = () => operateOnClick(arrOpPad[0]);
arrNumPad[12].onclick = () => equals();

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