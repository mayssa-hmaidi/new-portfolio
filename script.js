// ---------------------
// 1. تغيير لون الهيدر وقت scroll
// ---------------------
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
  } else {
    header.style.backgroundColor = "transparent";
  }
});

// ---------------------
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      alert(`You clicked on: ${btn.innerText}`);
    });
  });
});

// ---------------------
// 3. Smooth Scroll للـ navbar
// ---------------------
document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault(); // باش ما يعملش jump
    const targetId = this.getAttribute("href"); // نجيبو اسم الرابط
    if (targetId !== "a" && document.querySelector(targetId)) {
      document.querySelector(targetId).scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// ---------------------
// 4. Animation صغيرة للصور
// ---------------------
const images = document.querySelectorAll(".img1, .img");

images.forEach((img) => {
  img.addEventListener("click", () => {
    img.style.transform = "scale(1.2)";
    setTimeout(() => {
      img.style.transform = "scale(1)";
    }, 500);
  });
});
