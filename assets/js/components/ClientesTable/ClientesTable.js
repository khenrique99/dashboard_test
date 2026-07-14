import { debounce } from "../../utils/debounce.js";
import { sortData } from "../../utils/sort.js";
import {
    showTableLoading,
    hideTableLoading,
} from "../../utils/tableLoading.js";
import { toggleFullscreen } from "../../utils/fullscreen.js";
import { ClientesTableLayout } from "./ClientesTableLayout.js";
import { ClientesTableRows } from "./ClientesTableRows.js";

export async function ClientesTable() {
    const response = await fetch("api/clientes.php?action=list");
    const result = await response.json();

    if (!result.success) {
        console.error(result.message);

        return;
    }

    const clientes = result.data;

    let search = "";

    let sort = {
        key: null,
        direction: 1,
    };

    document.getElementById("clientes-container").innerHTML =
        ClientesTableLayout();

    render();

    document.getElementById("search-clientes").addEventListener(
        "input",
        debounce((event) => {
            search = event.target.value.toLowerCase();
            showTableLoading();
            setTimeout(() => {
                render();

                hideTableLoading();
            }, 300);
        }, 400),
    );

    document.getElementById("expand-table").addEventListener("click", () => {
        toggleFullscreen(document.querySelector(".table-card"));
    });

    document.querySelectorAll(".table th[data-key]").forEach((th) => {
        th.onclick = () => {
            const key = th.dataset.key;
            if (sort.key === key) {
                sort.direction *= -1;
            } else {
                sort.key = key;
                sort.direction = 1;
            }
            render();
        };
    });

    function render() {
        let dados = clientes;

        if (search) {
            dados = dados.filter((cliente) => {
                return (
                    cliente.nome.toLowerCase().includes(search) ||
                    cliente.email.toLowerCase().includes(search) ||
                    cliente.cidade.toLowerCase().includes(search)
                );
            });
        }

        if (sort.key) {
            dados = sortData(dados, sort.key, sort.direction);
        }

        document.getElementById("clientes-body").innerHTML =
            ClientesTableRows(dados);

        document.getElementById("clientes-count").innerHTML =
            `${dados.length} registros`;
    }
}
