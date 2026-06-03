/* ==========================================================================
   MATCHFIN ARCHITECTURE BOARD - JAVASCRIPT SIMULATOR
   ========================================================================== */

// 1. Estructura de Datos de Relaciones y Contenidos Técnicos de la Landing Page
const relationsData = {
    // ---- PLANOS DE MERCADO ----
    "plano-a": {
        title: "Plano A — Negocio Actual Institucional",
        description: "Infraestructura SaaS estable que opera el core financiero regulado para la digitalización de procesos de onboarding, análisis crediticio y cumplimiento normativo en bancos y fondos.",
        bullets: [
            "<strong>Módulos Core:</strong> Onboarding regulatorio, compliance, credit management, order routing y monitoreo continuo.",
            "<strong>Compradores:</strong> Compliance, Legales, COO, Directorio y Mesa de operaciones.",
            "<strong>Ecosistema Activo:</strong> ALyCs, SGRs, Bancos, Fondos y Agentes de mercado."
        ],
        techDetails: {
            "Modelo Comercial": "SaaS institucional estructurado mediante contratos anuales estables.",
            "Drivers Principales": "Cumplimiento normativo de BCRA/CNV y mitigación de riesgo crediticio institucional."
        },
        relations: {
            capas: ["capa-1", "capa-2", "capa-4", "capa-6"],
            steps: ["step-1", "step-2", "step-3", "step-5", "step-6", "step-8"],
            mon: ["mon-1", "mon-4"]
        }
    },
    "plano-b": {
        title: "Plano B — Expansión On-Demand Empresas",
        description: "Expansión del motor de infraestructura tecnológica hacia empresas no financieras para la gestión y mitigación del riesgo en su cadena de valor comercial (proveedores y clientes).",
        bullets: [
            "<strong>Problemas que Resuelve:</strong> Análisis de terceros, monitoreo de proveedores, riesgo de impago de clientes y continuidad operativa.",
            "<strong>Compradores:</strong> CFO operativo, Créditos y cobranzas, Supply chain, Procurement y Proveedores.",
            "<strong>Acceso del Cliente:</strong> Adquisición digital self-service, packs prepago de consumo y tenant privado permanente."
        ],
        techDetails: {
            "Modelo Comercial": "Packs prepago on-demand flexibles y cobro por uso de tenant.",
            "Drivers Principales": "Reducción de incobrabilidad comercial y control preventivo de proveedores."
        },
        relations: {
            capas: ["capa-1", "capa-2", "capa-3", "capa-5", "capa-6"],
            steps: ["step-1", "step-2", "step-3", "step-4", "step-5", "step-7", "step-8"],
            mon: ["mon-2", "mon-3", "mon-5"]
        }
    },

    // ---- CAPAS DE ARQUITECTURA (APLICAN A AMBOS PLANOS) ----
    "capa-1": {
        title: "CAPA 1 — Datos (Ingesta Multifuente)",
        description: "Ingesta, estandarización y normalización de registros oficiales y alternativos en un único legajo digital estructurado y auditable.",
        bullets: [
            "<strong>Fuentes Conectadas:</strong> NOSIS, BCRA, AFIP, MAV, BYMA, balances digitalizados, APIs privadas, noticias y registros públicos.",
            "<strong>Estandarización:</strong> Mapeo y normalización de nomenclaturas heterogéneas y control de duplicados.",
            "<strong>Nivel Comercial:</strong> Habilitada en los modelos SaaS Institucional (Mon-1) y On-Demand (Mon-2)."
        ],
        techDetails: {
            "Latencia": "Consultas federadas en tiempo real combinadas con almacenamiento en caché optimizado.",
            "Gobernanza": "Control de procedencia inmutable de todas las fuentes de datos del CUIT consultado."
        },
        relations: {
            planos: ["plano-a", "plano-b"],
            steps: ["step-1", "step-2", "step-3"],
            mon: ["mon-1", "mon-2"]
        }
    },
    "capa-2": {
        title: "CAPA 2 — Legibilidad (Comprensión Financiera)",
        description: "Transformación de datos crudos en variables estructuradas y scores contextuales de salud financiera aplicables a ambos planos de negocio.",
        bullets: [
            "<strong>Componentes Clave:</strong> Ψ (Psi) Health Layer, score contextual, covenant vivo, radar y anomalías.",
            "<strong>Covenant Vivo:</strong> Límites y alertas de crédito paramétricos que se actualizan automáticamente ante cambios de balances.",
            "<strong>Métrica Estrella:</strong> Score Ψ de Salud que evalúa de forma holística la solvencia empresarial."
        ],
        techDetails: {
            "Métricas": "Ratios contables clásicos de liquidez, solvencia y apalancamiento combinados con alertas de AFIP.",
            "Propósito": "Evita la revisión manual de balances estructurando la legibilidad del CUIT de forma comprensible."
        },
        relations: {
            planos: ["plano-a", "plano-b"],
            steps: ["step-5"],
            mon: ["mon-1", "mon-2"]
        }
    },
    "capa-3": {
        title: "CAPA 3 — Observabilidad (Monitoreo Continuo)",
        description: "Supervisión ininterrumpida y en tiempo real del comportamiento de un tercero, reemplazando la foto estática de riesgo por un monitoreo vivo.",
        bullets: [
            "<strong>Componentes Clave:</strong> Monitoreo continuo de variables, alertas de covenants y desvíos, seguimiento y backup histórico de eventos.",
            "<strong>Casos de Uso:</strong> Alerta inmediata ante moras con la AFIP, embargos judiciales o caída en calificación del BCRA.",
            "<strong>Modelo de Cobro:</strong> Se activa a partir de la suscripción de Alertas Activas (Mon-3)."
        ],
        techDetails: {
            "Monitoreo": "Consultas programadas recurrentes sobre el dataset del CUIT bajo observabilidad.",
            "Eficiencia": "Despacho automatizado de alertas vía webhooks o notificaciones en plataforma."
        },
        relations: {
            planos: ["plano-b"],
            steps: ["step-8"],
            mon: ["mon-2", "mon-3"]
        }
    },
    "capa-4": {
        title: "CAPA 4 — Predicción (Anticipación)",
        description: "Modelado probabilístico para proyectar la resiliencia y el comportamiento futuro del flujo de caja del CUIT bajo escenarios de estrés.",
        bullets: [
            "<strong>Modelos Utilizados:</strong> Simulación Monte Carlo, breach probability (probabilidad de impago), stress testing de plazos de pago y análisis de drift.",
            "<strong>Proyección de Escenarios:</strong> Simulación de resiliencia financiera si el plazo de cobro promedio aumenta.",
            "<strong>Modelo de Cobro:</strong> Desbloqueado en el Predictive Add-on corporativo (Mon-3 y Mon-4)."
        ],
        techDetails: {
            "Proyección": "Modelos predictivos a 12 meses alimentados dinámicamente por la observabilidad del CUIT.",
            "Output": "Probabilidad estimada de ruptura de covenants e índice de resiliencia."
        },
        relations: {
            planos: ["plano-a"],
            steps: ["step-6"],
            mon: ["mon-3", "mon-4"]
        }
    },
    "capa-5": {
        title: "CAPA 5 — IA Cognitiva (Inteligencia Aumentada)",
        description: "NLP, copiloto, explicabilidad e investigación aplicada sobre el ecosistema financiero.",
        bullets: [
            "<strong>Assistant:</strong> Copiloto interno que consulta el modelo del tenant: fuentes, CUIT, hallazgos, riesgo.",
            "<strong>Co-Assistant:</strong> Puente API hacia IA externa. Lo que se consulta y genera se reincorpora al conocimiento del tenant. MatchFin controla qué sale; el cliente gobierna el destino.",
            "<strong>🛡️ Blindaje:</strong> El Co-Assistant comparte lo que el modelo sabe, nunca cómo lo sabe. Comparte el recorte de la consulta, nunca el tenant entero.",
            "<strong>Capas de Control:</strong> Cuatro capas aplicadas: mínimo contexto necesario, salida derivada por defecto, aislamiento por tenant, y trazabilidad de cada intercambio. El compliance se aplica sobre cada salida, no se delega.",
            "<strong>Gobernanza Externa:</strong> La conexión con la IA externa es elección del cliente, que asume la relación con ese tercero. MatchFin blinda lo que controla: qué sale, en qué forma y con qué registro."
        ],
        techDetails: {
            "Control de Salida": "MatchFin controla qué sale del tenant; el cliente gobierna el destino final.",
            "Trazabilidad": "Cada intercambio con la IA externa queda registrado de manera inmutable."
        },
        relations: {
            planos: ["plano-b"],
            steps: ["step-4", "step-7"],
            mon: ["mon-3", "mon-5"]
        }
    },
    "capa-6": {
        title: "CAPA 6 — Decisión y Trazabilidad (Acción)",
        description: "Módulo para la parametrización de políticas corporativas, emisión de recomendaciones de acción y resguardo de la trazabilidad del proceso.",
        bullets: [
            "<strong>Gobernanza:</strong> Políticas de riesgo parametrizables, gestión auditable de overrides (excepciones justificadas) e informes para comités de crédito.",
            "<strong>Legajo de Riesgo Reutilizable:</strong> Perfil de riesgo verificado y firmado digitalmente que se almacena para su uso posterior en el ecosistema.",
            "<strong>Modelo de Cobro:</strong> Exclusivo del modelo de Infraestructura Transaccional (Mon-6)."
        ],
        techDetails: {
            "Trazabilidad": "Log de auditoría inmutable que justifica cada decisión conforme a los datos de entrada vigentes.",
            "Interoperabilidad": "Permite compartir el legajo verificado entre empresas y bancos para originación crediticia instantánea."
        },
        relations: {
            planos: ["plano-a", "plano-b"],
            steps: ["step-8"],
            mon: ["mon-1", "mon-2", "mon-4", "mon-6"]
        }
    },

    // ---- MONETIZACIÓN (EMPAQUETAMIENTOS & FEATURES ADICIONALES) ----
    "mon-1": {
        title: "1. SaaS Institucional (Plano A)",
        description: "Modelo comercial para el Plano A (Bancos, ALyCs, SGRs) basado en suscripción anual y cobro por setup e integración.",
        bullets: [
            "<strong>Capas que Empaqueta:</strong> Habilita la <strong>Capa 1 (Datos)</strong> y <strong>Capa 2 (Legibilidad)</strong> de salud financiera, junto a la <strong>Capa 6 (Decisión)</strong> para la parametrización de workflows institucionales.",
            "<strong>Workflow Asistido:</strong> Controla el onboarding regulatorio, compliance y log inmutable de auditoría (Pasos 1, 2, 5 y 8)."
        ],
        techDetails: {
            "Público Objetivo": "Bancos tradicionales, ALyCs medianas/grandes, SGRs.",
            "Modelo de Cobro": "Contrato corporativo anual estable + cargo de onboarding por única vez."
        },
        relations: { planos: ["plano-a"], capas: ["capa-1", "capa-2", "capa-6"], steps: ["step-1", "step-2", "step-5", "step-8"] }
    },
    "mon-2": {
        title: "2. On-Demand Empresas (Plano B)",
        description: "Modelo comercial autogestionado para el Plano B, basado en la venta de packs prepago de créditos de consulta y cobro por uso de tenant.",
        bullets: [
            "<strong>Capas que Empaqueta:</strong> Da acceso a la <strong>Capa 1</strong> y <strong>Capa 2</strong> para consultas de solvencia rápidas, sumando la <strong>Capa 3 (Observabilidad)</strong> básica para el monitoreo de carteras de proveedores.",
            "<strong>Workflow Asistido:</strong> Identificación del CUIT, análisis contable básico e inicio de alertas de seguimiento (Pasos 3, 5 y 8)."
        ],
        techDetails: {
            "Público Objetivo": "Empresas comerciales no financieras, áreas de compras o tesorería.",
            "Modelo de Cobro": "Packs prepago digitales de consultas de CUIT + cuota mensual de mantenimiento de cartera."
        },
        relations: { planos: ["plano-b"], capas: ["capa-1", "capa-2", "capa-3"], steps: ["step-3", "step-5", "step-8"] }
    },
    "mon-3": {
        title: "3. Inteligencia y Predicción",
        description: "Adicional premium o cargo extra que suma features avanzadas de anticipación sobre la suscripción básica de carteras.",
        bullets: [
            "<strong>Capas que Adiciona:</strong> Activa el predictive engine de la <strong>Capa 4 (Predicción)</strong>, alertas avanzadas de desvíos de la <strong>Capa 3</strong> y el copiloto IA de la <strong>Capa 5</strong>.",
            "<strong>Workflow Asistido:</strong> Enriquecimiento cognitivo, simulación de impago y reportes explicativos del copiloto (Pasos 4, 6 y 7)."
        ],
        techDetails: {
            "Público Objetivo": "Instituciones y empresas que requieran análisis preventivo profundo.",
            "Modelo de Cobro": "Add-on mensual de cobro por capacidad de cálculo o número de usuarios de IA."
        },
        relations: { planos: ["plano-a", "plano-b"], capas: ["capa-3", "capa-4", "capa-5"], steps: ["step-4", "step-6", "step-7"] }
    },
    "mon-4": {
        title: "4. Embedded / White Label",
        description: "Monetización basada en el volumen de llamadas API consumidas por sistemas externos de clientes (core bancario o ERPs).",
        bullets: [
            "<strong>Capas que Empaqueta:</strong> Expone el cálculo de score de la <strong>Capa 2</strong>, el monitoreo continuo de la <strong>Capa 3</strong> y las políticas de la <strong>Capa 6</strong> integradas vía API.",
            "<strong>Workflow Asistido:</strong> Automatiza la consulta del CUIT, el análisis impositivo y la decisión en segundo plano (Pasos 3, 5 y 8)."
        ],
        techDetails: {
            "Público Objetivo": "Fintechs, bancos digitales, plataformas ERP de facturación o cobros.",
            "Modelo de Cobro": "Tarifa por volumen mensual de peticiones API consumidas en producción."
        },
        relations: { planos: ["plano-a"], capas: ["capa-2", "capa-3", "capa-6"], steps: ["step-3", "step-5", "step-8"] }
    },
    "mon-5": {
        title: "5. Network Intelligence",
        description: "Licenciamiento premium corporativo para acceder al benchmark consolidado e inteligencia acumulativa del ecosistema MatchFin.",
        bullets: [
            "<strong>Capas que Adiciona:</strong> Cruza los datos estructurados con el procesamiento NLP de la <strong>Capa 5</strong> para generar comparables e informes agregados de riesgo sectorial.",
            "<strong>Workflow Asistido:</strong> Enriquecimiento cualitativo de conducta comercial de red e investigación de fallos (Paso 4)."
        ],
        techDetails: {
            "Público Objetivo": "Fondos de inversión, consultores macro, reguladores estatales o corporaciones líderes.",
            "Modelo de Cobro": "Suscripción premium corporativa al feed sectorial consolidado de red."
        },
        relations: { planos: ["plano-b"], capas: ["capa-5"], steps: ["step-4"] }
    },
    "mon-6": {
        title: "6. Infraestructura Transaccional (Futuro)",
        description: "El potencial estratégico del modelo de negocio: MatchFin actúa como la autopista de originación crediticia interoperable del ecosistema.",
        bullets: [
            "<strong>Capas que Habilita:</strong> Explota la <strong>Capa 6 (Decisión)</strong> mediante el legajo de riesgo reusable y transferible firmado digitalmente. Habilita la originación y distribución al instante.",
            "<strong>Modelo de Cobro:</strong> MatchFin percibe un fee de infraestructura sobre el flujo financiero canalizado por los actores del Plano A hacia las firmas del Plano B (Paso 8)."
        ],
        techDetails: {
            "Público Objetivo": "Originadores y distribuidores financieros, mercado de capitales consolidado.",
            "Modelo de Cobro": "Comisión porcentual (fee de infraestructura) por cada operación originada/liquidada."
        },
        relations: { planos: ["plano-a", "plano-b"], capas: ["capa-6"], steps: ["step-8"] }
    }
};

