"use strict";
const prompt = require("prompt-sync")();

let grade1 = +prompt("Kokius pažymius gavo Petriukas? ");
let grade2 = +prompt("Kokius pažymius gavo Petriukas? ");
let grade3 = +prompt("Kokius pažymius gavo Petriukas? ");
let grade4 = +prompt("Kokius pažymius gavo Petriukas? ");
let grade5 = +prompt("Kokius pažymius gavo Petriukas? ");

let gradeAverage = (grade1 + grade2 + grade3 + grade4 + grade5) / 5;

if (gradeAverage >= 7 && gradeAverage <= 9 ) {console.log("Petriukas gaus du saldainius");} 
else if (gradeAverage > 9) {console.log("Petriukas gaus tris saldainius");}
else {console.log("Petriukas gaus vieną saldainį");}
