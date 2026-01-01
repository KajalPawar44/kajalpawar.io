var typed = new Typed(".test", {
    strings: [
        "Java Full Stack Developer",
        "Frontend Developer",
        "Backend Developer"
    ],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    let windowHeight = window.innerHeight;
    let elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
});
