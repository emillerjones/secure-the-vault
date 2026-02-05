let code1;

code1 = 7 + 3;

let code2 = 82/2 - 1;

let code3 = 40%39 + 38;

let message = "The vault has been secured. The combination is: "

let codeA = code1 + " - " + code2 + " - " + code3;
let codeB = `${code1}-${code2}-${code3}`;


document.getElementById("code1").textContent = "code1 = " + code1;
document.getElementById("code2").textContent = "code2 = " + code2;
document.getElementById("code3").textContent = "code3 = " + code3;

document.getElementById("codeA").textContent = "codeA = " + codeA;
document.getElementById("codeB").textContent = "codeB = " + codeB;