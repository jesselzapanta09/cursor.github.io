$(document).ready(function () {
    let count = 0;
    const img = $(".image_container img");
    const display = $("span");

    function updateCursor() {
        if (img.is(":hover")) {
            img.css("cursor", count === 5 ? "wait" : "crosshair");
        }
    }

    // Hover behavior
    img.on("mouseenter", function () {
        updateCursor();
    });

    img.on("mouseleave", function () {
        $(this).css("cursor", "default");
    });

    // Click behavior
    img.on("click", function () {
        if (count === 5) {
            count = 1;
        } else {
            count++;
        }

        display.text(count);
        updateCursor();
    });
});