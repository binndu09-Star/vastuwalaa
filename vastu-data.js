/* Vastuwalaa · interpretation content (approved by Tusharr, 2026-12-02).
   Everything Vastu-specific lives in this file
   so it can be reviewed and edited in one place. tone: "bom" | "ok" | "rever" */
window.VASTU_DATA = {
  status: "confirmed", // approved by Tusharr on 2026-12-02

  tons: {
    bom: "Traditionally favoured",
    ok: "Workable with care",
    rever: "Worth a closer look",
  },

  direcoes: {
    N: { nome: "North", sanscrito: "Uttara", nota: "associated with Kubera, wealth and new opportunities" },
    NE: { nome: "North-East", sanscrito: "Ishanya", nota: "the water corner, linked with clarity and calm" },
    E: { nome: "East", sanscrito: "Purva", nota: "the direction of the rising sun, health and beginnings" },
    SE: { nome: "South-East", sanscrito: "Agneya", nota: "the fire corner, linked with Agni and energy" },
    S: { nome: "South", sanscrito: "Dakshina", nota: "linked with strength and stability" },
    SW: { nome: "South-West", sanscrito: "Nairutya", nota: "the earth corner, linked with stability and relationships" },
    W: { nome: "West", sanscrito: "Paschima", nota: "linked with Varuna and steady gains" },
    NW: { nome: "North-West", sanscrito: "Vayavya", nota: "the air corner, linked with movement and support" },
  },

  espacos: {
    entrance: {
      rotulo: "Main entrance",
      pergunta: "Direction of the main door from the centre of the home",
      medir: "Stand at the centre of your home (the Brahmasthan) and face the main door. Hold your phone flat, away from metal, and read the compass bearing in degrees towards the door. That is the direction of your main entrance.",
      exemplo: "N",
      leituras: {
        N: ["bom", "A main door in the north is traditionally linked with Kubera and opportunity. In a full review Tusharr also checks exactly where the door sits along the wall, since Vastu divides each side into finer zones."],
        NE: ["bom", "A main door in the north-east is among the most favoured in Vastu, associated with clarity and fresh energy. Keep the threshold clean, bright and uncluttered."],
        E: ["bom", "A main door in the east welcomes the morning sun and is traditionally associated with health and new beginnings."],
        SE: ["ok", "South-east is the fire corner. An entrance here is workable, but its exact position along the wall matters, and that is what a review looks at."],
        S: ["ok", "A main door in the south is often misunderstood. Many work well; it depends on where the door sits along the south wall."],
        SW: ["rever", "A main door in the south-west is traditionally approached with the most care. A review looks at the exact door position and the practical options around it."],
        W: ["ok", "A main door in the west is generally workable and linked with steady gains. The exact door position along the wall is checked in a review."],
        NW: ["ok", "North-west is the air corner, linked with movement. An entrance here is workable and tends to bring activity; placement is checked in detail."],
      },
    },
    hall: {
      rotulo: "Hall / living room",
      pergunta: "Direction of the hall from the centre of the plan",
      medir: "Stand at the centre of your home (or mark it on your floor plan) and face the middle of the hall. The compass bearing towards it is the hall's direction.",
      exemplo: "NE",
      leituras: {
        N: ["bom", "A hall in the north suits gathering and welcoming guests, and keeps the home open towards opportunity."],
        NE: ["bom", "A light, open hall in the north-east is a classic Vastu choice. Keep this corner airy and avoid heavy furniture or storage here."],
        E: ["bom", "An east hall catches morning light, which Vastu values for health and a fresh start to the day."],
        SE: ["ok", "South-east is the fire corner and is usually kept for the kitchen. A hall here works with care, for example by placing electronics in this part of the room."],
        S: ["ok", "A south hall is workable. Heavier seating and storage along the south and west walls help keep it grounded."],
        SW: ["rever", "South-west is traditionally kept for the master bedroom. A hall here is possible, and a review looks at how the space is used and furnished."],
        W: ["ok", "A west hall is workable and suits an evening living room. Keep heavier furniture to the west side."],
        NW: ["ok", "North-west suits lively, social spaces and works well for a family room or guest seating."],
      },
    },
    kitchen: {
      rotulo: "Kitchen",
      pergunta: "Direction of the kitchen from the centre of the plan",
      medir: "Stand at the centre of your home (or mark it on your floor plan) and face the middle of the kitchen. The compass bearing towards it is the kitchen's direction.",
      exemplo: "SE",
      leituras: {
        N: ["rever", "The north is linked with water and wealth, so a kitchen here is reviewed carefully, especially where the stove sits."],
        NE: ["rever", "The north-east is the water corner and is traditionally kept light and calm, so a kitchen here is one of the first things a review looks at."],
        E: ["ok", "An east kitchen is workable and gets good morning light. Placing the stove in the kitchen's own south-east helps."],
        SE: ["bom", "South-east is the fire corner (Agneya) and the traditional first choice for a kitchen."],
        S: ["ok", "A south kitchen is workable; the stove placement inside the kitchen becomes more important."],
        SW: ["rever", "South-west is the earth corner and is usually kept for the master bedroom, so a kitchen here is reviewed carefully."],
        W: ["ok", "A west kitchen is workable. Placing the stove so the cook faces east is usually suggested."],
        NW: ["bom", "North-west is the accepted alternative to south-east for a kitchen in Vastu."],
      },
    },
    bedroom: {
      rotulo: "Bedroom",
      pergunta: "Direction of the bedroom from the centre of the plan",
      medir: "Stand at the centre of your home (or mark it on your floor plan) and face the middle of the bedroom. The compass bearing towards it is the bedroom's direction. This is the room's location, which is different from the way the bed faces.",
      exemplo: "SW",
      leituras: {
        N: ["ok", "A north bedroom suits children or younger members of the family."],
        NE: ["rever", "The north-east is traditionally kept light and open, so a master bedroom here is something a review looks at closely."],
        E: ["ok", "An east bedroom suits children and students, with good morning light."],
        SE: ["rever", "South-east is the fire corner, so a bedroom here is reviewed with care, especially for a couple."],
        S: ["bom", "A south bedroom is stable and restful, and works well for the head of the family."],
        SW: ["bom", "South-west (Nairutya) is the traditional first choice for the master bedroom, linked with stability."],
        W: ["bom", "A west bedroom is a good choice for children or as a second master bedroom."],
        NW: ["ok", "North-west suits guest rooms and grown children, as it is linked with movement."],
      },
    },
    bed: {
      rotulo: "Bed: head direction",
      pergunta: "Direction your head points while lying in bed",
      medir: "Lie in bed or stand at the headboard facing the foot of the bed, then turn around. The bearing towards the headboard wall is the direction your head points. This is a separate measurement from where the room sits in the plan.",
      exemplo: "S",
      leituras: {
        N: ["rever", "Sleeping with the head towards the north is traditionally avoided in Vastu."],
        NE: ["rever", "Head towards the north-east is usually not suggested for regular sleep."],
        E: ["bom", "Head towards the east is traditionally recommended, especially for students."],
        SE: ["ok", "Head towards the south-east is workable."],
        S: ["bom", "Head towards the south is the traditional first choice for restful sleep."],
        SW: ["bom", "Head towards the south-west is a good, stable position."],
        W: ["ok", "Head towards the west is workable, and some traditions suggest it for guests."],
        NW: ["ok", "Head towards the north-west is workable, though south or east are usually preferred."],
      },
    },
  },

  // Centre of the plan (Brahmasthan), used by the floor-plan tool in the blog
  brahmasthan: {
    nome: "Centre (Brahmasthan)",
    nota: "the centre of the plan, traditionally kept open, light and uncluttered",
    leituras: {
      hall: ["ok", "An open living area around the centre is workable, as long as the centre itself stays open and free of heavy furniture."],
      kitchen: ["rever", "A kitchen at the centre of the plan is one of the first things a review looks at, because the Brahmasthan is traditionally kept open."],
      bedroom: ["rever", "A bedroom at the centre of the plan is reviewed carefully, because the Brahmasthan is traditionally kept open and light."],
    },
  },

  guias: {
    "hall-entrada": {
      titulo: "Entrance Direction",
      sala: "Hall",
      corpo: [
        "The entrance is where a Vastu review begins. It sets how the home is approached and how you move from the door into the hall.",
        "To read it, stand at the centre of the home and face the main door. The compass bearing towards the door is the direction of the entrance. Vastu then divides each side of the house into finer zones, so two north-facing doors can read differently depending on where they sit along the wall.",
        "Tusharr also looks at what you see first on entering, whether the threshold is clear, and how the hall opens from the foyer.",
      ],
    },
    "hall-assentos": {
      titulo: "Seating Layout",
      sala: "Hall",
      corpo: [
        "In a hall, heavier sofas and cabinets usually sit along the south and west walls, so that people seated face north or east.",
        "The north-east part of the room is kept as light and open as possible, often with a window, plants or simply empty floor.",
        "A seat with its back directly to the main door is usually avoided. Screens and the TV often sit in the south-east part of the room.",
      ],
    },
    "cozinha-direcao": {
      titulo: "Kitchen Direction",
      sala: "Kitchen",
      corpo: [
        "The kitchen is located by drawing a line from the centre of the floor plan to the middle of the kitchen.",
        "South-east, the fire corner, is the traditional first choice. North-west is the accepted alternative.",
        "Kitchens in the north-east or south-west are the ones a review looks at most closely, because those corners are kept for water and for stability.",
      ],
    },
    "cozinha-fogao": {
      titulo: "Stove & Sink",
      sala: "Kitchen",
      corpo: [
        "Inside the kitchen, the stove ideally sits in the room's own south-east corner, placed so the cook faces east.",
        "The sink, as the water element, is usually placed towards the north-east of the kitchen.",
        "Fire and water are kept apart: the stove and sink are best not placed directly beside or opposite each other.",
      ],
    },
    "quarto-direcao": {
      titulo: "Bedroom Direction",
      sala: "Bedrooms",
      corpo: [
        "A bedroom's direction is its location in the plan, read from the centre of the home to the middle of the room.",
        "The master bedroom traditionally sits in the south-west. West and north-west suit children and guests.",
        "A master bedroom in the north-east is one of the things a review checks closely, since that corner is kept light.",
      ],
    },
    "quarto-cama": {
      titulo: "Bed Placement",
      sala: "Bedrooms",
      corpo: [
        "Bed orientation is a separate measurement from the room's location: it is the direction your head points while you sleep.",
        "Head towards the south or east is traditionally preferred, and head towards the north is avoided.",
        "The bed usually sits against a solid wall, not directly in line with the door, and not under a beam.",
      ],
    },
  },
};
