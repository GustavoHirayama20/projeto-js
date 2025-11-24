$("#alternar1").hide();
$("#alternar2").hide();
$("#alternar3").hide();
$("#alterardanger").hide();


$("#esconder").click(function(){
    //$("#teste1").fadeOut();
    $("#teste1").hide();
});

$("#mostrar").click(function(){
    //$("#teste1").fadeOut();
    $("#teste1").show();
});

$("#alterarCSS").click(function(){
    $("#teste2").css({
        "background-color":"#3649faff",
        "color":"#000",
        "font-size":"150%"
    });
});

$("#alterarwarning").click(function(){
    $("#teste3").removeClass("alert-danger").addClass("alert-warning");
    $("#alterarwarning").removeClass("btn-danger").addClass("btn-warning");

    $("#alterardanger").show();
    $("#alterarwarning").hide();

});

$("#alterardanger").click(function(){
    $("#teste3").removeClass("alert-warning").addClass("alert-danger");
    $("#alternardanger").removeClass("btn-warning").addClass("btn-danger")

    $("#alterardanger").hide();
    $("#alterarwarning").show();

});




$("#alternar1").click(function () {
    $("#link").attr({
        "href": "https://etecitu.cps.sp.gov.br/",
        "title": "ETEC Itu"
    });
    $("#link").text("Etec Itu");
    $("#alternar1").hide();
    $("#alternar2").show();
    $("#alternar3").hide();
    $("#alternar4").hide();

});

$("#alternar2").click(function () {
    $("#link").attr({
        "href": "https://fatecitu.cps.sp.gov.br/",
        "title": "Fatec Itu"
    });
    $("#link").text("Fatec Itu");
    $("#alternar1").hide();
    $("#alternar2").hide();
    $("#alternar3").show();
    $("#alternar4").hide();
});

$("#alternar3").click(function () {
    $("#link").attr({
        "href": "https://fatecid.com.br/cursos/",
        "title": "Fatec Indaiatuba"
    });
     $("#link").text("Fatec Indaiatuba");
    $("#alternar1").hide();
    $("#alternar2").hide();
    $("#alternar3").hide();
    $("#alternar4").show();
});

$("#alternar4").click(function () {
    $("#link").attr({
        "href": "https://www.cps.sp.gov.br/etec/",
        "title": "CPS"
    });
     $("#link").text("CPS");
    $("#alternar1").show();
    $("#alternar2").hide();
    $("#alternar3").hide();
    $("#alternar4").hide();
});