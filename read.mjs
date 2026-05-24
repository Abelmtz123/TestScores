"use strict";

import { readFile } from "fs/promises";

try {
    // Read the scores.txt file
    const data = await readFile("scores.txt", "utf8");

    // Split the file by line and remove blank lines
    const scores = data
        .split(/\r?\n/)
        .filter(score => score.trim() !== "");

    let total = 0;

    // Add each score to the total
    for (let score of scores) {
        total += Number(score);
    }

    // Calculate the average
    const average = total / scores.length;

    // Display the scores and average
    console.log("All scores: " + scores.join(", "));
    console.log("Average score: " + Math.round(average));
} catch (error) {
    console.log("Error reading scores.txt file.");
}