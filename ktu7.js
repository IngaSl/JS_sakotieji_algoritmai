"use strict";
const prompt = require("prompt-sync")();

let task = +prompt("Įveskite užduoties variantą. ");
let valueA = +prompt("Įveskite a reikšmę. ");
let valueB = +prompt("Įveskite b reikšmę. ");

let res = "";
if (task === 1) res = valueA* valueB + 3;
if (task === 2) res = valueA + valueB;
if (task === 3) res = valueA - valueB;

console.log(`Atsakymas: x = ${res}`);