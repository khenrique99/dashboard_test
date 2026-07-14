export function ClientesTableLayout() {
    return `
        <div class="table-card">
            <div class="table-header">
                <div class="table-title">
                    <h2>Clientes</h2>
                    <p>
                        Lista de todos os clientes cadastrados
                    </p>
                </div>

                <div class="table-actions">
                    <span id="clientes-count">
                        0 registros
                    </span>

                    <input
                        id="search-clientes"
                        class="search-input"
                        type="text"
                        placeholder="Pesquisar cliente..."
                    >

                    <button
                        id="expand-table"
                        class="btn-expand"
                        title="Expandir tabela"
                    >
                        ⛶
                    </button>
                </div>
            </div>

            <div class="table-responsive">
                <div
                    class="table-loading"
                    id="table-loading"
                >
                    <div class="loading-bar"></div>
                </div>

                <table class="table">
                    <thead>
                        <tr>
                            <th data-key="id">
                                #
                                <span class="sort-icon">
                                    ↕️
                                </span>
                            </th>

                            <th data-key="nome">
                                Nome
                                <span class="sort-icon">
                                    ↕️
                                </span>
                            </th>

                            <th data-key="email">
                                Email
                                <span class="sort-icon">
                                    ↕️
                                </span>
                            </th>

                            <th data-key="cidade">
                                Cidade
                                <span class="sort-icon">
                                    ↕️
                                </span>
                            </th>

                            <th data-key="telefone">
                                Telefone
                                <span class="sort-icon">
                                    ↕️
                                </span>
                            </th>

                            <th data-key="faturamento">
                                Faturamento (mês)
                                <span class="sort-icon">
                                    ↕️
                                </span>
                            </th>
                        </tr>
                    </thead>
                    <tbody id="clientes-body"></tbody>
                </table>
            </div>
        </div>
    `;
}
