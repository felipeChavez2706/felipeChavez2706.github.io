
/* ============================================
   ELECTRODATA - TABLA GENERAL
============================================ */

document.addEventListener("DOMContentLoaded", () => {

    const tableBody = document.getElementById("databaseTableBody");
    const tableSearch = document.getElementById("tableSearch");
    const tableCount = document.getElementById("tableCount");

    // Obtener los registros de equipos.js
    const equipos = window.equipos || [];

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function renderTable(data) {

        tableBody.innerHTML = "";

        if (data.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="11">
                        No se encontraron equipos.
                    </td>
                </tr>
            `;

            tableCount.textContent = "0 equipos encontrados";
            return;
        }

        data.forEach(equipo => {

            const row = document.createElement("tr");

            const fields = [
                equipo.id,
                equipo.codigo,
                equipo.nombre,
                equipo.categoria,
                equipo.tipo,
                equipo.marca,
                equipo.modelo,
                equipo.voltaje,
                equipo.corriente,
                equipo.potencia,
                equipo.frecuencia
            ];

            row.innerHTML = fields.map(value =>
                `<td>${escapeHTML(value || "No especificado")}</td>`
            ).join("");

            tableBody.appendChild(row);

        });

        tableCount.textContent =
            `${data.length} de ${equipos.length} equipos encontrados`;
    }

    // BUSCADOR
    tableSearch.addEventListener("input", () => {

        const search = tableSearch.value
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();

        const filtered = equipos.filter(equipo => {

            const text = [
                equipo.id,
                equipo.codigo,
                equipo.nombre,
                equipo.categoria,
                equipo.tipo,
                equipo.marca,
                equipo.modelo,
                equipo.voltaje,
                equipo.corriente,
                equipo.potencia,
                equipo.frecuencia
            ].join(" ")
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase();

            return text.includes(search);

        });

        renderTable(filtered);

    });

    // MOSTRAR TODOS LOS REGISTROS
    renderTable(equipos);

});