// 2. Transversalidad de MatchFin Assistant: Mapeo de Preguntas de Solvencia del Analista por Paso del Workflow
const workflowAssistantQueries = {
    "step-1": {
        question: "¿Qué archivos y balances cargamos para empezar a evaluar a esta metalúrgica?",
        response: "El Asistente IA de MatchFin confirma que la <strong>Capa 1 de Datos</strong> completó la ingesta de los balances consolidados de los últimos 3 ejercicios de Metalúrgica del Plata S.A., además del padrón histórico de AFIP y los reportes consolidados del BCRA. Toda la información ha sido normalizada impositivamente y está lista para el análisis de solvencia.",
        activeCapas: ["capa-1"],
        activeMon: "mon-1"
    },
    "step-2": {
        question: "¿Qué condiciones y límites de alerta tenemos configurados para esta cuenta?",
        response: "El Asistente IA valida las políticas activadas: se configuró un <strong>Índice de Salud Financiera</strong> mínimo de 65/100, un ratio de liquidez mayor a 1.30 y un control preventivo diario de deudas impositivas de AFIP (Capa 2 y 3). El sistema emitirá alertas inmediatas si se detecta cualquier desvío de estas condiciones fijadas.",
        activeCapas: ["capa-1", "capa-3"],
        activeMon: "mon-1"
    },
    "step-3": {
        question: "Carguemos el CUIT de la metalúrgica. ¿Qué deudas vigentes o cheques rechazados reporta?",
        response: "Consultando el CUIT 30-74891253-9 en la Capa 1: El BCRA reporta situación 1 (normal) en todas las entidades financieras del país. No registra deudas en mora en el sistema financiero ni cheques rechazados en los últimos 24 meses. Iniciando el cruce impositivo y legal de los datos del CUIT.",
        activeCapas: ["capa-1"],
        activeMon: "mon-2"
    },
    "step-4": {
        question: "¿El cliente tiene juicios o demandas en su contra que puedan complicar el cobro?",
        response: "Sí, el procesamiento NLP de la <strong>Capa 5 (IA Cognitiva)</strong> rastreó los expedientes judiciales en curso y detectó 3 demandas comerciales de proveedores activos por un total reclamado de $14M. La IA estima que el fallo judicial podría demorar 6 meses, pero sugiere prever esta contingencia en el Índice de Salud de la empresa.",
        activeCapas: ["capa-1", "capa-5"],
        activeMon: "mon-5"
    },
    "step-5": {
        question: "¿Cómo viene la facturación y el Índice de Salud (Psi) de la empresa?",
        response: "El análisis de la <strong>Capa 2 (Legibilidad)</strong> confirma que la facturación creció un 8% interanual. No se detectan deudas previsionales ni impositivas en AFIP. Sin embargo, debido al pasivo potencial por los juicios comerciales activos detectados ($14M), el Ψ (Psi) / Índice de Salud bajó a 62/100, y el ratio de liquidez real disponible se redujo a 1.28.",
        activeCapas: ["capa-2", "capa-5"],
        activeMon: "mon-2"
    },
    "step-6": {
        question: "¿Le puedo vender a 60 días de plazo o hay riesgo de que no me pague?",
        response: "El motor de predicción de la <strong>Capa 4</strong> corrió una simulación de impago proyectando escenarios si extendemos el plazo de pago comercial a 60 días. El resultado arroja una <strong>probabilidad de descalce operativo (breach probability) del 42%</strong> durante el tercer mes. Si el plazo se mantiene en 30 días, el riesgo de impago cae a un nivel de riesgo bajo del 8%.",
        activeCapas: ["capa-4"],
        activeMon: "mon-4"
    },
    "step-7": {
        question: "¿Cuál es la recomendación del copiloto de IA sobre el límite de crédito seguro?",
        response: "Teniendo en cuenta los juicios comerciales activos y la simulación predictiva de plazos, el Asistente IA sugiere fijar un **límite de crédito comercial máximo de $8M a 30 días de plazo**. Esta recomendación equilibra el crecimiento de ventas imprevisto de la metalúrgica con el resguardo de la solvencia operativa.",
        activeCapas: ["capa-5", "capa-6"],
        activeMon: "mon-5"
    },
    "step-8": {
        question: "Aprobamos el límite. ¿Cómo lo monitoreamos en adelante y cómo se liquida?",
        response: "Límite de $8M configurado. La Capa 6 generó el <strong>Legajo de Riesgo Reutilizable</strong> firmado digitalmente para operar de forma transferible. Se activó en la Capa 3 el monitoreo diario automático de cuentas bancarias y deudas de AFIP. Cualquier entidad del Plano A puede originar crédito instantáneo, cobrando un fee transaccional por el uso de la infraestructura.",
        activeCapas: ["capa-3", "capa-6"],
        activeMon: "mon-6"
    }
};

