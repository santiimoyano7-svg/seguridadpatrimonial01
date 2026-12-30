/* ==========================
   LIBRO DE GUARDIA
========================== */

let libroGuardiaSP360 =

    JSON.parse(
        localStorage.getItem(
            "sp360_libro_guardia"
        )
    ) || [];

function guardarLibroGuardia(){

    localStorage.setItem(
        "sp360_libro_guardia",
        JSON.stringify(
            libroGuardiaSP360
        )
    );

}

/* ==========================
   NUEVO REGISTRO
========================== */

function crearRegistroLibroGuardia({

    modulo,
    titulo,
    descripcion,
    usuario

}){

    libroGuardiaSP360.push({

        id:
            Date.now(),

        fecha:
            new Date()
            .toLocaleDateString(
                "es-AR"
            ),

        hora:
            new Date()
            .toLocaleTimeString(),

        modulo,

        titulo,

        descripcion,

                usuario:

            usuario

            ||

            (
                typeof usuarioActivo !== "undefined"
                && usuarioActivo
                ?
                usuarioActivo.nombre
                :
                "Sistema"
            ),

        /* ==========================
           TRAZABILIDAD DE EDICIONES
        ========================== */

        historialEdiciones: [],

        ultimaEdicion: null

    });

    guardarLibroGuardia();

}

/* ==========================
   ESTADISTICAS
========================== */

function obtenerEstadisticasLibroGuardia(){

    const hoy =
        new Date()
        .toLocaleDateString(
            "es-AR"
        );

    return {

        total:
            libroGuardiaSP360.length,

        hoy:

            libroGuardiaSP360.filter(
                r =>
                r.fecha === hoy
            ).length,

        automaticos:

            libroGuardiaSP360.filter(
                r =>
                r.modulo !==
                "Manual"
            ).length,

        manuales:

            libroGuardiaSP360.filter(
                r =>
                r.modulo ===
                "Manual"
            ).length

    };

}

/* ==========================
   MODULO LIBRO DE GUARDIA
   AGRUPACION POR FECHA
========================== */

