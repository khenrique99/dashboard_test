export function sortData(data, key, direction = 1) {
    const copy = [...data];

    copy.sort((a, b) => {
        let valueA = a[key];
        let valueB = b[key];

        if (key === "id" || key === "faturamento") {
            valueA = Number(valueA) || 0;
            valueB = Number(valueB) || 0;

            return (valueA - valueB) * direction;
        }

        if (key === "telefone") {
            valueA = String(valueA).replace(/\D/g, "");
            valueB = String(valueB).replace(/\D/g, "");

            return valueA.localeCompare(valueB) * direction;
        }

        valueA = String(valueA).toLowerCase();
        valueB = String(valueB).toLowerCase();

        return valueA.localeCompare(valueB) * direction;
    });

    return copy;
}
