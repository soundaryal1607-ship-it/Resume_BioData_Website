$(document).ready(function () {

    // Welcome message animation
    $(".welcome").hide().fadeIn(1500);

    // Button hover effect
    $(".btn").hover(
        function () {
            $(this).css("transform", "scale(1.05)");
        },
        function () {
            $(this).css("transform", "scale(1)");
        }
    );

    // About section animation
    $(".about").hide().fadeIn(2000);

    // Display current year in footer
    $("footer p").text(
        "© " + new Date().getFullYear() +
        " Soundarya L | Personal Portfolio Website"
    );

});