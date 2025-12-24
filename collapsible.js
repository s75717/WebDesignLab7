document.addEventListener("DOMContentLoaded", function () {
    const collapsibleButtons = document.querySelectorAll(".collapsible");

    collapsibleButtons.forEach(button => {
        button.addEventListener("click", function () {
            // Toggle active class on button
            this.classList.toggle("active");
            
            // Get the next sibling element (the content)
            const content = this.nextElementSibling;
            
            // Toggle the show class for smooth animation
            content.classList.toggle("show");
        });
    });
});
