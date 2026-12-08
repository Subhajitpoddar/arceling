/* ==========================================================================
   ARCELING INTERIORS — CONTENT LAYER
   Edit this single file to replace the demo studio content, projects,
   services, process, testimonials, journal entries and contact details.
   No frameworks. No build step.
   ========================================================================== */

window.ARCELING = {
  site: {
    name: "Arceling",
    legalName: "Arceling Interiors",
    descriptor: "Interior Architecture & Design",
    tagline: "Spaces with a quiet echo.",
    email: "studio@arceling.com",
    phone: "+91\u00a000000\u00a000000",
    phoneHref: "+910000000000",
    whatsapp: "910000000000",
    address: ["Kolkata, West Bengal", "India"],
    hours: "Mon – Fri, 10:00 – 18:30 IST",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "Pinterest", href: "https://www.pinterest.com/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/" }
    ],
    // Connect this to Formspree, Basin, Netlify Forms, a cPanel PHP handler,
    // or any endpoint accepting a JSON POST. Leave empty for demo mode.
    formEndpoint: "",
    locationLabel: "Kolkata, India"
  },

  stats: [
    { value: 10, suffix: "+", label: "Years of design practice" },
    { value: 48, suffix: "+", label: "Spaces brought to life" },
    { value: 6, suffix: "", label: "Design disciplines" },
    { value: 92, suffix: "%", label: "Client referral rate" }
  ],

  projects: [
    {
      id: "golden-residence",
      index: "01",
      title: "The Golden Residence",
      category: "Residential",
      type: "Luxury Apartment",
      location: "Kolkata, India",
      year: "2024",
      area: "3,200 sq ft",
      duration: "9 months",
      image: "assets/images/archive/bedroom-suite.jpg",
      alt: "Warm contemporary bedroom with layered cove lighting, a grey upholstered bed and a framed abstract artwork.",
      gallery: [
        {
          image: "assets/images/archive/bedroom-suite.jpg",
          alt: "The principal bedroom at The Golden Residence, with warm cove lighting and a tailored grey palette."
        },
        {
          image: "assets/images/archive/ceiling-gold-detail.jpg",
          alt: "A detail of the layered ceiling and chandelier at The Golden Residence."
        },
        {
          image: "assets/images/archive/ceiling-sculpture.jpg",
          alt: "Sculptural backlit ceiling detail in the entrance hall."
        }
      ],
      summary: "A calm, luminous apartment where warm light, tactile stone and tailored joinery create a sense of quiet arrival.",
      narrative: [
        "The Golden Residence began with a simple question: how do you make a city apartment feel both generous and deeply private? Our answer was to slow everything down. Circulation was clarified, storage was pushed into the architecture, and light became the primary material.",
        "A restrained palette of warm plaster, smoked oak, brushed brass and ivory stone carries through the public rooms. In the bedrooms, layered cove lighting replaces overhead glare, creating an atmosphere that changes gently from morning to evening.",
        "Every detail was drawn, prototyped and reviewed on site — from the shadow gaps around the wardrobes to the precise temperature of the brass. The result is a home that feels composed rather than decorated."
      ],
      scope: ["Spatial planning", "Interior architecture", "Custom joinery", "Lighting design", "Furniture curation"],
      featured: true,
      size: "large"
    },
    {
      id: "urban-serenity",
      index: "02",
      title: "Urban Serenity",
      category: "Residential",
      type: "Modern Home",
      location: "Bengaluru, India",
      year: "2023",
      area: "2,650 sq ft",
      duration: "7 months",
      image: "assets/images/ceiling-living-cove.jpg",
      alt: "Open-plan living and dining space with a curved stepped gypsum false ceiling, warm amber cove lighting and track spotlights.",
      gallery: [
        {
          image: "assets/images/ceiling-living-cove.jpg",
          alt: "The living and dining room at Urban Serenity, crowned by a curved gypsum cove false ceiling."
        },
        {
          image: "assets/images/archive/wood-ceiling.jpg",
          alt: "Timber ceiling detail with integrated downlights."
        },
        {
          image: "assets/images/archive/ceiling-modern.jpg",
          alt: "Layered plaster ceiling with a soft perimeter glow."
        }
      ],
      summary: "A family home composed around light, greenery and the easy rituals of everyday life.",
      narrative: [
        "Urban Serenity is a study in bringing the outside in. The existing house had beautiful garden views but turned its back on them. We reorganized the ground floor around a long, open living room that now opens directly onto the landscape.",
        "Materials were chosen for the way they age: solid teak, linen, hand-finished plaster and leather. Nothing is too precious to be lived on. A deep sofa, a low table and a generous rug anchor the room without closing it off.",
        "The palette shifts from room to room but the temperature stays constant — warm, tactile and unhurried. It is a home designed for bare feet and long conversations."
      ],
      scope: ["Interior design", "Space planning", "Furniture design", "Landscape coordination", "Art curation"],
      featured: true,
      size: "small"
    },
    {
      id: "executive-suite",
      index: "03",
      title: "The Executive Suite",
      category: "Commercial",
      type: "Workplace",
      location: "Mumbai, India",
      year: "2024",
      area: "5,400 sq ft",
      duration: "11 months",
      image: "assets/images/ceiling-office-baffle.jpg",
      alt: "Executive boardroom featuring an acoustic timber baffle and dark matte plaster false ceiling with recessed linear warm LED channels.",
      gallery: [
        {
          image: "assets/images/ceiling-office-baffle.jpg",
          alt: "The executive boardroom at The Executive Suite with acoustic timber baffle false ceiling."
        },
        {
          image: "assets/images/project-office-alt.jpg",
          alt: "A light-filled meeting room with a long timber table and black-framed windows."
        },
        {
          image: "assets/images/project-01.jpg",
          alt: "The open lounge and kitchen at The Executive Suite, with soft seating and a stone island."
        }
      ],
      summary: "A leadership workplace that feels more like a members' club than an office — warm, social and deliberately un-corporate.",
      narrative: [
        "The brief asked for a workplace that could host focused work, private meetings and client conversations without ever feeling institutional. We treated the floor plate as a sequence of rooms rather than a field of desks.",
        "A warm timber spine organizes the plan. Meeting rooms sit behind fluted glass; the lounge opens to the city; a long stone island becomes the social heart of the studio. Acoustic felt, deep carpets and soft lighting keep the atmosphere calm.",
        "The result is a space that supports concentration and hospitality in equal measure — a workplace that behaves like a well-run home."
      ],
      scope: ["Workplace strategy", "Interior architecture", "Acoustic design", "FF&E", "Wayfinding"],
      featured: true,
      size: "small"
    },
    {
      id: "minimal-living",
      index: "04",
      title: "Minimal Living",
      category: "Residential",
      type: "Contemporary Apartment",
      location: "Kolkata, India",
      year: "2023",
      area: "1,850 sq ft",
      duration: "6 months",
      image: "assets/images/archive/ceiling-minimal.jpg",
      alt: "Minimal gypsum false ceiling with thin continuous lines of warm LED light and a sculptural ceiling fan.",
      gallery: [
        {
          image: "assets/images/project-06.jpg",
          alt: "The garden-facing living room at Minimal Living."
        },
        {
          image: "assets/images/archive/ceiling-minimal.jpg",
          alt: "A minimal plaster ceiling with a continuous line of warm light."
        },
        {
          image: "assets/images/archive/wood-ceiling.jpg",
          alt: "Warm timber ceiling detail above the dining area."
        }
      ],
      summary: "An exercise in subtraction: fewer objects, better proportions and a home that breathes.",
      narrative: [
        "Minimal Living is not about emptiness. It is about editing until only the essential remains. The apartment was stripped back to its shell, then rebuilt with a disciplined palette and a small number of beautifully made things.",
        "Built-in storage absorbs the practical needs of a young family. A single run of oak joinery conceals the kitchen, media and utility functions. The furniture is low, quiet and comfortable.",
        "Soft light, natural fibres and a few personal objects give the space its warmth. The result is calm without coldness — a home that feels lighter the longer you spend in it."
      ],
      scope: ["Interior design", "Joinery design", "Lighting", "Furniture curation", "Styling"],
      featured: true,
      size: "large"
    },
    {
      id: "grand-retreat",
      index: "05",
      title: "The Grand Retreat",
      category: "Residential",
      type: "Luxury Villa",
      location: "Goa, India",
      year: "2022",
      area: "7,800 sq ft",
      duration: "16 months",
      image: "assets/images/hero-ceiling.jpg",
      alt: "Luxury contemporary living room at twilight with a multi-layered walnut timber and gypsum false ceiling and warm cove lighting.",
      gallery: [
        {
          image: "assets/images/hero-ceiling.jpg",
          alt: "The Grand Retreat living pavilion with walnut slatted and gypsum false ceiling."
        },
        {
          image: "assets/images/project-03.jpg",
          alt: "A quieter lounge within the villa, layered in grey and ivory."
        },
        {
          image: "assets/images/archive/ceiling-mosaic.jpg",
          alt: "A sculptural ceiling and chandelier detail in the villa's formal salon."
        }
      ],
      summary: "A tropical retreat where architecture, interior and landscape are treated as one continuous experience.",
      narrative: [
        "The Grand Retreat sits under a canopy of mature trees. Our approach was to let the landscape lead, keeping the interiors low, open and deeply shaded.",
        "A sequence of pavilions replaces the conventional villa plan. Each room opens to a garden or courtyard; deep overhangs keep the sun at a distance. Materials are robust and local: laterite, teak, lime plaster and hand-glazed tile.",
        "Inside, the mood is relaxed and generous. Furniture is arranged for conversation, not display. The house is designed to be lived in with sandy feet and a drink in hand."
      ],
      scope: ["Interior architecture", "Furniture design", "Lighting design", "Bespoke joinery", "Site coordination"],
      featured: true,
      size: "full"
    },
    {
      id: "modern-atelier",
      index: "06",
      title: "The Modern Atelier",
      category: "Commercial",
      type: "Creative Studio",
      location: "Kolkata, India",
      year: "2024",
      area: "2,100 sq ft",
      duration: "5 months",
      image: "assets/images/about.jpg",
      alt: "Creative studio with a slatted timber ceiling, a large round mirror, cane-front credenza and herringbone oak floor.",
      gallery: [
        {
          image: "assets/images/about.jpg",
          alt: "The reception and material library at The Modern Atelier."
        },
        {
          image: "assets/images/archive/ceiling-sculpture.jpg",
          alt: "A backlit sculptural ceiling detail in the studio's meeting room."
        },
        {
          image: "assets/images/archive/ceiling-gold-detail.jpg",
          alt: "Layered lighting detail above the studio's sample library."
        }
      ],
      summary: "A compact studio for a creative practice: part workshop, part salon, entirely personal.",
      narrative: [
        "The Modern Atelier is a small studio with a big personality. The client wanted a space that could host focused work, material reviews and the occasional dinner. The plan is simple: one long worktable, one generous library, one quiet room.",
        "A slatted timber ceiling brings warmth and acoustic softness. Cane, blackened steel and oak create a tactile counterpoint. A large round mirror borrows light from the window and makes the narrow plan feel generous.",
        "Every element does at least two things. The credenza is also a sample archive. The meeting table is also a dining table. The result is a studio that works hard without looking like it."
      ],
      scope: ["Interior design", "Bespoke furniture", "Material library", "Lighting", "Brand environment"],
      featured: true,
      size: "small"
    }
  ],

  services: [
    {
      id: "residential",
      index: "01",
      title: "Residential Interior Design",
      short: "Homes that hold the rhythm of the people who live in them.",
      description: "From apartments to villas, we design complete residential interiors around the way you actually live. We handle spatial planning, materials, joinery, lighting and furniture as one considered whole.",
      deliverables: ["Concept and spatial direction", "Material and finish palette", "Custom joinery drawings", "Lighting and furniture plan", "Site supervision and styling"]
    },
    {
      id: "commercial",
      index: "02",
      title: "Commercial Interior Design",
      short: "Workplaces and hospitality spaces with a distinct point of view.",
      description: "We create commercial interiors that balance brand, function and atmosphere. Our work spans workplaces, studios, boutiques and hospitality environments, delivered with the same care as a private home.",
      deliverables: ["Brand and spatial alignment", "Workplace planning", "Acoustic and lighting strategy", "FF&E selection", "Contractor coordination"]
    },
    {
      id: "space-planning",
      index: "03",
      title: "Space Planning & Layout",
      short: "The quiet architecture of a room: circulation, proportion and light.",
      description: "Good interiors begin with a good plan. We test layouts against daily routines, storage demands, natural light and structural constraints before a single material is selected.",
      deliverables: ["Existing-condition survey", "Test-fit layouts", "Circulation and storage strategy", "Furniture blocking", "Lighting and services coordination"]
    },
    {
      id: "visualisation",
      index: "04",
      title: "3D Visualisation & Rendering",
      short: "See the atmosphere before the first wall is built.",
      description: "Our visualisations are designed to communicate material, light and mood — not just geometry. They give clients and contractors a shared reference point and reduce costly surprises on site.",
      deliverables: ["Photorealistic stills", "Material studies", "Lighting studies", "Walkthrough sequences", "Design iteration"]
    },
    {
      id: "furniture",
      index: "05",
      title: "Furniture & Lighting Design",
      short: "Pieces made for the room they live in.",
      description: "We design bespoke furniture and lighting where the market cannot offer the right proportion, finish or function. Each piece is developed with trusted makers and detailed for daily life.",
      deliverables: ["Bespoke furniture design", "Material and hardware selection", "Lighting specification", "Prototyping and samples", "Maker coordination"]
    },
    {
      id: "turnkey",
      index: "06",
      title: "Turnkey Interior Solutions",
      short: "One studio, one point of accountability, from first sketch to final key.",
      description: "For clients who want a single, calm point of contact, we manage the complete interior process: design, procurement, contractors, installation and styling. You receive one schedule, one budget and one studio accountable for the result.",
      deliverables: ["Design and documentation", "Procurement management", "Contractor coordination", "Quality control", "Installation and handover"]
    }
  ],

  process: [
    {
      index: "01",
      title: "Discover",
      text: "We begin by listening. A site visit, a long conversation and a close look at how you live or work give us the brief behind the brief."
    },
    {
      index: "02",
      title: "Concept",
      text: "We translate the brief into a clear spatial idea, supported by mood, material and light. You see the direction before we commit to detail."
    },
    {
      index: "03",
      title: "Design",
      text: "Layouts, joinery, materials, lighting and furniture are resolved together. Visualisations and samples make the design tangible."
    },
    {
      index: "04",
      title: "Execute",
      text: "We coordinate makers, contractors and suppliers, review work on site and protect the design intent through every trade."
    },
    {
      index: "05",
      title: "Deliver",
      text: "We style, photograph and hand over a complete space. The final walkthrough is as considered as the first sketch."
    }
  ],

  testimonials: [
    {
      quote: "They listened for the things we could not articulate. The apartment feels like us — only calmer, warmer and more considered.",
      name: "Sample Client A",
      project: "The Golden Residence",
      note: "Residential"
    },
    {
      quote: "The studio brought clarity to a complicated brief without ever making the process feel heavy. Every decision had a reason.",
      name: "Sample Client B",
      project: "The Executive Suite",
      note: "Workplace"
    },
    {
      quote: "What impressed us most was the care at the end — the styling, the lighting, the small details. It felt complete before we moved in.",
      name: "Sample Client C",
      project: "The Grand Retreat",
      note: "Residential"
    }
  ],

  journal: [
    {
      index: "01",
      category: "Material Studies",
      date: "12 May 2025",
      title: "The quiet power of a lime-plaster wall",
      excerpt: "Why we keep returning to mineral finishes — and how the right surface can make a room feel older, softer and more alive.",
      image: "assets/images/archive/wood-ceiling.jpg",
      alt: "Warm timber ceiling detail with a linear light.",
      body: [
        "Lime plaster is one of the oldest finishes in the book, and one of the most forgiving. It moves with a building, repairs without leaving a scar and carries light in a way that flat paint never can.",
        "We use it where a room needs softness without pattern. A hand-applied wall absorbs a little of the glare from a window, blurs the edge between ceiling and wall and gives the eye somewhere gentle to rest.",
        "The finish is never perfectly uniform — and that is the point. The subtle shifts in tone record the hand of the person who applied it. In a world of perfect digital surfaces, that small imperfection feels like luxury."
      ]
    },
    {
      index: "02",
      category: "Process",
      date: "28 March 2025",
      title: "Before the mood board: five questions we always ask",
      excerpt: "A good interior begins long before a palette. These are the conversations that shape the first sketch.",
      image: "assets/images/project-04.jpg",
      alt: "Warm living room with a low sofa, timber table and garden view.",
      body: [
        "We rarely begin a project with a colour. We begin with the ordinary details of a day: where you put your keys, where you sit with coffee, how often you host, what you want to see when you look up from your laptop.",
        "The second conversation is about storage — not the amount, but the rhythm of it. The third is about light: when it arrives, where it lands and how the room should feel after dark. The fourth is about the things you already own and love. The fifth is about the life you want the space to make possible.",
        "Only after those conversations do we reach for materials. By then, the palette has almost chosen itself."
      ]
    },
    {
      index: "03",
      category: "Light",
      date: "09 February 2025",
      title: "Designing for the hour after sunset",
      excerpt: "The most important lighting plan is the one you never notice. A study in layered, low-glare residential light.",
      image: "assets/images/archive/ceiling-gold-detail.jpg",
      alt: "Layered ceiling with a warm concealed light and chandelier.",
      body: [
        "A room changes at dusk. The window stops doing its work, and the lighting plan takes over. This is the hour most interiors are designed for — and the hour most lighting schemes get wrong.",
        "We design in layers: a soft ambient wash, task light exactly where it is needed, and a low pool of light for the evening. Everything is dimmable, warm and shielded from direct view. Glare is the enemy of atmosphere.",
        "The goal is not to make the room bright. It is to make it legible, comfortable and quietly beautiful after the sun has gone. The best compliment we receive is that nobody notices the lighting at all."
      ]
    }
  ],

  values: [
    {
      index: "01",
      title: "Listen before drawing",
      text: "The best brief is rarely the first one. We ask, observe and test assumptions before committing to a direction."
    },
    {
      index: "02",
      title: "Edit with intent",
      text: "Restraint is a design decision. We remove what does not earn its place so the essential can breathe."
    },
    {
      index: "03",
      title: "Detail is the design",
      text: "A shadow gap, a door handle, the temperature of a light — these are not finishing touches. They are the experience."
    },
    {
      index: "04",
      title: "Make it last",
      text: "We specify materials and makers that will age with grace. A room should feel better in five years, not tired."
    }
  ]
};
