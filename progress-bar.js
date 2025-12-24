document.addEventListener("DOMContentLoaded", function () {
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    const increaseButton = document.getElementById("increase-progress");
    const resetButton = document.getElementById("reset-progress");

    let progress = 0;

    function updateProgress() {
        progressBar.style.width = progress + "%";
        progressText.textContent = progress + "%";
    }

    increaseButton.addEventListener("click", function () {
        if (progress < 100) {
            progress += 10; // Increase progress by 10%
            updateProgress();
        } else {
            alert("Progress is complete!");
        }
    });

    resetButton.addEventListener("click", function () {
        progress = 0;
        updateProgress();
    });
});
