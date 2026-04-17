const faces = document.querySelectorAll(".face");

// Random animation delay
faces.forEach(face => {
    face.style.animationDelay = Math.random() + "s";

    // Click effect
    face.addEventListener("click", () => {
        face.style.transition = "transform 0.6s";

        setTimeout(() => {
            face.style.transform = "";
        }, 600);
    });
});

