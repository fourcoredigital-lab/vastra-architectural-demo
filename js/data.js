const VASTRA_DATA = {
  projects: [
    {
      id: "obsidian-crest",
      title: "Obsidian Crest",
      category: "Sky Residences",
      location: "Kalawad Road, Rajkot",
      status: "Completed",
      year: 2025,
      priceCr: 3.4,
      priceLabel: "₹3.40 Cr",
      floors: 14,
      areaSqFt: "4,150 sq.ft",
      summary: "Board-formed concrete and copper-louvred sky villas with private lift lobbies.",
      image: "assets/images/obsidian-crest.jpg",
      blueprintImage: "assets/images/obsidian-crest-blueprint.jpg",
      specs: [
        "4 BHK + Duplex Sky Deck",
        "Acoustic Double Glazing",
        "EV Ready Private Garage"
      ]
    },
    {
      id: "copper-monolith",
      title: "Copper Monolith",
      category: "Commercial",
      location: "150 Ft Ring Road, Rajkot",
      status: "Ongoing",
      year: 2027,
      priceCr: 5.8,
      priceLabel: "₹5.80 Cr",
      floors: 14,
      areaSqFt: "6,800 sq.ft",
      summary: "Architectural headquarters and gallery tower anchored by a double-height atrium.",
      image: "assets/images/copper-monolith.jpg",
      blueprintImage: "assets/images/obsidian-crest-blueprint.avif",
      specs: [
        "Column-Free Floor Plates",
        "Solar Facade Fins",
        "Dedicated VIP Drop-Off"
      ]
    },
    {
      id: "courtyard-atelier",
      title: "Courtyard Atelier",
      category: "Penthouses",
      location: "University Road, Rajkot",
      status: "Completed",
      year: 2024,
      priceCr: 4.1,
      priceLabel: "₹4.10 Cr",
      floors: 14,
      areaSqFt: "4,900 sq.ft",
      summary: "Brutalist garden terraces wrapping shaded limestone colonnades.",
      image: "assets/images/courtyard-atelier.avif",
      blueprintImage: "assets/images/obsidian-crest-blueprint.avif",
      specs: [
        "Private Plunge Pool",
        "Cross-Ventilated Loggias",
        "Bespoke Brass Hardware"
      ]
    }
  ],
  floorMatrixTowers: {
    "Tower A — Obsidian Crest": {
      baseRatePerSqFt: 11800,
      floors: [
        { floor: 14, units: "Penthouse A", status: "Available", area: 5400, facing: "West Horizon" },
        { floor: 13, units: "1301 / 1302", status: "Reserved", area: 4150, facing: "North-East" },
        { floor: 12, units: "1201 / 1202", status: "Available", area: 4150, facing: "East" },
        { floor: 11, units: "1101 / 1102", status: "Sold", area: 4150, facing: "South-West" },
        { floor: 10, units: "1001 / 1002", status: "Available", area: 3920, facing: "East" },
        { floor: 9, units: "901 / 902", status: "Sold", area: 3920, facing: "North" },
        { floor: 8, units: "801 / 802", status: "Reserved", area: 3920, facing: "East" },
        { floor: 7, units: "701 / 702", status: "Available", area: 3780, facing: "North-East" },
        { floor: 6, units: "601 / 602", status: "Sold", area: 3780, facing: "West" },
        { floor: 5, units: "501 / 502", status: "Available", area: 3780, facing: "East" },
        { floor: 4, units: "401 / 402", status: "Sold", area: 3650, facing: "South" },
        { floor: 3, units: "301 / 302", status: "Reserved", area: 3650, facing: "East" },
        { floor: 2, units: "201 / 202", status: "Sold", area: 3650, facing: "North" },
        { floor: 1, units: "Lobby & Lounge", status: "Amenity", area: 6200, facing: "Atrium" }
      ]
    },
    "Tower B — Copper Monolith": {
      baseRatePerSqFt: 13400,
      floors: [
        { floor: 14, units: "Executive Crown", status: "Available", area: 7200, facing: "360° Sky" },
        { floor: 13, units: "1301", status: "Available", area: 6800, facing: "Ring Road" },
        { floor: 12, units: "1201", status: "Reserved", area: 6800, facing: "Ring Road" },
        { floor: 11, units: "1101", status: "Sold", area: 6800, facing: "East" },
        { floor: 10, units: "1001", status: "Available", area: 6400, facing: "North" },
        { floor: 9, units: "901", status: "Sold", area: 6400, facing: "South" },
        { floor: 8, units: "801", status: "Available", area: 6400, facing: "East" },
        { floor: 7, units: "701", status: "Reserved", area: 6100, facing: "West" },
        { floor: 6, units: "601", status: "Sold", area: 6100, facing: "North" },
        { floor: 5, units: "501", status: "Available", area: 6100, facing: "East" },
        { floor: 4, units: "401", status: "Sold", area: 5900, facing: "South" },
        { floor: 3, units: "301", status: "Available", area: 5900, facing: "East" },
        { floor: 2, units: "Gallery Deck", status: "Amenity", area: 8000, facing: "Atrium" },
        { floor: 1, units: "Grand Concourse", status: "Amenity", area: 9500, facing: "Boulevard" }
      ]
    }
  }
};