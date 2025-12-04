"use strict";
const prompt = require("prompt-sync")();

let birds1 = +prompt("Įveskite kiek kiekvienos rūšies paukščių liko žiemoti: ");
let birds2 = +prompt("Įveskite kiek kiekvienos rūšies paukščių liko žiemoti: ");
let birds3 = +prompt("Įveskite kiek kiekvienos rūšies paukščių liko žiemoti: ");

let birdsMax = birds1, birdsM = birds2, birdsMin = birds3

if (birdsMax < birdsM) { let temp = birdsMax; birdsMax = birdsM; birdsM = temp; }
if (birdsMax < birdsMin) { let temp = birdsMax; birdsMax = birdsMin; birdsMin = temp; }
if (birdsM < birdsMin) { let temp = birdsM; birdsM = birdsMin; birdsMin = temp; }

let diff = birdsMax - birdsMin;

console.log(birdsMax);
console.log(birdsM);
console.log(birdsMin);
console.log(`Skirtumas tarp didžiausio ir mažiausio kiekio: ${diff}`);

