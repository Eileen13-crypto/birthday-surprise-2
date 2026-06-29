// Home page button
const button = document.getElementById("startButton");

if (button) {
    button.addEventListener("click", function () {
        window.location.href = "story.html";
    });
}

// Story typing effect
const story = document.getElementById("storyText");

if (story) {
    const message = "Once upon a time... two little girls met without knowing they had just found a friendship that would last a lifetime. 💖";

    let i = 0;

    function type() {
        if (i < message.length) {
            story.innerHTML += message.charAt(i);
            i++;
            setTimeout(type, 40);
        }
    }

    type();
}

// Story page button
const nextButton = document.getElementById("nextButton");

if (nextButton) {
    nextButton.addEventListener("click", function () {
        window.location.href = "memories.html";
    });
}