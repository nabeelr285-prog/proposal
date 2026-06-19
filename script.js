document.addEventListener("DOMContentLoaded", () => {
    const heartsContainer = document.getElementById("hearts-container");
    const noBtn = document.getElementById("no-btn");
    const yesBtn = document.getElementById("yes-btn");
    const proposalScreen = document.getElementById("proposal-screen");
    const successScreen = document.getElementById("success-screen");
    const audio = document.getElementById("romantic-music");

    // --- Background Floating Hearts System ---
    const heartSymbols = ["❤️", "💖", "💝", "💕", "🌸"];
    
    function createHeart(isRain = false) {
        const heart = document.createElement("div");
        heart.classList.add("floating-heart");
        if (isRain) heart.classList.add("heart-rain");

        // Random symbol, size, and execution parameters
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + "vw";
        
        const size = isRain ? (Math.random() * 20 + 20) : (Math.random() * 20 + 10);
        heart.style.fontSize = size + "px";
        
        const duration = isRain ? (Math.random() * 1.5 + 1.5) : (Math.random() * 4 + 4);
        heart.style.animationDuration = duration + "s";

        heartsContainer.appendChild(heart);

        // Clear DOM memory leak protection
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Continuous ambient floating hearts loop
    setInterval(() => createHeart(false), 300);

    // --- Evading "No" Button Logic (Mobile-First Protected) ---
    function moveNoButton() {
        // Calculate viewport limitations maintaining button boundaries
        const padding = 25;
        const maxX = window.innerWidth - noBtn.offsetWidth - padding;
        const maxY = window.innerHeight - noBtn.offsetHeight - padding;

        // Generate absolute random layout positions
        let randomX = Math.floor(Math.random() * maxX);
        let randomY = Math.floor(Math.random() * maxY);

        // Extra guardrails to keep it explicitly inside screen view
        randomX = Math.max(padding, Math.min(randomX, maxX));
        randomY = Math.max(padding, Math.min(randomY, maxY));

        // Switch to absolute positioning directly injected safely
        noBtn.style.position = "fixed";
        noBtn.style.left = randomX + "px";
        noBtn.style.top = randomY + "px";
    }

    // Capture every triggering event possible across multi-platform UX layouts
    noBtn.addEventListener("mouseenter", moveNoButton);
    noBtn.addEventListener("mouseover", moveNoButton);
    noBtn.addEventListener("touchstart", (e) => {
        e.preventDefault(); // Prevents simulated clicks on mobile
        moveNoButton();
    });
    noBtn.addEventListener("click", (e) => {
        e.preventDefault();
        moveNoButton();
    });

    // --- Celebration State Logic ---
    yesBtn.addEventListener("click", () => {
        // Play romantic background audio stream
        audio.play().catch(error => console.log("Audio autoplay prevented. Needs user execution."));

        // Smoothly fade screens out and in
        proposalScreen.classList.add("hidden");
        
        setTimeout(() => {
            proposalScreen.style.display = "none";
            successScreen.classList.remove("hidden");
            
            // Zoom body scale subtly to trigger cinematic effect
            document.body.style.transition = "transform 4s ease";
            document.body.style.transform = "scale(1.03)";
            
            // Execute intense high-density heart rain showers
            setInterval(() => {
                createHeart(true);
            }, 60);
        }, 400);
    });
});