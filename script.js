/* PRANAV PORTFOLIO - WESTERN / RDR2-INSPIRED INTERACTIONS */

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".reveal").forEach((element) => {
        element.classList.add("visible");
    });

    const wantedStamp = document.querySelector(".wanted-stamp");
    if (wantedStamp) {
        window.addEventListener("mousemove", (event) => {
            const x = (event.clientX / window.innerWidth - 0.5) * 4;
            const y = (event.clientY / window.innerHeight - 0.5) * 4;
            wantedStamp.style.transform = `translate(${x}px, ${y}px) rotate(8deg)`;
        });
    }

    document.querySelectorAll(".project").forEach((card) => {
        card.addEventListener("mouseenter", () => {
            card.style.boxShadow = "0 14px 35px rgba(0,0,0,0.38)";
        });
        card.addEventListener("mouseleave", () => {
            card.style.removeProperty("box-shadow");
        });
    });
});
