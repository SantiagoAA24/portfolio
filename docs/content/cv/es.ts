import type { CvContent } from "./types";

export const es = {
  headline:
    "Ingeniero Fullstack y de Producto · React · TypeScript · FastAPI · LLMs y RAG",
  location: "Bogotá, Colombia (UTC−5)",
  remote: "Abierto a remoto",
  summary:
    "Ingeniero fullstack con más de 4 años construyendo productos web y de IA de punta a punta, desde el modelo de datos y las APIs hasta la interfaz con la que trabajan los usuarios. Diseñé y entregué un asistente LLM con tool-calling (llamadas a herramientas) y RAG que está en producción para una plataforma del Grupo Ecopetrol, y he entregado software para clientes en Colombia, Estados Unidos y México. Físico de la Universidad Nacional de Colombia, coautor de un artículo de machine learning cuántico en Physical Review A. Busco roles remotos de ingeniería fullstack o de producto donde la IA sea central en el producto.",
  hero: {
    status: "Abierto a remoto · Ingeniero Fullstack y de Producto",
    titleBefore: "Ingeniero fullstack construyendo ",
    titleAccent: "productos de IA",
    titleAfter: ", del modelo de datos a la interfaz.",
    lead: "Diseñé y entregué un asistente LLM con tool-calling y RAG, en producción para una plataforma del Grupo Ecopetrol. Físico de la Universidad Nacional de Colombia, coautor de un artículo de machine learning cuántico en Physical Review A.",
    whoami: {
      stack: "React · TypeScript · FastAPI",
      ai: "LLMs · RAG · tool calling",
      research: "Phys. Rev. A 113, 052431",
      status: "abierto a remoto",
    },
    stats: {
      since: { value: "2022", caption: "Entregando productos desde" },
      countries: {
        value: "3",
        caption: "Países con clientes · CO · US · MX",
      },
      paper: {
        value: "1",
        caption: "Artículo de ML cuántico en Physical Review A",
      },
    },
  },
  employers: {
    intelisoft: {
      company: "Intelisoft Software",
      location: "Bogotá",
      engagement: "Contrato",
    },
    candelasoft: {
      company: "Candelasoft",
      location: "Bogotá",
      engagement: "Contrato simultáneo",
      description:
        "Software de automatización industrial para un cliente manufacturero alemán.",
    },
  },
  roles: {
    prisma: {
      title: "Ingeniero Fullstack y de IA",
      context: "Plataforma PRISMA para un contratista de CENIT (Grupo Ecopetrol)",
      highlights: [
        "Construí el frontend en React/TypeScript de PRISMA, una plataforma multirrol que gestiona contratos, órdenes de servicio, gestión del cambio (MOC) y consultas técnicas, integrando 5 APIs REST en .NET detrás de una sola interfaz; codiseñé su modelo de datos entidad-relación.",
        "Diseñé y construí un asistente de IA de punta a punta, incluida una Web API dedicada en .NET que orquesta el LLM (OpenAI, agnóstico al modelo), las llamadas a herramientas y el RAG, para que los usuarios hagan preguntas en lenguaje natural sobre contratos y procesos en lugar de navegar pantallas y filtros complejos; hoy está en producción.",
        "Implementé tool-calling sobre los endpoints existentes de la API de la plataforma, dentro de los permisos de cada usuario, para que el asistente pueda combinar varios endpoints y responder preguntas que cruzan procesos y que ninguna pantalla cubre por sí sola.",
        "Hice que el asistente fuera consciente del contexto y analítico: guía a los usuarios paso a paso según dónde están en la aplicación, y convierte preguntas en gráficos y exportes a Excel.",
        "Construí un pipeline de RAG sobre documentos no estructurados (embeddings + base de datos vectorial) para preguntas y respuestas semánticas y para agrupar documentos por tema.",
      ],
    },
    clientProjects: {
      title: "Desarrollador Fullstack",
      context: "Proyectos para clientes",
      highlights: [
        "Entregué productos web y móviles para clientes en Colombia, Estados Unidos y México, desde los requisitos y el diseño en Figma hasta despliegues con Docker en AWS y Railway, incluida la configuración de dominios.",
        "Construí desde cero una aplicación web full-stack para un negocio de Estados Unidos: convertí su modelo de negocio en mockups completos en Figma y luego entregué un frontend en React con panel de administración de contenido, solicitudes de cotización y carrito de productos.",
        "Reconstruí el catálogo de productos de un proveedor de productos químicos (React + FastAPI) con carrito de compras y flujo de solicitud de cotización.",
        "Rediseñé y reconstruí en React el sitio web de una empresa colombiana a partir de un nuevo diseño en Figma, reemplazando su sitio heredado.",
      ],
    },
    candelasoft: {
      title: "Desarrollador Fullstack",
      highlights: [
        "Construí interfaces de control en React + Electron (Linux, macOS, Windows) que permiten a los operarios de fábrica configurar y operar brazos robóticos guiados por modelos de visión por computadora, sirviendo de puente entre los equipos de mecatrónica, IA y software.",
        "Creé una librería de componentes en Storybook y estándares de proyecto frontend usados en 4 proyectos simultáneos; reconstruí dos frontends a partir de diseños en Figma sobre REST, WebSockets y MQTT.",
        "Rediseñé el esquema de la base de datos a partir del modelo de negocio; se convirtió en la base de todos los proyectos posteriores.",
        "Propuse una arquitectura de backend híbrida en FastAPI (microservicios, cada uno construido como un servicio hexagonal de puertos y adaptadores), que permitió a varios equipos trabajar en paralelo sin conflictos y cambiar modelos de IA por servicio.",
        "Mantuve una herramienta de OCR + web scraping que automatizó la digitación de datos de facturas en un sistema tipo SAP.",
      ],
    },
  },
  projects: {
    smallBusinessApps: {
      name: "Apps para pequeños negocios en producción",
      summary:
        "Punto de venta con facturación electrónica DIAN y PWAs de agendamiento de citas para dos negocios locales; autoalojadas en un VPS con Docker y Coolify.",
    },
    quantumPapers: {
      name: "QuantumPapers",
      summary:
        "Búsqueda semántica sobre papers de ML cuántico de arXiv (Next.js SSR + RAG).",
    },
    interactiveVqdds: {
      name: "Interactive VQDDs",
      summary:
        "Aplicación web para explorar mi artículo de investigación, usada en mi charla en Qiskit Fall Fest Colombia.",
    },
  },
  research: {
    position: {
      title: "Investigador de pregrado, Computación Cuántica",
      group: "Grupo de Superconductividad y Nanotecnología",
      institution: "Universidad Nacional de Colombia",
    },
    homeBody:
      "Estudié física en la Universidad Nacional de Colombia y pasé dos años en investigación de computación cuántica. Se nota en cómo trabajo: primeros principios, resultados medidos y explicaciones claras.",
    lead: "Antes de construir productos, pasé dos años investigando machine learning cuántico en la Universidad Nacional de Colombia. Aquí está lo que publiqué, y cómo esa forma de pensar marca mi ingeniería.",
    highlights: [
      "Codesarrollé los Variational Decision Diagrams (VDDs), entrenados con diferenciación automática en Python/JAX y evaluados en problemas de estado fundamental de los modelos de Ising con campo transverso y de Heisenberg.",
      "Evalué diagramas de decisión para simular QAOA y VQE; estudié estados de campo cuántico con redes neuronales para modelos bosónicos.",
    ],
    publicationLabel: "Artículo · Physical Review A · 2026",
    stats: {
      publicationCaption: "Artículo en Physical Review A",
      talksCaption: "Charlas · Póster en Tenerife · Qiskit Fall Fest",
      yearsCaption: "Investigación en computación cuántica",
      degreeValue: "Física",
    },
    areas: {
      vdd: {
        meta: "01 · VDD",
        title: "Diagramas de decisión variacionales",
        body: "Codesarrollé los Variational Decision Diagrams (VDDs), entrenados con diferenciación automática en Python/JAX y evaluados en problemas de estado fundamental de los modelos de Ising con campo transverso y de Heisenberg.",
      },
      qaoaVqe: {
        meta: "02 · QAOA · VQE",
        title: "Diagramas de decisión para algoritmos variacionales",
        body: "Evalué diagramas de decisión para simular QAOA y VQE.",
      },
      nqfs: {
        meta: "03 · NQFS",
        title: "Estados de campo cuántico con redes neuronales",
        body: "Estudié estados de campo cuántico con redes neuronales para modelos bosónicos.",
      },
    },
    talks: {
      ice9: {
        kind: "Póster",
        event: "ICE-9: Quantum Information in Spain",
        place: "Tenerife, España",
        detail: "Variational Decision Diagrams Quantum States",
      },
      qiskitFallFest: {
        kind: "Ponente",
        event: "Qiskit Fall Fest Colombia",
        place: "Colombia",
        detail:
          "Charla construida alrededor de Interactive VQDDs, una aplicación web para explorar el artículo.",
      },
    },
  },
  education: {
    physics: {
      title: "Pregrado en Física",
      institution: "Universidad Nacional de Colombia",
    },
    aiMicrodegree: {
      title: "Microgrado en Inteligencia Artificial",
      institution: "Fusemachines",
      note: "Proyecto: detección de piscinas en imágenes aéreas con YOLOv8 (PyTorch)",
    },
    webDiploma: {
      title: "Diplomado en Desarrollo de Aplicaciones Web",
      institution: "Universidad de Caldas y MinTIC",
    },
  },
  skills: {
    languages: {
      label: "Lenguajes",
      items: ["TypeScript", "JavaScript", "Python", "C#", "SQL"],
    },
    frontend: {
      label: "Frontend",
      items: [
        "React",
        "Next.js",
        "PWAs",
        "Angular",
        "Electron",
        "HTML/CSS",
        "Storybook",
        "Figma",
      ],
    },
    backend: {
      label: "Backend",
      items: [
        "FastAPI",
        "Node.js",
        "REST",
        "WebSockets",
        ".NET Web API",
        "Web scraping y automatización con OCR (Python)",
      ],
    },
    ai: {
      label: "IA",
      items: ["API de OpenAI", "RAG", "Tool/function calling"],
    },
    aiDev: {
      label: "Desarrollo asistido por IA",
      items: ["Cursor", "Claude"],
    },
    data: {
      label: "Datos",
      items: ["PostgreSQL", "SQLite", "Pinecone"],
    },
    cloud: {
      label: "Cloud y DevOps",
      items: [
        "AWS",
        "Railway",
        "Docker",
        "Coolify",
        "GitHub Actions",
        "CI/CD",
        "Git (GitHub, GitLab, Bitbucket)",
      ],
    },
  },
  contact: {
    role: "Ingeniero Fullstack y de Producto · React, TypeScript, FastAPI, LLMs y RAG",
    languages: "Español (nativo) · Inglés (B2+)",
    availability: "[añade tu fecha de inicio]",
    lookingFor: [
      "Roles remotos de ingeniería fullstack o de producto",
      "Productos donde la IA sea central, no decorativa",
      "Equipos que trabajen en inglés",
    ],
  },
  labels: {
    present: "Actualidad",
  },
} satisfies CvContent;