// 3. Mapeador de Nombres de Componentes para los Tags de la Consola
const componentNames = {
    "plano-a": "Plano A: Institucional",
    "plano-b": "Plano B: Empresas",
    "capa-1": "Capa 1: Datos",
    "capa-2": "Capa 2: Legibilidad",
    "capa-3": "Capa 3: Observabilidad",
    "capa-4": "Capa 4: Predicción",
    "capa-5": "Capa 5: IA Cognitiva",
    "capa-6": "Capa 6: Decisión",
    "step-1": "Step 1: Ingreso",
    "step-2": "Step 2: Onboarding",
    "step-3": "Step 3: Consulta CUIT",
    "step-4": "Step 4: Investigación IA",
    "step-5": "Step 5: Análisis Salud (Psi)",
    "step-6": "Step 6: Predicción",
    "step-7": "Step 7: Copiloto IA",
    "step-8": "Step 8: Decisión & Tracking",
    "mon-1": "Mon 1: SaaS Institucional",
    "mon-2": "Mon 2: On-Demand Empresas",
    "mon-3": "Mon 3: Inteligencia & Predicción",
    "mon-4": "Mon 4: Embedded API",
    "mon-5": "Mon 5: Network Intel",
    "mon-6": "Mon 6: Infra Transaccional"
};

