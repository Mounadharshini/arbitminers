
// Simulate preloader loading
window.addEventListener("load", function () {
  // Play the startup sound as soon as the page starts loading
  let audio = document.getElementById("startup-sound");
  audio.play();

  // Preloader progress bar effect
  let progressBar = document.getElementById("progress-bar");
  let width = 0;
  let interval = setInterval(function () {
    if (width >= 100) {
      clearInterval(interval);
      // Hide the preloader and show the main content
      document.getElementById("preloader").style.display = "none";
      document.getElementById("content").style.display = "block";

      // Redirect to home.html after 2 seconds (you can adjust the delay)
      setTimeout(function () {
        window.location.href = "home.html";
      }, 2000); // 2-second delay before redirecting
    } else {
      width++;
      progressBar.style.width = width + "%";
    }
  }, 50); // Adjust the speed of the preloader
});

