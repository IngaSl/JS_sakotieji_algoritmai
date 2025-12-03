"use strict";
const prompt = require("prompt-sync")();

let priceA = +prompt("Įveskite kainą a: ");
let priceB = +prompt("Įveskite kainą b: ");
let quantity1 = +prompt("Įveskite kiekį n1: ");
let quantity2 = +prompt("Įveskite kiekį n2: ");
let quantity3 = +prompt("Įveskite kiekį n3: ");
let price = +prompt("Įveskite bandelės kainą: ");

let totalQuantity;
if (price <= priceA) totalQuantity = quantity1;
else if (price < priceB) totalQuantity = quantity2;
else totalQuantity = quantity3;

let totalPrice = totalQuantity * price;

console.log(`Už bandeles bus sumokėta: ${totalPrice.toFixed(2)} Lt.`);