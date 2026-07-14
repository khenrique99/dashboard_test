export function BarChart(clientes) {
    const chartDom = document.getElementById("bar-chart");

    let chart = echarts.getInstanceByDom(chartDom);

    if (!chart) {
        chart = echarts.init(chartDom);
    }

    const faturamentoCidade = {};

    clientes.forEach((cliente) => {
        faturamentoCidade[cliente.cidade] =
            (faturamentoCidade[cliente.cidade] || 0) +
            Number(cliente.faturamento);
    });

    const dados = Object.entries(faturamentoCidade)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    const cidades = dados.map((item) => item[0]);
    const valores = dados.map((item) => item[1]);

    const option = {
        tooltip: {
            trigger: "axis",

            formatter(params) {
                const item = params[0];
                return `
                    ${item.name}
                    <br>
                    Faturamento:
                    <strong>
                    ${item.value.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                    })}
                    </strong>
                `;
            },
        },

        grid: {
            top: 20,
            left: 30,
            right: 40,
            bottom: 40,
            containLabel: true,
        },

        xAxis: {
            type: "value",
            axisLabel: {
                color: "#aaa",
                formatter(value) {
                    return value / 1000 + "k";
                },
            },
        },

        yAxis: {
            type: "category",
            inverse: true,
            data: cidades,
            axisLabel: {
                color: "#ddd",
            },
        },

        series: [
            {
                name: "Faturamento",
                type: "bar",
                data: valores,
                barWidth: 30,
                itemStyle: {
                    borderRadius: [0, 10, 10, 0],
                    color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                        {
                            offset: 0,
                            color: "#2563eb",
                        },
                        {
                            offset: 1,
                            color: "#22c55e",
                        },
                    ]),
                },

                label: {
                    show: true,
                    position: "right",
                    color: "#fff",
                    formatter(params) {
                        return (params.value / 1000).toFixed(1) + "k";
                    },
                },
            },
        ],
    };

    chart.setOption(option);

    const observer = new ResizeObserver(() => {
        chart.resize();
    });

    observer.observe(chartDom);
}
