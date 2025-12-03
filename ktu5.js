"use strict";
const prompt = require("prompt-sync")();

let classAvgA = +prompt("Įveskite klasių vidurkius: ");
let classAvgB = +prompt("Įveskite klasių vidurkius: ");
let classAvgC = +prompt("Įveskite klasių vidurkius: ");
let classAvgD = +prompt("Įveskite klasių vidurkius: ");

let bestAvg = classAvgA;
if (classAvgB > bestAvg) bestAvg = classAvgB;
if (classAvgC > bestAvg) bestAvg = classAvgC;
if (classAvgD > bestAvg) bestAvg = classAvgD;

let diffAvg = "";
if (classAvgA !== bestAvg) diffAvg += (bestAvg - classAvgA) + ", ";
if (classAvgB !== bestAvg) diffAvg += (bestAvg - classAvgB) + ", ";
if (classAvgC !== bestAvg) diffAvg += (bestAvg - classAvgC) + ", ";
if (classAvgD !== bestAvg) diffAvg += (bestAvg - classAvgD) + ", ";

// nuimam paskutinį ", "
diffAvg = diffAvg.slice(0, -2);

console.log(`Didžiausias vidurkis: ${bestAvg}`);
console.log(`Kitų klasių vidurkiai skiriasi: ${diffAvg}`);
