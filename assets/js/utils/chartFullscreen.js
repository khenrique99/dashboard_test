export function enableChartFullscreen() {
    document.querySelectorAll(".chart-expand").forEach((button) => {
        button.addEventListener("click", () => {
            const card = button.closest(".chart-card");

            card.classList.toggle("fullscreen");

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    window.dispatchEvent(new Event("resize"));
                });
            });
        });
    });
}
