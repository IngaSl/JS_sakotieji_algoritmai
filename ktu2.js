"use strict";
const prompt = require("prompt-sync")();

let weight = +prompt("Kiek sveria varlė? ");
let frog = +prompt("Kiek varlių norima stebėti? ");

let totalWeight = weight * frog / 1000;

if (totalWeight > 5) {console.log("Varlių stebėjimui pakanka");} 
else if (totalWeight < 5) {console.log("Varlių stebėjimui per mažai");}
