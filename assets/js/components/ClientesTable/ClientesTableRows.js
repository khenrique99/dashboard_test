import { formatPhone, formatCurrency } from "../../utils/formatters.js";

export function ClientesTableRows(dados) {
    if (!dados.length) {
        return `
            <tr>
                <td 
                    colspan="6"
                    class="empty"
                >
                    Nenhum cliente encontrado
                </td>
            </tr>
        `;
    }

    return dados
        .map((cliente) => {
            return `
                <tr>
                    <td>
                        ${cliente.id}
                    </td>
                    <td>
                        ${cliente.nome}
                    </td>
                    <td>
                        ${cliente.email}
                    </td>
                    <td>
                        ${cliente.cidade}
                    </td>
                    <td>
                        ${formatPhone(cliente.telefone)}
                    </td>
                    <td>
                        ${formatCurrency(cliente.faturamento)}
                    </td>
                </tr>
            `;
        })
        .join("");
}
