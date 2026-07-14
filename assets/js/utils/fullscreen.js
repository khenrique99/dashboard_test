export function toggleFullscreen(element) {
    element.classList.toggle("fullscreen");

    window.dispatchEvent(new Event("resize"));
}
