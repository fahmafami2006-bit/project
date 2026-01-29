function calculatePerformance() {
    // 1. Get Values from Input Fields
    // If input is empty, default to 0
    const maths = Number(document.getElementById('maths').value) || 0;
    const science = Number(document.getElementById('science').value) || 0;
    const history = Number(document.getElementById('history').value) || 0;

    // 2. Define Maximum Marks per subject
    const maxPerSubject = 100;
    const totalMax = maxPerSubject * 3;

    // 3. Calculate Totals
    const totalObtained = maths + science + history;

    // 4. Calculate Percentage
    const percentage = Math.round((totalObtained / totalMax) * 100);

    // 5. Determine Grade
    let grade = 'F';
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 80) grade = 'A';
    else if (percentage >= 70) grade = 'B';
    else if (percentage >= 60) grade = 'C';
    else if (percentage >= 50) grade = 'D';

    // 6. Find Highest and Lowest Scores
    const subjects = [
        { name: 'Maths', score: maths },
        { name: 'Science', score: science },
        { name: 'History', score: history }
    ];

    subjects.sort((a, b) => b.score - a.score);

    const highest = subjects[0];
    const lowest = subjects[subjects.length - 1];

    // 7. Update UI

    document.getElementById('totalDisplay').textContent =
        `${totalObtained} / ${totalMax}`;

    document.getElementById('percentageDisplay').textContent =
        `${percentage}%`;

    document.getElementById('gradeDisplay').textContent =
        `Grade: ${grade}`;

    document.getElementById('highestDisplay').innerHTML = `
        <span>Highest Scoring Subject</span>
        <strong>${highest.name} (${highest.score})</strong>
    `;

    document.getElementById('lowestDisplay').textContent =
        `${lowest.name} (${lowest.score})`;
}