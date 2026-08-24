/* ==============================================================================
   COMPONENT CRUD — MODERN MINIMALIST JAVASCRIPT (SPRING BOOT JPA + MYSQL)
   5 FIELDS: nombre, categoria, marca, precio, stock
   ============================================================================== */

let components = [];
let editingComponentId = null;

// Support running from Spring Boot (port 8081), IntelliJ preview (63342), Live Server (5500), or file://
const API_BASE = window.location.port === '8081'
    ? '/api/components'
    : 'http://localhost:8081/api/components';

// DOM Elements
const form = document.getElementById('component-form');
const compIdInput = document.getElementById('comp-id');
const nombreInput = document.getElementById('comp-nombre');
const categoriaInput = document.getElementById('comp-categoria');
const marcaInput = document.getElementById('comp-marca');
const precioInput = document.getElementById('comp-precio');
const stockInput = document.getElementById('comp-stock');

const formTitle = document.getElementById('form-title');
const formSubtitle = document.getElementById('form-subtitle');
const formIcon = document.getElementById('form-icon');
const btnSubmitText = document.getElementById('btn-submit-text');
const btnCancel = document.getElementById('btn-cancel');
const searchInput = document.getElementById('search-input');
const btnRefresh = document.getElementById('btn-refresh');
const tableBody = document.getElementById('components-table-body');
const componentCountBadge = document.getElementById('component-count-badge');

// ==========================================
// Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    loadComponents();

    form.addEventListener('submit', handleFormSubmit);
    btnCancel.addEventListener('click', resetForm);
    searchInput.addEventListener('input', handleSearch);
    btnRefresh.addEventListener('click', () => {
        loadComponents();
        showToast('Lista de componentes actualizada', 'info');
    });
});

// ==========================================
// Fetch Components from MySQL
// ==========================================
async function loadComponents() {
    try {
        const response = await fetch(API_BASE);
        if (!response.ok) throw new Error('Error al conectar con la base de datos');
        components = await response.json();
        renderTable(components);
        updateComponentCount(components.length);
    } catch (error) {
        console.error(error);
        showToast('Error cargando componentes desde MySQL', 'error');
    }
}

// ==========================================
// Render Table
// ==========================================
function renderTable(data) {
    if (!data || data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    <div class="empty-state">
                        <i class="fa-solid fa-boxes-packing"></i>
                        <p>No se encontraron componentes en el inventario.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = data.map(c => {
        const stockClass = c.stock > 10 ? 'stock-good' : (c.stock > 0 ? 'stock-low' : 'stock-out');
        const stockText = c.stock > 0 ? `${c.stock} uds` : 'Agotado';

        return `
            <tr>
                <td><span class="id-badge">#${c.id}</span></td>
                <td><strong class="comp-name-cell">${escapeHtml(c.nombre)}</strong></td>
                <td><span class="category-pill">${escapeHtml(c.categoria)}</span></td>
                <td><span class="brand-cell">${escapeHtml(c.marca)}</span></td>
                <td><span class="price-tag">$${formatCurrency(c.precio)}</span></td>
                <td style="text-align: center;"><span class="stock-badge ${stockClass}">${stockText}</span></td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon" onclick="startEditComponent(${c.id})" title="Editar componente">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button class="btn-icon btn-delete" onclick="deleteComponent(${c.id})" title="Eliminar componente">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// ==========================================
// Create & Update (5 Fields)
// ==========================================
async function handleFormSubmit(e) {
    e.preventDefault();

    const nombre = nombreInput.value.trim();
    const categoria = categoriaInput.value;
    const marca = marcaInput.value.trim();
    const precio = parseFloat(precioInput.value);
    const stock = parseInt(stockInput.value);

    if (!nombre || !categoria || !marca || isNaN(precio) || isNaN(stock)) {
        showToast('Por favor completa los 5 campos requeridos', 'error');
        return;
    }

    const payload = {
        nombre,
        categoria,
        marca,
        precio,
        stock
    };

    try {
        let response;
        if (editingComponentId) {
            // Update (PUT)
            response = await fetch(`${API_BASE}/${editingComponentId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        } else {
            // Create (POST)
            response = await fetch(API_BASE, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        }

        if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            throw new Error(err.message || 'Error en la operación');
        }

        showToast(editingComponentId ? 'Componente actualizado exitosamente' : 'Componente guardado en MySQL', 'success');
        resetForm();
        await loadComponents();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

// ==========================================
// Edit Mode
// ==========================================
function startEditComponent(id) {
    const comp = components.find(c => c.id === id);
    if (!comp) return;

    editingComponentId = comp.id;
    compIdInput.value = comp.id;
    nombreInput.value = comp.nombre;
    categoriaInput.value = comp.categoria;
    marcaInput.value = comp.marca;
    precioInput.value = comp.precio;
    stockInput.value = comp.stock;

    formTitle.textContent = 'Editar Componente';
    formSubtitle.textContent = `Modificando registro #${comp.id}`;
    formIcon.className = 'fa-solid fa-pen-to-square';
    btnSubmitText.textContent = 'Actualizar Componente';
    btnCancel.style.display = 'inline-flex';

    nombreInput.focus();
}

// ==========================================
// Reset Form
// ==========================================
function resetForm() {
    editingComponentId = null;
    form.reset();
    compIdInput.value = '';

    formTitle.textContent = 'Agregar Componente';
    formSubtitle.textContent = 'Completa los 5 campos requeridos';
    formIcon.className = 'fa-solid fa-plus';
    btnSubmitText.textContent = 'Guardar Componente';
    btnCancel.style.display = 'none';
}

// ==========================================
// Delete Component
// ==========================================
async function deleteComponent(id) {
    if (!confirm(`¿Estás seguro de eliminar el componente #${id} de la base de datos?`)) return;

    try {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('No se pudo eliminar el componente');

        showToast('Componente eliminado de la base de datos', 'success');
        if (editingComponentId === id) resetForm();
        await loadComponents();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

// ==========================================
// Search / Filter
// ==========================================
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
        renderTable(components);
        return;
    }

    const filtered = components.filter(c =>
        (c.nombre && c.nombre.toLowerCase().includes(query)) ||
        (c.marca && c.marca.toLowerCase().includes(query)) ||
        (c.categoria && c.categoria.toLowerCase().includes(query)) ||
        String(c.id).includes(query)
    );

    renderTable(filtered);
}

// ==========================================
// Helpers
// ==========================================
function updateComponentCount(count) {
    componentCountBadge.textContent = `${count} ${count === 1 ? 'Componente' : 'Componentes'}`;
}

function formatCurrency(val) {
    if (val === null || val === undefined) return '0.00';
    return Number(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: 'fa-circle-check',
        error: 'fa-circle-exclamation',
        info: 'fa-circle-info'
    };

    toast.innerHTML = `
        <i class="fa-solid ${icons[type] || icons.info}"></i>
        <span>${escapeHtml(message)}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 280);
    }, 3200);
}
