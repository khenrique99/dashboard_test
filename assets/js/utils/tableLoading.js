export function showTableLoading() {
    const loading = document.getElementById("table-loading");

    if (loading) {
        loading.classList.add("active");
    }
}

export function hideTableLoading() {
    const loading = document.getElementById("table-loading");

    if (loading) {
        loading.classList.remove("active");
    }
}