// 4. Elementos del DOM
const simulatorToggle = document.getElementById('simulator-toggle');
const sideDrawer = document.getElementById('side-drawer');
const drawerClose = document.getElementById('drawer-close');
const interactiveItems = document.querySelectorAll('.interactive-item');
const consoleBody = document.getElementById('console-body-content');
const consoleTitle = document.getElementById('console-target-title');
const relationsNav = document.getElementById('console-relations-nav');
const navTagsContainer = document.getElementById('nav-tags-container');

// Chat DOM
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');

// Estado Global
let isSimulatorActive = false;
let currentSelectedId = null;

// 5. Manejador de Activación/Desactivación del Simulador
simulatorToggle.addEventListener('change', (e) => {
    isSimulatorActive = e.target.checked;
    if (isSimulatorActive) {
        document.body.classList.add('interactive-mode-active');
        sideDrawer.classList.add('open');
        
        // Cargar saludo inicial en el chat
        chatMessages.innerHTML = '';
        appendChatMessage('MatchFin Assistant', 'Modo Simulador IA activado. Al pasar el cursor o hacer clic sobre los elementos con bordes punteados de la landing page, podrás analizar sus relaciones estructurales. Elige un paso del workflow de Experiencia de Usuario (Pasos 1-8) para iniciar la simulación sobre el CUIT 30-74891253-9 (Metalúrgica del Plata S.A.).', 'ai-msg');
    } else {
        document.body.classList.remove('interactive-mode-active');
        sideDrawer.classList.remove('open');
        clearAllHighlights();
        resetConsole();
    }
});

