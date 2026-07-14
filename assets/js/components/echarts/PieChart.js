export function PieChart(clientes) {
    const chartDom = document.getElementById("pie-chart");

    let chart = echarts.getInstanceByDom(chartDom);

    if (!chart) {
        chart = echarts.init(chartDom);
    }

    const cidades = {};

    clientes.forEach(({ cidade }) => {
        cidades[cidade] = (cidades[cidade] || 0) + 1;
    });

    const dados = Object.entries(cidades)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([name, value]) => ({
            name,
            value,
        }));

    chart.setOption({
        backgroundColor: "transparent",
        color: ["#3B82F6", "#139659", "#8B5CF6"],
        tooltip: {
            trigger: "item",
            backgroundColor: "#111827",
            borderWidth: 0,
            textStyle: {
                color: "#fff",
            },
            formatter: "<b>{b}</b><br/>{c} clientes ({d}%)",
        },

        legend: {
            bottom: 30,
            left: "center",
            textStyle: {
                color: "#d4d4d4",
            },
            icon: "circle",
        },

        series: [
            {
                type: "pie",
                radius: "78%",
                center: ["50%", "48%"],
                data: dados,
                avoidLabelOverlap: true,
                label: {
                    color: "#fff",
                    fontSize: 14,
                    formatter: "{b}\n{d}%",
                },
                labelLine: {
                    length: 15,
                    length2: 12,
                },
                itemStyle: {
                    borderRadius: 8,
                },
                emphasis: {
                    scale: true,
                    scaleSize: 8,
                    itemStyle: {
                        shadowBlur: 25,
                        shadowColor: "rgba(59,130,246,.35)",
                    },
                },

                animationType: "scale",
                animationDuration: 1000,
            },
        ],
    });

    new ResizeObserver(() => {
        chart.resize();
    }).observe(chartDom);
}
