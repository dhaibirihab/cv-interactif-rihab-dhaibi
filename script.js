
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

let topBtn = document.createElement("button");
topBtn.innerText = "↑";
topBtn.id = "btnTop";
document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "10px 15px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.fontSize = "18px";
topBtn.style.display = "none";
topBtn.style.background = "#fd0d91";
topBtn.style.color = "white";
topBtn.style.cursor = "pointer";

window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const skillBars = document.querySelectorAll('.skill-level');

function animateSkills() {
    skillBars.forEach(bar => {
        const width = bar.getAttribute("data-level");
        bar.style.width = "0";
        setTimeout(() => {
            bar.style.transition = "width 1.2s ease";
            bar.style.width = width;
        }, 200);
    });
}

window.addEventListener("scroll", () => {
    const skillsSection = document.getElementById("skills");
    if (skillsSection.getBoundingClientRect().top < window.innerHeight - 100) {
        animateSkills();
    }
});