// Cerrar drawer manualmente
drawerClose.addEventListener('click', () => {
    sideDrawer.classList.remove('open');
    simulatorToggle.checked = false;
    isSimulatorActive = false;
    document.body.classList.remove('interactive-mode-active');
    clearAllHighlights();
    resetConsole();
});

// 6. Funciones de Resaltado Visual (Cross-Highlighting)
function clearAllHighlights() {
    interactiveItems.forEach(el => {
        el.classList.remove('selected-focus', 'related-active', 'noise-muted');
    });
}

function applyHighlights(sourceId) {
    const data = relationsData[sourceId];
    if (!sourceId.startsWith('step-') && !data) return;

    // 1. Atenuar todos los elementos
    interactiveItems.forEach(el => {
        el.classList.add('noise-muted');
    });

    // 2. Destacar el origen
    const sourceEl = document.getElementById(sourceId);
    if (sourceEl) {
        sourceEl.classList.remove('noise-muted');
        sourceEl.classList.add('selected-focus');
    }

    // Si es un paso del workflow
    if (sourceId.startsWith('step-')) {
        const stepQuery = workflowAssistantQueries[sourceId];
        if (stepQuery) {
            stepQuery.activeCapas.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.classList.remove('noise-muted');
                    el.classList.add('selected-focus');
                }
            });
            const monEl = document.getElementById(stepQuery.activeMon);
            if (monEl) {
                monEl.classList.remove('noise-muted');
                monEl.classList.add('related-active');
            }
            // También encender el plano asociado
            let activePlano = (stepQuery.activeMon === 'mon-1') ? 'plano-a' : 'plano-b';
            const planoEl = document.getElementById(activePlano);
            if (planoEl) {
                planoEl.classList.remove('noise-muted');
                planoEl.classList.add('related-active');
            }
        }
        return;
    }

    // Si es plano, capa o monetización
    const rels = data.relations;
    if (!rels) return;

    const highlightGroup = (group, className = 'related-active') => {
        if (group) {
            group.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.classList.remove('noise-muted');
                    el.classList.add(className);
                }
            });
        }
    };

    highlightGroup(rels.planos);
    highlightGroup(rels.capas);
    highlightGroup(rels.steps);
    highlightGroup(rels.mon);
}

