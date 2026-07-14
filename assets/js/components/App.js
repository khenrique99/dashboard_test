export function App() {
    document.getElementById("app").innerHTML = `
        <div class="container">
            ${Header()}
            <section id="clientes-container"></section>
            ${Charts()}
        </div>
    `;
}

function Header() {
    return `
        <header>
            <h1>Dashboard</h1>
            <p>Visualização e análise dos clientes cadastrados.</p>
        </header>
    `;
}

function Charts() {
    return `
        <section class="charts">
            ${ChartCard(
                "bar-chart",
                "Faturamento por Cidade",
                "Total faturamento agrupado por cidade",
            )}
            ${ChartCard(
                "pie-chart",
                "Clientes por Cidade",
                "Top 3 cidades com mais clientes",
            )}
        </section>
    `;
}

function ChartCard(id, title, subtitle) {
    return `
        <div class="chart-card">
            <div class="chart-header">
                <div class="table-title">
                    <h1>${title}</h1>
                    <p>${subtitle}</p>
                </div>

                <button
                    class="chart-expand"
                    data-chart="${id}"
                >
                    ⛶
                </button>
            </div>

            <div
                id="${id}"
                class="chart-container">
            </div>
        </div>
    `;
}
