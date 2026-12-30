/* ==========================
   SP360 - PLANIFICADOR TURNOS
   BLOQUE 1
========================== */

/* ==========================
   SITIOS
========================== */

const sitiosPlanificador = {

    BAGLEY_TOTORAL: "Bagley Totoral",

    CARTOCOR_TOTORAL: "Cartocor Totoral",

    VITOPEL: "Vitopel"

};

/* ==========================
   CODIGOS DE TURNO
========================== */

const codigosTurnos = {

    MANANA: "1",

    TARDE: "2",

    NOCHE: "3",

    FRANCO: "F",

    VACACIONES: "V",

    DIA_VIGILADOR: "DV",

    CARTOCOR: "CAR",

    VITOPEL: "VIT",

    BAGLEY: "BAG"

};

/* ==========================
   HORARIOS
========================== */

const horariosPlanificador = {

    MANANA: {
        inicio: "06:00",
        fin: "14:00",
        horas: 8
    },

    TARDE: {
        inicio: "14:00",
        fin: "22:00",
        horas: 8
    },

    NOCHE: {
        inicio: "22:00",
        fin: "06:00",
        horas: 8
    },

    FEMENINO_MANANA: {
        inicio: "05:30",
        fin: "14:00",
        horas: 8.5
    },

    FEMENINO_TARDE: {
        inicio: "14:00",
        fin: "22:30",
        horas: 8.5
    },

    ESPECIAL_DIA: {
        inicio: "06:00",
        fin: "18:00",
        horas: 12
    },

    ESPECIAL_NOCHE: {
        inicio: "18:00",
        fin: "06:00",
        horas: 12
    }

};

/* ==========================
   PERSONAL
========================== */

const personalPlanificador = [

    {
        id: "BAG001",
        nombre: "Daniel Ranzi",
        empresa: "Bagley",
        sitioBase: "Bagley Totoral",
        regimen: "6x2",
        horasMensuales: null
    },

    {
        id: "BAG002",
        nombre: "Julio Medrano",
        empresa: "Bagley",
        sitioBase: "Bagley Totoral",
        regimen: "6x2",
        horasMensuales: null
    },

    {
        id: "BAG003",
        nombre: "Edgar Molina",
        empresa: "Bagley",
        sitioBase: "Bagley Totoral",
        regimen: "6x2",
        horasMensuales: null
    },

    {
        id: "BAG004",
        nombre: "Daniel Correa",
        empresa: "Bagley",
        sitioBase: "Bagley Totoral",
        regimen: "6x2",
        horasMensuales: null
    },

    {
        id: "SEG001",
        nombre: "Gabriel Diaz",
        empresa: "Segrup",
        sitioBase: "Bagley Totoral",
        regimen: "7x1",
        horasMensuales: 208
    },

    {
        id: "SEG002",
        nombre: "Esteban Muñoz",
        empresa: "Segrup",
        sitioBase: "Bagley Totoral",
        regimen: "7x1",
        horasMensuales: 208
    },

    {
        id: "SEG003",
        nombre: "Juana Quinteros",
        empresa: "Segrup",
        sitioBase: "Bagley Totoral",
        regimen: "7x1",
        horasMensuales: 208
    },

    {
        id: "SEG004",
        nombre: "Brenda Medina",
        empresa: "Segrup",
        sitioBase: "Bagley Totoral",
        regimen: "7x1",
        horasMensuales: 208
    },

    {
        id: "SEG005",
        nombre: "Maximiliano Pedraza",
        empresa: "Segrup",
        sitioBase: "Bagley Totoral",
        regimen: "7x1",
        horasMensuales: 208
    },

    {
        id: "SEG006",
        nombre: "Ezequiel Roman Quinteros",
        empresa: "Segrup",
        sitioBase: "Bagley Totoral",
        regimen: "7x1",
        horasMensuales: 208
    },

    {
        id: "SEG007",
        nombre: "Maria Jose Figueroa",
        empresa: "Segrup",
        sitioBase: "Bagley Totoral",
        regimen: "7x1",
        horasMensuales: 208
    }

];

/* ==========================
   REGLAS DE COBERTURA
========================== */

const coberturaPlanificador = {

    "Bagley Totoral": {

        manana: 3,

        tarde: 2,

        noche: 2

    },

    "Cartocor Totoral": {

        manana: null,

        tarde: null,

        noche: null

    }

};

/* ==========================
   REGLAS DE TRABAJO
========================== */

const reglasPlanificador = {

    bagley: {

        diasTrabajo: 6,

        diasFranco: 2,

        horasTurno: 8,

        rotacion: [
            "MANANA",
            "NOCHE",
            "TARDE"
        ]

    },

    segrup: {

        diasTrabajoHabitual: 7,

        diasTrabajoMaximo: 9,

        diasFrancoHabitual: 1,

        descansoMinimoHoras: 12,

        horasMensuales: 208,

        horasFebreroMinimas: 192,

        horasFebreroMaximas: 200,

        permiteTurnos12Horas: true

    }

};

/* ==========================
   BASE DE PLANIFICACIONES
========================== */

let planificacionesSP360 = JSON.parse(
    localStorage.getItem(
        "sp360_planificaciones"
    )
) || [];

/* ==========================
   GUARDAR PLANIFICACIONES
========================== */

function guardarPlanificacionesSP360() {

    localStorage.setItem(
        "sp360_planificaciones",
        JSON.stringify(
            planificacionesSP360
        )
    );

}

/* ==========================
   OBTENER PERSONAL POR SITIO
========================== */

