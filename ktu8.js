"use strict";
const prompt = require("prompt-sync")();

let valueA = +prompt("Įveskite a reikšmę. ");
let valueB = +prompt("Įveskite b reikšmę. ");
let valueC = +prompt("Įveskite c reikšmę. ");

if (valueA % 3 === 0) {
  console.log(`Atsakymas: ${valueA}`);
} else if (valueB % 3 === 0) {
  console.log(`Atsakymas: ${valueB}`);
} else if (valueC % 3 === 0) {
  console.log(`Atsakymas: ${valueC}`);
} else {
  console.log("Atsakymas: nėra");
}