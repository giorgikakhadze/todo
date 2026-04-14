document.addEventListener("DOMContentLoaded", () => {

    let mode = document.getElementById("mode");
    let photo = document.getElementById("photo");
    let icon = document.getElementById("icon");
    let inputContainer = document.getElementById("inputContainer");
    let input = document.getElementById("input");
    let hr = document.querySelectorAll(".hr");
    let drag = document.getElementById("drag")
    // 👇 instruction text elements
    let textElements = document.querySelectorAll(".instruction h3, .instruction h4");

    photo.classList.add("todo-photo");

    mode.addEventListener("click", () => {

        // photo toggle
        photo.classList.toggle("todo-photo");
        photo.classList.toggle("todo-img2");

        // dark mode state
        let isDark = inputContainer.classList.toggle("dark");

        // icon
        icon.src = isDark
            ? "img/icon-moon.svg"
            : "img/icon-sun.svg";

        // body colors
        document.body.style.background = isDark ? "white" : "hsl(235, 21%, 11%)";
        document.body.style.color = isDark ? "white" : "hsl(235, 21%, 11%)";

        // input container
        inputContainer.style.backgroundColor = isDark ? "white" : "hsl(235, 24%, 19%)";

        // input
        input.style.backgroundColor = isDark ? "white" : "hsl(235, 24%, 19%)";
        input.style.color = isDark ? "black" : "white";

        // hr lines
        hr.forEach(el => {
            el.style.backgroundColor = isDark ? "black" : "white";
        });

        // ⭐ instruction text colors (NEW ADDED)
        textElements.forEach(el => {
            el.style.color = isDark ? "black" : "white";
        });
        drag.style.color = isDark ? "hsl(235, 21%, 11%)" : "white";
        

    });

});



























