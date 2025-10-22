$(document).ready(function(){

    const cakerates = {
        rainbow: 300,
        chocolate: 200,
        velvet: 250,
        black: 350
    };

    // Existing order calculation
    function calculateTotal() {
        let rainbow = parseFloat($("#rainbow").val()) || 0;
        let chocolate = parseFloat($("#choco").val()) || 0;
        let velvet = parseFloat($("#velvet").val()) || 0;
        let black = parseFloat($("#black").val()) || 0;

        let total = (rainbow*cakerates.rainbow) +
                    (chocolate*cakerates.chocolate) +
                    (velvet*cakerates.velvet) +
                    (black*cakerates.black);

        $("#total-amount").html(total.toFixed(2));
        return total;
    }

    // Order button
    $("#order-btn").click(function(){
        let total = calculateTotal();
        if(total > 0){
            alert("Your total order amount is Rs." + total.toFixed(2));
        } else {
            alert("Please enter at least one cake quantity!");
        }
    });

    // Auto-update total on input
    $("#rainbow, #choco, #velvet, #black").on('input', function(){
        calculateTotal();
    });

    // --- NEW: Fade in/out on cake name click ---
    $(".card h2").click(function(){
        // Get the image in the same card
        let img = $(this).siblings("img");
        
        // If image is visible, fade out. Else, fade in
        if(img.is(":visible")){
            img.fadeOut(500); // 500ms fade
            $(this).fadeOut(500, function(){
                $(this).fadeIn(500); // text comes back after fading
            });
        } else {
            img.fadeIn(500);
        }
    });

});
