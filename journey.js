
// Get the current branch name
const currentBranch = document.body.dataset.branch;

// Get the existing journey record
let journeyRecord = JSON.parse(
    sessionStorage.getItem("journeyRecord")
) || {
    faith: 0,
    wisdom: 0,
    letgo: 0
};

// Record one visit to the current branch
journeyRecord[currentBranch] += 1;

// Save the updated record
sessionStorage.setItem(
    "journeyRecord",
    JSON.stringify(journeyRecord)
);

// Calculate the total number of visits
const totalVisits =
    journeyRecord.faith +
    journeyRecord.wisdom +
    journeyRecord.letgo;

// Check whether any branch has been visited three or more times
const repeatedTooMuch = Object.values(journeyRecord).some(
    count => count >= 3
);

// Find the Remain and Leave links
const remainLink = document.querySelector(
    '#next-choice a[href="stillness.html"]'
);

const leaveLink = document.querySelector(
    '#next-choice a[href="lost.html"]'
);

// Set the ending destinations
if (repeatedTooMuch) {
    remainLink.href = "lost.html";
    leaveLink.href = "lost.html";
} else {
    remainLink.href = "stillness.html";

    if (totalVisits === 1) {
        leaveLink.href = "lost.html";
    } else {
        leaveLink.href = "coexistence.html";
    }
}
