// Edit this file anytime to update your portfolio projects or lens copy.
const LENS_COPY = {
      all: "Independent digital creator, 3D & visual designer, and systems builder crafting production-ready PBR assets, editable commercial vectors, interactive web interfaces, and structured operational workflows.",
      "3d": "3D environment & PBR material creator engineering seamless 4K architectural texture libraries, clean quad-topology showcase meshes, and cross-pipeline real-time engine assets.",
      vector: "Commercial vector designer producing 100% editable, zero-dependency EPS/SVG packaging dielines, precision technical illustrations, and luxury editorial mockup suites.",
      web: "Front-end web and 4K motion creator building high-speed static web architecture, interactive browser utilities, technical SEO pipelines, and seamless UHD motion visuals.",
      systems: "Digital systems designer building structured workspace operating systems, formula-driven financial dashboards, and automated production workflows for teams and operators."
    };

    const PROJECTS = [
      {
        id: "archviz-vol2",
        title: "ArchViz Pro Surfaces — Vol. 2",
        category: "3d",
        categoryLabel: "3D & PBR",
        year: "2026",
        meta: "4K Seamless PBR · 20 Materials · Quad Mesh",
        image: "assets/pbr-archviz.jpg",
        summary: "Ultra-quality collection of 20 seamless 4096×4096 architectural & industrial PBR materials across heritage masonry, urban paving, luxury timber, and structural metals.",
        details: "Engineered as a cross-pipeline master release for real-time 3D engines and architectural visualization. Includes 220 lossless PBR texture maps across 4 curated material families, a clean 20-sphere quad showcase mesh (0 N-gons), and 1920×1080 studio renders with 5-map callout strips.",
        specs: [
          ["Resolution", "4096×4096 (4K) Seamless"],
          ["Total Maps", "220 Lossless PBR Maps"],
          ["Mesh Topology", "21,760 Quads · 0 N-gons"],
          ["Pipelines", "Built-in · URP · HDRP · Offline"]
        ]
      },
      {
        id: "motion-visuals",
        title: "4K Motion & Visual Asset Architecture",
        category: "web",
        categoryLabel: "Web & Motion",
        year: "2026",
        meta: "4K 60fps Loops · 8K Cutouts · Static Catalog",
        image: "assets/motion-cinema.jpg",
        summary: "Curated commercial motion library and high-speed static web storefront featuring 4K 60fps seamless loops, 8K transparent PNG assets, and automated programmatic SEO.",
        details: "Designed end-to-end with a custom static web architecture, interactive visual filtering, fullscreen 2× zoom preview inspection, and automated build-time generation of structured schema and sitemaps.",
        specs: [
          ["Media Formats", "4K 60fps MP4 · 8K Transparent PNG"],
          ["Interface", "Static Web + Fullscreen Inspector"],
          ["Automation", "Automated Schema & Sitemap Engine"],
          ["Performance", "Zero-Bloat Static Delivery"]
        ]
      },
      {
        id: "editable-vectors",
        title: "Commercial Editable Vector Library",
        category: "vector",
        categoryLabel: "Vectors & Design",
        year: "2026",
        meta: "240+ Pure-Vector Packs · Zero Dependencies",
        image: "assets/vector-systems.jpg",
        summary: "Extensive commercial library of 100% editable vector packaging dielines, precision heritage instruments, and seasonal luxury mockups built for print and brand design.",
        details: "Crafted to strict commercial vector production standards (5000×3500px artboards, pure vector paths with zero embedded raster images, filters, or missing-font dependencies) spanning 80+ curated volumes and 240+ individual vector assets.",
        specs: [
          ["Library Scale", "240+ Commercial Vector Assets"],
          ["File Formats", "EPS · SVG · 10MP JPG · PDF"],
          ["Specialties", "Packaging Dielines & Luxury Mockups"],
          ["Standards", "100% Editable · Zero Dependencies"]
        ]
      },
      {
        id: "interactive-web-tools",
        title: "Interactive Web Utilities & Publishing Suite",
        category: "web",
        categoryLabel: "Web & Motion",
        year: "2026",
        meta: "29+ Interactive Calculators · Technical SEO",
        image: "assets/digital-systems.jpg",
        summary: "High-speed static publishing platform featuring client-side financial, planning, and productivity calculators paired with structured long-form guides.",
        details: "Engineered for instant responsiveness and accessibility with a modular design system, 29+ interactive client-side calculators, structured editorial documentation, and automated sitemap and indexing workflows.",
        specs: [
          ["Interactive Tools", "29+ Client-Side Calculators"],
          ["Editorial Depth", "29+ Long-Form Guides"],
          ["Architecture", "Static HTML / CSS / Vanilla JS"],
          ["Indexing", "Automated Sitemap & Audit Pipeline"]
        ]
      },
      {
        id: "archviz-vol1",
        title: "ArchViz Pro Surfaces — Vol. 1",
        category: "3d",
        categoryLabel: "3D & PBR",
        year: "2026",
        meta: "4K Seamless PBR · 10 Interior Materials",
        image: "assets/pbr-archviz.jpg",
        summary: "Foundational collection of 10 seamless 4K interior architectural and industrial PBR surfaces calibrated for realistic lighting in real-time environments.",
        details: "Built for real-time 3D engines and interior visualization workflows. Features calibrated roughness, metallic, ambient occlusion, and normal detail for consistent shading under physically based lighting.",
        specs: [
          ["Resolution", "4096×4096 (4K) Seamless"],
          ["Material Count", "10 Interior & Industrial Surfaces"],
          ["Map Set", "Albedo · Normal · Roughness · AO · Height"],
          ["Usage", "Real-Time Engines & ArchViz"]
        ]
      },
      {
        id: "operational-systems",
        title: "Financial Trackers & Workspace Systems",
        category: "systems",
        categoryLabel: "Systems & Tools",
        year: "2026",
        meta: "Spreadsheet Dashboards · Operational Templates",
        image: "assets/digital-systems.jpg",
        summary: "Minimalist productivity operating systems and automated financial tracking dashboards built for clarity, KPI visibility, and daily execution.",
        details: "Combines clean visual hierarchy with formula-driven financial modeling, executive KPI summaries, project tracking workflows, and clean client-ready documentation.",
        specs: [
          ["Core Stack", "Spreadsheet Models & Workspace Systems"],
          ["Focus Areas", "Financial Tracking & Executive Ops"],
          ["Design", "Minimalist · Formula-Driven"],
          ["Delivery", "Ready-to-Deploy & Custom Builds"]
        ]
      }
    ];