function cargarModuloLibroGuardia() {

    const content = document.getElementById("content");

    const estadisticas = obtenerEstadisticasLibroGuardia();

    // Convertir fechas al formato YYYY-MM-DD
    function normalizarFecha(fecha) {

        if (!fecha) return "";

        const partes = String(fecha).split("/");

        if (partes.length === 3) {

            const dia = partes[0].padStart(2, "0");
            const mes = partes[1].padStart(2, "0");
            const anio = partes[2];

            return `${anio}-${mes}-${dia}`;

        }

        // Compatibilidad con fechas ISO
        if (/^\d{4}-\d{2}-\d{2}/.test(fecha)) {
            return fecha.substring(0, 10);
        }

        return "";
    }

    // Agrupar registros por fecha
    const grupos = {};

    libroGuardiaSP360.forEach(registro => {

        const fecha = normalizarFecha(registro.fecha);

        if (!grupos[fecha]) {
            grupos[fecha] = [];
        }

        grupos[fecha].push(registro);

    });

    // Ordenar fechas de más reciente a más antigua
    const fechasOrdenadas = Object.keys(grupos)
        .sort((a, b) => b.localeCompare(a));

    let timeline = "";

    fechasOrdenadas.forEach(fecha => {

        const registros = grupos[fecha];

        let registrosHTML = "";

       registros
    .slice()
    .reverse()
    .forEach(registro => {

        const escaparHTML = valor =>
            String(valor ?? "")
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;");

        registrosHTML += `

            <div class="card registro-guardia">

                <h3 style="
                    margin: 0 0 15px 0;
                    font-size: 16px;
                ">
                    📌 ${escaparHTML(registro.titulo || "Sin título")}
                </h3>

                <button
                    class="btn btn-primary"
                    data-registro-id="${escaparHTML(registro.id)}"
                    onclick="verDetalleRegistroGuardia(this.dataset.registroId)">

                    👁 Ver detalle

                </button>

            </div>

            <br>

        `;

    });

        const fechaVisual = fecha
            ? fecha.split("-").reverse().join("/")
            : "Sin fecha";

        timeline += `

            <div
                class="grupo-fecha-guardia"
                data-fecha="${fecha}">

                <h3>
                    📅 ${fechaVisual}
                </h3>

                <br>

                ${registrosHTML}

            </div>

        `;

    });

    content.innerHTML = `

        <h2>
            📓 Libro de Guardia
        </h2>

        <div class="stats">

            <div class="stat">
                <div class="stat-title">
                    📋 Total
                </div>
                <div class="stat-value">
                    ${estadisticas.total}
                </div>
            </div>

            <div class="stat">
                <div class="stat-title">
                    📅 Hoy
                </div>
                <div class="stat-value">
                    ${estadisticas.hoy}
                </div>
            </div>

            <div class="stat">
                <div class="stat-title">
                    🤖 Automáticos
                </div>
                <div class="stat-value">
                    ${estadisticas.automaticos}
                </div>
            </div>

            <div class="stat">
                <div class="stat-title">
                    ✍️ Manuales
                </div>
                <div class="stat-value">
                    ${estadisticas.manuales}
                </div>
            </div>

        </div>

        <br>

        <div class="card">

            <button
                class="btn btn-success"
                onclick="abrirNuevoRegistroGuardia()">

                ➕ Nuevo Registro

            </button>

            <br><br>

            <label>
                📅 Filtrar por fecha:
            </label>

            <input
                type="date"
                id="filtro_fecha_guardia"
                onchange="filtrarLibroGuardia()">

            <br><br>

            <input
                id="buscar_guardia"
                placeholder="Buscar registros"
                onkeyup="filtrarLibroGuardia()">

            <br><br>

            <button
                class="btn btn-primary"
                onclick="limpiarFiltrosLibroGuardia()">

                🔄 Limpiar filtros

            </button>

        </div>

        <br>

        <div id="timeline_guardia">

            ${timeline || `
                <div class="card">
                    No existen registros en el Libro de Guardia.
                </div>
            `}

        </div>

    `;

}

/* ==========================
   NUEVO REGISTRO
========================== */

function abrirNuevoRegistroGuardia(){

    const content =
       document.getElementById(
           "content"
        );

    content.innerHTML = `

        <h2>
   ➕ Nuevo Registro
</h2>

        <div class="card">

           <input
                id="titulo_guardia"
                placeholder="
Título">

           <textarea
                id="descripcion_guardia"
                placeholder="
Descripción">
           </textarea>

        </div>

       <br>

        <button
           class="btn btn-success"
           onclick="
            guardarRegistroManual()
            ">

           ✅ Guardar

        </button>

        <button
            class="btn btn-primary"
            onclick="
            cargarModuloLibroGuardia()
            ">

            ⬅ Volver

        </button>

    `;

}

/* ==========================
   GUARDAR REGISTRO MANUAL
========================== */

function guardarRegistroManual(){

    const titulo =

        document
        .getElementById(
            "titulo_guardia"
        )
        .value;

    const descripcion =

        document
        .getElementById(
            "descripcion_guardia"
        )
        .value;

    if(
        titulo.trim() === ""
    ){

        alert(
            "Debe ingresar un título."
        );

        return;

    }

    crearRegistroLibroGuardia({

        modulo:
            "Manual",

        titulo,

        descripcion

    });

    cargarModuloLibroGuardia();

}

/* ==========================
   FILTROS LIBRO DE GUARDIA
========================== */

