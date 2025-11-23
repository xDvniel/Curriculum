$(document).ready(function(){

    $("#contactForm").on("submit", function(e){
        e.preventDefault();

        let nombre = $("#nombre").val();
        let email = $("#email").val();
        let mensaje = $("#mensaje").val();
        let resultado = $("#resultado");

        if(nombre === "" || email === "" || mensaje === ""){
            resultado.html("Por favor completa todos los campos.")
                     .css("color", "red");
        } else {
            resultado.html("¡Estamos en contacto!")
                     .css("color", "green");

            $(this)[0].reset();
        }
    });

});