function obtenerPersonalPlanificador(sitio) {

    return personalPlanificador.filter(
        persona =>
            persona.sitioBase === sitio
    );

}

/* ==========================
   OBTENER HORARIO
========================== */

function obtenerHorarioPlanificador(tipo) {

    return horariosPlanificador[tipo] || null;

}

/* ==========================
   BLOQUE 2
   VACACIONES Y FRANCOS
========================== */

/* ==========================
   VACACIONES PROGRAMADAS
========================== */

const vacacionesProgramadasSP*60 = *

    {
        personaId: "BAG001",
        inicio: "2027-01-04",
        fin: "2027-01-31"
    },

    {
        personaId: "BAG004",
        inicio: "2026-12-07",
        fin: "2027-01-10"
    },

    {
        personaId: "BAG003",
        inicio: "2027-02-07",
        fin: "2027-03-13"
    },

    {
        personaId: "BAG002",
        inicio: "2027-03-15",
        fin: "2027-04-12"
    },

    {
        personaId: "SEG003",
        inicio: "2027-01-01",
        fin: "2027-01-14"
    },

    {
        personaId: "SEG003",
        inicio: "2027-09-01",
        fin: "2027-09-14"
    },

    {
        personaId: "SEG004",
        inicio: "2027-02-15",
        fin: "2027-02-21"
    },

    {
        personaId: "SEG004",
        inicio: "2027-06-01",
        fin: "2027-06-07"
    },

    {
        personaId: "SEG001",
        inicio: "2027-01-22",
        fin: "2027-01-28"
    },

    {
        personaId: "SEG001",
        inicio: "2027-06-08",
        fin: "2027-06-21"
    },

    {
        personaId: "SEG002",
        inicio: "2026-12-01",
        fin: "2026-12-07"
    },

    {
        personaId: "SEG002",
        inicio: "2027-02-01",
        fin: "2027-02-14"
    },

    {
        personaId: "SEG002",
        inicio: "2027-04-15",
        fin: "2027-04-21"
    },

    {
        personaId: "SEG005",
        inicio: "2027-08-08",
        fin: "2027-08-21"
    },

    {
        personaId: "SEG005",
        inicio: "2027-10-01",
        fin: "2027-10-07"
    }

];

/* ==========================
   COMPROBAR VACACIONES
========================== */

function estaDeVacacionesSP360(
    personaId,
    fecha
) {

    return vacacionesProgramadasSP360.some(
        vacaciones => {

            return (
                vacaciones.personaId === personaId &&
                fecha >= vacaciones.inicio &&
                fecha <= vacaciones.fin
            );

        }
    );

}

/* ==========================
   LICENCIAS ESPECIALES
========================== */

let licenciasEspecialesSP360 = JSON.parse(
    localStorage.getItem(
        "sp360_licencias_especiales"
    )
) || [];

/* ==========================
   GUARDAR LICENCIAS
========================== */

function guardarLicenciasEspecialesSP360() {

    localStorage.setItem(
        "sp360_licencias_especiales",
        JSON.stringify(
            licenciasEspecialesSP360
        )
    );

}

/* ==========================
   REGISTRAR LICENCIA
========================== */

function registrarLicenciaEspecialSP360({
    personaId,
    fecha,
    codigo,
    motivo
}) {

    if (!["DV", "V"].includes(codigo)) {
        alert("Código de licencia no válido.");
        return;
    }

    licenciasEspecialesSP360.push({

        id: Date.now(),

        personaId,
        fecha,
        codigo,
        motivo: motivo || "",

        creadoEn: new Date().toISOString()

    });

    guardarLicenciasEspecialesSP360();

}

/* ==========================
   COMPROBAR LICENCIA
========================== */

function tieneLicenciaEspecialSP360(
    personaId,
    fecha
) {

    return licenciasEspecialesSP360.some(
        licencia => {

            return (
                licencia.personaId === personaId &&
                licencia.fecha === fecha
            );

        }
    );

}

/* ==========================
   FRANCO PERSONAL BAGLEY
   REGIMEN 6x2
========================== */

function calcularFrancoBagleySP360(
    fecha,
    fechaInicioCiclo
) {

    const inicio = new Date(
        fechaInicioCiclo + "T12:00:00"
    );

    const actual = new Date(
        fecha + "T12:00:00"
    );

    const diferenciaDias = Math.floor(
        (actual - inicio) /
        (1000 * 60 * 60 * 24)
    );

    const posicionCiclo =
        ((diferenciaDias % 8) + 8) % 8;

    return posicionCiclo >= 6;

}

/* ==========================
   FRANCO PERSONAL SEGRUP
   REGIMEN 7x1
========================== */

function calcularFrancoSegrupSP360(
    fecha,
    fechaInicioCiclo
) {

    const inicio = new Date(
        fechaInicioCiclo + "T12:00:00"
    );

    const actual = new Date(
        fecha + "T12:00:00"
    );

    const diferenciaDias = Math.floor(
        (actual - inicio) /
        (1000 * 60 * 60 * 24)
    );

    const posicionCiclo =
        ((diferenciaDias % 8) + 8) % 8;

    return posicionCiclo === 7;

}

/* ==========================
   COMPROBAR DISPONIBILIDAD
========================== */

function estaDisponiblePlanific*dorSP360(
    personaId,
    fecha*) {

    if (
        estaDeVacaci*nesSP360(
            personaId,
 *          fecha
        )
    ) {
*       return false;
    }

    if*(
        tieneLicenciaEspecialSP360(
            personaId,
            fecha
        )
    ) {
        return false;
    }

    return true;

}