function filtrarLibroGuardia() {

    const texto = document
        .getElementById("buscar_guardia")
        .value
        .trim()
        .toUpperCase();

    const fecha = document
        .getElementById("filtro_fecha_guardia")
        .value;

    const grupos = document.querySelectorAll(
        "#timeline_guardia .grupo-fecha-guardia"
    );

    grupos.forEach(grupo => {

        const fechaGrupo = grupo.dataset.fecha;

        const coincideFecha =
            fecha === "" || fecha === fechaGrupo;

        let registrosVisibles = 0;

        const registros = grupo.querySelectorAll(
            ".registro-guardia"
        );

        registros.forEach(registro => {

            const coincideTexto = registro.innerText
                .toUpperCase()
                .includes(texto);

            const mostrar = coincideFecha && coincideTexto;

            registro.style.display = mostrar ? "" : "none";

            // Ocultar también el salto de línea asociado
            if (
                registro.nextElementSibling &&
                registro.nextElementSibling.tagName === "BR"
            ) {
                registro.nextElementSibling.style.display =
                    mostrar ? "" : "none";
            }

            if (mostrar) {
                registrosVisibles++;
            }

        });

        grupo.style.display =
            registrosVisibles > 0 ? "" : "none";

    });

}

/* ==========================
   LIMPIAR FILTROS
========================== */

function limpiarFiltrosLibroGuardia() {

    document.getElementById(
        "filtro_fecha_guardia"
    ).value = "";

    document.getElementById(
        "buscar_guardia"
    ).value = "";

    filtrarLibroGuardia();

}

/* ==========================
   DETALLE REGISTRO LIBRO GUARDIA
========================== */

