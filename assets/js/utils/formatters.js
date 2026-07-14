export function formatPhone(value) {
    if (!value) return "-";

    const phone = String(value).replace(/\D/g, "");

    const formats = {
        mobile: /^(\d{2})(\d)(\d{4})(\d{4})$/,
        landline: /^(\d{2})(\d{4})(\d{4})$/,
    };

    if (formats.mobile.test(phone)) {
        return phone.replace(formats.mobile, "($1) $2 $3-$4");
    }

    if (formats.landline.test(phone)) {
        return phone.replace(formats.landline, "($1) $2-$3");
    }

    return phone;
}

export function formatCurrency(value) {
    if (value === null || value === undefined || value === "") {
        return "R$ 0,00";
    }

    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}
