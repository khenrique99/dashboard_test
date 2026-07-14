import { App } from "./components/App.js";
import { ClientesTable } from "./components/ClientesTable/ClientesTable.js";
import { BarChart } from "./components/echarts/BarChart.js";
import { PieChart } from "./components/echarts/PieChart.js";
import { enableChartFullscreen } from "./utils/chartFullscreen.js";

document.addEventListener("DOMContentLoaded", init);

async function init() {
    try {
        App();

        const clientes = await getClientes();

        BarChart(clientes);
        PieChart(clientes);
        ClientesTable(clientes);

        enableChartFullscreen();
    } catch (error) {
        console.error("Erro ao iniciar aplicação:", error);

        document.body.innerHTML = `
      <div style="padding:40px;text-align:center;color:#fff">
        <h2>Erro ao carregar os dados.</h2>
        <p>Tente atualizar a página.</p>
      </div>
    `;
    }
}

async function getClientes() {
    const response = await fetch("api/clientes.php?action=list");

    if (!response.ok) {
        throw new Error("Falha na requisição.");
    }

    const result = await response.json();
    return result.data;
}
