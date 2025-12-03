"use strict";
const prompt = require("prompt-sync")();

let hight = +prompt("Iš kokio aukščio šoka parašiutininkas? ");
let timeParachute = +prompt("Per kiek sekundžių išsiskleidžia jo parašiutas? ");
let freeFall = 9.8;


let time = Math.sqrt((2 * hight) / freeFall);

if (time > timeParachute) {console.log("Parašiutas išsiskleis");} 
else if (time < timeParachute) {console.log("Parašiutas neišsiskleis");}