// Resaltado rápido al usar la caja de chat libre
function applyHighlightsForChatText(capasArray) {
    interactiveItems.forEach(el => {
        el.classList.add('noise-muted');
    });

    capasArray.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.remove('noise-muted');
            el.classList.add('selected-focus');
        }
    });

    // Siempre activar Capa 5 de IA e interactividad
    const iaCapa = document.getElementById('capa-5');
    if (iaCapa) {
        iaCapa.classList.remove('noise-muted');
        iaCapa.classList.add('related-active');
    }
}

// 7. Renderizado e interactividad de la Consola de Relaciones
function renderRelationsNav(id) {
    const data = relationsData[id];
    
    // Workflow Step
    if (id.startsWith('step-')) {
        const query = workflowAssistantQueries[id];
        if (!query) {
            relationsNav.style.display = 'none';
            return;
        }
        navTagsContainer.innerHTML = '';
        const allRelsIds = [...query.activeCapas, query.activeMon];
        
        allRelsIds.forEach(targetId => {
            const name = componentNames[targetId] || targetId;
            const tag = document.createElement('button');
            tag.className = 'relation-tag-btn';
            tag.textContent = name;
            tag.addEventListener('click', (e) => {
                e.stopPropagation();
                selectElement(targetId);
            });
            navTagsContainer.appendChild(tag);
        });
        
        relationsNav.style.display = 'flex';
        return;
    }

    if (!data || !data.relations) {
        relationsNav.style.display = 'none';
        return;
    }

    navTagsContainer.innerHTML = '';
    const rels = data.relations;
    const allRelsIds = [
        ...(rels.planos || []),
        ...(rels.capas || []),
        ...(rels.steps || []),
        ...(rels.mon || [])
    ];

    if (allRelsIds.length === 0) {
        relationsNav.style.display = 'none';
        return;
    }

    allRelsIds.forEach(targetId => {
        const name = componentNames[targetId] || targetId;
        const tag = document.createElement('button');
        tag.className = 'relation-tag-btn';
        tag.textContent = name;
        tag.addEventListener('click', (e) => {
            e.stopPropagation();
            selectElement(targetId);
        });
        navTagsContainer.appendChild(tag);
    });

    relationsNav.style.display = 'flex';
}

