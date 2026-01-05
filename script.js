// Add To Cart Button
const buttons = document.querySelectorAll(".product button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("🎉 Product Added To Cart Successfully!");
    });
});

// Optional: Scroll Smooth
window.scrollTo({
    top: 0,
    behavior: "smooth"
});
