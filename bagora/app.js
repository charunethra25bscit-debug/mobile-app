(() => {
  const STORAGE_KEY = "bagora_webapp_v1";

  const CATEGORIES = [
    { id: "food", label: "Food", icon: "🥫" },
    { id: "water", label: "Water", icon: "💧" },
    { id: "medicine", label: "Medicine", icon: "💊" },
    { id: "flashlight", label: "Flashlight", icon: "🔦" },
    { id: "documents", label: "Essential Documents", icon: "📄" },
  ];

  const RESPONSE_GUIDE = {
    id: "response",
    icon: "📋",
    shortTitle: "Response Plan",
    title: "Before, During & After Response Guidelines",
    hint: "Universal 3-phase disaster framework",
    summary:
      "A universal community & household response plan covering what to do before a disaster strikes, during the active emergency, and after the immediate danger passes.",
    overview:
      "Every emergency—whether flood, earthquake, cyclone, landslide, or fire—follows three critical phases. Preparing ahead, acting decisively during the event, and recovering safely afterward protects your household and neighbors.",
    warningSigns: [
      "Official weather, seismic, or civil-defense alerts on radio or mobile",
      "Sudden environmental changes: rising water, ground shaking, smoke, or slope cracks",
      "Power or cellular network disruptions during severe weather",
    ],
    safetyFacts: [
      { metric: "BEFORE", detail: "Pack your 72-hour go-bag, secure your home, and set two meeting points" },
      { metric: "DURING", detail: "Protect life first—evacuate or take cover; never delay for belongings" },
      { metric: "AFTER", detail: "Wait for official all-clear, avoid hazards, check neighbors, and restock" },
    ],
    before: [
      "Identify the top hazards in your area (floods, earthquakes, cyclones, landslides, or fires).",
      "Pack and maintain a 72-hour Bagora go-bag (food, water, medicine, flashlight, essential documents).",
      "Set a Primary and Backup family meeting point, plus an out-of-area ICE contact.",
      "Learn how to shut off main electricity, gas, and water valves, and test smoke alarms monthly.",
      "Practice emergency drills twice a year and coordinate support for elderly or mobility-impaired neighbors.",
    ],
    during: [
      "Stay calm, follow official alerts, and take immediate protective action for the active hazard.",
      "Grab your Bagora go-bag only if it is within reach and does not delay your escape.",
      "Never walk or drive through floodwater, never use elevators during fires/quakes, and stay clear of glass.",
      "Use SMS text messages instead of voice calls to keep emergency lines clear, or use the SOS Beacon.",
      "If trapped, conserve energy and signal rescuers with 3 short whistle blasts or tapping on pipes.",
    ],
    after: [
      "Wait for the official all-clear before returning home or entering damaged areas.",
      "Check yourself and household members for injuries and administer basic first aid.",
      "Inspect for gas leaks, downed power lines, broken glass, and structural cracks before staying indoors.",
      "Boil or purify drinking water until municipal safety is confirmed, and discard contaminated food.",
      "Account for everyone at your family meeting point, assist neighbors, document damage, and restock your go-bag.",
    ],
    dos: [
      "Keep calm and follow official advisories",
      "Account for every family member & neighbor",
      "Use SMS and whistle signals to conserve battery",
    ],
    donts: [
      "Do not spread unverified rumors",
      "Do not re-enter unsafe structures early",
      "Do not touch downed wires or floodwater",
    ],
    items: [
      "Sealed drinking water & ready meals",
      "First aid kit & prescription meds",
      "Waterproof LED flashlight & whistle",
      "Government IDs & emergency cash",
    ],
  };

  const GUIDES = [
    {
      id: "earthquake",
      icon: "🌍",
      shortTitle: "Earthquake",
      title: "Earthquake Preparedness & Safety",
      hint: "Drop, Cover, and Hold On",
      summary:
        "Sudden ground shaking caused by tectonic plate movement along fault lines. Most injuries come from falling debris and broken glass—not building collapse.",
      overview:
        "Earthquakes strike without warning and can trigger aftershocks, landslides, gas leaks, fires, and tsunamis near coasts. Preparing your home ahead of time and reacting in the first 5 seconds dramatically lowers injury risk.",
      warningSigns: [
        "Sudden rumbling, roaring sound, or sharp rolling floor motion",
        "Swinging light fixtures, rattling windows, and shifting furniture",
        "Official seismic early-warning alert on your phone",
      ],
      safetyFacts: [
        { metric: "DROP", detail: "Drop onto hands and knees before shaking knocks you down" },
        { metric: "COVER", detail: "Cover your head and neck under a sturdy table or desk" },
        { metric: "HOLD ON", detail: "Hold on to your shelter until shaking completely stops" },
      ],
      before: [
        "Anchor tall bookshelves, TVs, wardrobes, and water heaters securely to wall studs.",
        "Move heavy or breakable items to lower shelves and secure cabinet latches.",
        "Identify safe cover spots (under sturdy tables, away from windows) in every room.",
        "Keep sturdy closed-toe shoes, a whistle, and an LED flashlight beside every bed.",
        "Learn how to shut off your home's main gas, water, and electricity valves.",
        "Practice Drop, Cover, and Hold On with your household twice a year.",
      ],
      during: [
        "Indoors: DROP to your hands and knees, COVER your head and neck under a sturdy desk or table, and HOLD ON until shaking stops.",
        "Stay away from glass windows, mirrors, hanging lights, and tall bookcases—do not run outside mid-quake.",
        "In bed: Stay in bed, curl up, and shield your head and neck firmly with a pillow.",
        "Outdoors: Move into an open area away from buildings, streetlights, trees, and utility wires.",
        "Driving: Pull over safely away from bridges, overpasses, and power lines; stay inside with your seatbelt fastened.",
      ],
      after: [
        "Expect aftershocks and be ready to Drop, Cover, and Hold On again at any moment.",
        "Put on sturdy shoes before walking to protect your feet from broken glass and debris.",
        "Check for gas leaks—if you smell gas or hear hissing, evacuate immediately without flipping electrical switches.",
        "Inspect walls, chimneys, and stairs for deep cracks before staying inside.",
        "Use SMS text messages instead of voice calls to keep mobile networks open for rescue teams.",
        "If near the coast and shaking lasts 20+ seconds, move to high ground immediately for possible tsunami.",
      ],
      dos: [
        "Protect your head & neck immediately",
        "Stay indoors until shaking stops",
        "Check on neighbors & elderly",
      ],
      donts: [
        "Do not stand in doorways",
        "Do not use elevators after a quake",
        "Do not light matches near suspected gas",
      ],
      items: [
        "Emergency whistle",
        "Waterproof LED flashlight & batteries",
        "First aid kit & N95 dust masks",
        "Government IDs & emergency cash",
      ],
    },
    {
      id: "flood",
      icon: "🌊",
      shortTitle: "Flood",
      title: "Flood Preparedness & Safety",
      hint: "Turn around, don't drown",
      summary:
        "Overflow of water onto normally dry land from heavy rain, river swell, or storm surge. Just 15 cm of moving water can knock down an adult.",
      overview:
        "Flash floods can develop within minutes of intense upstream rain or dam release, carrying hidden debris, sewage, and live electrical hazards. Preparation before rain begins—and never entering moving water—saves lives.",
      warningSigns: [
        "Intense rainfall upstream or continuous heavy downpours for hours",
        "Rapidly rising street drains, streams, or muddy water runoff",
        "Official flash flood watch, warning, or dam-release advisory",
      ],
      safetyFacts: [
        { metric: "15 cm (6 in)", detail: "Moving water can knock an adult off their feet" },
        { metric: "30 cm (1 ft)", detail: "Moving water can float and stall most passenger cars" },
        { metric: "60 cm (2 ft)", detail: "Rushing water can sweep away SUVs and pickup trucks" },
      ],
      before: [
        "Pack your Bagora go-bag with 3 days of sealed water, ready food, medicines, flashlight, and IDs in waterproof pouches.",
        "Move valuables, electronics, chemicals, and important documents to upper floors or high shelves.",
        "Identify the fastest evacuation route to higher ground from home, school, and work.",
        "Learn how to shut off main electricity, gas, and water valves before floodwater reaches your home.",
        "Clear roof gutters, downspouts, and nearby street storm drains if safe to do so.",
        "Keep your vehicle fuel tank at least half-full and park away from low-lying creeks or basements.",
      ],
      during: [
        "Evacuate immediately to higher ground if authorities advise or water begins rising.",
        "Never walk, swim, or drive through floodwaters—turn around, don't drown.",
        "Stay away from bridges over fast-moving water, storm drains, and downed power lines.",
        "Turn off main electricity at the breaker if water enters your home and the panel is dry and safe to reach.",
        "If trapped inside a rising flood, move to the highest floor or roof (never a closed attic) and signal with a flashlight or whistle.",
      ],
      after: [
        "Return home only after local authorities declare the area safe and structurally sound.",
        "Avoid all standing floodwater—it often hides sharp debris, sewage, and live electrical currents.",
        "Boil tap water or use purification tablets until municipal water is officially cleared.",
        "Have a qualified electrician inspect wet outlets, breakers, and appliances before restoring power.",
        "Photograph waterlines and damage for relief/insurance claims, and discard food or medicines touched by floodwater.",
      ],
      dos: [
        "Evacuate early before roads submerge",
        "Carry waterproof IDs, cash & meds",
        "Monitor official battery radio alerts",
      ],
      donts: [
        "Never drive around road barricades",
        "Never touch wet electrical switches",
        "Never let children play near drains",
      ],
      items: [
        "Sealed drinking water (3L/person/day)",
        "Water purification tablets",
        "Government IDs in waterproof pouch",
        "Waterproof LED flashlight & whistle",
      ],
    },
    {
      id: "cyclone",
      icon: "🌀",
      shortTitle: "Cyclone",
      title: "Cyclone & High Winds",
      hint: "Shelter inland early",
      summary:
        "Rotating storm systems bringing destructive winds, torrential rain, and coastal storm surge. Coastal and low-lying areas should evacuate early.",
      overview:
        "Tropical cyclones (also called hurricanes or typhoons) generate severe wind gusts, flying debris, prolonged power outages, and coastal flooding. Storm surge is often the deadliest hazard.",
      warningSigns: [
        "Falling barometric pressure and steadily intensifying wind gusts",
        "High coastal swells, rough surf, and dark spiraling cloud bands",
        "Official cyclone warning or coastal evacuation order",
      ],
      before: [
        "Charge phones, 20,000 mAh power banks, and LED flashlights to 100%.",
        "Secure loose outdoor items, flowerpots, signboards, and roof sheets.",
        "Store at least 72 hours of sealed drinking water and ready meals.",
        "Trim weak tree branches near windows and roof lines.",
      ],
      during: [
        "Stay indoors in an interior windowless room on the lowest safe floor.",
        "Unplug non-essential appliances to protect against power surges.",
        "Never step outside during the calm 'eye'—fierce winds return from the opposite side.",
      ],
      after: [
        "Wait for the official all-clear before leaving your shelter.",
        "Avoid fallen trees, broken glass, flooded roads, and downed power lines.",
        "Photograph structural damage before beginning cleanup or repairs.",
      ],
      dos: ["Follow evacuation orders early", "Keep battery radio tuned", "Stay clear of glass windows"],
      donts: ["Do not go outside during the eye", "Avoid coastal roads", "Do not rely solely on Wi-Fi"],
      items: ["Charged power bank & cables", "Sealed drinking water", "Non-perishable ready meals"],
    },
    {
      id: "landslide",
      icon: "⛰️",
      shortTitle: "Landslide",
      title: "Landslide & Mudslide",
      hint: "Move away from the slope",
      summary:
        "Rapid downhill movement of rock, soil, and debris triggered by heavy rain, earthquakes, or unstable slopes. Mudslides can travel faster than a person can run.",
      overview:
        "Landslides frequently occur on steep hillsides, burned wildland areas, or saturated slopes after days of rain. They can strike suddenly, burying roads and homes within seconds.",
      warningSigns: [
        "New cracks in walls, driveways, or sloping ground; tilting trees or fences",
        "Sudden muddy, debris-filled water in normally clear hillside streams",
        "Faint rumbling sound, cracking timber, or shifting boulders upslope",
      ],
      before: [
        "Learn whether your home or commute crosses steep slopes or drainage channels.",
        "Keep hillside drains and culverts clear of leaves and debris.",
        "Plan an evacuation route perpendicular to (not down) the slope path.",
      ],
      during: [
        "Evacuate immediately if you hear rumbling or see ground cracking—do not wait.",
        "Move out of the slide's path to higher, stable ground on the side.",
        "If escape is impossible indoors, curl into a tight ball and protect your head.",
      ],
      after: [
        "Stay away from the slide area—secondary slides often follow for days.",
        "Watch for broken gas lines, downed wires, and damaged road edges.",
        "Report trapped neighbors or blocked roads to rescue services immediately.",
      ],
      dos: ["Listen for unusual rumbling", "Evacuate perpendicular to slope", "Stay alert during heavy rain"],
      donts: ["Do not cross mud-covered roads", "Do not return until cleared", "Do not build near unstable cliffs"],
      items: ["Emergency whistle", "Waterproof LED flashlight", "First aid kit & N95 masks"],
    },
    {
      id: "fire",
      icon: "🔥",
      shortTitle: "Fire",
      title: "Fire Prevention & Evacuation",
      hint: "Get low, get out, stay out",
      summary:
        "Smoke and toxic gases spread faster than flames. Prevent home fires early, know two exits from every room, and close doors behind you as you evacuate.",
      overview:
        "Most home fire fatalities are caused by toxic smoke inhalation rather than burns. Fire doubles in size roughly every 30–60 seconds—practicing a 2-minute evacuation plan and keeping smoke alarms working are the strongest defenses.",
      warningSigns: [
        "Smoke alarm sounding, burning plastic/wire odor, or visible haze",
        "Warm or hot closed door, doorknob, or smoke seeping under a door",
        "Flickering lights, overloaded power strips, or dry red-flag wildfire alerts",
      ],
      safetyFacts: [
        { metric: "PASS", detail: "Extinguisher: Pull pin, Aim at base, Squeeze handle, Sweep side to side" },
        { metric: "2 Exits", detail: "Know two ways out of every room and keep hallways completely clear" },
        { metric: "Stop-Drop", detail: "If clothes catch fire: Stop, Drop to the ground, Cover face, and Roll" },
      ],
      before: [
        "Test smoke alarms every month and replace batteries at least once a year.",
        "Keep an ABC fire extinguisher in the kitchen/exit path and learn the PASS method.",
        "Never leave cooking unattended, and keep towels, curtains, and paper away from stoves.",
        "Avoid overloading electrical outlets or running frayed cords under rugs.",
        "Clear dry leaves, firewood, and flammable clutter within 1.5 m of exterior walls.",
        "Plan two escape routes from every room and mark a family meeting point outside.",
      ],
      during: [
        "Shout 'FIRE!' to alert everyone and evacuate immediately—leave all belongings behind.",
        "Feel closed doors with the back of your hand before opening; if hot, use your second exit.",
        "Stay low / crawl beneath smoke where air is cooler and easier to breathe.",
        "Close every door behind you as you leave to slow the spread of flames and smoke.",
        "Always use stairs—never elevators—and call Fire & Rescue (101 / 112) once safely outside.",
        "If trapped, seal door gaps with wet towels, open a window slightly for air, and signal with a flashlight or bright cloth.",
      ],
      after: [
        "Stay out—never re-enter a burned building for pets or valuables until fire officials clear it.",
        "Meet at your designated family meeting point and account for every household member.",
        "Wear an N95 mask outdoors if wildfire or structural smoke haze persists.",
        "Seek immediate medical care for burns, dizziness, or smoke inhalation.",
        "Have utilities and structural framing inspected before turning power or gas back on.",
      ],
      dos: [
        "Close doors behind you while exiting",
        "Use stairs only & crawl under smoke",
        "Gather at your outside meeting point",
      ],
      donts: [
        "Never use elevators during a fire",
        "Never re-enter for valuables or pets",
        "Never pour water on grease or electrical fires",
      ],
      items: [
        "N95 / dust masks",
        "Emergency whistle",
        "Waterproof LED flashlight",
        "First aid kit & burn dressings",
      ],
    },
    {
      id: "heatwave",
      icon: "☀️",
      shortTitle: "Heatwave",
      title: "Extreme Heatwave",
      hint: "Hydrate & cool down",
      summary:
        "Prolonged heat can trigger heat exhaustion or heatstroke. Check on elders and hydrate before feeling thirsty.",
      warningSigns: [
        "Dizziness, nausea, heavy sweating, or muscle cramps",
        "Multiple days far above seasonal high temperatures",
        "Confusion or hot dry skin (call medical help immediately)",
      ],
      before: [
        "Stock ORS electrolyte sachets and cool drinking water.",
        "Prepare shades or curtains for sun-facing windows.",
        "Locate nearby public cooling centers.",
      ],
      during: [
        "Stay indoors during peak heat (11 AM – 4 PM) when possible.",
        "Sip water frequently and wear loose, light-colored cotton.",
        "Cool down with wet towels on wrists, neck, and armpits.",
      ],
      after: [
        "Continue hydrating into the evening as heat eases.",
        "Ventilate rooms once outdoor air is cooler than inside.",
        "Check in on vulnerable neighbors daily.",
      ],
      dos: ["Use ORS when sweating heavily", "Wear a wide hat outdoors", "Rest in shade"],
      donts: ["Never leave kids/pets in cars", "Limit excess caffeine", "Avoid midday workouts"],
      items: ["ORS / electrolyte sachets", "Drinking water (3L/person/day)", "Hygiene wipes & sanitizer"],
    },
    {
      id: "outage",
      icon: "⚡",
      shortTitle: "Outage",
      title: "Power Outage Safety",
      hint: "Preserve power & food",
      summary:
        "Extended blackouts affect lighting, refrigeration, medical devices, and water pumps. Prepare backups ahead of storms.",
      warningSigns: [
        "Flickering lights during storms or peak grid demand",
        "Utility notice for rolling outages or repair work",
        "Sudden loss of street lighting and Wi-Fi",
      ],
      before: [
        "Keep a 20,000 mAh power bank charged monthly.",
        "Freeze water bottles to help keep the fridge cold longer.",
        "Know manual release levers for electric gates or doors.",
      ],
      during: [
        "Use LED flashlights instead of open-flame candles.",
        "Keep fridge and freezer doors closed as much as possible.",
        "Unplug sensitive appliances to avoid return power surges.",
      ],
      after: [
        "Turn appliances back on one by one once power stabilizes.",
        "Discard perishable food kept above 4°C for more than 4 hours.",
        "Recharge power banks and check spare batteries.",
      ],
      dos: ["Check on elderly neighbors", "Use battery lanterns", "Keep small emergency cash"],
      donts: ["Never run generators indoors", "No unattended candles", "Don't reopen fridge often"],
      items: ["Charged power bank & cables", "LED flashlight + spare batteries", "Emergency cash (small bills)"],
    },
  ];

  const QUIZ = [
    {
      q: "During an earthquake while indoors, what is the safest immediate action?",
      options: [
        "Run outside through the nearest exit",
        "Drop, Cover under a sturdy table, and Hold On",
        "Stand inside a doorway",
        "Take the elevator to the ground floor",
      ],
      answer: 1,
      explain: "Running outside exposes you to falling glass and debris. Drop, Cover, and Hold On protects your head and neck.",
    },
    {
      q: "How much moving floodwater can knock an adult off their feet?",
      options: ["15 cm (6 inches)", "60 cm (2 feet)", "1 meter (3.3 feet)", "Only chest-deep water"],
      answer: 0,
      explain: "Just 15 cm (6 inches) of fast-moving water can knock you down. Always turn around and avoid flooded paths.",
    },
    {
      q: "In a cyclone, what should you do during the calm 'eye' of the storm?",
      options: [
        "Go outside and start cleaning debris",
        "Drive to inspect coastal damage",
        "Remain safely indoors—fierce winds will return",
        "Open all windows permanently",
      ],
      answer: 2,
      explain: "The calm eye is temporary; the opposite eyewall brings sudden, destructive winds from the reverse direction.",
    },
    {
      q: "How should you move through a smoke-filled corridor during a fire?",
      options: [
        "Walk upright as fast as possible",
        "Stay low / crawl beneath the smoke",
        "Wait in the elevator lobby",
        "Open all doors to ventilate the fire",
      ],
      answer: 1,
      explain: "Heat and toxic smoke rise. Cooler, cleaner air stays closest to the floor—and closing doors slows fire spread.",
    },
    {
      q: "Which whistle pattern is universally recognized as a distress signal?",
      options: [
        "One long continuous blast",
        "Three short blasts, repeated",
        "Random rapid whistling",
        "Two soft whistles",
      ],
      answer: 1,
      explain: "Three short blasts (pause and repeat) is the standard emergency distress signal.",
    },
    {
      q: "How much drinking water per person per day is recommended in a 72-hour go-bag?",
      options: ["0.5 liters", "1 liter", "3 liters", "10 liters"],
      answer: 2,
      explain: "Plan at least 3 liters of safe drinking water per person per day for drinking and basic sanitation.",
    },
    {
      q: "What is an early warning sign of an approaching landslide on a hillside?",
      options: [
        "Clear, calm stream water",
        "New ground cracks, tilting trees, or muddy debris in streams",
        "Drop in indoor humidity",
        "Steady breeze from the west",
      ],
      answer: 1,
      explain: "Ground cracks, tilting trees/fences, and sudden muddy water in streams signal unstable saturated slopes—evacuate immediately.",
    },
  ];

  function createDefaultState() {
    return {
      theme: "light",
      drillAlert: false,
      profile: null,
      checklistVersion: 2,
      checklist: [
        // Food
        { id: "fd-1", title: "Non-perishable ready meals (3-day supply)", category: "food", priority: "essential", qty: "9 packs", note: "Canned beans, rice pouches, ready-to-eat meals", packed: true, custom: false },
        { id: "fd-2", title: "High-energy protein bars & dry fruit", category: "food", priority: "essential", qty: "12 bars", note: "No cooking or water needed", packed: true, custom: false },
        { id: "fd-3", title: "Manual can opener & utensils", category: "food", priority: "essential", qty: "1 set", note: "Keep with canned food", packed: false, custom: false },
        { id: "fd-4", title: "Infant / special diet food", category: "food", priority: "optional", qty: "3 days", note: "Adjust for household needs", packed: false, custom: false },
        // Water
        { id: "wt-1", title: "Sealed drinking water (3L/person/day)", category: "water", priority: "essential", qty: "9 L", note: "Rotate every 6 months", packed: true, custom: false },
        { id: "wt-2", title: "Water purification tablets / filter straw", category: "water", priority: "essential", qty: "1 pack", note: "Backup if tap supply fails", packed: false, custom: false },
        { id: "wt-3", title: "Collapsible water storage pouch", category: "water", priority: "recommended", qty: "2 L", note: "For refilling at relief stations", packed: false, custom: false },
        // Medicine
        { id: "md-1", title: "First aid kit (bandages, gauze, antiseptic)", category: "medicine", priority: "essential", qty: "1 kit", note: "Include medical tape & gloves", packed: true, custom: false },
        { id: "md-2", title: "Prescription medications (7-day supply)", category: "medicine", priority: "essential", qty: "7 days", note: "Store in waterproof pouch with Rx", packed: false, custom: false },
        { id: "md-3", title: "Pain relievers, ORS & fever medicine", category: "medicine", priority: "essential", qty: "1 pack", note: "Include electrolyte sachets", packed: false, custom: false },
        { id: "md-4", title: "N95 / dust masks & hand sanitizer", category: "medicine", priority: "recommended", qty: "4 masks", note: "Protects against smoke & dust", packed: true, custom: false },
        // Flashlight
        { id: "fl-1", title: "Waterproof LED flashlight", category: "flashlight", priority: "essential", qty: "2", note: "Keep one beside your bed", packed: true, custom: false },
        { id: "fl-2", title: "Spare alkaline / rechargeable batteries", category: "flashlight", priority: "essential", qty: "2 sets", note: "Check charge every 3 months", packed: false, custom: false },
        { id: "fl-3", title: "Charged 20,000 mAh power bank & cables", category: "flashlight", priority: "essential", qty: "1", note: "Top up monthly", packed: true, custom: false },
        { id: "fl-4", title: "Emergency whistle & glow sticks", category: "flashlight", priority: "recommended", qty: "1 set", note: "3 short blasts for help", packed: false, custom: false },
        // Essential Documents
        { id: "dc-1", title: "Government IDs & passport copies", category: "documents", priority: "essential", qty: "1 set", note: "Sealed waterproof zip pouch", packed: true, custom: false },
        { id: "dc-2", title: "Medical records & insurance policies", category: "documents", priority: "essential", qty: "1 set", note: "Include blood group & allergies", packed: false, custom: false },
        { id: "dc-3", title: "Emergency cash (small denominations)", category: "documents", priority: "essential", qty: "Reserve", note: "Card terminals fail in outages", packed: false, custom: false },
        { id: "dc-4", title: "Printed emergency contact & map card", category: "documents", priority: "essential", qty: "1 card", note: "Backup if phone battery dies", packed: false, custom: false },
      ],
      contacts: [
        { id: "srv-112", name: "All-in-One Emergency", role: "Police / Fire / Ambulance", phone: "112", service: true, ice: false },
        { id: "srv-108", name: "Medical Ambulance", role: "Emergency Medical Services", phone: "108", service: true, ice: false },
        { id: "srv-101", name: "Fire & Rescue", role: "Fire Department", phone: "101", service: true, ice: false },
        { id: "srv-1078", name: "Disaster Control", role: "Evacuation Helpline", phone: "1078", service: true, ice: false },
        { id: "ice-1", name: "Ananya Rao", role: "Family (Primary ICE)", phone: "+91 98400 11223", service: false, ice: true },
        { id: "ice-2", name: "Dr. Karthik Menon", role: "Family Physician", phone: "+91 98400 44556", service: false, ice: true },
        { id: "ice-3", name: "Suresh Kumar", role: "Neighbor / Floor Warden", phone: "+91 98400 77889", service: false, ice: false },
      ],
      drillSteps: {},
      meetingPrimary: "Community Park North Gate",
      meetingBackup: "District High School Courtyard",
      bestQuizScore: null,
      showWelcome: true,
      accounts: [],
    };
  }

  let state = loadState();
  let authMode = "signin"; // "signin" | "register"
  let activeTab = "home";
  let selectedGuideId = null;
  let guidePhase = "before";
  let showQuiz = false;
  let quizIndex = 0;
  let quizScore = 0;
  let quizPicked = null;
  let bagCategory = "all";
  let bagStatus = "all";
  let bagQuery = "";
  let bagMode = "checklist"; // "checklist" | "guide"
  let guideQuery = "";
  let loginHousehold = 2;
  let lastCoords = null;

  const appView = document.getElementById("appView");
  const bottomNav = document.getElementById("bottomNav");
  const sheetBackdrop = document.getElementById("sheetBackdrop");
  const sheetBody = document.getElementById("sheetBody");
  const strobeOverlay = document.getElementById("strobeOverlay");
  const toastEl = document.getElementById("toast");
  const clockEl = document.getElementById("statusClock");
  const onlineBadge = document.getElementById("onlineBadge");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = { ...createDefaultState(), ...JSON.parse(raw) };
      if (parsed.checklistVersion !== 2) {
        const customItems = (parsed.checklist || []).filter((i) => i.custom);
        parsed.checklist = [...customItems, ...createDefaultState().checklist];
        parsed.checklistVersion = 2;
      }
      return parsed;
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function makeSalt() {
    return Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  }

  async function hashPassword(password, salt) {
    const input = `${salt}:${password}`;
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(input);
      const buf = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    // Lightweight fallback for non-secure file:// contexts where SubtleCrypto is unavailable
    let h = 2166136261;
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fnv-${(h >>> 0).toString(16)}`;
  }

  function findAccount(email) {
    const target = email.trim().toLowerCase();
    return (state.accounts || []).find((a) => a.email.toLowerCase() === target) || null;
  }

  function logout() {
    state.profile = null;
    state.showWelcome = false;
    authMode = "signin";
    saveState();
    closeSheet();
    toast("You have been logged out");
    render();
  }

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    clockEl.textContent = `${hh}:${mm}`;
    onlineBadge.textContent = navigator.onLine ? "READY" : "OFFLINE";
  }

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.add("hidden"), 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function getInitials(name) {
    const parts = (name || "B").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "B";
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getReadiness() {
    const total = state.checklist.length;
    const packed = state.checklist.filter((i) => i.packed).length;
    const pct = total ? Math.round((packed / total) * 100) : 0;
    const essTotal = state.checklist.filter((i) => i.priority === "essential").length;
    const essPacked = state.checklist.filter((i) => i.priority === "essential" && i.packed).length;
    return { total, packed, pct, essTotal, essPacked };
  }

  function ringMarkup(pct) {
    const r = 44;
    const c = 2 * Math.PI * r;
    const dash = c * (1 - pct / 100);
    const color = state.theme === "dark" ? "#ffffff" : "#0a2540";
    return `
      <div class="ring-box">
        <svg width="108" height="108" viewBox="0 0 108 108">
          <circle cx="54" cy="54" r="${r}" fill="none" stroke="var(--surface-alt)" stroke-width="10"/>
          <circle cx="54" cy="54" r="${r}" fill="none" stroke="${color}" stroke-width="10"
            stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${dash}"
            transform="rotate(-90 54 54)"/>
        </svg>
        <div class="ring-label">
          <strong>${pct}%</strong>
          <small>READY</small>
        </div>
      </div>
    `;
  }

  function openSheet(html) {
    sheetBody.innerHTML = `<div class="sheet-handle"></div>${html}`;
    sheetBackdrop.classList.remove("hidden");
  }

  function closeSheet() {
    sheetBackdrop.classList.add("hidden");
    sheetBody.innerHTML = "";
  }

  function buildSosMessage() {
    const name = state.profile?.name || "Bagora User";
    const loc = lastCoords
      ? ` GPS: ${lastCoords.lat.toFixed(5)}, ${lastCoords.lng.toFixed(5)}.`
      : "";
    return `SOS EMERGENCY from ${name} (via Bagora). I need urgent help. Planned safe meeting point: ${state.meetingPrimary}.${loc}`;
  }

  function openSosSheet() {
    const msg = buildSosMessage();
    openSheet(`
      <h3 style="margin:0 0 4px;font-size:20px;">🚨 Emergency SOS</h3>
      <p style="margin:0 0 14px;font-size:12.5px;color:var(--muted);">One-tap emergency actions and copyable alert message.</p>
      <a href="tel:112" class="btn btn-danger btn-full" style="text-decoration:none;">Call Emergency Services (112)</a>
      <div class="two-col" style="margin:10px 0 12px;">
        <a href="tel:108" class="btn btn-outline" style="text-decoration:none;">Medical 108</a>
        <a href="tel:101" class="btn btn-outline" style="text-decoration:none;">Fire 101</a>
      </div>
      <div class="two-col" style="margin-bottom:14px;">
        <button class="btn btn-outline" id="gpsBtn" type="button">📍 Add GPS</button>
        <button class="btn btn-outline" id="beaconBtn" type="button">🔦 SOS Beacon</button>
      </div>
      <div class="card" style="background:var(--surface-alt);margin-bottom:12px;">
        <div style="font-size:11px;font-weight:800;color:var(--muted);margin-bottom:5px;">PREPARED EMERGENCY SMS</div>
        <div id="sosMsgPreview" style="font-size:12.5px;line-height:1.45;">${escapeHtml(msg)}</div>
        <button class="btn btn-link" id="copySosBtn" type="button" style="padding:8px 0 0;">Copy Message</button>
      </div>
      <p style="font-size:11.5px;color:var(--muted);text-align:center;margin:0 0 10px;">
        Whistle tip: Blow 3 short blasts, pause, and repeat to signal rescuers.
      </p>
      <button class="btn btn-outline btn-full" id="closeSosBtn" type="button">Close</button>
    `);

    document.getElementById("copySosBtn").onclick = () => {
      navigator.clipboard?.writeText(buildSosMessage()).catch(() => {});
      toast("SOS message copied to clipboard");
    };
    document.getElementById("beaconBtn").onclick = () => {
      closeSheet();
      strobeOverlay.classList.remove("hidden");
    };
    document.getElementById("gpsBtn").onclick = () => {
      if (!navigator.geolocation) {
        toast("Geolocation unavailable in this browser");
        return;
      }
      toast("Fetching GPS coordinates...");
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          lastCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          document.getElementById("sosMsgPreview").textContent = buildSosMessage();
          toast("GPS coordinates attached");
        },
        () => toast("Location permission denied or unavailable")
      );
    };
    document.getElementById("closeSosBtn").onclick = closeSheet;
  }

  function openProfileSheet() {
    const p = state.profile;
    openSheet(`
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
        <div class="avatar-btn" style="width:46px;height:46px;font-size:16px;">${getInitials(p?.name)}</div>
        <div>
          <strong style="font-size:16px;display:block;">${escapeHtml(p?.name || "Neighbor")}</strong>
          <span style="font-size:12px;color:var(--muted);">Household of ${p?.householdSize || 1} • Offline Ready</span>
        </div>
      </div>
      <div style="font-size:11.5px;font-weight:800;color:var(--muted);margin-bottom:8px;">APPEARANCE</div>
      <div class="two-col" style="margin-bottom:14px;">
        <button class="btn ${state.theme === "light" ? "btn-primary" : "btn-outline"}" id="themeLightBtn" type="button">Light</button>
        <button class="btn ${state.theme === "dark" ? "btn-primary" : "btn-outline"}" id="themeDarkBtn" type="button">Dark</button>
      </div>
      <button class="btn btn-outline btn-full" id="sheetAlertBtn" type="button" style="margin-bottom:8px;">
        ${state.drillAlert ? "Disable Practice Alert Banner" : "Simulate Weather Alert Banner"}
      </button>
      <button class="btn btn-outline btn-full" id="sheetResetBagBtn" type="button" style="margin-bottom:8px;">Reset Bag Checklist</button>
      <button class="btn btn-outline btn-full" id="sheetSignOutBtn" type="button" style="color:var(--crimson);">Log Out</button>
    `);

    document.getElementById("themeLightBtn").onclick = () => { state.theme = "light"; saveState(); applyTheme(); closeSheet(); render(); };
    document.getElementById("themeDarkBtn").onclick = () => { state.theme = "dark"; saveState(); applyTheme(); closeSheet(); render(); };
    document.getElementById("sheetAlertBtn").onclick = () => { state.drillAlert = !state.drillAlert; saveState(); closeSheet(); render(); };
    document.getElementById("sheetResetBagBtn").onclick = () => {
      state.checklist = createDefaultState().checklist;
      saveState();
      closeSheet();
      toast("Checklist reset to defaults");
      render();
    };
    document.getElementById("sheetSignOutBtn").onclick = logout;
  }

  function openAddItemSheet() {
    openSheet(`
      <h3 style="margin:0 0 12px;font-size:18px;">Add Go-Bag Item</h3>
      <input id="itemTitleIn" class="field" placeholder="Item name (e.g. Spare prescription glasses)" />
      <div class="two-col">
        <select id="itemCatIn" class="select">
          ${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join("")}
        </select>
        <input id="itemQtyIn" class="field" value="1" placeholder="Qty" />
      </div>
      <select id="itemPriIn" class="select">
        <option value="essential">Essential</option>
        <option value="recommended">Recommended</option>
        <option value="optional">Optional</option>
      </select>
      <input id="itemNoteIn" class="field" placeholder="Note or expiry hint (optional)" />
      <button id="saveItemBtn" class="btn btn-primary btn-full" type="button">Add to Bag</button>
    `);
    document.getElementById("saveItemBtn").onclick = () => {
      const title = document.getElementById("itemTitleIn").value.trim();
      if (!title) return toast("Please enter an item name");
      state.checklist.unshift({
        id: "custom-" + Date.now(),
        title,
        category: document.getElementById("itemCatIn").value,
        priority: document.getElementById("itemPriIn").value,
        qty: document.getElementById("itemQtyIn").value.trim() || "1",
        note: document.getElementById("itemNoteIn").value.trim(),
        packed: false,
        custom: true,
      });
      saveState();
      closeSheet();
      toast("Item added to emergency bag");
      render();
    };
  }

  function openContactSheet(existing = null) {
    openSheet(`
      <h3 style="margin:0 0 12px;font-size:18px;">${existing ? "Edit Contact" : "Add Emergency Contact"}</h3>
      <input id="cNameIn" class="field" placeholder="Full name" value="${escapeHtml(existing?.name || "")}" />
      <input id="cRoleIn" class="field" placeholder="Relationship / Role (e.g. Sister, Doctor)" value="${escapeHtml(existing?.role || "")}" />
      <input id="cPhoneIn" class="field" placeholder="Phone number" value="${escapeHtml(existing?.phone || "")}" />
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;margin:4px 0 14px;">
        <input id="cIceIn" type="checkbox" ${existing ? (existing.ice ? "checked" : "") : "checked"} />
        Mark as ICE (In Case of Emergency)
      </label>
      <button id="saveContactBtn" class="btn btn-primary btn-full" type="button">${existing ? "Update Contact" : "Save Contact"}</button>
    `);
    document.getElementById("saveContactBtn").onclick = () => {
      const name = document.getElementById("cNameIn").value.trim();
      const phone = document.getElementById("cPhoneIn").value.trim();
      if (!name || !phone) return toast("Name and phone number are required");
      const role = document.getElementById("cRoleIn").value.trim() || "Emergency Contact";
      const ice = document.getElementById("cIceIn").checked;
      if (existing) {
        existing.name = name;
        existing.role = role;
        existing.phone = phone;
        existing.ice = ice;
        toast("Contact updated");
      } else {
        state.contacts.push({
          id: "c-" + Date.now(),
          name,
          role,
          phone,
          service: false,
          ice,
        });
        toast("Contact saved offline");
      }
      saveState();
      closeSheet();
      render();
    };
  }

  function openMeetingPointsSheet() {
    openSheet(`
      <h3 style="margin:0 0 12px;font-size:18px;">Family Meeting Points</h3>
      <input id="mpPrimaryIn" class="field" placeholder="Primary safe point" value="${escapeHtml(state.meetingPrimary)}" />
      <input id="mpBackupIn" class="field" placeholder="Backup safe point" value="${escapeHtml(state.meetingBackup)}" />
      <button id="saveMpBtn" class="btn btn-primary btn-full" type="button">Save Locations</button>
    `);
    document.getElementById("saveMpBtn").onclick = () => {
      state.meetingPrimary = document.getElementById("mpPrimaryIn").value.trim() || "Community Park North Gate";
      state.meetingBackup = document.getElementById("mpBackupIn").value.trim() || "District High School Courtyard";
      saveState();
      closeSheet();
      toast("Meeting points updated");
      render();
    };
  }

  function renderWelcome() {
    bottomNav.classList.add("hidden");
    appView.innerHTML = `
      <div class="welcome-screen">
        <div class="welcome-top">
          <div class="welcome-logo" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="58" height="58" fill="none">
              <path d="M32 7L12 15.5V30c0 13.8 8.6 23.8 20 27.5C43.4 53.8 52 43.8 52 30V15.5L32 7z"
                stroke="#ffffff" stroke-width="3.6" stroke-linejoin="round"/>
              <rect x="28" y="21" width="8" height="22" rx="2.5" fill="#ffffff"/>
              <rect x="21" y="28" width="22" height="8" rx="2.5" fill="#ffffff"/>
            </svg>
          </div>
          <h1 class="welcome-name">Bagora</h1>
          <p class="welcome-tag">Prepare for emergencies, understand disasters, and follow safety procedures — anytime, offline.</p>

          <div class="welcome-pillars">
            <div class="welcome-pillar"><span>🎒</span>Go-Bag</div>
            <div class="welcome-pillar"><span>📘</span>Guides</div>
            <div class="welcome-pillar"><span>☎</span>SOS</div>
          </div>
        </div>

        <div class="welcome-actions">
          <button id="getStartedBtn" class="btn btn-primary btn-full welcome-cta" type="button">
            Get Started
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </button>
          <div class="welcome-foot">Built for community resilience • Offline ready</div>
        </div>
      </div>
    `;

    document.getElementById("getStartedBtn").onclick = () => {
      state.showWelcome = false;
      authMode = (state.accounts && state.accounts.length > 0) ? "signin" : "register";
      saveState();
      render();
    };
  }

  function renderLogin() {
    bottomNav.classList.add("hidden");
    const isSignIn = authMode === "signin";
    const registeredCount = (state.accounts || []).length;

    appView.innerHTML = `
      <div style="padding:4px 4px 20px;">
        <div class="top-bar" style="margin-bottom:8px;">
          <button id="backToWelcome" class="btn btn-outline" type="button" style="padding:6px 10px;font-size:12px;">← Back</button>
          <span style="font-size:11.5px;font-weight:700;color:var(--muted);">${isSignIn ? "SIGN IN" : "REGISTER"}</span>
        </div>

        <div class="hero-badge" style="margin:10px 0 12px;width:52px;height:52px;border-radius:15px;" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v8M8 12h8"/></svg>
        </div>

        <h1 style="margin:0;font-size:28px;letter-spacing:-0.8px;">${isSignIn ? "Welcome Back" : "Create Account"}</h1>
        <p style="margin:4px 0 14px;color:var(--muted);font-size:13.5px;line-height:1.5;">
          ${isSignIn
            ? "Sign in with your registered email and password to access your Bagora dashboard."
            : "Register to save your household go-bag checklist, safety drills, and emergency contacts."}
        </p>

        <div class="segmented" style="grid-template-columns:1fr 1fr;margin-bottom:14px;">
          <button id="tabSignIn" class="seg-btn ${isSignIn ? "active" : ""}" type="button">Log In</button>
          <button id="tabRegister" class="seg-btn ${!isSignIn ? "active" : ""}" type="button">Register</button>
        </div>

        <form id="authForm" novalidate>
          ${!isSignIn ? `
            <label class="field-label" for="authName">Full Name</label>
            <input id="authName" class="field" type="text" placeholder="Enter your full name" autocomplete="name" required />
          ` : ""}

          <label class="field-label" for="authEmail">Email Address</label>
          <input id="authEmail" class="field" type="email" placeholder="you@example.com" autocomplete="email" required />

          <label class="field-label" for="authPassword">Password</label>
          <div class="password-wrap">
            <input id="authPassword" class="field" type="password" placeholder="${isSignIn ? "Enter your password" : "At least 6 characters"}" autocomplete="${isSignIn ? "current-password" : "new-password"}" required />
            <button id="togglePwBtn" class="pw-toggle" type="button">Show</button>
          </div>

          <div id="authError" class="field-error hidden" role="alert"></div>

          ${!isSignIn ? `
            <div class="field-label" style="margin-top:4px;">Household Size</div>
            <div class="stepper">
              <strong>${loginHousehold} ${loginHousehold === 1 ? "person" : "people"}</strong>
              <div style="display:flex;gap:8px;">
                <button id="hhDec" class="btn btn-outline" type="button" style="padding:5px 12px;">−</button>
                <button id="hhInc" class="btn btn-outline" type="button" style="padding:5px 12px;">+</button>
              </div>
            </div>
          ` : ""}

          <button id="authSubmitBtn" class="btn btn-primary btn-full welcome-cta" type="submit">
            ${isSignIn ? "Log In" : "Create Account"}
          </button>
        </form>

        ${isSignIn && registeredCount === 0 ? `
          <p style="font-size:12px;color:var(--muted);text-align:center;margin:12px 0 0;">
            No local account yet — switch to <strong>Register</strong> to create one.
          </p>
        ` : ""}

        <button id="loginGuest" class="btn btn-link btn-full" type="button" style="margin-top:8px;">Continue as Guest</button>
      </div>
    `;

    const pwInput = document.getElementById("authPassword");
    const toggleBtn = document.getElementById("togglePwBtn");
    const errBox = document.getElementById("authError");

    function showError(msg) {
      errBox.textContent = msg;
      errBox.classList.remove("hidden");
    }

    document.getElementById("backToWelcome").onclick = () => {
      state.showWelcome = true;
      saveState();
      render();
    };
    document.getElementById("tabSignIn").onclick = () => { authMode = "signin"; renderLogin(); };
    document.getElementById("tabRegister").onclick = () => { authMode = "register"; renderLogin(); };

    toggleBtn.onclick = () => {
      const hidden = pwInput.type === "password";
      pwInput.type = hidden ? "text" : "password";
      toggleBtn.textContent = hidden ? "Hide" : "Show";
    };

    if (!isSignIn) {
      document.getElementById("hhDec").onclick = () => { if (loginHousehold > 1) { loginHousehold--; renderLogin(); } };
      document.getElementById("hhInc").onclick = () => { if (loginHousehold < 12) { loginHousehold++; renderLogin(); } };
    }

    document.getElementById("authForm").onsubmit = async (e) => {
      e.preventDefault();
      errBox.classList.add("hidden");
      const email = document.getElementById("authEmail").value.trim().toLowerCase();
      const password = pwInput.value;

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return showError("Please enter a valid email address.");
      }

      if (isSignIn) {
        if (!password) return showError("Please enter your password.");
        const account = findAccount(email);
        if (!account) {
          return showError("No account found for this email. Please register first.");
        }
        const computed = await hashPassword(password, account.salt);
        if (computed !== account.passwordHash) {
          return showError("Incorrect password. Please try again.");
        }
        state.profile = {
          name: account.name,
          email: account.email,
          householdSize: account.householdSize,
          registered: true,
        };
        saveState();
        toast(`Welcome back, ${account.name}`);
        render();
        return;
      }

      // Registration flow
      const name = document.getElementById("authName").value.trim();
      if (!name) return showError("Please enter your full name.");
      if (password.length < 6) {
        return showError("Password must be at least 6 characters.");
      }
      if (findAccount(email)) {
        return showError("An account with this email already exists. Switch to Log In.");
      }

      const salt = makeSalt();
      const passwordHash = await hashPassword(password, salt);
      const newAccount = {
        name,
        email,
        householdSize: loginHousehold,
        salt,
        passwordHash,
      };
      state.accounts = [...(state.accounts || []), newAccount];
      state.profile = {
        name,
        email,
        householdSize: loginHousehold,
        registered: true,
      };
      saveState();
      toast("Account created & signed in");
      render();
    };

    document.getElementById("loginGuest").onclick = () => {
      state.profile = { name: "Guest User", email: "", householdSize: loginHousehold, registered: false };
      saveState();
      render();
    };
  }

  function renderHome() {
    const { total, packed, pct, essPacked, essTotal } = getReadiness();
    const iceCount = state.contacts.filter((c) => c.ice).length;

    appView.innerHTML = `
      <div class="top-bar">
        <div>
          <h2>Bagora</h2>
          <div class="top-sub">Hello, ${escapeHtml(state.profile.name)}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button id="homeSosBtn" class="btn btn-danger" type="button" style="padding:7px 12px;font-size:12px;">SOS</button>
          <button id="profileBtn" class="avatar-btn" type="button" title="Profile & Settings">${getInitials(state.profile.name)}</button>
        </div>
      </div>

      <div class="status-banner ${state.drillAlert ? "alert" : "clear"}">
        <div>${state.drillAlert ? "⚠️" : "🛡️"}</div>
        <div>
          <strong>${state.drillAlert ? "Drill Advisory: Heavy Rain Watch" : "Community Status: All Clear"}</strong>
          <span>${state.drillAlert ? "Practice alert active. Review Flood awareness & check your go-bag." : `Offline readiness active for ${state.profile.householdSize} household members.`}</span>
        </div>
      </div>

      <div class="card readiness-row">
        ${ringMarkup(pct)}
        <div style="flex:1;">
          <strong style="font-size:17px;display:block;margin-bottom:3px;">Emergency Bag</strong>
          <div style="font-size:13px;color:var(--muted);">${packed} of ${total} items packed</div>
          <div style="font-size:12px;font-weight:700;color:var(--primary);margin:4px 0 11px;">Essentials: ${essPacked}/${essTotal}</div>
          <button id="homePackBtn" class="btn btn-primary" type="button" style="padding:8px 14px;font-size:12.5px;">Open Checklist</button>
        </div>
      </div>

      <div class="section-header"><h3>Quick Access</h3></div>
      <div class="dash-grid">
        <button id="dashBagCard" class="dash-card featured" type="button">
          <span class="dash-ico">🎒</span>
          <div>
            <strong>Emergency Bag</strong>
            <small>${pct}% ready • ${total - packed} items left</small>
          </div>
        </button>

        <button id="dashAwarenessCard" class="dash-card" type="button">
          <span class="dash-ico">🌍</span>
          <div>
            <strong>Disaster Awareness</strong>
            <small>${GUIDES.length} offline hazard guides</small>
          </div>
        </button>

        <button id="dashTipsCard" class="dash-card" type="button">
          <span class="dash-ico">🛡️</span>
          <div>
            <strong>Safety Tips</strong>
            <small>Drills & ${state.bestQuizScore !== null ? `best quiz ${state.bestQuizScore}/${QUIZ.length}` : "readiness quiz"}</small>
          </div>
        </button>

        <button id="dashContactsCard" class="dash-card" type="button">
          <span class="dash-ico">☎</span>
          <div>
            <strong>Emergency Contacts</strong>
            <small>${iceCount} ICE contacts • Hotline 112</small>
          </div>
        </button>
      </div>

      <div class="section-header">
        <h3>Disaster Awareness</h3>
        <button id="seeAllGuides" class="btn btn-link" type="button">See all</button>
      </div>
      <div class="scroller">
        ${GUIDES.map((g) => `
          <button class="guide-tile" data-open-guide="${g.id}" type="button">
            <div class="ico">${g.icon}</div>
            <strong>${g.shortTitle}</strong>
            <small>${g.hint}</small>
          </button>
        `).join("")}
      </div>

      <div class="section-header">
        <h3>Essential Safety Tips</h3>
        <button id="openQuizFromHome" class="btn btn-link" type="button">Take Quiz</button>
      </div>
      <div class="card" style="padding:12px;">
        <div class="tip-list">
          <div class="tip-item">
            <span class="tip-num">1</span>
            <span><strong>Earthquake:</strong> Drop, Cover, and Hold On — never run outside while shaking.</span>
          </div>
          <div class="tip-item">
            <span class="tip-num">2</span>
            <span><strong>Flood:</strong> Turn around, don't drown — avoid any moving water deeper than 15 cm.</span>
          </div>
          <div class="tip-item">
            <span class="tip-num">3</span>
            <span><strong>Signal:</strong> Blow your whistle in 3 short blasts to alert nearby rescuers.</span>
          </div>
        </div>
      </div>

      <div class="section-header">
        <h3>Emergency Contacts</h3>
        <button id="openContactsFromHome" class="btn btn-link" type="button">Manage</button>
      </div>
      <div class="card" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <strong style="font-size:13.5px;display:block;">Primary Meeting Point</strong>
          <div style="font-size:12px;color:var(--muted);margin-top:2px;">${escapeHtml(state.meetingPrimary)}</div>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          <button id="editMpHome" class="btn btn-outline" type="button" style="padding:7px 10px;font-size:12px;">Edit</button>
          <a href="tel:112" class="btn btn-primary" style="padding:7px 12px;font-size:12px;text-decoration:none;">Call 112</a>
        </div>
      </div>
    `;

    document.getElementById("profileBtn").onclick = openProfileSheet;
    document.getElementById("homeSosBtn").onclick = openSosSheet;
    document.getElementById("homePackBtn").onclick = () => switchTab("bag");
    document.getElementById("dashBagCard").onclick = () => switchTab("bag");
    document.getElementById("dashAwarenessCard").onclick = () => switchTab("guides");
    document.getElementById("dashContactsCard").onclick = () => switchTab("contacts");
    document.getElementById("openContactsFromHome").onclick = () => switchTab("contacts");
    document.getElementById("seeAllGuides").onclick = () => switchTab("guides");
    document.getElementById("editMpHome").onclick = openMeetingPointsSheet;
    const goQuiz = () => {
      activeTab = "guides";
      showQuiz = true;
      selectedGuideId = null;
      quizIndex = 0;
      quizScore = 0;
      quizPicked = null;
      render();
    };
    document.getElementById("dashTipsCard").onclick = goQuiz;
    document.getElementById("openQuizFromHome").onclick = goQuiz;
    appView.querySelectorAll("[data-open-guide]").forEach((btn) => {
      btn.onclick = () => {
        activeTab = "guides";
        showQuiz = false;
        selectedGuideId = btn.dataset.openGuide;
        guidePhase = "before";
        render();
      };
    });
  }

  function renderBagPrepGuide() {
    const people = state.profile?.householdSize || 1;
    const waterLiters = people * 3 * 3;
    const mealPacks = people * 3 * 3;
    const masks = people * 3;
    const blankets = people;

    return `
      <div class="prep-hero">
        <h3>72-Hour Go-Bag Principle</h3>
        <p>Keep one grab-and-go backpack per household near your main exit. Aim for a water-resistant 30–40L pack under 15% of your body weight so you can walk briskly if roads are blocked.</p>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div>
            <strong style="font-size:14px;display:block;">3-Day Household Calculator</strong>
            <span style="font-size:11.5px;color:var(--muted);">Scaled for ${people} ${people === 1 ? "person" : "people"} (72 hours)</span>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <button id="calcDec" class="btn btn-outline" type="button" style="padding:4px 10px;font-size:12px;">−</button>
            <button id="calcInc" class="btn btn-outline" type="button" style="padding:4px 10px;font-size:12px;">+</button>
          </div>
        </div>
        <div class="calc-grid">
          <div class="calc-stat">
            <strong>${waterLiters} L</strong>
            <span>Drinking water (3L/day)</span>
          </div>
          <div class="calc-stat">
            <strong>${mealPacks}</strong>
            <span>Ready meals (3/day)</span>
          </div>
          <div class="calc-stat">
            <strong>${masks}</strong>
            <span>N95 / dust masks</span>
          </div>
          <div class="calc-stat">
            <strong>${blankets}</strong>
            <span>Thermal blankets</span>
          </div>
        </div>
      </div>

      <div class="section-header"><h3>3-Zone Smart Packing</h3></div>
      <div class="zone-card">
        <div class="zone-title">
          <span>Top & Front Pockets</span>
          <span class="zone-badge">Instant Grab</span>
        </div>
        <div style="font-size:12.5px;color:var(--muted);line-height:1.45;">
          LED flashlight, emergency whistle, N95 masks, waterproof pouch with IDs & cash, printed ICE contact card, and charged power bank.
        </div>
      </div>
      <div class="zone-card">
        <div class="zone-title">
          <span>Middle Core</span>
          <span class="zone-badge">Daily Needs</span>
        </div>
        <div style="font-size:12.5px;color:var(--muted);line-height:1.45;">
          First aid kit, 7-day prescription meds, ORS sachets, water purification tablets, hygiene wipes, multi-tool, and battery radio.
        </div>
      </div>
      <div class="zone-card">
        <div class="zone-title">
          <span>Bottom Base</span>
          <span class="zone-badge">Heavy / Bulky</span>
        </div>
        <div style="font-size:12.5px;color:var(--muted);line-height:1.45;">
          Sealed water bottles, canned or dry rations, rain poncho, thermal Mylar blanket, and a spare set of warm clothes. Keep sturdy closed-toe shoes beside your bed.
        </div>
      </div>

      <div class="section-header"><h3>Rotation & Maintenance</h3></div>
      <div class="card" style="padding:12px;">
        <div class="tip-list">
          <div class="tip-item">
            <span class="tip-num">1M</span>
            <span><strong>Monthly:</strong> Recharge power bank to 100% and test flashlight batteries.</span>
          </div>
          <div class="tip-item">
            <span class="tip-num">6M</span>
            <span><strong>Every 6 Months:</strong> Rotate stored drinking water, check medicine & food expiry dates, and swap seasonal clothing.</span>
          </div>
          <div class="tip-item">
            <span class="tip-num">1Y</span>
            <span><strong>Yearly:</strong> Update ID/insurance copies, emergency cash, and printed family meeting-point cards.</span>
          </div>
        </div>
      </div>

      <div class="dodont-box dont" style="margin-bottom:14px;">
        <strong>⛔ Common Packing Mistakes to Avoid</strong>
        <ul>
          <li>Packing glass bottles that can shatter during earthquakes.</li>
          <li>Salty snacks or sugary drinks that increase dehydration.</li>
          <li>Relying solely on phone contacts without a printed ICE card.</li>
          <li>Leaving your go-bag buried in a closet instead of near the exit.</li>
        </ul>
      </div>

      <button id="goChecklistFromGuide" class="btn btn-primary btn-full" type="button">
        Go to Interactive Bag Checklist
      </button>
    `;
  }

  function renderBag() {
    const { total, packed, pct } = getReadiness();
    const isGuide = bagMode === "guide";
    const list = state.checklist.filter((item) => {
      if (bagCategory !== "all" && item.category !== bagCategory) return false;
      if (bagStatus === "missing" && item.packed) return false;
      if (bagStatus === "packed" && !item.packed) return false;
      if (bagQuery) {
        const q = bagQuery.toLowerCase();
        return item.title.toLowerCase().includes(q) || (item.note || "").toLowerCase().includes(q);
      }
      return true;
    });

    appView.innerHTML = `
      <div class="top-bar">
        <h2>Emergency Bag</h2>
        ${!isGuide ? `<button id="addBagItemBtn" class="btn btn-primary" type="button" style="padding:8px 12px;font-size:12.5px;">+ Add Item</button>` : `<span style="font-size:11.5px;font-weight:700;color:var(--muted);">PREP GUIDE</span>`}
      </div>

      <div class="segmented" style="grid-template-columns:1fr 1fr;margin-top:0;">
        <button id="bagTabChecklist" class="seg-btn ${!isGuide ? "active" : ""}" type="button">Checklist (${packed}/${total})</button>
        <button id="bagTabGuide" class="seg-btn ${isGuide ? "active" : ""}" type="button">Prep Guide</button>
      </div>

      ${isGuide ? renderBagPrepGuide() : `
        <div class="card">
          <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:800;">
            <span>${packed} / ${total} packed</span>
            <span style="color:var(--primary);">${pct}% ready</span>
          </div>
          <div class="bar-track"><div class="bar-fill ${pct >= 80 ? "ready" : ""}" style="width:${pct}%;"></div></div>
        </div>

        <div class="cat-summary-grid">
          ${CATEGORIES.map((c) => {
            const catItems = state.checklist.filter((i) => i.category === c.id);
            const catDone = catItems.filter((i) => i.packed).length;
            const active = bagCategory === c.id;
            return `
              <button class="cat-mini ${active ? "active" : ""}" data-cat="${active ? "all" : c.id}" type="button" title="${c.label}">
                <span class="cm-ico">${c.icon}</span>
                <span class="cm-name">${c.id === "documents" ? "Docs" : c.label}</span>
                <span class="cm-cnt">${catDone}/${catItems.length}</span>
              </button>
            `;
          }).join("")}
        </div>

        <input id="bagSearchInput" class="field" placeholder="Search food, water, medicine, flashlight, docs..." value="${escapeHtml(bagQuery)}" />

        <div class="chip-bar">
          <button class="chip ${bagStatus === "all" ? "active" : ""}" data-status="all" type="button">All</button>
          <button class="chip ${bagStatus === "missing" ? "active" : ""}" data-status="missing" type="button">Missing</button>
          <button class="chip ${bagStatus === "packed" ? "active" : ""}" data-status="packed" type="button">Packed</button>
        </div>

        <div class="chip-bar">
          <button class="chip ${bagCategory === "all" ? "active" : ""}" data-cat="all" type="button">All Categories</button>
          ${CATEGORIES.map((c) => `<button class="chip ${bagCategory === c.id ? "active" : ""}" data-cat="${c.id}" type="button">${c.icon} ${c.label}</button>`).join("")}
        </div>

        ${list.length === 0 ? `<p style="text-align:center;color:var(--muted);padding:26px 0;">No matching items found.</p>` :
          list.map((item) => `
            <div class="list-card">
              <input type="checkbox" data-check="${item.id}" ${item.packed ? "checked" : ""} />
              <div style="flex:1;">
                <div class="item-name ${item.packed ? "done" : ""}">${escapeHtml(item.title)}</div>
                <div class="meta-line">
                  <span class="tag ${item.priority}">${item.priority}</span>
                  <span>Qty: ${escapeHtml(item.qty)}</span>
                  ${item.note ? `<span>• ${escapeHtml(item.note)}</span>` : ""}
                </div>
              </div>
              ${item.custom ? `<button class="icon-action" data-del-item="${item.id}" type="button" title="Delete custom item">✕</button>` : ""}
            </div>
          `).join("")}
      `}
    `;

    document.getElementById("bagTabChecklist").onclick = () => { bagMode = "checklist"; renderBag(); };
    document.getElementById("bagTabGuide").onclick = () => { bagMode = "guide"; renderBag(); };

    if (isGuide) {
      document.getElementById("calcDec").onclick = () => {
        if (state.profile && state.profile.householdSize > 1) {
          state.profile.householdSize--;
          saveState();
          renderBag();
        }
      };
      document.getElementById("calcInc").onclick = () => {
        if (state.profile && state.profile.householdSize < 12) {
          state.profile.householdSize++;
          saveState();
          renderBag();
        }
      };
      document.getElementById("goChecklistFromGuide").onclick = () => {
        bagMode = "checklist";
        renderBag();
      };
      return;
    }

    document.getElementById("addBagItemBtn").onclick = openAddItemSheet;
    document.getElementById("bagSearchInput").oninput = (e) => {
      bagQuery = e.target.value;
      renderBag();
      const input = document.getElementById("bagSearchInput");
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    };
    appView.querySelectorAll("[data-status]").forEach((b) => {
      b.onclick = () => { bagStatus = b.dataset.status; renderBag(); };
    });
    appView.querySelectorAll("[data-cat]").forEach((b) => {
      b.onclick = () => { bagCategory = b.dataset.cat; renderBag(); };
    });
    appView.querySelectorAll("[data-check]").forEach((cb) => {
      cb.onchange = () => {
        const found = state.checklist.find((i) => i.id === cb.dataset.check);
        if (found) { found.packed = !found.packed; saveState(); renderBag(); }
      };
    });
    appView.querySelectorAll("[data-del-item]").forEach((btn) => {
      btn.onclick = () => {
        state.checklist = state.checklist.filter((i) => i.id !== btn.dataset.delItem);
        saveState();
        renderBag();
      };
    });
  }

  function renderQuizView() {
    if (quizIndex >= QUIZ.length) {
      if (state.bestQuizScore === null || quizScore > state.bestQuizScore) {
        state.bestQuizScore = quizScore;
        saveState();
      }
      appView.innerHTML = `
        <div class="top-bar">
          <button id="exitQuizBtn" class="btn btn-outline" type="button" style="padding:6px 10px;font-size:12px;">← Guides</button>
          <h2 style="font-size:19px;">Quiz Complete</h2>
        </div>
        <div class="card" style="text-align:center;padding:28px 18px;">
          <div style="font-size:44px;margin-bottom:8px;">${quizScore >= 5 ? "🏆" : "🛡️"}</div>
          <h2 style="margin:0 0 6px;">${quizScore} / ${QUIZ.length}</h2>
          <p style="margin:0 0 18px;color:var(--muted);font-size:13.5px;">
            ${quizScore >= 5 ? "Excellent! You know key emergency procedures." : "Good practice. Review the disaster guides to boost your readiness."}
          </p>
          <button id="retryQuizBtn" class="btn btn-primary btn-full" type="button">Try Again</button>
        </div>
      `;
      document.getElementById("exitQuizBtn").onclick = () => { showQuiz = false; renderGuides(); };
      document.getElementById("retryQuizBtn").onclick = () => { quizIndex = 0; quizScore = 0; quizPicked = null; renderQuizView(); };
      return;
    }

    const item = QUIZ[quizIndex];
    appView.innerHTML = `
      <div class="top-bar">
        <button id="exitQuizBtn" class="btn btn-outline" type="button" style="padding:6px 10px;font-size:12px;">← Back</button>
        <h2 style="font-size:18px;">Safety Drill Quiz</h2>
      </div>
      <div class="card">
        <div style="font-size:11px;font-weight:800;color:var(--primary);margin-bottom:6px;">QUESTION ${quizIndex + 1} OF ${QUIZ.length}</div>
        <div style="font-size:15px;font-weight:800;line-height:1.4;">${item.q}</div>
      </div>
      ${item.options.map((opt, idx) => {
        let cls = "quiz-option";
        if (quizPicked !== null) {
          if (idx === item.answer) cls += " correct";
          else if (idx === quizPicked) cls += " wrong";
        }
        return `<button class="${cls}" data-opt="${idx}" type="button" ${quizPicked !== null ? "disabled" : ""}>${opt}</button>`;
      }).join("")}
      ${quizPicked !== null ? `
        <div class="card" style="background:var(--surface-alt);margin-top:8px;">
          <strong style="font-size:13px;">${quizPicked === item.answer ? "✅ Correct!" : "ℹ️ Safety Tip"}</strong>
          <p style="margin:5px 0 12px;font-size:12.5px;line-height:1.45;color:var(--muted);">${item.explain}</p>
          <button id="nextQuizBtn" class="btn btn-primary btn-full" type="button">
            ${quizIndex + 1 < QUIZ.length ? "Next Question" : "See Score"}
          </button>
        </div>
      ` : ""}
    `;
    document.getElementById("exitQuizBtn").onclick = () => { showQuiz = false; renderGuides(); };
    appView.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.opt);
        quizPicked = idx;
        if (idx === item.answer) quizScore++;
        renderQuizView();
      };
    });
    const nextBtn = document.getElementById("nextQuizBtn");
    if (nextBtn) nextBtn.onclick = () => { quizIndex++; quizPicked = null; renderQuizView(); };
  }

  function renderGuides() {
    if (showQuiz) {
      renderQuizView();
      return;
    }

    if (selectedGuideId) {
      const g = selectedGuideId === "response"
        ? RESPONSE_GUIDE
        : GUIDES.find((x) => x.id === selectedGuideId);
      const steps = g[guidePhase];
      appView.innerHTML = `
        <div class="top-bar">
          <button id="backGuideBtn" class="btn btn-outline" type="button" style="padding:6px 10px;font-size:12px;">← Back</button>
          <h2 style="font-size:18px;flex:1;">${g.shortTitle}</h2>
        </div>

        <div class="card" style="background:var(--primary-soft);border-color:var(--border);">
          <div style="font-size:11px;font-weight:800;color:var(--primary);text-transform:uppercase;">${g.hint}</div>
          <div style="font-size:13px;line-height:1.45;margin-top:4px;">${g.icon} ${g.summary}</div>
        </div>

        <div class="segmented">
          <button class="seg-btn ${guidePhase === "before" ? "active" : ""}" data-phase="before" type="button">Before</button>
          <button class="seg-btn ${guidePhase === "during" ? "active" : ""}" data-phase="during" type="button">During</button>
          <button class="seg-btn ${guidePhase === "after" ? "active" : ""}" data-phase="after" type="button">After</button>
        </div>

        ${guidePhase === "before" && g.overview ? `
          <div class="card">
            <strong style="font-size:13px;">About This Hazard</strong>
            <p style="margin:6px 0 0;font-size:12.5px;line-height:1.5;color:var(--muted);">${g.overview}</p>
          </div>
        ` : ""}

        ${guidePhase === "before" ? `
          <div class="card">
            <strong style="font-size:13px;">Warning Signs</strong>
            <ul style="margin:6px 0 0;padding-left:18px;font-size:12.5px;line-height:1.5;color:var(--muted);">
              ${g.warningSigns.map((w) => `<li>${w}</li>`).join("")}
            </ul>
          </div>
        ` : ""}

        ${guidePhase === "during" && g.safetyFacts ? `
          <div class="card">
            <strong style="font-size:13px;display:block;margin-bottom:8px;">Critical Safety Thresholds</strong>
            <div class="tip-list">
              ${g.safetyFacts.map((f) => `
                <div class="tip-item">
                  <span class="tip-num" style="width:auto;padding:0 8px;border-radius:8px;">${f.metric}</span>
                  <span>${f.detail}</span>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div style="font-size:13px;font-weight:800;margin:8px 0;">Action Steps (tap to mark practiced)</div>
        ${steps.map((s, idx) => {
          const key = `${g.id}:${guidePhase}:${idx}`;
          const done = !!state.drillSteps[key];
          return `
            <div class="list-card">
              <input type="checkbox" data-drill="${key}" ${done ? "checked" : ""} />
              <div class="item-name ${done ? "done" : ""}" style="font-weight:600;line-height:1.4;">${s}</div>
            </div>
          `;
        }).join("")}

        ${guidePhase === "during" ? `
          <div class="two-col" style="margin-top:10px;">
            <div class="dodont-box do">
              <strong>✅ Do's</strong>
              <ul>${g.dos.map((d) => `<li>${d}</li>`).join("")}</ul>
            </div>
            <div class="dodont-box dont">
              <strong>⛔ Don'ts</strong>
              <ul>${g.donts.map((d) => `<li>${d}</li>`).join("")}</ul>
            </div>
          </div>
        ` : ""}

        ${guidePhase === "before" ? `
          <div class="section-header"><h3>Key Go-Bag Items</h3></div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${g.items.map((it) => `<span class="chip active">🎒 ${it}</span>`).join("")}
          </div>
        ` : ""}
      `;

      document.getElementById("backGuideBtn").onclick = () => { selectedGuideId = null; renderGuides(); };
      appView.querySelectorAll("[data-phase]").forEach((btn) => {
        btn.onclick = () => { guidePhase = btn.dataset.phase; renderGuides(); };
      });
      appView.querySelectorAll("[data-drill]").forEach((cb) => {
        cb.onchange = () => { state.drillSteps[cb.dataset.drill] = cb.checked; saveState(); renderGuides(); };
      });
      return;
    }

    const filtered = GUIDES.filter((g) => {
      if (!guideQuery) return true;
      const q = guideQuery.toLowerCase();
      return g.title.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q);
    });

    appView.innerHTML = `
      <div class="top-bar">
        <h2>Disaster Guides</h2>
        <button id="openQuizBtn" class="btn btn-primary" type="button" style="padding:7px 12px;font-size:12px;">🎯 Quiz</button>
      </div>

      <div class="prep-hero" data-open-guide="response" style="cursor:pointer;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span style="font-size:10.5px;font-weight:800;letter-spacing:0.8px;color:#cfd6e0;">UNIVERSAL FRAMEWORK</span>
          <span style="font-size:12px;font-weight:700;">Open →</span>
        </div>
        <h3>Before, During & After Response Guidelines</h3>
        <p>Step-by-step preparedness, emergency survival actions, and safe recovery procedures for any disaster.</p>
      </div>

      <input id="guideSearchIn" class="field" placeholder="Search earthquake, flood, cyclone, landslide, fire..." value="${escapeHtml(guideQuery)}" />
      ${filtered.map((g) => `
        <div class="card" data-open-guide="${g.id}" style="cursor:pointer;display:flex;gap:12px;align-items:flex-start;">
          <div style="width:48px;height:48px;border-radius:14px;background:var(--surface-alt);display:flex;align-items:center;justify-content:center;font-size:23px;flex-shrink:0;">${g.icon}</div>
          <div>
            <strong style="font-size:15.5px;display:block;">${g.title}</strong>
            <small style="font-size:10.5px;font-weight:800;color:var(--primary);text-transform:uppercase;">${g.hint}</small>
            <p style="margin:4px 0 0;font-size:12.5px;line-height:1.42;color:var(--muted);">${g.summary}</p>
          </div>
        </div>
      `).join("")}
    `;

    document.getElementById("openQuizBtn").onclick = () => {
      showQuiz = true;
      quizIndex = 0;
      quizScore = 0;
      quizPicked = null;
      renderGuides();
    };
    document.getElementById("guideSearchIn").oninput = (e) => {
      guideQuery = e.target.value;
      renderGuides();
      const input = document.getElementById("guideSearchIn");
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    };
    appView.querySelectorAll("[data-open-guide]").forEach((card) => {
      card.onclick = () => {
        selectedGuideId = card.dataset.openGuide;
        guidePhase = "before";
        renderGuides();
      };
    });
  }

  function renderContacts() {
    const services = state.contacts.filter((c) => c.service);
    const personal = state.contacts.filter((c) => !c.service);

    appView.innerHTML = `
      <div class="top-bar">
        <h2>Contacts</h2>
        <div style="display:flex;gap:6px;">
          <button id="contactsSosBtn" class="btn btn-outline" type="button" style="padding:7px 10px;color:var(--crimson);font-size:12px;">SOS</button>
          <button id="addContactBtn" class="btn btn-primary" type="button" style="padding:7px 12px;font-size:12px;">+ Add</button>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <strong style="font-size:13.5px;">📍 Household Meeting Points</strong>
          <button id="editMpBtn" class="btn btn-link" type="button" style="font-size:12px;">Edit</button>
        </div>
        <div style="font-size:12.5px;"><strong>Primary:</strong> ${escapeHtml(state.meetingPrimary)}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:2px;"><strong>Backup:</strong> ${escapeHtml(state.meetingBackup)}</div>
      </div>

      <div class="section-header"><h3>Official Hotlines</h3></div>
      <div class="two-col" style="margin-bottom:14px;">
        ${services.map((s) => `
          <a class="hotline-tile" href="tel:${s.phone}">
            <div class="hotline-num"><span>${s.phone}</span><span>📞</span></div>
            <div class="hotline-label">${escapeHtml(s.name)}</div>
          </a>
        `).join("")}
      </div>

      <div class="section-header"><h3>Personal & ICE Contacts</h3></div>
      ${personal.map((c) => `
        <div class="card" style="display:flex;align-items:center;gap:11px;padding:12px 13px;">
          <div class="avatar-btn" style="background:${c.ice ? "var(--amber-soft)" : "var(--primary-soft)"};color:${c.ice ? "var(--amber)" : "var(--primary)"};">${c.ice ? "★" : "👤"}</div>
          <div style="flex:1;min-width:0;">
            <div style="display:flex;align-items:center;gap:6px;">
              <strong style="font-size:13.5px;">${escapeHtml(c.name)}</strong>
              ${c.ice ? `<span class="tag recommended">ICE</span>` : ""}
            </div>
            <div style="font-size:11.5px;color:var(--muted);">${escapeHtml(c.role)}</div>
            <div style="font-size:12px;font-weight:700;">${escapeHtml(c.phone)}</div>
          </div>
          <a class="icon-action" href="tel:${c.phone.replace(/\s+/g, "")}" title="Call" style="text-decoration:none;">📞</a>
          <button class="icon-action" data-edit-contact="${c.id}" type="button" title="Edit">✎</button>
          <button class="icon-action" data-del-contact="${c.id}" type="button" title="Delete">✕</button>
        </div>
      `).join("")}
    `;

    document.getElementById("contactsSosBtn").onclick = openSosSheet;
    document.getElementById("addContactBtn").onclick = () => openContactSheet(null);
    document.getElementById("editMpBtn").onclick = openMeetingPointsSheet;
    appView.querySelectorAll("[data-edit-contact]").forEach((btn) => {
      btn.onclick = () => {
        const c = state.contacts.find((x) => x.id === btn.dataset.editContact);
        if (c) openContactSheet(c);
      };
    });
    appView.querySelectorAll("[data-del-contact]").forEach((btn) => {
      btn.onclick = () => {
        state.contacts = state.contacts.filter((x) => x.id !== btn.dataset.delContact);
        saveState();
        renderContacts();
      };
    });
  }

  function switchTab(tab) {
    activeTab = tab;
    if (tab !== "guides") {
      selectedGuideId = null;
      showQuiz = false;
    }
    render();
  }

  function render() {
    applyTheme();
    if (!state.profile) {
      if (state.showWelcome !== false) {
        renderWelcome();
      } else {
        renderLogin();
      }
      return;
    }
    bottomNav.classList.remove("hidden");
    bottomNav.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === activeTab);
    });
    if (activeTab === "home") renderHome();
    if (activeTab === "bag") renderBag();
    if (activeTab === "guides") renderGuides();
    if (activeTab === "contacts") renderContacts();
  }

  // Event wiring
  bottomNav.querySelectorAll(".nav-item").forEach((btn) => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });
  sheetBackdrop.onclick = (e) => {
    if (e.target === sheetBackdrop) closeSheet();
  };
  document.getElementById("stopStrobeBtn").onclick = () => {
    strobeOverlay.classList.add("hidden");
  };
  document.getElementById("sideThemeBtn").onclick = () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    saveState();
    render();
  };
  document.getElementById("sideAlertBtn").onclick = () => {
    state.drillAlert = !state.drillAlert;
    saveState();
    toast(state.drillAlert ? "Practice alert enabled" : "Practice alert cleared");
    render();
  };
  document.getElementById("sideSosBtn").onclick = openSosSheet;

  window.addEventListener("online", updateClock);
  window.addEventListener("offline", updateClock);
  updateClock();
  setInterval(updateClock, 30000);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  render();
})();
