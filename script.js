const userInput = document.getElementById('userInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const sentimentTag = document.getElementById('sentimentTag');
const sentimentScore = document.getElementById('sentimentScore');

const positiveWords = ['good', 'great', 'awesome', 'excellent', 'love', 'fast', 'easy', 'best', 'happy', 'amazing'];
const negativeWords = ['bad', 'terrible', 'slow', 'error', 'fail', 'hate', 'worst', 'broken', 'difficult', 'bug'];

analyzeBtn.addEventListener('click', analyzeSentiment);

function analyzeSentiment() {
    const text = userInput.value.toLowerCase().trim();
    if (!text) return;

    const words = text.split(/\s+/);
    let score = 0;

    words.forEach(word => {
        const cleanWord = word.replace(/[^a-z]/g, '');
        if (positiveWords.includes(cleanWord)) score++;
        if (negativeWords.includes(cleanWord)) score--;
    });

    sentimentScore.textContent = score > 0 ? `+${score}` : score;

    if (score > 0) {
        sentimentTag.className = "tag positive";
        sentimentTag.textContent = "Positive 😀";
    } else if (score < 0) {
        sentimentTag.className = "tag negative";
        sentimentTag.textContent = "Negative 😡";
    } else {
        sentimentTag.className = "tag neutral";
        sentimentTag.textContent = "Neutral 😐";
    }
}