
/* ============================================
   ELECTRODATA - APP.JS
   Sistema de consulta de equipos técnicos
============================================ */

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // CONFIGURACIÓN
    // ========================================

    const ITEMS_PER_PAGE = 9;

    let allEquipments = [];
    let filteredEquipments = [];
    let currentPage = 1;

    // ========================================
    // ELEMENTOS HTML
    // ========================================

    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");

    const categoryFilter = document.getElementById("categoryFilter");
    const typeFilter = document.getElementById("typeFilter");

    const clearFilters = document.getElementById("clearFilters");

    const equipmentGrid = document.getElementById("equipmentGrid");
    const resultsCount = document.getElementById("resultsCount");
    const pagination = document.getElementById("pagination");

    const modal = document.getElementById("equipmentModal");
    const modalName = document.getElementById("modalName");
    const modalDetails = document.getElementById("modalDetails");
    const closeModal = document.getElementById("closeModal");

    // ========================================
    // FUNCIONES AUXILIARES
    // ========================================

    function normalizeText(value) {
        return String(value ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    function getValue(equipment, ...keys) {
        for (const key of keys) {
            if (
                equipment[key] !== undefined &&
                equipment[key] !== null &&
                equipment[key] !== ""
            ) {
                return equipment[key];
            }
        }

        return "No especificado";
    }

    // ========================================
    // CARGAR BASE DE DATOS
    // ========================================

    async function loadEquipments() {
// Alternativa: utilizar equipos.js
if (Array.isArray(window.equipos)) {
    allEquipments = window.equipos;
    filteredEquipments = [...allEquipments];

    updateTypeFilter();
    renderEquipments();
    return;
}
        equipmentGrid.innerHTML =
            '<p class="loading">Cargando base de datos...</p>';

        try {

            let response;

            // Primero intenta consultar la API PHP.
            try {
                response = await fetch("api/equipos.php");

                if (!response.ok) {
                    throw new Error("API no disponible");
                }

                const contentType =
                    response.headers.get("content-type") || "";

                if (!contentType.includes("application/json")) {
                    throw new Error("Respuesta inválida de la API");
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("Formato de datos incorrecto");
                }

                allEquipments = data;

            } catch (apiError) {

                console.warn(
                    "No se pudo conectar con PHP. Se utilizará JSON.",
                    apiError
                );

                // Alternativa para GitHub Pages.
                response = await fetch("data/equipos.json");

                if (!response.ok) {
                    throw new Error("No se pudo cargar equipos.json");
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("El archivo JSON no contiene una lista");
                }

                allEquipments = data;
            }

            // Ordenar por nombre.
            allEquipments.sort((a, b) => {
                return normalizeText(a.nombre || a.name)
                    .localeCompare(
                        normalizeText(b.nombre || b.name)
                    );
            });

            filteredEquipments = [...allEquipments];

            updateTypeFilter();
            renderEquipments();

        } catch (error) {

            console.error("Error al cargar los equipos:", error);

            equipmentGrid.innerHTML = `
                <div class="error-message">
                    <h3>No se pudo cargar la base de datos</h3>
                    <p>Comprueba que el archivo data/equipos.json exista
                    y que estés ejecutando la página desde un servidor.</p>
                    <button class="detail-button" id="retryLoad">
                        Intentar nuevamente
                    </button>
                </div>
            `;

            document.getElementById("retryLoad")
                ?.addEventListener("click", loadEquipments);

            resultsCount.textContent = "Error de conexión";
        }
    }

    // ========================================
    // ACTUALIZAR FILTRO DE TIPOS
    // ========================================

    function updateTypeFilter() {

        const selectedCategory = categoryFilter.value;

        const types = allEquipments
            .filter(equipment => {
                return !selectedCategory ||
                    equipment.categoria === selectedCategory;
            })
            .map(equipment => equipment.tipo)
            .filter(Boolean);

        const uniqueTypes = [...new Set(types)];

        const previousValue = typeFilter.value;

        typeFilter.innerHTML =
            '<option value="">Todos los tipos</option>';

        uniqueTypes.sort((a, b) =>
            normalizeText(a).localeCompare(normalizeText(b))
        );

        uniqueTypes.forEach(type => {

            const option = document.createElement("option");

            option.value = type;
            option.textContent = type;

            typeFilter.appendChild(option);
        });

        if (uniqueTypes.includes(previousValue)) {
            typeFilter.value = previousValue;
        }
    }

    // ========================================
    // BUSCAR Y FILTRAR
    // ========================================

    function applyFilters() {

        const searchTerm = normalizeText(searchInput.value);
        const selectedCategory = categoryFilter.value;
        const selectedType = typeFilter.value;

        filteredEquipments = allEquipments.filter(equipment => {

            const searchableText = normalizeText([
                equipment.nombre,
                equipment.marca,
                equipment.modelo,
                equipment.codigo,
                equipment.categoria,
                equipment.tipo,
                equipment.descripcion
            ].join(" "));

            const matchesSearch =
                !searchTerm || searchableText.includes(searchTerm);

            const matchesCategory =
                !selectedCategory ||
                equipment.categoria === selectedCategory;

            const matchesType =
                !selectedType ||
                equipment.tipo === selectedType;

            return matchesSearch &&
                matchesCategory &&
                matchesType;
        });

        currentPage = 1;

        renderEquipments();
    }

    // ========================================
    // MOSTRAR EQUIPOS
    // ========================================

    function renderEquipments() {

        const totalItems = filteredEquipments.length;

        const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

        // Evitar páginas fuera del rango.
        if (totalPages > 0 && currentPage > totalPages) {
            currentPage = totalPages;
        }

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

        const currentItems = filteredEquipments.slice(
            startIndex,
            startIndex + ITEMS_PER_PAGE
        );

        resultsCount.textContent =
            `${totalItems} equipos encontrados`;

        equipmentGrid.innerHTML = "";

        if (totalItems === 0) {

            equipmentGrid.innerHTML = `
                <div class="no-results">
                    <h3>No se encontraron equipos</h3>
                    <p>Intenta cambiar los términos de búsqueda
                    o seleccionar otra categoría.</p>
                </div>
            `;

            pagination.innerHTML = "";
            return;
        }

        currentItems.forEach(equipment => {

            const card = document.createElement("article");

            card.className = "equipment-card";

            const name = getValue(equipment, "nombre", "name");
            const category = getValue(equipment, "categoria");
            const brand = getValue(equipment, "marca");
            const model = getValue(equipment, "modelo");
            const code = getValue(equipment, "codigo");
            const type = getValue(equipment, "tipo");

            card.innerHTML = `
                <div class="equipment-card-header">

                    <span class="equipment-category">
                        ${escapeHTML(category)}
                    </span>

                    <h3>${escapeHTML(name)}</h3>

                </div>

                <div class="equipment-card-body">

                    <p>
                        <strong>Marca:</strong>
                        ${escapeHTML(brand)}
                    </p>

                    <p>
                        <strong>Modelo:</strong>
                        ${escapeHTML(model)}
                    </p>

                    <p>
                        <strong>Código:</strong>
                        ${escapeHTML(code)}
                    </p>

                    <p>
                        <strong>Tipo:</strong>
                        ${escapeHTML(type)}
                    </p>

                    <button
                        class="detail-button"
                        type="button"
                        data-equipment-id="${escapeHTML(equipment.id)}">
                        VER FICHA TÉCNICA →
                    </button>

                </div>
            `;

            equipmentGrid.appendChild(card);
        });

        renderPagination();
    }

    // ========================================
    // PAGINACIÓN
    // ========================================

    function renderPagination() {

        const totalPages = Math.ceil(
            filteredEquipments.length / ITEMS_PER_PAGE
        );

        pagination.innerHTML = "";

        if (totalPages <= 1) return;

        // Botón anterior.
        const previousButton = document.createElement("button");

        previousButton.textContent = "‹";
        previousButton.disabled = currentPage === 1;

        previousButton.setAttribute("aria-label", "Página anterior");

        previousButton.addEventListener("click", () => {
            currentPage--;
            renderEquipments();
            scrollToResults();
        });

        pagination.appendChild(previousButton);

        // Números de páginas.
        for (let page = 1; page <= totalPages; page++) {

            const button = document.createElement("button");

            button.textContent = page;

            if (page === currentPage) {
                button.classList.add("active");
                button.setAttribute("aria-current", "page");
            }

            button.addEventListener("click", () => {

                currentPage = page;

                renderEquipments();

                scrollToResults();
            });

            pagination.appendChild(button);
        }

        // Botón siguiente.
        const nextButton = document.createElement("button");

        nextButton.textContent = "›";
        nextButton.disabled = currentPage === totalPages;

        nextButton.setAttribute("aria-label", "Página siguiente");

        nextButton.addEventListener("click", () => {
            currentPage++;
            renderEquipments();
            scrollToResults();
        });

        pagination.appendChild(nextButton);
    }

    function scrollToResults() {
        document.querySelector(".results-header")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
    }

    // ========================================
    // ABRIR FICHA TÉCNICA
    // ========================================

    function openEquipmentModal(equipment) {

        if (!equipment) return;

        modalName.textContent = getValue(
            equipment,
            "nombre",
            "name"
        );

        const details = [
            ["Código", "codigo"],
            ["Categoría", "categoria"],
            ["Tipo", "tipo"],
            ["Marca", "marca"],
            ["Modelo", "modelo"],
            ["Fabricante", "fabricante"],
            ["Voltaje", "voltaje"],
            ["Corriente", "corriente"],
            ["Potencia", "potencia"],
            ["Frecuencia", "frecuencia"],
            ["Capacidad", "capacidad"],
            ["Material", "material"],
            ["Aplicación", "aplicacion"],
            ["Descripción", "descripcion"],
            ["Especificaciones", "especificaciones"]
        ];

        modalDetails.innerHTML = "";

        details.forEach(([label, key]) => {

            const value = equipment[key];

            if (
                value === undefined ||
                value === null ||
                value === ""
            ) {
                return;
            }

            const detail = document.createElement("div");

            const title = document.createElement("strong");
            title.textContent = label;

            const content = document.createElement("span");
            content.textContent = value;

            detail.appendChild(title);
            detail.appendChild(content);

            modalDetails.appendChild(detail);
        });

        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeModal.focus();
    }

    // ========================================
    // CERRAR FICHA TÉCNICA
    // ========================================

    function hideModal() {

        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";
    }

    closeModal.addEventListener("click", hideModal);

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            hideModal();
        }
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && modal.classList.contains("show")) {
            hideModal();
        }
    });

    // ========================================
    // EVENTOS DE LOS BOTONES
    // ========================================

    searchButton.addEventListener("click", applyFilters);

    searchInput.addEventListener("input", applyFilters);

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            applyFilters();
        }
    });

    categoryFilter.addEventListener("change", () => {

        updateTypeFilter();
        applyFilters();
    });

    typeFilter.addEventListener("change", applyFilters);

    clearFilters.addEventListener("click", () => {

        searchInput.value = "";
        categoryFilter.value = "";
        typeFilter.value = "";

        updateTypeFilter();
        applyFilters();
    });

    // ========================================
    // EVENTO PARA ABRIR LAS FICHAS
    // ========================================

    equipmentGrid.addEventListener("click", event => {

        const button = event.target.closest("[data-equipment-id]");

        if (!button) return;

        const equipmentId = button.dataset.equipmentId;

        const equipment = allEquipments.find(item =>
            String(item.id) === equipmentId
        );

        openEquipmentModal(equipment);
    });

    // ========================================
    // INICIAR APLICACIÓN
    // ========================================

    loadEquipments();

});
