// Hamburger menu function

/*
function hamburger() {
    var menu = document.getElementById("menu-links");
    var logo = document.getElementById("ffc-logo");
    if (menu.style.display === "block" && logo.style.display === "none") {
        menu.style.display = "none";
        logo.style.display = "block";
    } 
    else {
        menu.style.display = "block";
        logo.style.display = "none";
    }
}*/

function hamburger() {
    var menu = document.getElementById("menu-links");
    
    if (menu.style.display === "block") {
      menu.style.display = "none";
    } else {
      menu.style.display = "block";
    }
  }
  