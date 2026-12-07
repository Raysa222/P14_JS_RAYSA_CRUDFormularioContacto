// Clave única para guardar y leer en localStorage
const STORAGE_KEY = "rarchivos_contactos";

// Referencias a elementos del DOM
const formulario = document.getElementById("form-contacto");
const inputId = document.getElementById("contacto-id");
const inputNombre = document.getElementById("nombre");
const inputApellidos = document.getElementById("apellidos");
const inputCorreo = document.getElementById("correo");
const inputServicio = document.getElementById("servicio");
const inputMensaje = document.getElementById("mensaje");

const btnGuardar = document.getElementById("btn-guardar");
const btnCancelar = document.getElementById("btn-cancelar");
const tablaBody = document.getElementById("lista-contactos");

// Al cargar la página, mostramos los contactos guardados
document.addEventListener("DOMContentLoaded", renderizarTabla);

// Escuchamos el envío del formulario (sirve tanto para Crear como para Actualizar)
formulario.addEventListener("submit", manejarEnvioFormulario);

// Escuchamos el botón de cancelar edición
btnCancelar.addEventListener("click", resetearFormulario);

// =========================================================
// FUNCIONES DE ACCESO A LOCALSTORAGE
// =========================================================

// Obtiene el arreglo de contactos desde localStorage
function obtenerContactos() {
    const datos = localStorage.getItem(STORAGE_KEY);
    return datos ? JSON.parse(datos) : [];
}

// Guarda el arreglo actualizado en localStorage
function guardarEnStorage(contactos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contactos));
}

// =========================================================
// ACCIONES CRUD (CREATE, READ, UPDATE, DELETE)
// =========================================================

// 1. MANEJAR ENVÍO (Decide si crea un nuevo registro o actualiza uno existente)
function manejarEnvioFormulario(evento) {
    evento.preventDefault();

    const datosContacto = {
        nombre: inputNombre.value.trim(),
        apellidos: inputApellidos.value.trim(),
        correo: inputCorreo.value.trim(),
        servicio: inputServicio.value.trim(),
        mensaje: inputMensaje.value.trim()
    };

    if (inputId.value === "") {
        crearContacto(datosContacto);
    } else {
        actualizarContacto(Number(inputId.value), datosContacto);
    }

    resetearFormulario();
    renderizarTabla();
}

// 2. CREATE: Agrega un nuevo contacto con un ID único basado en la fecha actual
function crearContacto(nuevoContacto) {
    const contactos = obtenerContactos();
    nuevoContacto.id = Date.now(); // Genera un identificador numérico único
    contactos.push(nuevoContacto);
    guardarEnStorage(contactos);
}

// 3. READ: Lee los contactos de localStorage y dibuja las filas en la tabla HTML
function renderizarTabla() {
    const contactos = obtenerContactos();
    tablaBody.innerHTML = "";

    if (contactos.length === 0) {
        tablaBody.innerHTML = `
            <tr>
                <td colspan="5" class="texto-vacio">No hay contactos registrados todavía.</td>
            </tr>
        `;
        return;
    }

    contactos.forEach(contacto => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${contacto.nombre} ${contacto.apellidos}</td>
            <td>${contacto.correo}</td>
            <td>${contacto.servicio}</td>
            <td>${contacto.mensaje || "-"}</td>
            <td>
                <button type="button" class="btn-editar" onclick="cargarParaEditar(${contacto.id})">Editar</button>
                <button type="button" class="btn-eliminar" onclick="eliminarContacto(${contacto.id})">Eliminar</button>
            </td>
        `;
        tablaBody.appendChild(fila);
    });
}

// 4. UPDATE (Parte A): Sube los datos del contacto seleccionado al formulario
function cargarParaEditar(id) {
    const contactos = obtenerContactos();
    const contacto = contactos.find(item => item.id === id);

    if (!contacto) return;

    inputId.value = contacto.id;
    inputNombre.value = contacto.nombre;
    inputApellidos.value = contacto.apellidos;
    inputCorreo.value = contacto.correo;
    inputServicio.value = contacto.servicio;
    inputMensaje.value = contacto.mensaje;

    // Cambiamos el estado visual de los botones
    btnGuardar.textContent = "Actualizar contacto";
    btnCancelar.style.display = "inline-block";
    inputNombre.focus();
}

// 4. UPDATE (Parte B): Reemplaza los datos del contacto en localStorage
function actualizarContacto(id, datosActualizados) {
    const contactos = obtenerContactos();
    const indice = contactos.findIndex(item => item.id === id);

    if (indice !== -1) {
        contactos[indice] = { id, ...datosActualizados };
        guardarEnStorage(contactos);
    }
}

// 5. DELETE: Elimina un contacto filtrando por su ID
function eliminarContacto(id) {
    const confirmar = confirm("¿Estás seguro de que deseas eliminar este contacto?");
    if (!confirmar) return;

    const contactos = obtenerContactos();
    const contactosFiltrados = contactos.filter(item => item.id !== id);
    
    guardarEnStorage(contactosFiltrados);
    renderizarTabla();

    // Si justo se estaba editando el contacto que se eliminó, limpiamos el formulario
    if (Number(inputId.value) === id) {
        resetearFormulario();
    }
}

// =========================================================
// UTILIDAD: LIMPIAR Y RESTAURAR EL FORMULARIO
// =========================================================
function resetearFormulario() {
    formulario.reset();
    inputId.value = "";
    btnGuardar.textContent = "Guardar contacto";
    btnCancelar.style.display = "none";
}