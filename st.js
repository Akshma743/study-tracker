<script>
    const savageRoasts = [
        "Confidence level: error 404 not found.",
        "You don’t procrastinate. You pre-fail strategically.",
        "If laziness were a degree, you'd graduate with honors.",
        "Your focus disappears faster than free WiFi.",
        "Ambition high, execution missing.",
        "You run on vibes, not effort.",
        "Even your shadow needs motivation to follow you.",
        "Your sleep schedule filed a resignation letter.",
        "Multitasking? You mean multi-avoiding responsibilities.",
        "Brain loading since 2003...",
        "You don’t chase dreams. You send them friend requests.",
        "Energy level: airplane mode.",
        "Main character energy? Extra in episode 2.",
        "Your productivity is in beta testing.",
        "Overthinking CEO, action intern.",
        "Your goals are scared of you.",
        "Your to-do list needs therapy.",
        "Even buffering symbol works harder.",
        "You're not lazy. You're on permanent power saving mode.",
        "You debug life by ignoring it."
    ];

    function roast() {

        let input = document.getElementById("userInput").value;
        let chatBox = document.getElementById("chatBox");

        if (input.trim() === "") return;

        chatBox.innerHTML += "<div class='ुल्कmessage user'><b>You:</b> " + input + "</div>";

        let randomIndex = Math.floor(Math.random() * savageRoasts.length);
        let randomRoast = savageRoasts[randomIndex];

        chatBox.innerHTML += "<div class='message bot'><b>Bot:</b> " + randomRoast + "</div>";

        document.getElementById("userInput").value = "";
        chatBox.scrollTop = chatBox.scrollHeight;
    }
</script>