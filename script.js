(function () {
  var CV_FILES = {
    en: "/cv/Alvaro_Castro_Valverde_CV_EN.pdf",
    es: "/cv/Alvaro_Castro_Valverde_CV_ES.pdf"
  };

  var TRANSLATIONS = {
    en: {
      "meta.title": "Álvaro Castro Valverde — Data Engineering, Statistics & Formal Verification",
      "skip": "Skip to content",
      "nav.research": "Research",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.education": "Education",
      "theme.toLight": "Light",
      "theme.toDark": "Dark",
      "hero.bio": "Final-year Statistics and Computer Engineering student at the University of Salamanca. Data engineering intern at PROSOL, AWS Student Builder Group leader, and independent Lean 4 contributor.",
      "hero.cvPrimary": "Download CV",
      "hero.cvAlt": "Spanish CV",
      "hero.copyEmail": "Copy email",
      "hero.copied": "Copied",
      "sec.research": "Erdős problems",
      "status.partial": "Partial",
      "notes.label": "Technical notes",
      "e872.title": "Erdős Problem",
      "e872.desc": "Unconditional, zero-sorry Lean 4 disproof of Part (i) via an elementary multi-scale rough-fiber proof, independently rebuilt against DeepMind's Formal Conjectures.",
      "e872.notes": "Establishes L(n) = o(n) through an elementary multi-scale rough-fiber decomposition without external axioms or sorry placeholders. Compiles cleanly against Mathlib and matches the Formal Conjectures specification independently rebuilt during review.",
      "e197.title": "Erdős Problem",
      "e197.desc": "Formalized structural obstructions ruling out ratio > 4 geometric and super-exponential, Beatty, and Thue–Morse partitions for 3-permutable sets.",
      "e197.notes": "Covers multiple candidate partition families (geometric and super-exponential sequences with growth ratio > 4, Beatty sequences, and Thue–Morse partitions) alongside formalized DEGS (1977) background results.",
      "e1093.title": "Erdős Problem",
      "e1093.desc": "Exhaustive deficiency classification up to k ≤ 200 using multi-threaded C++/GMP, paired with Lean 4 verification and Python heuristic analysis.",
      "e1093.notes": "Combines arbitrary-precision computation in parallel C++ and GMP to classify deficiency cases exhaustively up to k ≤ 200, Lean 4 scripts verifying core properties, and Python heuristic analysis.",
      "link.githubRepo": "Source on GitHub ↗",
      "link.review": "Review on erdosproblemaday.com ↗",
      "sec.experience": "Experience",
      "prosol.dates": "Sept. 2026 – Present",
      "prosol.role": "Data Engineering & Analytics Intern",
      "prosol.loc": "Venta de Baños, Palencia, Spain",
      "prosol.b1": "Architected an end-to-end Medallion architecture in Microsoft Fabric (Lakehouse), building multi-source ingestion pipelines and Dataflow Gen2 flows to normalize and join coffee production datasets (roasting, grinding, functionality testing) via Python Notebooks into a unified full-traceability data product.",
      "prosol.b2": "Improved shop-floor data quality with a Power Apps application connected to a master SQL database for real-time order-number validation and auto-fill — eliminating manual re-entry errors — streaming validated records via Dataverse into Fabric for functionality predictive modeling.",
      "prosol.b3": "Designed and deployed Power BI reports and executive dashboards over Gold-layer Lakehouse tables to track full-batch traceability, quality KPIs, production costs, energy performance, and line efficiency (OEE).",
      "prosol.b4": "Integrated industrial OT telemetry (Siemens WinCC OA PLC/SCADA via Eventstreams) with SAP and Azure SQL sources using PySpark and SQL, and prototyped Microsoft Copilot agents over enterprise data models.",
      "aws.dates": "Sept. 2026 – Present",
      "aws.role": "Leader & Founder",
      "aws.loc": "University of Salamanca, Science Campus",
      "aws.desc": "Founded and lead the student Core Team, organizing cloud architecture workshops and technical meetups (inaugural session hosted in Nov. 2026) while managing AWS cloud credits and certification vouchers for students.",
      "sec.projects": "Projects",
      "ygrc.dates": "Apr. 2025",
      "ygrc.role": "Research Co-Author",
      "ygrc.desc": "Co-authored a book chapter on youth mental health. Conducted multivariate statistical analysis on 1,505 participants in SPSS (factor analysis and clustering) to support EU policy recommendations.",
      "philo.title": "Concurrent Process Manager (Dining Philosophers)",
      "philo.sub": "Operating Systems (Linux and Windows)",
      "philo.desc": "Solved resource-allocation concurrency using C/Linux and C++/Windows system calls, implementing mutexes and semaphores to prevent deadlocks and starvation while optimizing shared memory and CPU scheduling.",
      "catpca.title": "Multivariate Analysis & Dimensionality Reduction (CATPCA)",
      "catpca.meta": "Statistics",
      "catpca.desc": "Applied CATPCA to transform nominal variables into optimal scales and interpret eigenvalues and component loadings for downstream predictive modeling.",
      "sec.education": "Education",
      "usal.name": "University of Salamanca (USAL)",
      "usal.dates": "Expected June 2027",
      "usal.degree": "Double Degree in Statistics and Computer Engineering",
      "usal.gpa": "GPA: 7.96 / 10 (Top 4 in Double Degree cohort; Top 10% in Computer Engineering; 288/360 ECTS completed).",
      "usal.tfg": "Undergraduate Thesis (TFG): Industrial IT/OT Data Architecture & Analytics (in collaboration with PROSOL, Oct. 2026).",
      "usal.courseToggle": "Show coursework",
      "usal.honors": "Statistical Data Mining (10/10), Physical Foundations (10/10, Honors), Linear Algebra & Geometry (9.7/10, Honors), Human-Computer Interaction (9.1/10, Honors), Stochastic Processes (9.1/10), Calculus (9.1/10), Data Structures & Algorithms (9.0/10), Statistical Quality Control (9.0/10), Nonparametric Statistics (9.0/10).",
      "deusto.dates": "May 2024 – Aug. 2025",
      "deusto.degree": "Specialization Course in Programming with Python",
      "cert.heading": "Certifications",
      "cert.sqlDate": "Aug. 2026",
      "sec.skills": "Skills",
      "stack.data": "Data Engineering & Cloud",
      "stack.dataVal": "Microsoft Fabric (Lakehouse, Dataflow Gen2, Eventstreams), Azure Data Factory, Delta Lake, Medallion Architecture, Dataverse, Power Apps, Azure SQL, SAP, WinCC OA (PLC/SCADA), AWS",
      "stack.lang": "Programming Languages",
      "stack.ds": "Data Science, BI & AI",
      "stack.dsVal": "Power BI, Predictive Modeling, Multivariate Statistics (SPSS), Pandas, NumPy, Scikit-learn, Matplotlib, Microsoft Copilot, Generative AI APIs",
      "stack.tools": "Tools & Platforms",
      "stack.toolsVal": "Git, GitHub, Jupyter Notebooks, Excel (Advanced)",
      "stack.spoken": "Languages",
      "stack.spokenVal": "Spanish (Native), English (Professional Working Proficiency — B2)",
      "footer.loc": "Salamanca, Spain"
    },
    es: {
      "meta.title": "Álvaro Castro Valverde — Ingeniería de Datos, Estadística y Verificación Formal",
      "skip": "Saltar al contenido",
      "nav.research": "Investigación",
      "nav.experience": "Experiencia",
      "nav.projects": "Proyectos",
      "nav.education": "Educación",
      "theme.toLight": "Claro",
      "theme.toDark": "Oscuro",
      "hero.bio": "Estudiante de último curso de Estadística e Ingeniería Informática en la Universidad de Salamanca. En prácticas de ingeniería de datos en PROSOL, líder del AWS Student Builder Group y colaborador independiente en Lean 4.",
      "hero.cvPrimary": "Descargar CV",
      "hero.cvAlt": "CV en inglés",
      "hero.copyEmail": "Copiar email",
      "hero.copied": "Copiado",
      "sec.research": "Problemas de Erdős",
      "status.partial": "Parcial",
      "notes.label": "Notas técnicas",
      "e872.title": "Problema de Erdős",
      "e872.desc": "Refutación incondicional en Lean 4 (sin sorry) de la Parte (i) mediante una prueba elemental multifibra, recompilada de forma independiente frente a Formal Conjectures de DeepMind.",
      "e872.notes": "Demuestra L(n) = o(n) mediante una descomposición elemental multifibra a múltiples escalas, sin axiomas externos ni sorry. Compila limpiamente con Mathlib y coincide con la especificación de Formal Conjectures recompilada en la revisión.",
      "e197.title": "Problema de Erdős",
      "e197.desc": "Obstrucciones estructurales formalizadas en Lean 4 que descartan particiones geométricas/superexponenciales con razón > 4, Beatty y Thue–Morse para conjuntos 3-permutables.",
      "e197.notes": "Cubre varias familias candidatas de particiones (sucesiones geométricas y superexponenciales con razón > 4, sucesiones de Beatty y particiones de Thue–Morse), junto con resultados clásicos de DEGS (1977).",
      "e1093.title": "Problema de Erdős",
      "e1093.desc": "Clasificación exhaustiva de deficiencia hasta k ≤ 200 en C++/GMP multihilo, combinada con verificación en Lean 4 y análisis heurístico en Python.",
      "e1093.notes": "Combina cálculo de precisión arbitraria en paralelo con C++ y GMP para clasificar exhaustivamente los casos de deficiencia hasta k ≤ 200, scripts de Lean 4 que verifican las propiedades clave y análisis heurístico en Python.",
      "link.githubRepo": "Código en GitHub ↗",
      "link.review": "Revisión en erdosproblemaday.com ↗",
      "sec.experience": "Experiencia",
      "prosol.dates": "Sept. 2026 – Actualidad",
      "prosol.role": "Data Engineering & Analytics Intern",
      "prosol.loc": "Venta de Baños, Palencia, España",
      "prosol.b1": "Diseñé e implementé una arquitectura Medallion end-to-end en Microsoft Fabric (Lakehouse), creando pipelines multifuente y flujos en Dataflow Gen2 para normalizar y cruzar datos de fases del café (tostado, molido y pruebas de funcionalidad) con Notebooks de Python en una tabla de trazabilidad completa.",
      "prosol.b2": "Mejoré la calidad en la ingesta desarrollando una app en Power Apps conectada a una base de datos maestra en SQL que valida el número de orden y autocompleta datos existentes — evitando errores de reintroducción manual por operarios — e integrándolos vía Dataverse en Fabric para modelos predictivos de funcionalidad.",
      "prosol.b3": "Construí informes y cuadros de mando en Power BI sobre tablas Gold del Lakehouse para monitorizar trazabilidad completa, KPIs de calidad, costes de producción, rendimiento energético y eficiencia global (OEE).",
      "prosol.b4": "Integré telemetría industrial OT (Siemens WinCC OA PLC/SCADA con Eventstreams) junto con SAP y Azure SQL usando PySpark y SQL, y prototipé agentes de Microsoft Copilot sobre modelos de datos corporativos.",
      "aws.dates": "Sept. 2026 – Actualidad",
      "aws.role": "Líder y Fundador",
      "aws.loc": "Universidad de Salamanca, Campus de Ciencias",
      "aws.desc": "Fundé y lidero el Core Team estudiantil, organizando talleres de arquitectura cloud y meetups técnicos (sesión inaugural celebrada en nov. 2026) y gestionando créditos de AWS y vales de certificación para estudiantes.",
      "sec.projects": "Proyectos",
      "ygrc.dates": "Abr. 2025",
      "ygrc.role": "Coautor de investigación",
      "ygrc.desc": "Coautor de capítulo en libro sobre salud mental juvenil. Análisis estadístico multivariante de 1.505 participantes en SPSS (análisis factorial y clustering) para recomendaciones de políticas de la Unión Europea.",
      "philo.title": "Gestor de Procesos Concurrentes (Dining Philosophers)",
      "philo.sub": "Sistemas Operativos (Linux y Windows)",
      "philo.desc": "Resolución de concurrencia mediante llamadas al sistema C/Linux y C++/Windows, implementando mutexes y semáforos para evitar deadlocks e inanición y optimizando memoria compartida y planificación de CPU.",
      "catpca.title": "Análisis Multivariante y Reducción de Dimensionalidad (CATPCA)",
      "catpca.meta": "Estadística",
      "catpca.desc": "Aplicación de CATPCA para transformar variables nominales en escalas óptimas e interpretar autovalores y cargas factoriales para modelado predictivo.",
      "sec.education": "Educación",
      "usal.name": "Universidad de Salamanca (USAL)",
      "usal.dates": "Previsto: Junio 2027",
      "usal.degree": "Doble Grado en Estadística y en Ingeniería Informática",
      "usal.gpa": "Nota media: 7,96 / 10 (Top 4 del Doble Grado; Top 10% en Ingeniería Informática; 288/360 ECTS superados).",
      "usal.tfg": "Trabajo Fin de Grado (TFG): Arquitectura de Datos y Analítica Industrial IT/OT (en co-dirección con PROSOL, oct. 2026).",
      "usal.courseToggle": "Ver asignaturas",
      "usal.honors": "Minería de Datos Estadística (10/10), Fundamentos Físicos (10/10, MH), Álgebra Lineal y Geometría (9,7/10, MH), Interacción Persona-Ordenador (9,1/10, MH), Procesos Estocásticos (9,1/10), Cálculo (9,1/10), Estructura de Datos y Algoritmos (9,0/10), Control Estadístico de la Calidad (9,0/10), Estadística No Paramétrica (9,0/10).",
      "deusto.dates": "Mayo 2024 – Ago. 2025",
      "deusto.degree": "Especialización en Programación con Python",
      "cert.heading": "Certificaciones",
      "cert.sqlDate": "Ago. 2026",
      "sec.skills": "Habilidades",
      "stack.data": "Ingeniería de Datos y Cloud",
      "stack.dataVal": "Microsoft Fabric (Lakehouse, Dataflow Gen2, Eventstreams), Azure Data Factory, Delta Lake, Arquitectura Medallion, Dataverse, Power Apps, Azure SQL, SAP, WinCC OA (PLC/SCADA), AWS",
      "stack.lang": "Lenguajes de Programación",
      "stack.ds": "Ciencia de Datos, BI e IA",
      "stack.dsVal": "Power BI, Modelado Predictivo, Estadística Multivariante (SPSS), Pandas, NumPy, Scikit-learn, Matplotlib, Microsoft Copilot, APIs de IA Generativa",
      "stack.tools": "Herramientas y Plataformas",
      "stack.toolsVal": "Git, GitHub, Jupyter Notebooks, Excel (Avanzado)",
      "stack.spoken": "Idiomas",
      "stack.spokenVal": "Español (Nativo), Inglés (Competencia profesional — B2 alto)",
      "footer.loc": "Salamanca, España"
    }
  };

  var btnEn = document.getElementById("lang-en");
  var btnEs = document.getElementById("lang-es");
  var themeToggle = document.getElementById("theme-toggle");
  var copyEmailBtn = document.getElementById("copy-email");
  var cvPrimary = document.getElementById("cv-primary");
  var cvAlt = document.getElementById("cv-alt");
  var root = document.documentElement;
  var currentLang = "en";
  var copyResetTimer = null;

  function safeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  function detectLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var urlLang = params.get("lang");
      if (urlLang === "en" || urlLang === "es") return urlLang;
    } catch (e) {}

    var saved = safeGet("lang");
    if (saved === "en" || saved === "es") return saved;

    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || "").toLowerCase();
      if (code.indexOf("es") === 0) return "es";
      if (code.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function updateUrlLang(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  function updateThemeLabel() {
    var theme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    var dict = TRANSLATIONS[currentLang];
    themeToggle.textContent = theme === "dark" ? dict["theme.toLight"] : dict["theme.toDark"];
    themeToggle.setAttribute(
      "aria-label",
      currentLang === "es"
        ? (theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro")
        : (theme === "dark" ? "Switch to light theme" : "Switch to dark theme")
    );
  }

  function applyLang(lang, syncUrl) {
    currentLang = lang === "es" ? "es" : "en";
    var altLang = currentLang === "es" ? "en" : "es";
    var dict = TRANSLATIONS[currentLang];
    root.setAttribute("lang", currentLang);
    document.title = dict["meta.title"];

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    if (cvPrimary) cvPrimary.setAttribute("href", CV_FILES[currentLang]);
    if (cvAlt) cvAlt.setAttribute("href", CV_FILES[altLang]);

    if (copyEmailBtn && copyEmailBtn.classList.contains("is-copied")) {
      copyEmailBtn.textContent = dict["hero.copied"];
    }

    btnEn.setAttribute("aria-pressed", currentLang === "en" ? "true" : "false");
    btnEs.setAttribute("aria-pressed", currentLang === "es" ? "true" : "false");
    updateThemeLabel();

    if (syncUrl) updateUrlLang(currentLang);
  }

  function applyTheme(theme) {
    var next = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    updateThemeLabel();
  }

  btnEn.addEventListener("click", function () {
    safeSet("lang", "en");
    applyLang("en", true);
  });

  btnEs.addEventListener("click", function () {
    safeSet("lang", "es");
    applyLang("es", true);
  });

  themeToggle.addEventListener("click", function () {
    var current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    var next = current === "dark" ? "light" : "dark";
    safeSet("theme", next);
    applyTheme(next);
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      var email = copyEmailBtn.getAttribute("data-email");
      var onSuccess = function () {
        copyEmailBtn.classList.add("is-copied");
        copyEmailBtn.textContent = TRANSLATIONS[currentLang]["hero.copied"];
        if (copyResetTimer) clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(function () {
          copyEmailBtn.classList.remove("is-copied");
          copyEmailBtn.textContent = TRANSLATIONS[currentLang]["hero.copyEmail"];
        }, 2000);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(email).then(onSuccess).catch(function () {
          window.location.href = "mailto:" + email;
        });
      } else {
        window.location.href = "mailto:" + email;
      }
    });
  }

  var navLinks = document.querySelectorAll(".site-nav a[href^='#']");
  if ("IntersectionObserver" in window && navLinks.length) {
    var sectionMap = {};
    for (var i = 0; i < navLinks.length; i++) {
      var id = navLinks[i].getAttribute("href").slice(1);
      sectionMap[id] = navLinks[i];
    }

    var observer = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          var activeId = entries[j].target.id;
          for (var k = 0; k < navLinks.length; k++) {
            navLinks[k].classList.remove("is-active");
          }
          if (sectionMap[activeId]) {
            sectionMap[activeId].classList.add("is-active");
          }
        }
      }
    }, { rootMargin: "-25% 0px -65% 0px" });

    Object.keys(sectionMap).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  var mediaQuery = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)");
  if (mediaQuery && typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", function (event) {
      if (!safeGet("theme")) {
        applyTheme(event.matches ? "light" : "dark");
      }
    });
  }

  applyLang(detectLang(), false);
})();
