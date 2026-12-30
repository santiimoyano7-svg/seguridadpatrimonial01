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