function selectElement(id) {
    if (!isSimulatorActive) {
        // Habilitar automáticamente si hacen clic en un elemento interactivo
        simulatorToggle.checked = true;
        isSimulatorActive = true;
        document.body.classList.add('interactive-mode-active');
        sideDrawer.classList.add('open');
    }
    
    currentSelectedId = id;
    clearAllHighlights();
    applyHighlights(id);
    renderConsoleContent(id);
    renderRelationsNav(id);

    if (id.startsWith('step-')) {
        triggerAssistantStepChat(id);
    }
}

function renderConsoleContent(id) {
    if (id.startsWith('step-')) {
        const stepEl = document.getElementById(id);
        const title = stepEl.querySelector('h6').textContent;
        const detail = stepEl.querySelector('.step-text').textContent;
        const num = stepEl.querySelector('.step-circle').textContent;
        
        consoleTitle.textContent = `Paso ${num}: ${title}`;
        consoleBody.innerHTML = `
            <h4>${title}</h4>
            <p>${detail}</p>
            <div class="console-details-grid">
                <div class="console-detail-block">
                    <span>Impacto en Simulación</span>
                    <p>Secuencia operativa del legajo</p>
                </div>
                <div class="console-detail-block">
                    <span>Rol en la Plataforma</span>
                    <p>Automatización de procesos</p>
                </div>
            </div>
        `;
        return;
    }

    const data = relationsData[id];
    if (!data) {
        resetConsole();
        return;
    }

    consoleTitle.textContent = `${data.title}`;
    
    let bulletsHtml = '';
    if (data.bullets) {
        bulletsHtml = `<ul class="console-bullets-ul">`;
        data.bullets.forEach(b => {
            bulletsHtml += `<li>${b}</li>`;
        });
        bulletsHtml += `</ul>`;
    }

    let gridHtml = '';
    if (data.techDetails) {
        gridHtml = `<div class="console-details-grid">`;
        for (const [key, value] of Object.entries(data.techDetails)) {
            gridHtml += `
                <div class="console-detail-block">
                    <span>${key}</span>
                    <p>${value}</p>
                </div>
            `;
        }
        gridHtml += `</div>`;
    }

    consoleBody.innerHTML = `
        <h4>Descripción General</h4>
        <p>${data.description}</p>
        ${gridHtml}
        ${bulletsHtml}
    `;
}

function resetConsole() {
    consoleTitle.textContent = "Consola de Relaciones";
    consoleBody.innerHTML = `
        <div class="empty-state">
            <p>Haz clic en cualquier componente de la landing (Plano, Capa, Paso de UX, Modelo) para visualizar su información técnica, conexiones operativas e impactos transversales.</p>
        </div>
    `;
    relationsNav.style.display = 'none';
}

// 8. Simulación del Asistente IA del Chat
function triggerAssistantStepChat(stepId) {
    const query = workflowAssistantQueries[stepId];
    if (!query) return;

    chatMessages.innerHTML = '';
    
    appendChatMessage('Analista Financiero', query.question, 'user-msg');
    
    // Simular el retraso típico de la IA
    const aiBubble = appendChatMessage('MatchFin Assistant', 'Procesando datos en tiempo real...', 'ai-msg');
    
    setTimeout(() => {
        const textEl = aiBubble.querySelector('.msg-body');
        if (textEl) {
            textEl.innerHTML = query.response;
        }
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 450);
}

function appendChatMessage(author, message, className) {
    const bubble = document.createElement('div');
    bubble.className = `chat-msg ${className}`;
    bubble.innerHTML = `
        <p class="msg-author">${author}</p>
        <p class="msg-body">${message}</p>
    `;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return bubble;
}

// 9. Manejo de Eventos del Click en el Infográfico
interactiveItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = item.id;
        
        if (currentSelectedId === id) {
            currentSelectedId = null;
            clearAllHighlights();
            resetConsole();
            if (isSimulatorActive) {
                // Volver a estado inicial en el drawer si deseleccionan
                chatMessages.innerHTML = '';
                appendChatMessage('MatchFin Assistant', 'Elige un paso del workflow de UX para iniciar la simulación sobre la Metalúrgica.', 'ai-msg');
            }
        } else {
            selectElement(id);
        }
    });
});

