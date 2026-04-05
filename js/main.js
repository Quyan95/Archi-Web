const modal = document.getElementById("myModal");
const btn = document.getElementById("openModalBtn");
const closeSpan = document.querySelector(".close-btn");
// const closeFooter = document.querySelector(".close-footer");

// Открыть окно
btn.onclick = function() {
    modal.style.display = "block";
}

// Закрыть по крестику
closeSpan.onclick = function() {
    modal.style.display = "none";
}

// // Закрыть по кнопке в футере
/*closeFooter.onclick = function() {
    modal.style.display = "none";
}*/

// Закрыть, если кликнуть на серую область (фон)
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === "Escape" && modal.style.display === "block") {
        modal.style.display = "none";
    }
});