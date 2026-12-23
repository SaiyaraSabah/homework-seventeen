let bangladesh = document.getElementById("bangladesh");

let darkclickbtn = document.getElementById("darkclickbtn");
let lightclickbtn = document.getElementById("lightclickbtn");
let hidebtn = document.getElementById("hidebtn");
let showbtn = document.getElementById("showbtn");
let hide = document.getElementById("hide");
let show = document.getElementById("show");


darkclickbtn.addEventListener("click",()=> {
 document.body.style.backgroundColor = "black";
bangladesh.style.color = "white";

});
lightclickbtn.addEventListener("click",()=> {
    document.body.style.backgroundColor = "pink";
    bangladesh.style.color = "black";
})
// 

$("#hidebtn").click(function(){
    $("#bangladesh").hide(3000);
})

$("#showbtn").click(function(){
    $("#bangladesh").show(3000);
})

$("#hide").click(function(){
    $(".boxtwo").hide(2000);
});

$("#show").click(function(){
    $(".boxtwo").show(2000);
});

$("#hideshow").click(function(){
    $(".boxtwo").toggle(2000);
});

$("#slideup").click(function(){
    $(".boxtwo").slideUp(2000);
});

$("#slidedown").click(function(){
    $(".boxtwo").slideDown(2000);
});

$("#slideupdown").click(function(){
    $(".boxtwo").slideToggle(2000);
});

$("#fadeout").click(function(){
    $(".boxtwo").fadeOut(2000);
});

$("#fadein").click(function(){
    $(".boxtwo").fadeIn(2000);
});




// function dark() {
//     document.body.style.backgroundColor = "black";
// }

// function light() {
//     document.body.style.backgroundColor = "pink";
// }