// Deseleccionar al hacer click fuera
document.body.addEventListener('click', (e) => {
    // Si se hace clic fuera del infográfico y del drawer
    if (isSimulatorActive && currentSelectedId !== null) {
        if (!e.target.closest('.interactive-item') && !e.target.closest('#side-drawer') && !e.target.closest('.interactive-toggle-container')) {
            currentSelectedId = null;
            clearAllHighlights();
            resetConsole();
            chatMessages.innerHTML = '';
            appendChatMessage('MatchFin Assistant', 'Elige un paso del workflow de UX para iniciar la simulación.', 'ai-msg');
        }
    }
});

// 10. Procesamiento de Preguntas Libres en el Chat
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const text = chatInput.value.trim();
    if (!text) return;
    
    chatInput.value = '';
    currentSelectedId = null;
    
    // Inyectar pregunta de usuario
    appendChatMessage('Tú (Analista)', text, 'user-msg');
    
    // Inyectar estado de espera de la IA
    const aiBubble = appendChatMessage('MatchFin Assistant', 'Consultando el dataset del CUIT...', 'ai-msg');
    
    const textLower = text.toLowerCase();
    let responseText = '';
    let highlightCapas = [];

    // Enrutadores Semánticos
    if (textLower.includes('afip') || textLower.includes('deuda') || textLower.includes('cheque') || textLower.includes('rechazado') || textLower.includes('bcra') || textLower.includes('solvencia')) {
        responseText = "Analizando bases de AFIP y BCRA en el dataset: <strong>Metalúrgica del Plata S.A.</strong> se encuentra al día con sus aportes previsionales y no registra deudas impositivas activas. Su situación en la Central de Deudores del BCRA es 1 (Normal) en los 5 bancos en que opera. El Ψ (Psi) / Índice de Salud se mantiene en 62/100 debido a contingencias externas legales.";
        highlightCapas = ["capa-1", "capa-2"];
    } 
    else if (textLower.includes('juicio') || textLower.includes('demanda') || textLower.includes('expediente') || textLower.includes('legal') || textLower.includes('proveedor')) {
        responseText = "La Capa 5 (IA Cognitiva) detectó 3 expedientes judiciales en curso en juzgados comerciales. El total consolidado reclamado por proveedores asciende a $14M. Esta contingencia ya reduce el score global de la metalúrgica a 62/100, recomendándose monitorear el covenant diariamente.";
        highlightCapas = ["capa-1", "capa-5"];
    } 
    else if (textLower.includes('plazo') || textLower.includes('dia') || textLower.includes('días') || textLower.includes('60') || textLower.includes('30') || textLower.includes('caja') || textLower.includes('impago') || textLower.includes('predic') || textLower.includes('estrés')) {
        responseText = "El modelo predictivo de la Capa 4 evaluó un escenario de cobro extendido a 60 días. Se proyecta un descalce financiero temporal en el mes 3 con una <strong>probabilidad de impago (breach probability) del 42%</strong>. Se aconseja limitar el plazo de pago comercial a 30 días.";
        highlightCapas = ["capa-4"];
    } 
    else if (textLower.includes('limite') || textLower.includes('límite') || textLower.includes('monto') || textLower.includes('aprobar') || textLower.includes('decisión') || textLower.includes('monitoreo') || textLower.includes('alerta')) {
        responseText = "La propuesta de decisión en la Capa 6 sugiere una **aprobación condicionada con un límite de crédito de $8M a 30 días de plazo**, emparejado con una alerta de monitoreo continuo en la Capa 3 por si el score Ψ baja de 55.";
        highlightCapas = ["capa-3", "capa-6"];
    } 
    else {
        responseText = "Hola. Como Asistente IA de este CUIT puedo resolver tus dudas sobre el dataset de <strong>Metalúrgica del Plata S.A.</strong>. Pregúntame sobre: <br>1. *Deudas previsionales AFIP o situación crediticia* (Capa 1/2)<br>2. *Juicios y demandas activas* (Capa 5 IA)<br>3. *Riesgo e impacto de venderle a 60 días* (Capa 4 Predicción)<br>4. *Límites recomendados y monitoreo* (Capa 3/6)";
        highlightCapas = ["capa-5"];
    }

    setTimeout(() => {
        const textEl = aiBubble.querySelector('.msg-body');
        if (textEl) {
            textEl.innerHTML = responseText;
        }
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        if (isSimulatorActive) {
            applyHighlightsForChatText(highlightCapas);
        }
    }, 450);
});