function verDetalleRegistroGuardia(id) {

    const registro = libroGuardiaSP360.find(
        r => String(r.id) === String(id)
    );

    if (!registro) {
        alert("No se encontró el registro solicitado.");
        return;
    }

    const content = document.getElementById("content");

    if (!content) {
        return;
    }

    // Evitar que el contenido del registro
    // sea interpretado como HTML.
    const escaparHTML = valor => {

        return String(valor ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    };

    content.innerHTML = `

        <h2>
            📓 Detalle del Registro
        </h2>

        <div class="card">

            <h3>
                ${escaparHTML(registro.titulo || "Sin título")}
            </h3>

            <br>

            <strong>
                Identificador:
            </strong>

            ${escaparHTML(registro.id || "-")}

            <br><br>

            <strong>
                Fecha:
            </strong>

            ${escaparHTML(registro.fecha || "-")}

            <br><br>

            <strong>
                Hora:
            </strong>

            ${escaparHTML(registro.hora || "-")}

            <br><br>

            <strong>
                Módulo de origen:
            </strong>

            ${escaparHTML(registro.modulo || "Manual")}

            <br><br>

            <strong>
                Usuario:
            </strong>

            ${escaparHTML(registro.usuario || "Sistema")}

        </div>

        <br>

        <div class="card">

            <h3>
                📋 Descripción del Registro
            </h3>

            <br>

            <div style="
                white-space: pre-wrap;
                overflow-wrap: anywhere;
                line-height: 1.6;
            ">
                ${escaparHTML(registro.descripcion || "Sin descripción")}
            </div>

        </div>

        <br>

${registro.modulo === "Manual" ? `

    <button
        class="btn btn-warning"
        data-registro-id="${escaparHTML(registro.id)}"
        onclick="abrirEdicionRegistroGuardia(this.dataset.registroId)">

        ✏️ Editar registro

    </button>

` : ""}

${registro.modulo === "Manual" ? `

    <button
        class="btn btn-primary"
        data-registro-id="${escaparHTML(registro.id)}"
        onclick="verHistorialEdicionesGuardia(this.dataset.registroId)">

        📜 Historial de modificaciones

    </button>

` : ""}

        <button
            class="btn btn-primary"
            onclick="cargarModuloLibroGuardia()">

            ⬅ Volver al Libro de Guardia

        </button>

    `;

}

/* ==========================
   EDITAR REGISTRO MANUAL
========================== */

function abrirEdicionRegistroGuardia(id) {

    const registro = libroGuardiaSP360.find(
        r => String(r.id) === String(id)
    );

    if (!registro) {
        alert("No se encontró el registro.");
        return;
    }

    // No permitir edición de registros automáticos
    if (registro.modulo !== "Manual") {
        alert("Los registros automáticos no pueden editarse.");
        return;
    }

    const content = document.getElementById("content");

    if (!content) return;

    // Escapar contenido para evitar romper el HTML
    const escaparHTML = valor =>
        String(valor ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    content.innerHTML = `

        <h2>
            ✏️ Editar Registro Manual
        </h2>

        <div class="card">

            <h3>
                Información Original
            </h3>

            <p>
                <strong>Fecha:</strong>
                ${escaparHTML(registro.fecha || "-")}
            </p>

            <p>
                <strong>Hora:</strong>
                ${escaparHTML(registro.hora || "-")}
            </p>

            <p>
                <strong>Usuario:</strong>
                ${escaparHTML(registro.usuario || "Sistema")}
            </p>

        </div>

        <br>

        <div class="card">

            <h3>
                Modificar Información
            </h3>

            <label>
                Título
            </label>

            <br>

            <input
                id="editar_titulo_guardia"
                value="${escaparHTML(registro.titulo || "")}"
                style="width:100%;">

            <br><br>

            <label>
                Descripción
            </label>

            <br>

            <textarea
                id="editar_descripcion_guardia"
                style="
                    width:100%;
                    min-height:150px;
                ">${escaparHTML(registro.descripcion || "")}</textarea>

            <br><br>

            <label>
                Motivo de la modificación
            </label>

            <br>

            <textarea
                id="motivo_edicion_guardia"
                placeholder="Explique por qué se modifica este registro"
                style="
                    width:100%;
                    min-height:100px;
                "></textarea>

        </div>

        <br>

        <button
            class="btn btn-success"
            data-registro-id="${escaparHTML(registro.id)}"
            onclick="guardarEdicionRegistroGuardia(this.dataset.registroId)">

            ✅ Guardar modificación

        </button>

        <button
            class="btn btn-primary"
            data-registro-id="${escaparHTML(registro.id)}"
            onclick="verDetalleRegistroGuardia(this.dataset.registroId)">

            ⬅ Cancelar

        </button>

    `;

}

/* ==========================
   GUARDAR EDICION CON TRAZABILIDAD
========================== */

function guardarEdicionRegistroGuardia(id) {

    const registro = libroGuardiaSP360.find(
        r => String(r.id) === String(id)
    );

    if (!registro) {
        alert("No se encontró el registro.");
        return;
    }

    if (registro.modulo !== "Manual") {
        alert("No se pueden modificar registros automáticos.");
        return;
    }

    const tituloNuevo = document
        .getElementById("editar_titulo_guardia")
        .value.trim();

    const descripcionNueva = document
        .getElementById("editar_descripcion_guardia")
        .value.trim();

    const motivo = document
        .getElementById("motivo_edicion_guardia")
        .value.trim();

    if (!tituloNuevo || !descripcionNueva || !motivo) {

        alert("Complete todos los campos, incluido el motivo de modificación.");
        return;

    }

    if (
        tituloNuevo === (registro.titulo || "").trim() &&
        descripcionNueva === (registro.descripcion || "").trim()
    ) {
        alert("No se detectaron cambios en el registro.");
        return;
    }

    const ahora = new Date();

    const usuario = (
        typeof usuarioActivo !== "undefined" &&
        usuarioActivo &&
        usuarioActivo.nombre
    )
        ? usuarioActivo.nombre
        : "Sistema";

    // Compatibilidad con registros anteriores
    if (!Array.isArray(registro.historialEdiciones)) {
        registro.historialEdiciones = [];
    }

    const modificacion = {

        fecha: ahora.toLocaleDateString("es-AR"),
        hora: ahora.toLocaleTimeString("es-AR"),
        usuario,
        motivo,

        tituloAnterior: registro.titulo || "",
        descripcionAnterior: registro.descripcion || "",

        tituloNuevo,
        descripcionNueva

    };

    // Guardar la versión anterior antes de modificar
    registro.historialEdiciones.push(modificacion);

    // Actualizar únicamente los campos editables
    registro.titulo = tituloNuevo;
    registro.descripcion = descripcionNueva;

    registro.ultimaEdicion = {
        fecha: modificacion.fecha,
        hora: modificacion.hora,
        usuario
    };

    guardarLibroGuardia();

    alert("Registro actualizado. La modificación quedó registrada en el historial.");

    verDetalleRegistroGuardia(id);

}

/* ==========================
   HISTORIAL DE MODIFICACIONES
   LIBRO DE GUARDIA
========================== */

function verHistorialEdicionesGuardia(id) {

    const registro = libroGuardiaSP360.find(
        r => String(r.id) === String(id)
    );

    if (!registro) {
        alert("No se encontró el registro.");
        return;
    }

    if (registro.modulo !== "Manual") {
        alert("Este registro no permite modificaciones.");
        return;
    }

    const content = document.getElementById("content");

    if (!content) return;

    const escaparHTML = valor =>
        String(valor ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const historial = Array.isArray(registro.historialEdiciones)
        ? registro.historialEdiciones
        : [];

    let historialHTML = "";

    if (historial.length === 0) {

        historialHTML = `

            <div class="card">
                Este registro todavía no tiene modificaciones.
            </div>

        `;

    } else {

        historial
            .slice()
            .reverse()
            .forEach((edicion, indice) => {

                historialHTML += `

                    <div class="card">

                        <h3>
                            📝 Modificación ${
                                historial.length - indice
                            }
                        </h3>

                        <p>
                            <strong>Fecha:</strong>
                            ${escaparHTML(edicion.fecha)}
                        </p>

                        <p>
                            <strong>Hora:</strong>
                            ${escaparHTML(edicion.hora)}
                        </p>

                        <p>
                            <strong>Usuario:</strong>
                            ${escaparHTML(edicion.usuario)}
                        </p>

                        <p>
                            <strong>Motivo:</strong>
                            ${escaparHTML(edicion.motivo)}
                        </p>

                        <hr>

                        <h4>
                            📄 Información anterior
                        </h4>

                        <p>
                            <strong>Título:</strong>
                            ${escaparHTML(edicion.tituloAnterior)}
                        </p>

                        <p style="white-space:pre-wrap;">
                            <strong>Descripción:</strong><br>
                            ${escaparHTML(edicion.descripcionAnterior)}
                        </p>

                        <hr>

                        <h4>
                            ✅ Información modificada
                        </h4>

                        <p>
                            <strong>Título:</strong>
                            ${escaparHTML(edicion.tituloNuevo)}
                        </p>

                        <p style="white-space:pre-wrap;">
                            <strong>Descripción:</strong><br>
                            ${escaparHTML(edicion.descripcionNueva)}
                        </p>

                    </div>

                    <br>

                `;

            });

    }

    content.innerHTML = `

        <h2>
            📜 Historial de modificaciones
        </h2>

        <div class="card">

            <h3>
                ${escaparHTML(registro.titulo || "Sin título")}
            </h3>

            <p>
                <strong>Identificador:</strong>
                ${escaparHTML(registro.id)}
            </p>

            <p>
                <strong>Total de modificaciones:</strong>
                ${historial.length}
            </p>

        </div>

        <br>

        ${historialHTML}

        <button
            class="btn btn-primary"
            data-registro-id="${escaparHTML(registro.id)}"
            onclick="verDetalleRegistroGuardia(this.dataset.registroId)">

            ⬅ Volver al detalle

        </button>

    `;

}
