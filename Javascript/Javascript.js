function openMenu() {
    let menu = document.getElementById("menu");
    let open = document.getElementById("open");
    let background = document.getElementById("background");

    menu.style.display = "block"
    menu.style.animationName = "menuAnimation"

    background.style.opacity = "1";

    open.style.animationName = "removeOpen"
    open.disabled = true;
}

function closeMenu() {
    let menu = document.getElementById("menu");
    let open = document.getElementById("open");
    let background = document.getElementById("background");
    
    menu.style.animationName = "closeAnimation";
    open.style.animationName = "showOpen";

    background.style.opacity = "0";

    setTimeout(function() {
        menu.style.display = "none";
        open.disabled = false;
    }, 1000);
}