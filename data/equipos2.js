
/* ============================================
   ELECTRODATA - BASE DE DATOS DE EQUIPOS
   Registros ilustrativos para pruebas
============================================ */

const equipos = [

    // ========================================
    // ELECTRÓNICA
    // ========================================

    {
        id: 1,
        codigo: "ELEC-001",
        nombre: "Resistencia eléctrica",
        categoria: "Electrónica",
        tipo: "Componentes pasivos",
        marca: "Yageo",
        modelo: "CFR-25",
        fabricante: "Yageo",
        voltaje: "250 V",
        corriente: "Según aplicación",
        potencia: "0.25 W",
        frecuencia: "No aplica",
        descripcion: "Resistencia utilizada para limitar la corriente eléctrica.",
        aplicacion: "Circuitos electrónicos"
    },

    {
        id: 2,
        codigo: "ELEC-002",
        nombre: "Condensador cerámico",
        categoria: "Electrónica",
        tipo: "Componentes pasivos",
        marca: "Murata",
        modelo: "GRM",
        fabricante: "Murata",
        voltaje: "50 V",
        corriente: "Según aplicación",
        potencia: "No aplica",
        frecuencia: "Variable",
        descripcion: "Componente electrónico utilizado para almacenar carga eléctrica.",
        aplicacion: "Filtros y circuitos electrónicos"
    },

    {
        id: 3,
        codigo: "ELEC-003",
        nombre: "Diodo rectificador",
        categoria: "Electrónica",
        tipo: "Semiconductores",
        marca: "Vishay",
        modelo: "1N4007",
        fabricante: "Vishay",
        voltaje: "1000 V máximo inverso",
        corriente: "1 A",
        potencia: "Según condiciones de operación",
        frecuencia: "50/60 Hz",
        descripcion: "Diodo semiconductor utilizado en circuitos rectificadores.",
        aplicacion: "Fuentes de alimentación"
    },

    {
        id: 4,
        codigo: "ELEC-004",
        nombre: "Transistor NPN",
        categoria: "Electrónica",
        tipo: "Semiconductores",
        marca: "ON Semiconductor",
        modelo: "BC547",
        fabricante: "ON Semiconductor",
        voltaje: "45 V máximo colector-emisor",
        corriente: "100 mA máximo",
        potencia: "500 mW máximo",
        frecuencia: "Según configuración",
        descripcion: "Transistor bipolar utilizado para amplificación y conmutación.",
        aplicacion: "Circuitos de control"
    },

    {
        id: 5,
        codigo: "ELEC-005",
        nombre: "Circuito integrado temporizador",
        categoria: "Electrónica",
        tipo: "Circuitos integrados",
        marca: "Texas Instruments",
        modelo: "NE555",
        fabricante: "Texas Instruments",
        voltaje: "4.5 - 16 V",
        corriente: "Según configuración",
        potencia: "Según condiciones de operación",
        frecuencia: "Hasta aproximadamente 500 kHz",
        descripcion: "Circuito integrado utilizado para generar retardos y señales temporizadas.",
        aplicacion: "Temporizadores y osciladores"
    },

    {
        id: 6,
        codigo: "ELEC-006",
        nombre: "Microcontrolador",
        categoria: "Electrónica",
        tipo: "Microcontroladores",
        marca: "Microchip",
        modelo: "ATmega328P",
        fabricante: "Microchip Technology",
        voltaje: "1.8 - 5.5 V",
        corriente: "Depende de la operación",
        potencia: "Depende del consumo",
        frecuencia: "Hasta 20 MHz",
        descripcion: "Microcontrolador de 8 bits para sistemas embebidos.",
        aplicacion: "Automatización y robótica"
    },

    {
        id: 7,
        codigo: "ELEC-007",
        nombre: "Sensor de temperatura",
        categoria: "Electrónica",
        tipo: "Sensores",
        marca: "Analog Devices",
        modelo: "LM35",
        fabricante: "Texas Instruments",
        voltaje: "4 - 30 V",
        corriente: "Bajo consumo",
        potencia: "Bajo consumo",
        frecuencia: "Salida analógica",
        descripcion: "Sensor analógico de temperatura con salida proporcional.",
        aplicacion: "Medición y monitoreo térmico"
    },

    {
        id: 8,
        codigo: "ELEC-008",
        nombre: "Amplificador operacional",
        categoria: "Electrónica",
        tipo: "Circuitos integrados",
        marca: "Texas Instruments",
        modelo: "LM741",
        fabricante: "Texas Instruments",
        voltaje: "Alimentación dual",
        corriente: "Según configuración",
        potencia: "Según condiciones de operación",
        frecuencia: "Según configuración",
        descripcion: "Amplificador operacional para procesamiento de señales.",
        aplicacion: "Instrumentación electrónica"
    },

    {
        id: 9,
        codigo: "ELEC-009",
        nombre: "Sensor ultrasónico",
        categoria: "Electrónica",
        tipo: "Sensores",
        marca: "Generic",
        modelo: "HC-SR04",
        fabricante: "Diversos fabricantes",
        voltaje: "5 V",
        corriente: "Aproximadamente 15 mA",
        potencia: "Bajo consumo",
        frecuencia: "40 kHz",
        descripcion: "Sensor que utiliza ultrasonido para medir distancias.",
        aplicacion: "Robótica y sistemas de proximidad"
    },

    {
        id: 10,
        codigo: "ELEC-010",
        nombre: "Módulo Bluetooth",
        categoria: "Electrónica",
        tipo: "Módulos de comunicación",
        marca: "HC",
        modelo: "HC-05",
        fabricante: "Diversos fabricantes",
        voltaje: "3.3 V lógica",
        corriente: "Según transmisión",
        potencia: "Bajo consumo",
        frecuencia: "2.4 GHz",
        descripcion: "Módulo de comunicación inalámbrica Bluetooth.",
        aplicacion: "Control inalámbrico"
    },

    // ========================================
    // ELÉCTRICA
    // ========================================

    {
        id: 11,
        codigo: "ELTR-001",
        nombre: "Motor eléctrico trifásico",
        categoria: "Eléctrica",
        tipo: "Motores",
        marca: "Siemens",
        modelo: "1LE1001",
        fabricante: "Siemens",
        voltaje: "380 V",
        corriente: "Según potencia",
        potencia: "3 HP",
        frecuencia: "50 Hz",
        descripcion: "Motor de inducción trifásico para aplicaciones industriales.",
        aplicacion: "Bombas y maquinaria"
    },

    {
        id: 12,
        codigo: "ELTR-002",
        nombre: "Transformador monofásico",
        categoria: "Eléctrica",
        tipo: "Transformadores",
        marca: "Schneider Electric",
        modelo: "ABT7",
        fabricante: "Schneider Electric",
        voltaje: "220/24 V",
        corriente: "Según potencia",
        potencia: "100 VA",
        frecuencia: "50/60 Hz",
        descripcion: "Transformador para adaptación de niveles de tensión.",
        aplicacion: "Circuitos de control"
    },

    {
        id: 13,
        codigo: "ELTR-003",
        nombre: "Interruptor termomagnético",
        categoria: "Eléctrica",
        tipo: "Protecciones eléctricas",
        marca: "Schneider Electric",
        modelo: "Acti9",
        fabricante: "Schneider Electric",
        voltaje: "230/400 V",
        corriente: "16 A",
        potencia: "No aplica",
        frecuencia: "50/60 Hz",
        descripcion: "Dispositivo de protección contra sobrecargas y cortocircuitos.",
        aplicacion: "Instalaciones eléctricas"
    },

    {
        id: 14,
        codigo: "ELTR-004",
        nombre: "Contactor eléctrico",
        categoria: "Eléctrica",
        tipo: "Control eléctrico",
        marca: "Siemens",
        modelo: "3RT",
        fabricante: "Siemens",
        voltaje: "Según versión",
        corriente: "Según modelo",
        potencia: "Según aplicación",
        frecuencia: "50/60 Hz",
        descripcion: "Dispositivo electromecánico para maniobra de circuitos eléctricos.",
        aplicacion: "Control de motores"
    },

    {
        id: 15,
        codigo: "ELTR-005",
        nombre: "Relé térmico",
        categoria: "Eléctrica",
        tipo: "Protecciones eléctricas",
        marca: "Schneider Electric",
        modelo: "LRD",
        fabricante: "Schneider Electric",
        voltaje: "Según modelo",
        corriente: "Rango ajustable",
        potencia: "No aplica",
        frecuencia: "50/60 Hz",
        descripcion: "Dispositivo de protección de motores contra sobrecargas.",
        aplicacion: "Tableros eléctricos"
    },

    {
        id: 16,
        codigo: "ELTR-006",
        nombre: "Variador de frecuencia",
        categoria: "Eléctrica",
        tipo: "Control de motores",
        marca: "ABB",
        modelo: "ACS355",
        fabricante: "ABB",
        voltaje: "Según versión",
        corriente: "Según potencia",
        potencia: "Según modelo",
        frecuencia: "Salida variable",
        descripcion: "Equipo electrónico para controlar la velocidad de motores eléctricos.",
        aplicacion: "Automatización industrial"
    },

    {
        id: 17,
        codigo: "ELTR-007",
        nombre: "Transformador trifásico",
        categoria: "Eléctrica",
        tipo: "Transformadores",
        marca: "ABB",
        modelo: "Distribución",
        fabricante: "ABB",
        voltaje: "Según diseño",
        corriente: "Según potencia",
        potencia: "Según modelo",
        frecuencia: "50 Hz",
        descripcion: "Transformador para distribución y adaptación de energía eléctrica.",
        aplicacion: "Sistemas de distribución"
    },

    {
        id: 18,
        codigo: "ELTR-008",
        nombre: "Medidor de energía",
        categoria: "Eléctrica",
        tipo: "Medición eléctrica",
        marca: "Schneider Electric",
        modelo: "PowerLogic",
        fabricante: "Schneider Electric",
        voltaje: "Según versión",
        corriente: "Según versión",
        potencia: "Medición",
        frecuencia: "50/60 Hz",
        descripcion: "Instrumento para medición de parámetros y consumo eléctrico.",
        aplicacion: "Monitoreo energético"
    },

    {
        id: 19,
        codigo: "ELTR-009",
        nombre: "Interruptor diferencial",
        categoria: "Eléctrica",
        tipo: "Protecciones eléctricas",
        marca: "ABB",
        modelo: "F200",
        fabricante: "ABB",
        voltaje: "230/400 V",
        corriente: "Según modelo",
        potencia: "No aplica",
        frecuencia: "50/60 Hz",
        descripcion: "Dispositivo de protección ante corrientes diferenciales.",
        aplicacion: "Protección de instalaciones"
    },

    {
        id: 20,
        codigo: "ELTR-010",
        nombre: "Fuente de alimentación",
        categoria: "Eléctrica",
        tipo: "Fuentes de alimentación",
        marca: "Mean Well",
        modelo: "LRS-100",
        fabricante: "Mean Well",
        voltaje: "Entrada 220 V AC",
        corriente: "Según modelo",
        potencia: "100 W",
        frecuencia: "50/60 Hz",
        descripcion: "Fuente conmutada para conversión de energía eléctrica.",
        aplicacion: "Alimentación de sistemas electrónicos"
    },

    // ========================================
    // INDUSTRIAL
    // ========================================

    {
        id: 21,
        codigo: "IND-001",
        nombre: "Controlador lógico programable",
        categoria: "Industrial",
        tipo: "Automatización",
        marca: "Siemens",
        modelo: "S7-1200",
        fabricante: "Siemens",
        voltaje: "24 V DC",
        corriente: "Según configuración",
        potencia: "Según modelo",
        frecuencia: "No aplica",
        descripcion: "Controlador programable para automatización de procesos.",
        aplicacion: "Control industrial"
    },

    {
        id: 22,
        codigo: "IND-002",
        nombre: "Pantalla HMI",
        categoria: "Industrial",
        tipo: "Interfaz de operador",
        marca: "Siemens",
        modelo: "KTP700",
        fabricante: "Siemens",
        voltaje: "24 V DC",
        corriente: "Según versión",
        potencia: "Según modelo",
        frecuencia: "No aplica",
        descripcion: "Interfaz gráfica para supervisión y operación de procesos.",
        aplicacion: "Sistemas SCADA y PLC"
    },

    {
        id: 23,
        codigo: "IND-003",
        nombre: "Sensor inductivo",
        categoria: "Industrial",
        tipo: "Sensores industriales",
        marca: "Omron",
        modelo: "E2E",
        fabricante: "Omron",
        voltaje: "Según versión",
        corriente: "Según modelo",
        potencia: "Bajo consumo",
        frecuencia: "Según modelo",
        descripcion: "Sensor de proximidad para detección de objetos metálicos.",
        aplicacion: "Automatización industrial"
    },

    {
        id: 24,
        codigo: "IND-004",
        nombre: "Sensor fotoeléctrico",
        categoria: "Industrial",
        tipo: "Sensores industriales",
        marca: "SICK",
        modelo: "W4",
        fabricante: "SICK",
        voltaje: "Según versión",
        corriente: "Según modelo",
        potencia: "Bajo consumo",
        frecuencia: "Según modelo",
        descripcion: "Sensor que detecta objetos mediante luz.",
        aplicacion: "Líneas de producción"
    },

    {
        id: 25,
        codigo: "IND-005",
        nombre: "Relé programable",
        categoria: "Industrial",
        tipo: "Automatización",
        marca: "Schneider Electric",
        modelo: "Zelio Logic",
        fabricante: "Schneider Electric",
        voltaje: "Según versión",
        corriente: "Según modelo",
        potencia: "Según modelo",
        frecuencia: "No aplica",
        descripcion: "Dispositivo programable para automatización de pequeñas máquinas.",
        aplicacion: "Control de procesos"
    },

    {
        id: 26,
        codigo: "IND-006",
        nombre: "Variador industrial",
        categoria: "Industrial",
        tipo: "Control de motores",
        marca: "Danfoss",
        modelo: "VLT Micro Drive",
        fabricante: "Danfoss",
        voltaje: "Según versión",
        corriente: "Según modelo",
        potencia: "Según modelo",
        frecuencia: "Salida variable",
        descripcion: "Equipo para regulación de velocidad de motores.",
        aplicacion: "Procesos industriales"
    },

    {
        id: 27,
        codigo: "IND-007",
        nombre: "Transmisor de presión",
        categoria: "Industrial",
        tipo: "Instrumentación",
        marca: "WIKA",
        modelo: "A-10",
        fabricante: "WIKA",
        voltaje: "Según versión",
        corriente: "4-20 mA",
        potencia: "Bajo consumo",
        frecuencia: "No aplica",
        descripcion: "Instrumento para medir y transmitir presión.",
        aplicacion: "Procesos industriales"
    },

    {
        id: 28,
        codigo: "IND-008",
        nombre: "Válvula solenoide",
        categoria: "Industrial",
        tipo: "Neumática e hidráulica",
        marca: "SMC",
        modelo: "SY",
        fabricante: "SMC",
        voltaje: "Según bobina",
        corriente: "Según versión",
        potencia: "Según modelo",
        frecuencia: "50/60 Hz o DC",
        descripcion: "Válvula accionada eléctricamente para controlar fluidos.",
        aplicacion: "Automatización neumática"
    },

    {
        id: 29,
        codigo: "IND-009",
        nombre: "Encoder rotativo",
        categoria: "Industrial",
        tipo: "Instrumentación",
        marca: "Omron",
        modelo: "E6B2",
        fabricante: "Omron",
        voltaje: "5-24 V DC",
        corriente: "Según versión",
        potencia: "Bajo consumo",
        frecuencia: "Según modelo",
        descripcion: "Sensor que permite medir posición y velocidad angular.",
        aplicacion: "Control de movimiento"
    },

    {
        id: 30,
        codigo: "IND-010",
        nombre: "Fuente industrial",
        categoria: "Industrial",
        tipo: "Fuentes de alimentación",
        marca: "Mean Well",
        modelo: "HDR",
        fabricante: "Mean Well",
        voltaje: "Entrada AC",
        corriente: "Según modelo",
        potencia: "Según versión",
        frecuencia: "50/60 Hz",
        descripcion: "Fuente de alimentación para montaje en riel DIN.",
        aplicacion: "Tableros de automatización"
    }

];

// Exportar los datos para utilizarlos desde otros archivos.
window.equipos = equipos;
