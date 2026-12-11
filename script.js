$("#donkere modus").click(function() {
        $(this).removeClass("w3-red").addClass("w3-orange");
    });

$("#film1").hover(
        function() {
            // Muis komt erop
            $(this).removeClass("w3-amber").addClass("w3-pale-yellow");
        },
        function() {
            // Muis verlaat het vierkant
            $(this).removeClass("w3-pale-yellow").addClass("w3-amber");
        }
    );

$("#reserveer").dblclick(function() {
        $(this).removeClass("w3-indigo").addClass("w3-green");
        $(this).text("ticket gereserveerd!");
});