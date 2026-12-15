$("h1").addClass("big-title margin-50");

// $("h1").text("NEW HELLO");

// $("h1").click(function(){
//     $("h1").css("color", "blue");
// });

$(document).keypress(function(event){
    $("h1").text(event.key);
});