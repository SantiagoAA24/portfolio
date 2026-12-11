import type { CvContent } from "./types";

export const en = {
  headline:
    "Fullstack & Product Engineer · React · TypeScript · FastAPI · LLMs & RAG",
  location: "Bogotá, Colombia (UTC−5)",
  remote: "Open to remote",
  summary:
    "Fullstack engineer with 4+ years building web and AI products end to end, from data model and APIs to the interface users work in. Designed and shipped an LLM assistant with tool-calling and RAG that is in production for an Ecopetrol Group platform, and delivered software for clients in Colombia, the U.S., and Mexico. Physicist from Universidad Nacional de Colombia, co-author of a quantum machine learning paper in Physical Review A. Looking for remote fullstack or product engineering roles where AI is core to the product.",
  hero: {
    status: "Open to remote · Fullstack & Product Engineer",
    titleBefore: "Fullstack engineer building ",
    titleAccent: "AI products",
    titleAfter: ", from data model to interface.",
    lead: "Designed and shipped an LLM assistant with tool-calling and RAG, in production for an Ecopetrol Group platform. Physicist from Universidad Nacional de Colombia, co-author of a quantum machine learning paper in Physical Review A.",
    whoami: {
      stack: "React · TypeScript · FastAPI",
      ai: "LLMs · RAG · tool calling",
      research: "Phys. Rev. A 113, 052431",
      status: "open to remote",
    },
    stats: {
      since: { value: "2022", caption: "Shipping products since" },
      countries: {
        value: "3",
        caption: "Countries with clients · CO · US · MX",
      },
      paper: {
        value: "1",
        caption: "Quantum ML paper in Physical Review A",
      },
    },
  },
  employers: {
    intelisoft: {
      company: "Intelisoft Software",
      location: "Bogotá",
      engagement: "Contract",
    },
    candelasoft: {
      company: "Candelasoft",
      location: "Bogotá",
      engagement: "Concurrent contract",
      description:
        "Industrial automation software for a German manufacturing client.",
    },
  },
  roles: {
    prisma: {
      title: "Fullstack & AI Engineer",
      context: "PRISMA platform for a CENIT (Ecopetrol Group) contractor",
      highlights: [
        "Built the React/TypeScript frontend of PRISMA, a multi-role platform that runs contracts, service orders, management of change (MOC) and technical queries, integrating 5 .NET REST APIs behind a single interface; co-designed its entity-relationship data model.",
        "Designed and built an AI assistant end to end, including a dedicated .NET Web API that orchestrates the LLM (OpenAI, model-agnostic), tool calls and RAG, so users can ask plain-language questions about contracts and processes instead of navigating complex screens and filters; now in production.",
        "Implemented tool-calling over the platform's existing API endpoints, within each user's permissions, so the assistant can combine several endpoints to answer cross-process questions no single screen covers.",
        "Made the assistant context-aware and analytical: it guides users step by step based on where they are in the app, and turns questions into charts and Excel exports.",
        "Built a RAG pipeline over unstructured documents (embeddings + vector database) for semantic Q&A and for grouping documents by topic.",
      ],
    },
    clientProjects: {
      title: "Fullstack Developer",
      context: "Client projects",
      highlights: [
        "Delivered web and mobile products for clients in Colombia, the U.S., and Mexico, from requirements and Figma design to Dockerized deployments on AWS and Railway, including domain setup.",
        "Built a full-stack web app from scratch for a U.S. business: turned its business model into complete Figma mockups, then shipped a React frontend with a content admin panel, quote requests and a product cart.",
        "Rebuilt a product catalog for a chemical-products supplier (React + FastAPI) with a shopping cart and a quote-request flow.",
        "Redesigned and rebuilt a Colombian company's website in React from a new Figma design, replacing its legacy site.",
      ],
    },
    candelasoft: {
      title: "Fullstack Developer",
      highlights: [
        "Built control interfaces in React + Electron (Linux, macOS, Windows) that let factory operators configure and run robotic arms guided by computer-vision models, bridging the mechatronics, AI and software teams.",
        "Created a Storybook component library and frontend project standards used across 4 concurrent projects; rebuilt two frontends from Figma designs over REST, WebSockets and MQTT.",
        "Redesigned the database schema from the business model; it became the base for all subsequent projects.",
        "Proposed a hybrid backend architecture in FastAPI (microservices, each built as a hexagonal ports-and-adapters service), letting several teams work in parallel without conflicts and swap AI models per service.",
        "Maintained an OCR + web-scraping tool that automated invoice data entry into an SAP-style system.",
      ],
    },
  },
  projects: {
    smallBusinessApps: {
      name: "Small-business apps in production",
      summary:
        "Point-of-sale with DIAN electronic invoicing, and appointment-booking PWAs for two local businesses; self-hosted on a VPS with Docker and Coolify.",
    },
    quantumPapers: {
      name: "QuantumPapers",
      summary:
        "Semantic search over quantum ML papers from arXiv (Next.js SSR + RAG).",
    },
    interactiveVqdds: {
      name: "Interactive VQDDs",
      summary:
        "Web app for exploring my research paper, used in my Qiskit Fall Fest Colombia talk.",
    },
  },
  research: {
    position: {
      title: "Undergraduate Researcher, Quantum Computing",
      group: "Superconductivity & Nanotechnology Group",
      institution: "Universidad Nacional de Colombia",
    },
    homeBody:
      "I studied physics at Universidad Nacional de Colombia and spent two years in quantum computing research. It shows in how I work: first principles, measured results, and clear explanations.",
    lead: "Before building products, I spent two years researching quantum machine learning at Universidad Nacional de Colombia. Here is what I published, and how that way of thinking shapes my engineering.",
    highlights: [
      "Co-developed Variational Decision Diagrams (VDDs), trained with automatic differentiation in Python/JAX, benchmarked on transverse-field Ising and Heisenberg ground-state problems.",
      "Benchmarked decision diagrams for simulating QAOA and VQE; studied neural-network quantum field states for bosonic models.",
    ],
    publicationLabel: "Journal article · Physical Review A · 2026",
    stats: {
      publicationCaption: "Paper in Physical Review A",
      talksCaption: "Talks · Tenerife poster · Qiskit Fall Fest",
      yearsCaption: "Quantum computing research",
      degreeValue: "Physics",
    },
    areas: {
      vdd: {
        meta: "01 · VDD",
        title: "Variational decision diagrams",
        body: "Co-developed Variational Decision Diagrams (VDDs), trained with automatic differentiation in Python/JAX, benchmarked on transverse-field Ising and Heisenberg ground-state problems.",
      },
      qaoaVqe: {
        meta: "02 · QAOA · VQE",
        title: "Decision diagrams for variational algorithms",
        body: "Benchmarked decision diagrams for simulating QAOA and VQE.",
      },
      nqfs: {
        meta: "03 · NQFS",
        title: "Neural-network quantum field states",
        body: "Studied neural-network quantum field states for bosonic models.",
      },
    },
    talks: {
      ice9: {
        kind: "Poster",
        event: "ICE-9: Quantum Information in Spain",
        place: "Tenerife, Spain",
        detail: "Variational Decision Diagrams Quantum States",
      },
      qiskitFallFest: {
        kind: "Speaker",
        event: "Qiskit Fall Fest Colombia",
        place: "Colombia",
        detail:
          "Talk built around Interactive VQDDs, a web app for exploring the paper.",
      },
    },
  },
  education: {
    physics: {
      title: "B.Sc. Physics",
      institution: "Universidad Nacional de Colombia",
    },
    aiMicrodegree: {
      title: "Microdegree in Artificial Intelligence",
      institution: "Fusemachines",
      note: "Project: pool detection in aerial imagery with YOLOv8 (PyTorch)",
    },
    webDiploma: {
      title: "Diploma in Web Application Development",
      institution: "Universidad de Caldas & MinTIC",
    },
  },
  skills: {
    languages: {
      label: "Languages",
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
        "Web scraping & OCR automation (Python)",
      ],
    },
    ai: {
      label: "AI",
      items: ["OpenAI API", "RAG", "Tool/function calling"],
    },
    aiDev: {
      label: "AI-assisted development",
      items: ["Cursor", "Claude"],
    },
    data: {
      label: "Data",
      items: ["PostgreSQL", "SQLite", "Pinecone"],
    },
    cloud: {
      label: "Cloud & DevOps",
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
    role: "Fullstack & Product Engineer · React, TypeScript, FastAPI, LLMs & RAG",
    languages: "Spanish (native) · English (B2+)",
    availability: "[add your start date]",
    lookingFor: [
      "Remote fullstack or product engineering roles",
      "Products where AI is core, not decorative",
      "English-speaking teams",
    ],
  },
  labels: {
    present: "Present",
  },
} satisfies CvContent;
