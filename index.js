"use strict";

// Get the scores entered after the file name in the terminal
const scores = process.argv.slice(2);

// If no scores are entered, show a message
if (scores.length === 0) {
    console.log("Please enter one or more test scores.");
} else {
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
}