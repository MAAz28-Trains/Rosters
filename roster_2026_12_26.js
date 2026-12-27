// December 26, 2026 - append-only roster additions.
(function () {
  "use strict";
  const k = 627;
  if (data.length !== k || data.some(d => d.jmriRosterId === "N TRE 126")) {
    throw new Error("Unexpected roster baseline for TRE 126; no records added.");
  }
  data.push({
  "section": "N",
  "scale": "N",
  "kind": "Diesel locomotive",
  "road": "TRE",
  "number": "126",
  "model": "EMD F59PH",
  "mfg": "Rapido",
  "catalog": "519522",
  "desc": "Red, white and blue TRE livery",
  "power": "DCC",
  "length": "",
  "lighting": "Directional headlight, ditch lights, markers, strobes",
  "interior": "",
  "qty": 1,
  "decoderMfg": "ESU",
  "decoderModel": "LokSound 5 nano DCC (E24)",
  "mediaKey": "",
  "searchAliases": "TRE Trinity Railway Express Trinity Rail Express TRWX GMDD F59PH 568 Dallas Fort Worth",
  "comments": "Rapido 519522 DC/DCC/sound; paired with Rapido 546026 BiLevel coaches 1061 and 1064 and cab car 1007. Owner-customized ESU S0573 project.",
  "rollingStock": false,
  "dccEquipment": true,
  "modelMotor": "present",
  "jmriRosterId": "N TRE 126",
  "dccAddress": 126
});
  trainDetailData[k] = {
  "prototype": "GMDD F59PH",
  "model": [
    [
      "Scale",
      "N (1:160)"
    ],
    [
      "Manufacturer",
      "Rapido"
    ],
    [
      "Catalog number",
      "519522"
    ],
    [
      "Road number",
      "TRE 126"
    ],
    [
      "Control",
      "DC/DCC/sound model; operated on DCC"
    ],
    [
      "Decoder & Sound Project",
      "ESU LokSound 5 nano DCC (E24); S0573 V8-R7, EMD 12-710G3A LATE EXH T HEP (owner-customized)"
    ],
    [
      "DCC address",
      "126 (short)"
    ],
    [
      "JMRI roster ID",
      "N TRE 126"
    ],
    [
      "Matching train",
      "Rapido 546026: coaches 1061 / 1064, cab car 1007"
    ],
    [
      "Model body tooling",
      "N-scale Rapido F59PH with late-production TRE details [1,7]"
    ],
    [
      "Installed lights",
      "Directional headlights, ditch lights, markers and strobes (owner mapping)"
    ],
    [
      "Ditch-light detail",
      "Operating ditch lights spaced inward for LED clearance; Rapido supplies a more prototypical non-lighted alternative [2]"
    ],
    [
      "Locomotive minimum radius",
      "Rapido recommends 9.75 in; larger curves may be required by the long BiLevel cars [2]"
    ],
    [
      "Train operation",
      "Single powered locomotive with an independent DCC-equipped cab car and two passenger coaches"
    ]
  ],
  "anchors": [],
  "source": [
    "https://rapidotrains.com/master-classes/gmdd-f59ph-master-class",
    "https://rapidotrains.com/n-scale/diesel-locomotive-47/f59ph.html",
    "https://www.thedieselshop.us/TRE.HTML",
    "https://www.dot.state.tx.us/ttf2007/assets/SpeakerPresentations/Session%20VIII%20Blades.pdf",
    "https://donsdepot.irm.org/dr047.htm",
    "https://projects.esu.eu/projects/print/S0573",
    "https://rapidotrains.com/n-scale/diesel-locomotive-47/f59ph.html?p=2",
    "https://www.rrpicturearchives.net/locomotives/trwx-126/138896",
    "https://assets.metrolinx.com/image/upload/Documents/Metrolinx/Appendix3.pdf#page=20",
    "https://ufsw.org/pdfs/transit_manual.pdf#page=150",
    "https://www.transittoronto.org/gotransit/2500.shtml",
    "https://www.hauerslev.com/jernbaner/emd/pdf/emd710.pdf",
    "https://downloads.regulations.gov/FRA-2010-0044-0033/attachment_1.pdf#page=21",
    "https://railroads.dot.gov/sites/fra.dot.gov/files/fra_net/14322/Locomotive%20Emissions%20Measurements_final.pdf#page=22"
  ]
};
  fullRosterAdded.delete(k);
  b2Profile[k] = {
  "auditedBatch02": true,
  "batch4": true,
  "addr": 126,
  "address": 126,
  "long": false,
  "addressText": "126 (Short address)",
  "decType": "esu5",
  "savedDate": "December 25, 2026",
  "title": "Trinity Railway Express #126 - GMDD F59PH commuter locomotive",
  "intro": [
    "GMDD built the F59PH to suit Toronto commuter trains: frequent stops, substantial BiLevel consists and independent head-end power. The first 16 locomotives reached GO Transit in 1988. Later deliveries introduced larger fuel tanks and revised equipment grilles. The final GO order of 1994 included No. 568, now TRE No. 126. [1,2,5]",
    "No. 568 entered the Trinity Railway Express fleet in 1997; TRE prepared the former GO units for US service with cab air conditioning, revised head-end power and new paint. The original group entered TRE passenger service in late 2000. RELCO upgraded No. 568 in 2010, and it received its new road number 126. It belongs to the late Phase 2 (sometimes termed Phase 3) group, not the later streamlined F59PHI. [1,4,5,8]",
    "The rebuilt locomotive wears TRE's simplified red, white and blue Lone Star scheme and operates at either end of a BiLevel commuter consist through the Dallas-Fort Worth corridor. The 83-mph equipment capability is distinct from the documented 79-mph maximum passenger timetable speed. Rapido 519522 represents this exact road number in N scale; the collection model uses its owner-customized ESU S0573 sound project. [1,4,6,7,13]"
  ],
  "specs": {
    "Identity & production": [
      [
        "Builder",
        "General Motors Diesel Division (GMDD), London, Ontario [1,3]"
      ],
      [
        "Model",
        "F59PH - wide-body diesel-electric commuter locomotive; not F59PHI [1,10]"
      ],
      [
        "Development era",
        "Designed with GO Transit in the 1980s; first units delivered in 1988 [1,2]"
      ],
      [
        "Production history",
        "49 F59PH locomotives delivered to GO between 1988 and 1994 [1]"
      ],
      [
        "Build date",
        "April 1994 [5,8]"
      ],
      [
        "Builder serial / frame no.",
        "926354-7 [5,8]"
      ],
      [
        "Builder order",
        "926354, final GO production group [3,8]"
      ],
      [
        "Body variant",
        "Late Phase 2 / Phase 3: revised HEP connector layout, raised rear marker mounts and offset roof vent [1]"
      ],
      [
        "Cab",
        "Full-width crew cab; original GO commuter design [2,10]"
      ]
    ],
    "Engine & electrical": [
      [
        "Prime mover",
        "EMD 12-710G3A, turbocharged two-stroke diesel [2,10]"
      ],
      [
        "Cylinder arrangement",
        "12 cylinders in a 45-degree V (710 engine family) [12]"
      ],
      [
        "Bore / stroke",
        "9-1/16 x 11 in (230.2 x 279.4 mm), EMD 710 family [12,14]"
      ],
      [
        "Cylinder displacement",
        "710 cu in (11.63 L) per cylinder; 8,520 cu in (139.6 L) total (calculated) [14]"
      ],
      [
        "Engine speed",
        "900 rpm at full load, 12-710 family reference [12]"
      ],
      [
        "Nominal GO traction rating",
        "3,000 hp (2,237 kW); GO fleet reference [9]"
      ],
      [
        "TRE fleet rating",
        "3,100 hp (2,312 kW); 2007 TRE data for former Nos. 565-568 [4]"
      ],
      [
        "Propulsion",
        "Diesel-electric; traction power supplied independently of passenger-car HEP [2,10]"
      ],
      [
        "Traction motors",
        "Four powered axles, one electric traction motor per axle; B-B arrangement [4,10]"
      ],
      [
        "Original HEP engine",
        "Separate Detroit Diesel 8V149 V8, as fitted to 1994 GO sister locomotives [2,11]"
      ],
      [
        "Original HEP output",
        "500 kW, as-built 1994 GO sister-unit reference [11]"
      ],
      [
        "TRE HEP supply",
        "Converted for 480 V US-compatible passenger-car power before entering TRE service [4]"
      ],
      [
        "Auxiliary machinery",
        "F59PH class layout includes radiator cooling, traction motor and dynamic-brake blowers, compressor and air reservoirs [10]"
      ]
    ],
    "Dimensions & capacity": [
      [
        "Length",
        "58 ft 2 in (17.73 m), TRE fleet specification [4]"
      ],
      [
        "Width",
        "10 ft 6 in (3.20 m), TRE fleet specification [4]"
      ],
      [
        "Height",
        "15 ft 8 in (4.78 m), TRE fleet specification [4]"
      ],
      [
        "Gross weight",
        "260,000 lb (117.9 metric tonnes), TRE and GO fleet references [4,9]"
      ],
      [
        "Average axle load",
        "65,000 lb (29.5 metric tonnes), calculated from four axles and published gross weight [4]"
      ],
      [
        "Truck arrangement",
        "Two two-axle trucks; B-B (AAR), 0-4-4-0 notation in TRE equipment reference [4]"
      ],
      [
        "Track gauge",
        "Standard gauge, 4 ft 8-1/2 in (1,435 mm)"
      ],
      [
        "Original fuel tank",
        "Later GO F59PH bodies used a larger tank than the initial production group [1]"
      ],
      [
        "Fuel capacity",
        "GO fleet figure: up to 8,410 L (1,850 Imperial gal; about 2,222 US gal) [9]"
      ],
      [
        "Original design train",
        "Up to ten BiLevel coaches in GO commuter service [2,9]"
      ]
    ],
    "Performance & braking": [
      [
        "Rated / design maximum",
        "83 mph (133 km/h), former GO 565-568 group in TRE equipment data [4,9]"
      ],
      [
        "RR-authorized maximum",
        "79 mph (127 km/h) on qualifying sections; TRE timetable cited in its 2018 PTC plan [13]"
      ],
      [
        "Restricted route speeds",
        "60 mph on selected main-line sections; 15 mph at Dallas Union and Fort Worth T&P station tracks in the published plan [13]"
      ],
      [
        "Traction gearing",
        "66:20 (3.30:1), documented 1994 GO sister units 562-564, not a post-rebuild measurement for No. 126 [11]"
      ],
      [
        "Operating duty",
        "Designed for repeated acceleration and braking with commuter passenger consists [2,10]"
      ],
      [
        "Braking",
        "F59PH design: blended dynamic braking and train air braking (class reference) [10]"
      ],
      [
        "Train control",
        "Bi-directional push-pull service; engineer operates from a locomotive or the trailing control cab at the leading end [4]"
      ]
    ],
    "Ownership, numbering, livery & career": [
      [
        "Original railroad / number",
        "GO Transit 568 [3,5,8]"
      ],
      [
        "TRE purchase",
        "1997; former GO 565-568 acquired with 14 BiLevel cars [1,5]"
      ],
      [
        "Initial TRE number",
        "568; retained original GO road number [5,8]"
      ],
      [
        "US conversion",
        "Cab HVAC, repaint and 480 V HEP conversion for TRE [4]"
      ],
      [
        "Revenue service",
        "Former GO locomotive group entered TRE passenger service in late 2000 [4]"
      ],
      [
        "Upgrade / renumber",
        "RELCO, 2010; TRE 568 became TRE 126 [5]"
      ],
      [
        "Rebuilt exterior",
        "Simplified Lone Star paint scheme and individual red front marker lights [1]"
      ],
      [
        "Road / region",
        "TRWX / Trinity Railway Express, Dallas-Fort Worth, Texas [8,13]"
      ]
    ]
  },
  "refs": [
    [
      "Rapido GMDD F59PH master class - production variants and TRE history",
      "https://rapidotrains.com/master-classes/gmdd-f59ph-master-class"
    ],
    [
      "Rapido N F59PH model specifications",
      "https://rapidotrains.com/n-scale/diesel-locomotive-47/f59ph.html"
    ],
    [
      "TRE locomotive roster",
      "https://www.thedieselshop.us/TRE.HTML"
    ],
    [
      "Texas Transportation Forum: TRE equipment specifications (2007)",
      "https://www.dot.state.tx.us/ttf2007/assets/SpeakerPresentations/Session%20VIII%20Blades.pdf"
    ],
    [
      "TRE 126 unit history and photographs",
      "https://donsdepot.irm.org/dr047.htm"
    ],
    [
      "ESU S0573 V8-R7 sound project bulletin",
      "https://projects.esu.eu/projects/print/S0573"
    ],
    [
      "Rapido catalog - DC/DCC/sound model 519522, TRE 126",
      "https://rapidotrains.com/n-scale/diesel-locomotive-47/f59ph.html?p=2"
    ],
    [
      "TRE 126 prototype photographs",
      "https://www.rrpicturearchives.net/locomotives/trwx-126/138896"
    ],
    [
      "Metrolinx GO Electrification Study, Appendix 3, p. 12 (2010) - F59PH fleet specifications",
      "https://assets.metrolinx.com/image/upload/Documents/Metrolinx/Appendix3.pdf#page=20"
    ],
    [
      "GM F59PH equipment cutaway and Metrolink design description, Appendix B-18",
      "https://ufsw.org/pdfs/transit_manual.pdf#page=150"
    ],
    [
      "Transit Toronto GO fleet field guide - 1994 F59PH sister units and original HEP",
      "https://www.transittoronto.org/gotransit/2500.shtml"
    ],
    [
      "Progress Rail EMD 710 Series engine specifications - 12-cylinder engine-family reference",
      "https://www.hauerslev.com/jernbaner/emd/pdf/emd710.pdf"
    ],
    [
      "DART/TRE PTC Implementation Plan, revision 6, tables 1-5 and 1-6 (2018) - timetable speed limits",
      "https://downloads.regulations.gov/FRA-2010-0044-0033/attachment_1.pdf#page=21"
    ],
    [
      "Federal Railroad Administration - 710 cylinder displacement and dimensions, table 5",
      "https://railroads.dot.gov/sites/fra.dot.gov/files/fra_net/14322/Locomotive%20Emissions%20Measurements_final.pdf#page=22"
    ]
  ],
  "decoderRefs": [
    [
      "ESU S0573 V8-R7 sound project bulletin",
      "https://projects.esu.eu/projects/print/S0573"
    ]
  ],
  "owned": [
    [
      "Scale",
      "N (1:160)"
    ],
    [
      "Manufacturer",
      "Rapido"
    ],
    [
      "Catalog number",
      "519522"
    ],
    [
      "Road number",
      "TRE 126"
    ],
    [
      "Control",
      "DC/DCC/sound model; operated on DCC"
    ],
    [
      "Decoder & Sound Project",
      "ESU LokSound 5 nano DCC (E24); S0573 V8-R7, EMD 12-710G3A LATE EXH T HEP (owner-customized)"
    ],
    [
      "DCC address",
      "126 (short)"
    ],
    [
      "JMRI roster ID",
      "N TRE 126"
    ],
    [
      "Matching train",
      "Rapido 546026: coaches 1061 / 1064, cab car 1007"
    ],
    [
      "Model body tooling",
      "N-scale Rapido F59PH with late-production TRE details [1,7]"
    ],
    [
      "Installed lights",
      "Directional headlights, ditch lights, markers and strobes (owner mapping)"
    ],
    [
      "Ditch-light detail",
      "Operating ditch lights spaced inward for LED clearance; Rapido supplies a more prototypical non-lighted alternative [2]"
    ],
    [
      "Locomotive minimum radius",
      "Rapido recommends 9.75 in; larger curves may be required by the long BiLevel cars [2]"
    ],
    [
      "Train operation",
      "Single powered locomotive with an independent DCC-equipped cab car and two passenger coaches"
    ]
  ],
  "speeds": [
    [
      "Manufacturer rated / design maximum",
      "83 mph (133 km/h), published GO fleet/TRE equipment maximum [4,9]"
    ],
    [
      "RR-authorized maximum",
      "79 mph (127 km/h) on permitted TRE passenger main-line sections; 2015 timetable as reproduced in the 2018 PTC plan [13]"
    ],
    [
      "Lower authorized route speeds",
      "60 mph and lower where stated in the timetable; terminals 15 mph [13]"
    ],
    [
      "Recommended model top speed",
      "79 scale mph, reflecting published passenger main-line authority"
    ],
    [
      "Recommended model cruise",
      "55-70 scale mph between station stops; 60 or lower on restricted layout sections"
    ],
    [
      "Terminal / station approach",
      "10-15 scale mph, with gradual service braking"
    ],
    [
      "Push-pull operation",
      "Use the same speed envelope in either direction; only No. 126 is powered"
    ],
    [
      "Measured STT",
      "No calibration snapshot supplied for this model"
    ],
    [
      "Directional matching",
      "Measure both directions at SS15, 32, 63, 94 and 126 before adjusting trim"
    ],
    [
      "Layout operation",
      "Reduce speed for curves, turnouts and grades; maintain stopping margins"
    ]
  ],
  "service": [
    [
      "1994-1997",
      "As GO Transit 568: Toronto-area BiLevel commuter trains [1,5]"
    ],
    [
      "1997-2000",
      "Purchased for TRE and adapted for US passenger service [1,4,5]"
    ],
    [
      "Late 2000-2010",
      "As TRE 568: Dallas-Fort Worth commuter service after preparation of former GO power [4,5]"
    ],
    [
      "2010 onward",
      "As TRE 126 following RELCO upgrade and renumbering, simplified Lone Star livery [1,5,8]"
    ]
  ],
  "eraRuns": [
    {
      "role": "Original GO era - 1994 to 1997",
      "identity": "GO Transit 568, final order of F59PH locomotives",
      "cars": "Representative GO BiLevel push-pull consist: locomotive, intermediate coaches and control cab; design capacity up to ten cars.",
      "prototype": "Class maximum 83 mph; GO route-specific limits applied.",
      "model": "Historical prototype reference only; the owned Rapido model wears the later TRE livery.",
      "evidence": [
        "https://rapidotrains.com/master-classes/gmdd-f59ph-master-class",
        "https://assets.metrolinx.com/image/upload/Documents/Metrolinx/Appendix3.pdf#page=20"
      ]
    },
    {
      "role": "Early TRE service - late 2000 to 2010",
      "identity": "TRE 568, converted ex-GO F59PH",
      "cars": "Representative commuter set using the ex-GO BiLevel fleet or compatible TRE coaches and control car.",
      "prototype": "TRE equipment maximum 83 mph; station and track restrictions determine service speeds.",
      "model": "Earlier road-number and paint era; use a matching pre-upgrade locomotive for strict historical modeling.",
      "evidence": [
        "https://rapidotrains.com/master-classes/gmdd-f59ph-master-class",
        "https://www.dot.state.tx.us/ttf2007/assets/SpeakerPresentations/Session%20VIII%20Blades.pdf",
        "https://donsdepot.irm.org/dr047.htm"
      ]
    },
    {
      "role": "Rebuilt TRE era - owned commuter train",
      "identity": "TRE 126, locomotive at one end and cab 1007 at the other",
      "cars": "Owned Rapido 546026: BiLevel coaches 1061 and 1064, BiLevel control car 1007.",
      "prototype": "79 mph maximum passenger timetable speed on eligible sections (2018 plan); 83 mph equipment capability.",
      "model": "79 scale mph suggested top speed; 55-70 mph cruise, then slow for station stops and curves.",
      "evidence": [
        "https://rapidotrains.com/master-classes/gmdd-f59ph-master-class",
        "https://www.dot.state.tx.us/ttf2007/assets/SpeakerPresentations/Session%20VIII%20Blades.pdf",
        "https://downloads.regulations.gov/FRA-2010-0044-0033/attachment_1.pdf#page=21"
      ]
    }
  ],
  "ops": [
    [
      "Locomotive-leading",
      "Use directional headlights and ditch lights at the lead end."
    ],
    [
      "Cab-leading",
      "Run push-pull with #1007 providing the leading lights. Do not treat the cab car as a second motor."
    ],
    [
      "Station stops",
      "Reduce speed early; allow the independent brake/drive-hold settings to behave as programmed."
    ],
    [
      "Curves",
      "Test the long BiLevel cars separately on the intended route; the owner has observed derailments on tight viaduct curves."
    ]
  ],
  "equipment": [
    [
      "Prime mover",
      "EMD 12-710G3A; late-exhaust S0573 sound reference"
    ],
    [
      "Head-end power",
      "Separate diesel-powered passenger car electrical supply; project includes HEP and standby sound logic"
    ],
    [
      "Lighting",
      "Headlight, ditch lights, markers and roof strobes; use the installed owner mapping"
    ],
    [
      "Horn",
      "Select a suitable passenger horn from S0573 and compare with the prototype recording."
    ]
  ],
  "rec": [
    [
      "Address",
      "CV1 / CV29",
      "126 / short address",
      "JMRI records short address 126; retain the actual CV29 options."
    ],
    [
      "Sound project",
      "LokProgrammer",
      "S0573 V8-R7",
      "Owner customized lighting and functions; do not restore generic factory mapping."
    ],
    [
      "Lighting",
      "F0 / F2",
      "Headlight and forward ditch lights; alternate on horn",
      "Owner operating standard; verify both directions on the bench."
    ],
    [
      "Speed calibration",
      "CV53 / CV95",
      "Measure first",
      "Correct top speed and directional trim only after recording new STT anchors."
    ],
    [
      "Momentum",
      "CV3 / CV4",
      "Tune for commuter stops",
      "Keep recorded settings until tested."
    ]
  ],
  "forms": [
    {
      "label": "Owned TRE four-vehicle push-pull set",
      "direction": "left",
      "units": [
        [
          "#126",
          "F59PH",
          "lead",
          627
        ],
        [
          "#1061",
          "BiLevel coach",
          "box",
          606
        ],
        [
          "#1064",
          "BiLevel coach",
          "box",
          607
        ],
        [
          "#1007",
          "BiLevel cab",
          "rear",
          608
        ]
      ],
      "groups": [
        [
          1,
          "Power"
        ],
        [
          2,
          "Coaches"
        ],
        [
          1,
          "Control cab"
        ]
      ],
      "note": "The formation shows the actual owned 519522 locomotive and three-car Rapido 546026 set; the coach order is illustrative."
    }
  ],
  "design": "83 mph",
  "top": "79 mph",
  "cruise": "55-70 mph",
  "anchors": [],
  "anchorNote": "No new measured speeds supplied.",
  "calibrationNote": "Run a fresh STT five-anchor measurement in each direction when ready; no estimated readings substitute for calibration.",
  "photoCaption": "TRE 126 - owned Rapido model",
  "decoderNote": "Owner-installed S0573 V8-R7 EMD 12-710G3A LATE EXH T HEP project on ESU LokSound 5 nano DCC (E24). Published project functions and volumes below are reference values, not a decoder readback.",
  "saved": [
    [
      "F0",
      "Light"
    ],
    [
      "F1",
      "Bell"
    ],
    [
      "F2",
      "Horn"
    ],
    [
      "F3",
      "Coupler"
    ],
    [
      "F4",
      "Dyn Brake"
    ],
    [
      "F5",
      "Strobes"
    ],
    [
      "F6",
      "Vol"
    ],
    [
      "F7",
      "Xing"
    ],
    [
      "F8",
      "Startup"
    ],
    [
      "F9",
      "Drive Hold"
    ],
    [
      "F10",
      "Ind Brake"
    ],
    [
      "F11",
      "Fan"
    ],
    [
      "F12",
      "Fader"
    ],
    [
      "F13",
      "Cab Light"
    ],
    [
      "F14",
      "Hand Brake"
    ],
    [
      "F15",
      "Isolation"
    ],
    [
      "F16",
      "Shunting"
    ],
    [
      "F17",
      "Brake Set"
    ],
    [
      "F18",
      "Sander"
    ],
    [
      "F19",
      "Air Let Off"
    ],
    [
      "F20",
      "COMP"
    ],
    [
      "F21",
      "Air Dryer"
    ],
    [
      "F22",
      "Cab Door"
    ],
    [
      "F23",
      "Red Emergency Light"
    ],
    [
      "F24",
      "Reverser"
    ],
    [
      "F25",
      "Shutters"
    ],
    [
      "F26",
      "Notch +"
    ],
    [
      "F27",
      "Notch -"
    ],
    [
      "F28",
      "Notching"
    ],
    [
      "F29",
      "Load"
    ],
    [
      "F30",
      "Train Brake"
    ],
    [
      "F31",
      "Flange Squeal"
    ]
  ],
  "fnFactory": [
    "Directional headlamps",
    "Bell",
    "Horn",
    "Coupler",
    "Dynamic brake",
    "Emergency lamps",
    "Front ditch lamps",
    "Flange squeal",
    "Engine / traction / startup delay",
    "Drive hold",
    "Independent brake",
    "Cooling fan",
    "Light dimmer",
    "Rear ditch lamps",
    "Handbrake",
    "Isolation",
    "Shutdown air dryer",
    "Automatic brake set/release",
    "Sanding",
    "Short air release",
    "Compressor",
    "Air dryer",
    "Cab door",
    "Engine access doors",
    "Centered reverser",
    "Shutters",
    "Notch up / HEP",
    "Notch down / standby",
    "Manual notching",
    "Load",
    "Train brake",
    "Sound fader"
  ],
  "functionNotes": {
    "F0": "Owner standard: directional headlight and forward ditch lights.",
    "F2": "Momentary horn; owner standard calls for alternating front ditch lights.",
    "F5": "Saved as Strobes.",
    "F6": "Saved volume control.",
    "F7": "Saved crossing function.",
    "F8": "Owner drive/startup includes slot 30; retain customized project.",
    "F13": "Saved cab light.",
    "F16": "Saved shunting rather than the project shutdown air dryer.",
    "F26": "Published HEP mode requires standstill/idle; saved label is Notch +.",
    "F27": "Published standby mode requires stopped with HEP active; saved label is Notch -.",
    "F28": "Published manual notching requires F26/F27 off before engaging.",
    "F29": "Published load control requires other special modes off."
  },
  "choice": [
    {
      "cv": "CV163",
      "title": "Passenger horn selections (S0573)",
      "rows": [
        [
          "0",
          "Nathan K-5LA Ed2",
          ""
        ],
        [
          "1",
          "Nathan P-5A-OC",
          ""
        ],
        [
          "2",
          "Nathan P01235-OC",
          ""
        ],
        [
          "3",
          "Leslie SL-4T",
          ""
        ],
        [
          "4",
          "IEC-Holden K-3L",
          ""
        ],
        [
          "5",
          "Nathan K-5L",
          ""
        ],
        [
          "6",
          "Nathan K-5LA",
          ""
        ],
        [
          "7",
          "Nathan P-5A",
          ""
        ],
        [
          "8",
          "Nathan P01235",
          ""
        ],
        [
          "9",
          "Leslie S-4T",
          ""
        ],
        [
          "10",
          "Nathan K-3L",
          ""
        ],
        [
          "11",
          "Nathan P-2",
          ""
        ],
        [
          "12",
          "Nathan K-3H",
          ""
        ],
        [
          "13",
          "Leslie RS-5T-RRO Ed2",
          ""
        ],
        [
          "14",
          "Nathan K-5LA (NJT)",
          ""
        ],
        [
          "15",
          "Nathan K-5LA (Metra)",
          ""
        ]
      ]
    },
    {
      "cv": "CV164",
      "title": "Bell selections (S0573)",
      "rows": [
        [
          "0",
          "EMD steel 037",
          ""
        ],
        [
          "1",
          "EMD steel 046",
          ""
        ],
        [
          "2",
          "EMD steel 056",
          ""
        ],
        [
          "3",
          "Graham-White electronic 006",
          ""
        ],
        [
          "4",
          "Graham-White electronic 009",
          ""
        ]
      ]
    },
    {
      "cv": "CV165",
      "title": "Brake shoe sounds (S0573)",
      "rows": [
        [
          "0",
          "Composition shoe 1",
          ""
        ],
        [
          "1",
          "Composition shoe 2",
          ""
        ]
      ]
    },
    {
      "cv": "CV166",
      "title": "Air dryer selections (S0573)",
      "rows": [
        [
          "0",
          "GP60",
          ""
        ],
        [
          "1",
          "SD60E",
          ""
        ],
        [
          "2",
          "SD70M-2",
          ""
        ],
        [
          "3",
          "SD70MAC",
          ""
        ]
      ]
    }
  ],
  "cv": [
    [
      "1",
      "Short address",
      "-",
      "JMRI short address 126"
    ],
    [
      "2",
      "Start voltage",
      "-",
      "Retain current setting; check creep"
    ],
    [
      "3",
      "Acceleration",
      "-",
      "Read current CV before adjustments"
    ],
    [
      "4",
      "Deceleration",
      "-",
      "Read current CV before adjustments"
    ],
    [
      "5",
      "Maximum speed",
      "-",
      "Do not raise CV5 above supported range"
    ],
    [
      "6",
      "Mid speed",
      "-",
      "Tune only after calibration"
    ],
    [
      "17 / 18",
      "Extended address",
      "-",
      "Not active for address 126"
    ],
    [
      "29",
      "Configuration",
      "-",
      "Short address; preserve directional, DC and speed-step options"
    ],
    [
      "31 / 32",
      "Indexed CV bank",
      "-",
      "Use 16 / 1 for published individual volumes"
    ],
    [
      "51 / 52",
      "Low-speed motor control",
      "-",
      "Read current values"
    ],
    [
      "53",
      "BEMF reference",
      "-",
      "Tune only after measuring actual speed"
    ],
    [
      "54 / 55",
      "Motor control",
      "-",
      "Preserve owner calibration"
    ],
    [
      "63",
      "Master sound volume",
      "-",
      "Owner setting; read before changes"
    ],
    [
      "95",
      "Reverse trim",
      "-",
      "Tune only against directional measurements"
    ],
    [
      "104",
      "Load offset",
      "-",
      "S0573 load-mode control"
    ],
    [
      "163",
      "Horn selection",
      "-",
      "See project table"
    ],
    [
      "164",
      "Bell selection",
      "-",
      "See project table"
    ],
    [
      "165",
      "Brake shoe selection",
      "-",
      "See project table"
    ],
    [
      "166",
      "Air dryer selection",
      "-",
      "See project table"
    ],
    [
      "169",
      "Automatic bell duration",
      "20",
      "Project reference: 5 seconds; only applies when automatic bell timer active"
    ]
  ],
  "volume": [
    [
      "259",
      "Prime mover",
      "225"
    ],
    [
      "275",
      "Horn",
      "225"
    ],
    [
      "283",
      "Bell",
      "100"
    ],
    [
      "291",
      "Coupler",
      "60"
    ],
    [
      "299",
      "Dynamic brake",
      "128"
    ],
    [
      "307",
      "Compressor",
      "60"
    ],
    [
      "315",
      "Fan",
      "30"
    ],
    [
      "331",
      "Train brake",
      "50"
    ],
    [
      "339",
      "Independent brake",
      "50"
    ],
    [
      "355",
      "Sanding",
      "20"
    ],
    [
      "363",
      "Handbrake",
      "50"
    ],
    [
      "371",
      "Cab door",
      "75"
    ],
    [
      "379",
      "Engine doors",
      "75"
    ],
    [
      "387",
      "Air dryer",
      "90"
    ],
    [
      "403",
      "Traction motor",
      "30"
    ],
    [
      "411",
      "Reverser",
      "30"
    ],
    [
      "419",
      "Isolation",
      "30"
    ],
    [
      "435",
      "Flange squeal",
      "30"
    ],
    [
      "443",
      "Air release",
      "80"
    ],
    [
      "451",
      "Startup effect (slot 25)",
      "80"
    ],
    [
      "459",
      "Startup effect (slot 26)",
      "60"
    ],
    [
      "467",
      "Manual notching",
      "20"
    ],
    [
      "483",
      "Automatic brake",
      "50"
    ],
    [
      "507",
      "Shutters",
      "30"
    ]
  ],
  "lights": [
    [
      "Headlight / ditch lights",
      "F0",
      "Owner standard: forward headlight and ditch lights; directional operation."
    ],
    [
      "Ditch light alternation",
      "F2",
      "Owner mapping goal: alternate when sounding horn."
    ],
    [
      "Roof strobes",
      "F5",
      "Saved JMRI label; use actual output mapping."
    ],
    [
      "Cab lighting",
      "F13",
      "Saved JMRI label."
    ],
    [
      "Red emergency light",
      "F23",
      "Saved JMRI label; compare actual lamp operation."
    ]
  ],
  "bench": [
    [
      "1. Backup",
      "Save current LokProgrammer project and JMRI roster before changes."
    ],
    [
      "2. Sound project",
      "Keep loaded S0573 V8-R7 with owner changes; avoid factory reset."
    ],
    [
      "3. Speed",
      "Record STT forward and reverse anchors at SS15/32/63/94/126 before tuning."
    ],
    [
      "4. Lighting",
      "Verify F0, horn-linked ditch lights and strobe in both directions."
    ],
    [
      "5. Functions",
      "Test each saved label against real hardware and retain separately from published reference."
    ]
  ],
  "factoryScope": "S0573 V8-R7 published assignment vs. saved JMRI labels",
  "volumeScope": "S0573 V8-R7 project reference: use CV31=16 and CV32=1 for these slot volumes. This is not the owner-customized sound readback.",
  "tuningNotes": [],
  "advancedTitle": "S0573 project operating controls",
  "advanced": [
    [
      "HEP / standby",
      "F26 / F27",
      "Published mode changes are made stopped; standby also requires HEP active."
    ],
    [
      "Isolation / reverser",
      "F15 / F24",
      "Published modes inhibit motion; release before driving."
    ],
    [
      "Manual notch",
      "F28 then F26 / F27",
      "Begin with both notch keys off. Release all three to return to automatic notching."
    ],
    [
      "Load",
      "F29 / CV104",
      "Turn off isolation, reverser and manual notching controls before use."
    ],
    [
      "Auto bell",
      "CV169",
      "Timing is in quarter seconds; published default 20 = 5 s. Project mapping and indexed options are documented in ESU bulletin."
    ]
  ]
};
  operatingExamples[k] = b2Profile[k].eraRuns;
  filters();
})();

// December 26, 2026 - upgrade existing TRE cab car without adding inventory.
(function () {
  "use strict";
  const k = 608;
  const d = data[k];
  if (!d || d.scale !== "N" || d.road !== "TRE" || d.number !== "1007" || d.catalog !== "Rapido 546026") {
    throw new Error("Unexpected TRE 1007 baseline; no cab record changed.");
  }
  Object.assign(d, {
  "section": "N",
  "kind": "Cab car",
  "model": "BiLevel Commuter Cab Car",
  "desc": "TRE late-style BiLevel control cab; unpowered",
  "power": "DCC",
  "lighting": "Directional headlight, ditch lights, rear lights and roof strobes",
  "interior": "DCC-controlled interior lighting",
  "decoderMfg": "ESU",
  "decoderModel": "LokPilot 5 nano DCC (E24)",
  "rollingStock": true,
  "dccEquipment": true,
  "modelMotor": "absent",
  "jmriRosterId": "N TRE 1007",
  "dccAddress": 1007,
  "searchAliases": "TRE Trinity Railway Express Trinity Rail Express TRWX rolling stock DCC equipment control cab Bombardier 546026",
  "comments": "Rapido 546026 BiLevel commuter set #2 (cab #1007, coaches #1061 and #1064). Unpowered DCC-equipped control cab; ESU 59925 LokPilot; paired with TRE F59PH #126. No onboard sound."
});
  trainDetailData[k] = {
  "prototype": "Bombardier BiLevel commuter control cab",
  "model": [
    [
      "Scale",
      "N (1:160)"
    ],
    [
      "Manufacturer",
      "Rapido"
    ],
    [
      "Catalog / set",
      "546026 TRE Set #2: cab #1007, coaches #1061 and #1064 [1]"
    ],
    [
      "Road / number",
      "Trinity Railway Express / 1007"
    ],
    [
      "Body style",
      "Late BiLevel control cab [1]"
    ],
    [
      "Livery",
      "TRE red, white, blue and silver"
    ],
    [
      "Model drive",
      "None; unpowered rolling stock"
    ],
    [
      "Control",
      "DCC lighting and auxiliary functions"
    ],
    [
      "Installed decoder",
      "ESU LokPilot 5 nano DCC, E24; part 59925 [6,7]"
    ],
    [
      "DCC address",
      "1007 (long)"
    ],
    [
      "JMRI roster ID",
      "N TRE 1007"
    ],
    [
      "Recorded project",
      "TRE- Rapido-Cab Car 1007 with LokPilot 59925 2026-12-25.esux"
    ],
    [
      "Speaker",
      "Factory-fitted speaker reported by owner; not driven by installed LokPilot"
    ],
    [
      "Interior lights",
      "Factory constant lighting, owner mapped AUX8 to F13 [1]"
    ],
    [
      "Exterior lights",
      "Headlight, ditch lights, markers and roof strobes [1]"
    ],
    [
      "Trucks / coupling",
      "Inside-bearing trucks, body-mounted couplers [1]"
    ],
    [
      "Matching locomotive",
      "Rapido 519522, TRE F59PH #126"
    ],
    [
      "Curves",
      "Owner reports derailments on the tight viaduct curves; establish a reliable minimum on the actual layout."
    ]
  ],
  "anchors": [],
  "source": [
    "https://rapidotrains.com/media/pdf/546%20N%20Bilevel%20Passenger%20Cars%202024%20WEB.pdf",
    "https://rapidotrains.com/n-scale/passenger-car-74/bilevel-commuter-cars.html",
    "https://donsdepot.irm.org/dr047.htm",
    "https://www.dot.state.tx.us/ttf2007/assets/SpeakerPresentations/Session%20VIII%20Blades.pdf#page=11",
    "https://downloads.regulations.gov/FRA-2010-0044-0033/attachment_1.pdf#page=21",
    "https://kubernetes.esu.eu/en/products/lokpilot/lokpilot-5-nano-dcc/",
    "https://www.esu.eu/fileadmin/download/brochures/2023/52981_Product-Highlights_2023_ESU-LLC_US_eBook.pdf#page=24",
    "https://infrastructure.esu.eu/en/downloads/instruction-manuals/digital-decoders/"
  ]
};
  fullRosterAdded.delete(k);
  b2Profile[k] = {
  "auditedBatch02": true,
  "batch4": true,
  "addr": 1007,
  "address": 1007,
  "long": true,
  "addressText": "1007 (Long address)",
  "decType": "esu5",
  "savedDate": "December 25, 2026",
  "title": "Trinity Railway Express #1007 - Bombardier BiLevel control cab",
  "intro": [
    "The Canadian-developed BiLevel commuter family combines high passenger capacity with push-pull operation. TRE first acquired older GO Transit equipment, then purchased additional Bombardier-built control cabs. No. 1007 is listed as a 2007 Bombardier-built control car, with 1008 and 1009 in the same build year. [3,4]",
    "The cab allows the engineer to lead from the passenger end instead of turning the complete train at each terminus. The locomotive on the opposite end supplies propulsion and head-end power, while the control car provides the leading signal lights and train controls. Its 95 mph design reference is higher than the published 79 mph TRE mainline passenger limit. [4,5]",
    "The owned late-body Rapido cab is one component of the three-car 546026 set. Paired with #126 and coaches #1061 / #1064, it forms a four-vehicle push-pull train. The cab remains part of the rolling-stock inventory while its independently addressed non-sound DCC decoder is available for train control. [1]"
  ],
  "specs": {
    "Identity & production": [
      [
        "Builder",
        "Bombardier [3]"
      ],
      [
        "Road number",
        "TRE 1007 [3]"
      ],
      [
        "Build year",
        "2007 [3]"
      ],
      [
        "Car type",
        "BiLevel commuter control cab; passenger space plus operating cab"
      ],
      [
        "Body generation",
        "Late-style cab car, per Rapido\u2019s exact SKU [1]"
      ],
      [
        "Related units",
        "TRE 1008 and 1009 also built in 2007 [3]"
      ],
      [
        "Fleet lineage",
        "TRE acquired earlier GO Transit BiLevels and later new Bombardier cars [4]"
      ]
    ],
    "Dimensions & capacity (TRE fleet reference, 2007)": [
      [
        "Overall length",
        "85 ft (25.91 m); nominal N-scale equivalent 161.9 mm [4]"
      ],
      [
        "Width",
        "9 ft 10 in (3.00 m); nominal N-scale equivalent 18.7 mm [4]"
      ],
      [
        "Height",
        "15 ft 11 in (4.85 m); nominal N-scale equivalent 30.3 mm [4]"
      ],
      [
        "Empty mass",
        "122,000 lb (55.3 metric tonnes), fleet reference [4]"
      ],
      [
        "Passenger seats",
        "123\u2013152 across cab/coach configurations; exact #1007 count unverified [4]"
      ],
      [
        "Passenger accommodation",
        "Two-level seating, heating, ventilation, air conditioning; accessibility provisions [4]"
      ],
      [
        "Scope",
        "2007 presentation describes the earlier TRE fleet, not a unit-specific #1007 builder sheet."
      ]
    ],
    "Operating equipment": [
      [
        "Design speed",
        "95 mph (153 km/h), TRE BiLevel fleet reference [4]"
      ],
      [
        "Train speed restriction",
        "79 mph on authorized passenger mainline sections in published TRE timetable [5]"
      ],
      [
        "Propulsion",
        "None on cab car; locomotive supplies tractive effort"
      ],
      [
        "Train control",
        "Control cab enables push-pull operation from opposite the locomotive"
      ],
      [
        "Electrical supply",
        "Trainline head-end power from locomotive; passenger amenities and lighting"
      ],
      [
        "Braking",
        "Passenger train air brake equipment; actual brake details and truck model for #1007 not established"
      ],
      [
        "Visual signals",
        "Directional headlights, ditch lights, rear marker lights, roof strobes as appropriate [1]"
      ],
      [
        "Sound",
        "Prototype has cab warning equipment; no active sound decoder in owned model."
      ]
    ],
    "Installed decoder (ESU 59925)": [
      [
        "Package",
        "E24; 19.6 \u00d7 8.5 \u00d7 3.2 mm [6]"
      ],
      [
        "Protocol",
        "DCC, short and long addresses, 14\u2013128 speed steps supported [6]"
      ],
      [
        "Function capacity",
        "F0\u2013F31 [6]"
      ],
      [
        "Output capability",
        "8 powered and 5 logic outputs on decoder interface [7]; cab PCB wiring determines usable lamps"
      ],
      [
        "Sound",
        "None (LokPilot, not LokSound) [6]"
      ],
      [
        "Exported firmware",
        "5.14.183 (LokProgrammer project header)"
      ],
      [
        "Address / consist",
        "Long 1007; CV19=0 in export. STT consist number not supplied."
      ],
      [
        "Motor use",
        "Decoder has motor-control capability; no motor in this cab car."
      ]
    ]
  },
  "refs": [
    [
      "Rapido N BiLevel catalog: late body style and set 546026",
      "https://rapidotrains.com/media/pdf/546%20N%20Bilevel%20Passenger%20Cars%202024%20WEB.pdf"
    ],
    [
      "Rapido N BiLevel product family",
      "https://rapidotrains.com/n-scale/passenger-car-74/bilevel-commuter-cars.html"
    ],
    [
      "Don\u2019s Depot TRE fleet roster: individual car #1007",
      "https://donsdepot.irm.org/dr047.htm"
    ],
    [
      "Texas Transportation Forum 2007: TRE BiLevel fleet reference",
      "https://www.dot.state.tx.us/ttf2007/assets/SpeakerPresentations/Session%20VIII%20Blades.pdf#page=11"
    ],
    [
      "TRE PTC implementation plan: passenger timetable",
      "https://downloads.regulations.gov/FRA-2010-0044-0033/attachment_1.pdf#page=21"
    ],
    [
      "ESU LokPilot 5 Nano DCC official technical description",
      "https://kubernetes.esu.eu/en/products/lokpilot/lokpilot-5-nano-dcc/"
    ],
    [
      "ESU product reference including part 59925 and outputs",
      "https://www.esu.eu/fileadmin/download/brochures/2023/52981_Product-Highlights_2023_ESU-LLC_US_eBook.pdf#page=24"
    ],
    [
      "ESU LokPilot 5 instruction manual downloads",
      "https://infrastructure.esu.eu/en/downloads/instruction-manuals/digital-decoders/"
    ]
  ],
  "decoderRefs": [
    [
      "ESU LokPilot 5 Nano DCC official technical description",
      "https://kubernetes.esu.eu/en/products/lokpilot/lokpilot-5-nano-dcc/"
    ],
    [
      "ESU product reference including part 59925 and outputs",
      "https://www.esu.eu/fileadmin/download/brochures/2023/52981_Product-Highlights_2023_ESU-LLC_US_eBook.pdf#page=24"
    ],
    [
      "ESU LokPilot 5 instruction manual downloads",
      "https://infrastructure.esu.eu/en/downloads/instruction-manuals/digital-decoders/"
    ]
  ],
  "owned": [
    [
      "Scale",
      "N (1:160)"
    ],
    [
      "Manufacturer",
      "Rapido"
    ],
    [
      "Catalog / set",
      "546026 TRE Set #2: cab #1007, coaches #1061 and #1064 [1]"
    ],
    [
      "Road / number",
      "Trinity Railway Express / 1007"
    ],
    [
      "Body style",
      "Late BiLevel control cab [1]"
    ],
    [
      "Livery",
      "TRE red, white, blue and silver"
    ],
    [
      "Model drive",
      "None; unpowered rolling stock"
    ],
    [
      "Control",
      "DCC lighting and auxiliary functions"
    ],
    [
      "Installed decoder",
      "ESU LokPilot 5 nano DCC, E24; part 59925 [6,7]"
    ],
    [
      "DCC address",
      "1007 (long)"
    ],
    [
      "JMRI roster ID",
      "N TRE 1007"
    ],
    [
      "Recorded project",
      "TRE- Rapido-Cab Car 1007 with LokPilot 59925 2026-12-25.esux"
    ],
    [
      "Speaker",
      "Factory-fitted speaker reported by owner; not driven by installed LokPilot"
    ],
    [
      "Interior lights",
      "Factory constant lighting, owner mapped AUX8 to F13 [1]"
    ],
    [
      "Exterior lights",
      "Headlight, ditch lights, markers and roof strobes [1]"
    ],
    [
      "Trucks / coupling",
      "Inside-bearing trucks, body-mounted couplers [1]"
    ],
    [
      "Matching locomotive",
      "Rapido 519522, TRE F59PH #126"
    ],
    [
      "Curves",
      "Owner reports derailments on the tight viaduct curves; establish a reliable minimum on the actual layout."
    ]
  ],
  "speeds": [
    [
      "Cab-car design reference",
      "95 mph (153 km/h); fleet rating, not an independent model performance target [4]"
    ],
    [
      "Matching locomotive design",
      "83 mph for #126; see its prototype reference"
    ],
    [
      "RR-authorized maximum",
      "79 mph on permitted portions of TRE passenger mainline, per timetable in 2018 PTC plan [5]"
    ],
    [
      "Recommended whole-set top",
      "79 scale mph maximum where layout operation permits; controlled by #126"
    ],
    [
      "Recommended whole-set cruise",
      "55\u201370 scale mph between stops, slower for curves and terminals"
    ],
    [
      "Model speed measurement",
      "Not applicable to an unpowered cab; calibrate #126 with the train and check tracking."
    ]
  ],
  "service": [
    [
      "2007",
      "Bombardier-built TRE control cab #1007 [3]"
    ],
    [
      "TRE commuter era",
      "Dallas\u2013Fort Worth BiLevel push-pull service; actual daily consist varies."
    ],
    [
      "Owned model",
      "Rapido late-body TRE #1007, 2026; matched to #126 by owner."
    ]
  ],
  "eraRuns": [
    {
      "role": "TRE locomotive-leading commuter train",
      "identity": "#126 F59PH leads, #1007 trails",
      "cars": "F59PH #126, intermediate coaches #1061 and #1064, control cab #1007. Owned set, illustrative coach order.",
      "prototype": "79 mph passenger mainline limit on permitted sections [5].",
      "model": "#126 controls speed. With F0 in the cab\u2019s forward direction, rear lights show at the trailing end.",
      "evidence": [
        "https://rapidotrains.com/media/pdf/546%20N%20Bilevel%20Passenger%20Cars%202024%20WEB.pdf",
        "https://downloads.regulations.gov/FRA-2010-0044-0033/attachment_1.pdf#page=21"
      ]
    },
    {
      "role": "TRE cab-leading return journey",
      "identity": "#1007 leads, F59PH #126 pushes",
      "cars": "Same coupled vehicles, opposite direction of travel.",
      "prototype": "Train remains subject to locomotive and railroad speed limits.",
      "model": "Use cab address 1007 to set directional headlight and ditch lights; #126 supplies movement and sound.",
      "evidence": [
        "https://rapidotrains.com/media/pdf/546%20N%20Bilevel%20Passenger%20Cars%202024%20WEB.pdf",
        "https://www.dot.state.tx.us/ttf2007/assets/SpeakerPresentations/Session%20VIII%20Blades.pdf#page=11",
        "https://downloads.regulations.gov/FRA-2010-0044-0033/attachment_1.pdf#page=21"
      ]
    }
  ],
  "ops": [
    [
      "Locomotive-leading",
      "F59PH #126 leads; cab #1007 displays trailing lights."
    ],
    [
      "Cab-leading",
      "Cab #1007 leads with its headlight and ditch lights; #126 provides power from behind."
    ],
    [
      "DCC coordination",
      "Confirm direction and light behavior on both addresses before departure. No CV19 consist is recorded."
    ],
    [
      "Crossing warning",
      "Sounds come from #126. Ditch-light alternation on #1007 remains a verification item."
    ],
    [
      "Curve reliability",
      "Test the full coupled set in both directions on viaducts and turnouts before normal service; owner reports problems on tight curves."
    ]
  ],
  "equipment": [
    [
      "Control cab",
      "Allows a train to run from the cab end while the F59PH pushes."
    ],
    [
      "Drive",
      "No prime mover or traction motor in #1007. Locomotive #126 provides propulsion."
    ],
    [
      "Head-end power",
      "Locomotive provides prototype passenger train electrical supply."
    ],
    [
      "Headlight / ditch lights",
      "Working cab lighting; reverse direction at F0 in owner\u2019s installation."
    ],
    [
      "Markers / strobes",
      "Rear lights in forward direction; roof strobes on AUX10 / F5 per owner."
    ],
    [
      "Interior",
      "AUX8 / F13; saved label Interior Off."
    ],
    [
      "Audible warning",
      "F1 Bell and F2 Horn labels are present in JMRI. No onboard sound with the installed LokPilot; locomotive provides train sound."
    ],
    [
      "DCC consist",
      "Independent long address 1007. CV19=0 in saved project; STT consist not supplied."
    ]
  ],
  "rec": [
    [
      "Address",
      "CV17 / CV18 / CV29",
      "195 / 239 / 42",
      "Recorded LokProgrammer export; long address 1007."
    ],
    [
      "Consist",
      "CV19",
      "0",
      "No advanced consist recorded; STT consist number unknown."
    ],
    [
      "Headlight and markers",
      "F0",
      "Directional",
      "Owner\u2019s reverse direction = cab-leading."
    ],
    [
      "Ditch lights",
      "F0 / F2; AUX2/AUX3",
      "Steady with F0; alternate with horn intent",
      "Alternation still unresolved in owner testing."
    ],
    [
      "Roof strobe",
      "F5 / AUX10",
      "Owner mapping",
      "Verify on track."
    ],
    [
      "Interior light",
      "F13 / AUX8",
      "Interior Off",
      "Retain owner mapping."
    ],
    [
      "Sound / prime mover",
      "None",
      "Not applicable",
      "LokPilot is non-sound; #126 is train power and sound."
    ],
    [
      "Motor tuning",
      "None",
      "Not applicable",
      "Cab has no traction motor."
    ]
  ],
  "forms": [
    {
      "label": "Owned TRE set \u2013 locomotive leading",
      "direction": "left",
      "units": [
        [
          "#126",
          "F59PH",
          "lead",
          627
        ],
        [
          "#1061",
          "BiLevel coach",
          "box",
          606
        ],
        [
          "#1064",
          "BiLevel coach",
          "box",
          607
        ],
        [
          "#1007",
          "BiLevel cab",
          "rear",
          608
        ]
      ],
      "groups": [
        [
          1,
          "Locomotive"
        ],
        [
          2,
          "Coaches"
        ],
        [
          1,
          "Control cab"
        ]
      ],
      "note": "Actual owned matched set; intermediate coach order is illustrative."
    },
    {
      "label": "Owned TRE set \u2013 cab leading",
      "direction": "left",
      "units": [
        [
          "#1007",
          "Control cab",
          "lead",
          608
        ],
        [
          "#1064",
          "BiLevel coach",
          "box",
          607
        ],
        [
          "#1061",
          "BiLevel coach",
          "box",
          606
        ],
        [
          "#126",
          "F59PH",
          "rear",
          627
        ]
      ],
      "groups": [
        [
          1,
          "Control cab"
        ],
        [
          2,
          "Coaches"
        ],
        [
          1,
          "Locomotive"
        ]
      ],
      "note": "Same physical consist in the opposite direction; #1007 has no propulsion."
    }
  ],
  "design": "95 mph",
  "designLabel": "Cab fleet design",
  "top": "79 mph (train)",
  "cruise": "55\u201370 mph (train)",
  "anchors": [],
  "anchorNote": "No independent speed measurements apply.",
  "calibrationNote": "#1007 is unpowered. STT speed calibration belongs to the powered locomotive #126. No measured MPH or STT consist number is inferred for the cab.",
  "photoCaption": "TRE #1007 \u2013 owned Rapido BiLevel cab",
  "decoderNote": "Owner-installed ESU LokPilot 5 nano DCC, E24, part 59925. Source: JMRI roster updated December 25, 2026 and matching LokProgrammer project export (firmware 5.14.183). Project CV snapshot, not a fresh hardware readback. No sound or motor control is in use.",
  "setupTitle": "Decoder and cab-car lighting reference",
  "setupEquipmentTitle": "Cab-car operating equipment",
  "saved": [
    [
      "F0",
      "Light"
    ],
    [
      "F1",
      "Bell"
    ],
    [
      "F2",
      "Horn"
    ],
    [
      "F5",
      "Strobes"
    ],
    [
      "F7",
      "Xing"
    ],
    [
      "F12",
      "Dimmer"
    ],
    [
      "F13",
      "Interior Off"
    ]
  ],
  "fnFactory": [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
  ],
  "functionNotes": {
    "F0": "Directional lighting: forward rear lights; reverse headlight plus steady ditch lights on AUX2/AUX3 (owner report).",
    "F1": "JMRI label only; no onboard bell sound.",
    "F2": "Momentary Horn label. Intended to trigger grade-crossing ditch-light alternation; no onboard horn sound. Alternation not verified.",
    "F5": "Roof strobes, AUX10 (owner report).",
    "F7": "Momentary Xing label. Owner reported not working during setup; do not assume active.",
    "F12": "Saved Dimmer label; actual mapping not verified.",
    "F13": "Interior Off label, AUX8; owner assigned interior lighting to this key."
  },
  "coreKeys": [
    "F0",
    "F5",
    "F13",
    "F2",
    "F7"
  ],
  "choice": [],
  "cv": [
    [
      "1",
      "Short address",
      "\u2014",
      "Stored short address; inactive with long-address bit set."
    ],
    [
      "8",
      "Manufacturer ID",
      "\u2014",
      "151 identifies ESU. Read-only identification; do not write reset value."
    ],
    [
      "13",
      "Analog function enable F1\u2013F8",
      "\u2014",
      "Recorded configuration; analog mode is disabled by CV29."
    ],
    [
      "14",
      "Analog function enable F9\u2013F12 / lights",
      "\u2014",
      "Recorded configuration; analog mode is disabled by CV29."
    ],
    [
      "17",
      "Long address high byte",
      "\u2014",
      "195 + CV18=239 encodes 1007."
    ],
    [
      "18",
      "Long address low byte",
      "\u2014",
      "239 + CV17=195 encodes 1007."
    ],
    [
      "19",
      "Advanced consist address",
      "\u2014",
      "0 = no CV19 consist; this is not an STT consist number."
    ],
    [
      "21",
      "Consist functions F1\u2013F8",
      "\u2014",
      "0; no functions selected by this CV."
    ],
    [
      "22",
      "Consist directional lights / functions",
      "\u2014",
      "0; no functions selected by this CV."
    ],
    [
      "27",
      "Automatic stopping configuration",
      "\u2014",
      "Recorded only; no motor in the cab."
    ],
    [
      "28",
      "RailCom configuration",
      "\u2014",
      "Recorded only; preserve unless intentionally changing RailCom."
    ],
    [
      "29",
      "Basic DCC configuration",
      "\u2014",
      "42: normal direction, 28/128-step mode, RailCom enabled, long address enabled, analog mode disabled."
    ],
    [
      "31",
      "Indexed CV page high",
      "\u2014",
      "Recorded index selector, not a command to set all CVs."
    ],
    [
      "32",
      "Indexed CV page low",
      "\u2014",
      "Recorded index selector, not a command to set all CVs."
    ],
    [
      "47",
      "Supported protocols",
      "\u2014",
      "Preserve recorded protocol setting; consult exact decoder manual before changing."
    ],
    [
      "50",
      "Analog mode selection",
      "\u2014",
      "Recorded setting; analog mode not enabled by CV29."
    ],
    [
      "2",
      "Motor start voltage",
      "\u2014",
      "Present in export; not applicable to a motorless cab."
    ],
    [
      "3",
      "Acceleration delay",
      "\u2014",
      "Present in export; not a train acceleration setting."
    ],
    [
      "4",
      "Deceleration delay",
      "\u2014",
      "Present in export; not a train braking setting."
    ],
    [
      "5",
      "Motor maximum voltage",
      "\u2014",
      "Present in export; not applicable."
    ],
    [
      "6",
      "Motor midpoint",
      "\u2014",
      "Present in export; not applicable."
    ],
    [
      "66",
      "Forward motor trim",
      "\u2014",
      "Present in export; not applicable."
    ],
    [
      "95",
      "Reverse motor trim",
      "\u2014",
      "Present in export; not applicable."
    ]
  ],
  "savedCvValues": {
    "1": "3",
    "8": "151",
    "13": "1",
    "14": "1",
    "17": "195",
    "18": "239",
    "19": "0",
    "21": "0",
    "22": "0",
    "27": "24",
    "28": "131",
    "29": "42",
    "31": "16",
    "32": "0",
    "47": "1",
    "50": "0",
    "2": "3",
    "3": "4",
    "4": "3",
    "5": "255",
    "6": "88",
    "66": "128",
    "95": "128"
  },
  "cvSource": "Saved / changed values are from the owner\u2019s December 25, 2026 LokProgrammer project export. Defaults are not asserted for the installed revision. Recorded motor CVs are archival only.",
  "volume": [],
  "factoryScope": "owner\u2019s custom cab mapping and saved JMRI labels (no factory map asserted)",
  "volumeScope": "No audio controls, sound slots or applicable volume CVs: installed LokPilot 5 nano DCC is a non-sound decoder. JMRI Bell/Horn labels are preserved, not evidence of sound hardware in use.",
  "lights": [
    [
      "Cab-leading light",
      "F0 reverse",
      "Headlight and steady AUX2/AUX3 ditch lights, as reported."
    ],
    [
      "Trailing light",
      "F0 forward",
      "Rear light, as reported."
    ],
    [
      "Crossing / ditch light behavior",
      "F2 (momentary)",
      "Desired alternation; not verified after configuration. F7 Xing was reported not working during tests."
    ],
    [
      "Roof strobes",
      "F5 / AUX10",
      "Owner-assigned output."
    ],
    [
      "Interior lights",
      "F13 / AUX8",
      "Owner-assigned output; label Interior Off."
    ],
    [
      "Dimmer",
      "F12",
      "JMRI label only; verify physical response."
    ],
    [
      "AUX1",
      "Unconfirmed",
      "Earlier always-on behavior; owner wanted to remove assignment. Final state not independently verified."
    ]
  ],
  "advancedTitle": "Cab-car wiring and project checks",
  "advanced": [
    [
      "Decoder type",
      "ESU 59925",
      "E24 LokPilot; do not load a LokSound project or reset to generic factory mapping."
    ],
    [
      "Lighting output mapping",
      "AUX2/AUX3, AUX8, AUX10",
      "Retain current customized project; test each output and both directions. No factory map is claimed."
    ],
    [
      "Function synchronization",
      "F0/F2/F5/F13",
      "Coordinate both addresses using actual mapped functions; do not infer sound or automatic consist routing from labels."
    ],
    [
      "Indexed CV access",
      "CV31/CV32",
      "Use the matching LokProgrammer project and decoder manual. Indexed banks are distinct; avoid unverified direct CV edits."
    ]
  ],
  "bench": [
    [
      "1. Backup",
      "Keep the December 25 ESUX project and JMRI roster; avoid a factory reset."
    ],
    [
      "2. Address",
      "Select 1007 on an isolated test route and confirm direction."
    ],
    [
      "3. Lights",
      "Verify F0 in both directions, F5 strobes, F13 interior, and F12 if mapped."
    ],
    [
      "4. Crossing",
      "Retest F2-triggered ditch alternation and F7 separately; check AUX1 actual final behavior."
    ],
    [
      "5. Train",
      "Connect #126 and both coaches. Verify trailing/leading lamps as direction changes and check curves."
    ]
  ],
  "tuningNotes": []
};
  operatingExamples[k] = b2Profile[k].eraRuns;
  filters();
})();

// December 26, 2026 - Kato 10-1447 Shiki-Shima, ten physical cars.
(function () {
  "use strict";
  if (data.length !== 628 || data.some(d => String(d.number).startsWith("E001-"))) {
    throw new Error("Unexpected Shiki-Shima baseline; no records added.");
  }
  data.push(...[
  {
    "section": "N",
    "scale": "N",
    "kind": "Trainset component",
    "road": "East Japan Railway Company",
    "number": "E001-1",
    "model": "E001 Train Suite Shiki-Shima",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 1: Lead observation car - Kizashi",
    "power": "DCC",
    "length": "",
    "lighting": "Directional head / tail lights",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 1 of 10. Shared long DCC address 1001; FL12 lighting only.",
    "rollingStock": true,
    "dccEquipment": true,
    "modelMotor": "absent",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock",
    "decoderMfg": "Kato",
    "decoderModel": "FL12 Kato",
    "jmriRosterId": "N JR East E001-1",
    "dccAddress": 1001
  },
  {
    "section": "N",
    "scale": "N",
    "kind": "Trainset component",
    "road": "East Japan Railway Company",
    "number": "E001-3",
    "model": "E001 Train Suite Shiki-Shima",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 3: Suite sleeping car - model motor car",
    "power": "DCC",
    "length": "",
    "lighting": "",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 3 of 10. Shared long DCC address 1001; EM13 motor only.",
    "rollingStock": true,
    "dccEquipment": true,
    "modelMotor": "present",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock",
    "decoderMfg": "Kato",
    "decoderModel": "EM13 Kato",
    "jmriRosterId": "N JR East E001-3",
    "dccAddress": 1001
  },
  {
    "section": "N",
    "scale": "N",
    "kind": "Trainset component",
    "road": "East Japan Railway Company",
    "number": "E001-10",
    "model": "E001 Train Suite Shiki-Shima",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 10: End observation car - Ibuki",
    "power": "DCC",
    "length": "",
    "lighting": "Directional head / tail lights",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 10 of 10. Shared long DCC address 1001; FL12 lighting only.",
    "rollingStock": true,
    "dccEquipment": true,
    "modelMotor": "absent",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock",
    "decoderMfg": "Kato",
    "decoderModel": "FL12 Kato",
    "jmriRosterId": "N JR East E001-10",
    "dccAddress": 1001
  },
  {
    "section": "Rolling stock",
    "scale": "N",
    "kind": "Passenger",
    "road": "East Japan Railway Company",
    "number": "E001-2",
    "model": "E001 Train Suite Shiki-Shima - Car 2",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 2: Suite sleeping car",
    "power": "",
    "length": "",
    "lighting": "",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "shikishima-10-1447-set-photo",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 2 of 10. Unpowered model component; no separate DCC decoder recorded.",
    "rollingStock": true,
    "dccEquipment": false,
    "modelMotor": "absent",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock"
  },
  {
    "section": "Rolling stock",
    "scale": "N",
    "kind": "Passenger",
    "road": "East Japan Railway Company",
    "number": "E001-4",
    "model": "E001 Train Suite Shiki-Shima - Car 4",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 4: Suite sleeping car (accessible suite)",
    "power": "",
    "length": "",
    "lighting": "",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "shikishima-10-1447-set-photo",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 4 of 10. Unpowered model component; no separate DCC decoder recorded.",
    "rollingStock": true,
    "dccEquipment": false,
    "modelMotor": "absent",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock"
  },
  {
    "section": "Rolling stock",
    "scale": "N",
    "kind": "Passenger",
    "road": "East Japan Railway Company",
    "number": "E001-5",
    "model": "E001 Train Suite Shiki-Shima - Car 5",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 5: Lounge Komorebi",
    "power": "",
    "length": "",
    "lighting": "",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "shikishima-10-1447-set-photo",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 5 of 10. Unpowered model component; no separate DCC decoder recorded.",
    "rollingStock": true,
    "dccEquipment": false,
    "modelMotor": "absent",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock"
  },
  {
    "section": "Rolling stock",
    "scale": "N",
    "kind": "Passenger",
    "road": "East Japan Railway Company",
    "number": "E001-6",
    "model": "E001 Train Suite Shiki-Shima - Car 6",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 6: Dining Shiki-Shima",
    "power": "",
    "length": "",
    "lighting": "",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "shikishima-10-1447-set-photo",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 6 of 10. Unpowered model component; no separate DCC decoder recorded.",
    "rollingStock": true,
    "dccEquipment": false,
    "modelMotor": "absent",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock"
  },
  {
    "section": "Rolling stock",
    "scale": "N",
    "kind": "Passenger",
    "road": "East Japan Railway Company",
    "number": "E001-7",
    "model": "E001 Train Suite Shiki-Shima - Car 7",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 7: Shiki-Shima suite / deluxe suite",
    "power": "",
    "length": "",
    "lighting": "",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "shikishima-10-1447-set-photo",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 7 of 10. Unpowered model component; no separate DCC decoder recorded.",
    "rollingStock": true,
    "dccEquipment": false,
    "modelMotor": "absent",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock"
  },
  {
    "section": "Rolling stock",
    "scale": "N",
    "kind": "Passenger",
    "road": "East Japan Railway Company",
    "number": "E001-8",
    "model": "E001 Train Suite Shiki-Shima - Car 8",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 8: Suite sleeping car",
    "power": "",
    "length": "",
    "lighting": "",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "shikishima-10-1447-set-photo",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 8 of 10. Unpowered model component; no separate DCC decoder recorded.",
    "rollingStock": true,
    "dccEquipment": false,
    "modelMotor": "absent",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock"
  },
  {
    "section": "Rolling stock",
    "scale": "N",
    "kind": "Passenger",
    "road": "East Japan Railway Company",
    "number": "E001-9",
    "model": "E001 Train Suite Shiki-Shima - Car 9",
    "mfg": "Kato",
    "catalog": "10-1447",
    "desc": "10-car set - car 9: Suite sleeping car",
    "power": "",
    "length": "",
    "lighting": "",
    "interior": "Interior light provision; fitted details vary by car",
    "qty": 1,
    "mediaKey": "shikishima-10-1447-set-photo",
    "comments": "Kato 10-1447 complete 10-car Train Suite Shiki-Shima; car 9 of 10. Unpowered model component; no separate DCC decoder recorded.",
    "rollingStock": true,
    "dccEquipment": false,
    "modelMotor": "absent",
    "searchAliases": "JR East JRE East Japan Railway Company Shikishima Shiki Shima Train Suite Transuite E001 10-1447 Japanese luxury cruise train rolling stock"
  }
]);
  const profiles = {
  "628": {
    "auditedBatch02": true,
    "batch4": true,
    "addr": 1001,
    "address": 1001,
    "long": true,
    "addressText": "1001 (Long address; shared by cars 1, 3, 10)",
    "decType": "kato_fl12",
    "savedDate": "December 18, 2026",
    "title": "JR East E001-1 - Train Suite Shiki-Shima | Lead observation car - Kizashi",
    "intro": [
      "JR East developed the E001 as a purpose-built luxury cruise train for eastern and northern Japan. Kawasaki and J-TREC completed the ten-car train in 2016; service began May 1, 2017. It is a conventional-line train, not a high-speed Shinkansen, despite its ability to traverse shared Shinkansen infrastructure. [5-9,12]",
      "The EDC dual-mode train can draw power from several overhead voltages or generate its own electricity on unelectrified lines. Two end-car diesel engines feed the traction equipment; the actual train has six powered vehicles in two three-car groups. Active suspension, quiet interiors and broad observation windows emphasize comfort and scenery rather than maximum speed. [5,10,11]",
      "The train carries just 34 guests in 17 private rooms, with two observation lounges, dedicated lounge and dining cars and a premium suite car. The owned Kato 10-1447 set reproduces all ten distinct car bodies. In this model only car 3 has a traction motor; cars 1 and 10 have directional lighting control. [1-4,13]",
      "E001-1 is a powered observation / generator car in the full-size train. In the Kato model, it is an unpowered lighting-only end car with an FL12 decoder."
    ],
    "specs": {
      "Identity & production": [
        [
          "Operator",
          "East Japan Railway Company (JR East) [1,5]"
        ],
        [
          "Class / identity",
          "E001 series: TRAIN SUITE Shiki-Shima (Japanese luxury cruise train) [1]"
        ],
        [
          "Built",
          "2016; Kawasaki Heavy Industries (cars 1-4, 8-10) and J-TREC (cars 5-7) [7-9,11]"
        ],
        [
          "Entered service",
          "May 1, 2017 [5,12]"
        ],
        [
          "Trainset",
          "One fixed ten-car set; cars E001-1 through E001-10 [6,12]"
        ],
        [
          "Carbody construction",
          "Double-skin aluminium alloy (cars 1-4, 8-10), stainless steel (cars 5-7) [9,11]"
        ],
        [
          "Livery",
          "Shiki-Shima gold, sculpted cab glazing and irregular observation windows [3,7]"
        ],
        [
          "Formation",
          "6 motored / 4 trailers in prototype; powered groups 1-3 and 8-10 [5,11]"
        ]
      ],
      "Dimensions & capacity": [
        [
          "Nominal class car length",
          "20.8 m (68 ft 3 in) [12]"
        ],
        [
          "Nominal width",
          "2.9 m (9 ft 6 in) [12]"
        ],
        [
          "Nominal height",
          "4.07 m (13 ft 4 in) [12]"
        ],
        [
          "Prototype gauge",
          "1,067 mm (3 ft 6 in) conventional Japanese track [12]"
        ],
        [
          "Guests",
          "34 passengers, 17 two-person suites [4]"
        ],
        [
          "Sleeping accommodation",
          "15 standard suites (cars 2,3,4,8,9), two premium suites in car 7 [1,2,4]"
        ],
        [
          "Public areas",
          "Observation cars 1/10; lounge car 5; dining car 6 [1,3]"
        ],
        [
          "Accessible accommodation",
          "Accessible suite provided; car 4 in documented formation [2,12]"
        ]
      ],
      "Traction & electrical": [
        [
          "System",
          "EDC dual-mode: overhead electricity or onboard diesel-electric generation [5,10,11]"
        ],
        [
          "DC supply",
          "1,500 V overhead [11]"
        ],
        [
          "AC conventional",
          "20 kV at 50 or 60 Hz [11]"
        ],
        [
          "AC shared route",
          "25 kV at 50 Hz for shared Shinkansen infrastructure [11]"
        ],
        [
          "Diesel units",
          "Two MTU 12V 4000 R43L V12 engines in cars 1 and 10 [5,10,11]"
        ],
        [
          "Engine output references",
          "JR East presentation lists 1,400 kW x 2; MTU lists 3,600 kW combined engine output. Different published ratings; not directly interchangeable [5,10]."
        ],
        [
          "Power conversion",
          "CI25 main converters; IGBT VVVF drive [11]"
        ],
        [
          "Traction motors",
          "MT75B AC induction design [11]"
        ],
        [
          "Pantographs",
          "PS37C single-arm; cars 2,3,8,9 in documented formation [11,12]"
        ],
        [
          "Electrical grouping",
          "Two three-car powered groups, four intermediate trailers [5,11]"
        ]
      ],
      "Performance, ride & braking": [
        [
          "Maximum speed",
          "110 km/h (68.35 mph), JR East fleet listing [6]"
        ],
        [
          "Acceleration",
          "1.5 km/h/s (0.93 mph/s) [11]"
        ],
        [
          "Deceleration",
          "3.6 km/h/s (2.24 mph/s) [11]"
        ],
        [
          "Truck types",
          "DT83 end-car motor trucks; DT84 / TR266 / TR267 intermediate types [11]"
        ],
        [
          "Ride control",
          "Active lateral suspension and semi-active vertical damping [11]"
        ],
        [
          "Electric brake",
          "Regenerative and resistor-backed dynamic braking; generation braking off-wire [11]"
        ],
        [
          "Winter operation",
          "Snow-resistant, cold-weather design and sound-insulated floor [11]"
        ]
      ],
      "Passenger experience": [
        [
          "Observation terraces",
          "Kizashi car 1 and Ibuki car 10, panoramic views [3]"
        ],
        [
          "Suites",
          "Convertible beds, private shower/WC, Japanese craft interiors [2]"
        ],
        [
          "Lounge",
          "Komorebi, car 5, forest-inspired design with social gathering spaces [1]"
        ],
        [
          "Dining",
          "Car 6, dedicated onboard restaurant [1]"
        ],
        [
          "Premium suites",
          "Car 7 Shiki-Shima maisonette with tatami and cypress bath; separate flat deluxe suite [18,19]"
        ]
      ],
      "Individual car / installed decoder": [
        [
          "Vehicle",
          "E001-1 - Lead observation car - Kizashi"
        ],
        [
          "Prototype builder",
          "Kawasaki Heavy Industries [7,9,11]"
        ],
        [
          "Prototype car weight",
          "64.1 metric tonnes [11,12]"
        ],
        [
          "Prototype propulsion",
          "Powered observation end car with diesel-generator equipment [10,11]"
        ],
        [
          "Model motor",
          "Absent; lighting only"
        ],
        [
          "Decoder",
          "Kato / Digitrax FL12, part 29-352 [15,16]"
        ],
        [
          "Electrical output",
          "Two directional light circuits, 125 mA each [15]"
        ],
        [
          "CV readback",
          "FL12 is write-only; no CV readback [15]"
        ],
        [
          "Common control",
          "Long DCC address 1001; no custom JMRI key labels stored."
        ]
      ]
    },
    "refs": [
      [
        "JR East - Shiki-Shima train overview and exact car roles",
        "https://www.jreast.co.jp/shiki-shima/en/train.html"
      ],
      [
        "JR East - floor layouts and suite amenities",
        "https://www.jreast.co.jp/shiki-shima/en/suite.html"
      ],
      [
        "JR East - observation cars Kizashi and Ibuki",
        "https://www.jreast.co.jp/shiki-shima/en/view_terrace.html"
      ],
      [
        "JR East - train capacity and room types",
        "https://www.jreast.co.jp/shiki-shima/faq.html"
      ],
      [
        "JR East - E001 technical presentation, February 2017 (p. 17)",
        "https://www.jreast.co.jp/e/data/procurement/pdf/20170227_presentation_6th-dialogue.pdf#page=17"
      ],
      [
        "JR East - E001 fleet data and maximum speed",
        "https://www.jreast.co.jp/order/procurement/pdf/list-of-rollingstock.pdf#page=1"
      ],
      [
        "Kawasaki Heavy Industries - 2016 builder announcement",
        "https://www.khi.co.jp/news/detail/20160824_1.html"
      ],
      [
        "J-TREC - builder of cars 5-7",
        "https://www.j-trec.co.jp/eng/jr-east-e001-2/"
      ],
      [
        "Japan Aluminium Association - materials and builders",
        "https://www.aluminum.or.jp/railway_vehicle/products/introduction/railway/introduction.php?c=2&page=3"
      ],
      [
        "MTU - E001 diesel installation and engine ratings",
        "https://www.mtu-solutions.com/seai/en/stories/rail/railcars/cruise-train-on-rails.html"
      ],
      [
        "E001 technical overview - traction, bogies and braking",
        "https://j-tetsu.net/HP1/chinsya-htm/jre_e001/jre_e001.html"
      ],
      [
        "E001 class data - dimensions, car weights and gauge",
        "https://en.wikipedia.org/wiki/Train_Suite_Shiki-shima"
      ],
      [
        "Kato - E001 model family, original 10-1447 specification",
        "https://www.katomodels.com/product/n/e001_shikishima"
      ],
      [
        "10-1447 exact product reference - 1:150, train length and minimum radius",
        "https://www.dm-toys.de/en/product-details/Kato_10-1447.html"
      ],
      [
        "Kato / Digitrax 29-352 FL12 instruction sheet",
        "https://katousa.com/wp-content/uploads/2021/04/29-352-FL12-English.pdf"
      ],
      [
        "Kato / Digitrax 29-351 EM13 instruction sheet",
        "https://katousa.com/wp-content/uploads/2021/04/29-351-EM13-English.pdf"
      ],
      [
        "JR East - four-day autumn 2026 itinerary",
        "https://www.jreast.co.jp/shiki-shima/en/2026course34autumn.html"
      ],
      [
        "JR East - Shiki-Shima suite car 7 layout",
        "https://www.jreast.co.jp/shiki-shima/en/shikishima_suite.html"
      ],
      [
        "JR East - Deluxe suite car 7 layout",
        "https://www.jreast.co.jp/shiki-shima/en/dx_suite.html"
      ]
    ],
    "decoderRefs": [
      [
        "Kato / Digitrax 29-352 FL12 instruction sheet",
        "https://katousa.com/wp-content/uploads/2021/04/29-352-FL12-English.pdf"
      ]
    ],
    "owned": [
      [
        "Scale",
        "N (Japanese 1:150), 9 mm track [14]"
      ],
      [
        "Model / maker",
        "Kato E001 TRAIN SUITE Shiki-Shima"
      ],
      [
        "Catalog",
        "10-1447 limited ten-car set (original flywheel drive) [13]"
      ],
      [
        "Full set length",
        "Approx. 1,420 mm / 55.9 in (exact-SKU retailer reference) [14]"
      ],
      [
        "Motor unit",
        "Car 3, E001-3; Kato flywheel drive [13,14]"
      ],
      [
        "Cab lighting",
        "Directional head / tail lights in cars 1 and 10 [13]"
      ],
      [
        "Couplers",
        "Dummy front-end couplers; body-mounted close-coupled intermediate connections [13]"
      ],
      [
        "Interior",
        "Factory light guides in all cars; optional Kato LED lighting units 11-213/11-214 [13]"
      ],
      [
        "Factory interior features",
        "Lighted dining table fixtures and lounge fireplace/entrance lighting; molded lounge piano and room partitions [13]"
      ],
      [
        "Owner custom work",
        "Interior painting and car-specific printed decor, documented during December 2026 project."
      ],
      [
        "Minimum radius",
        "240 mm (9.45 in) retailer reference [14]; verify full consist on layout."
      ],
      [
        "DCC architecture",
        "One EM13 motor decoder + two FL12 end-light decoders; all use address 1001."
      ],
      [
        "Sound",
        "No model sound decoder in this installation."
      ],
      [
        "Individual car",
        "E001-1: Lead observation car - Kizashi"
      ],
      [
        "Model propulsion",
        "Unpowered model end car; prototype car has traction and diesel-generating equipment"
      ],
      [
        "Installed decoder",
        "Kato FL12 (29-352); directional lighting only, no motor; write-only CV programming"
      ],
      [
        "JMRI roster ID",
        "N JR East E001-1"
      ],
      [
        "DCC address",
        "1001 (long); matches other two decoders"
      ],
      [
        "JMRI function labels",
        "None stored in December 18 roster record; factory functions referenced separately."
      ]
    ],
    "speeds": [
      [
        "Prototype class maximum",
        "110 km/h (68.35 mph) [6]"
      ],
      [
        "Railroad authorized speed",
        "Route- and section-dependent; a 110 km/h class maximum is not blanket permission to run every line at that speed."
      ],
      [
        "Electrified / diesel operation",
        "Same train can operate in both modes; no separate diesel-mode limit asserted."
      ],
      [
        "Published service",
        "Multi-day cruise itineraries include sightseeing stops and extended onboard dwell periods [17]."
      ],
      [
        "Recommended model top",
        "68 scale mph, a rounded class maximum for the entire 10-car model on suitable track."
      ],
      [
        "Recommended model cruise",
        "35-55 scale mph for scenic conventional-line operation (owner-selectable model target)."
      ],
      [
        "Departure / arrival",
        "Slow smooth starts and gradual braking; use lower speeds through station approaches and turnouts."
      ],
      [
        "Model scale basis",
        "Japanese N 1:150; verify STT scale-factor configuration if it currently assumes 1:160."
      ],
      [
        "Curve guidance",
        "Exact-SKU retailer lists minimum 240 mm (9.45 in); test with the entire train before use near this limit [14]."
      ],
      [
        "STT status",
        "No measurements supplied for this train. Only model motor car E001-3 should be calibrated."
      ]
    ],
    "service": [
      [
        "2016",
        "Ten-car set completed by Kawasaki and J-TREC [7-9,12]."
      ],
      [
        "2017 onward",
        "JR East luxury excursion service; full ten-car set rather than a mixed passenger consist."
      ],
      [
        "Northern routes",
        "Electric and diesel-electric operation permits journeys through Tohoku and southern Hokkaido [10,17]."
      ],
      [
        "2026 example",
        "Published autumn four-day itinerary: Ueno, Hakodate and southern Hokkaido, then Tohoku and return to Ueno [17]."
      ]
    ],
    "eraRuns": [
      {
        "role": "2017 onward - luxury cruise service",
        "identity": "JR East E001, fixed 10-car Shiki-Shima",
        "cars": "Observation car 1; suites 2-4; lounge 5; dining 6; premium suites 7; suites 8-9; observation car 10.",
        "prototype": "110 km/h class maximum; slower on restricted lines and scenic sections.",
        "model": "Use the complete 10-car formation at 35-55 scale mph for touring, maximum target 68 mph on suitable track.",
        "evidence": [
          "https://www.jreast.co.jp/shiki-shima/en/train.html",
          "https://www.jreast.co.jp/order/procurement/pdf/list-of-rollingstock.pdf#page=1",
          "https://j-tetsu.net/HP1/chinsya-htm/jre_e001/jre_e001.html"
        ]
      },
      {
        "role": "2026 autumn - northern Japan excursion",
        "identity": "Ueno to southern Hokkaido and back via Tohoku",
        "cars": "The same ten fixed cars, with dining, overnight stays and sightseeing intervals.",
        "prototype": "EDC supports wired and unwired sections; normal route-specific restrictions apply.",
        "model": "Re-create the relaxed departure, scenic running, station dwell and reversal as a single unit.",
        "evidence": [
          "https://www.mtu-solutions.com/seai/en/stories/rail/railcars/cruise-train-on-rails.html",
          "https://www.jreast.co.jp/shiki-shima/en/2026course34autumn.html"
        ]
      }
    ],
    "ops": [
      [
        "Order",
        "Cars 1 through 10 are always coupled as a set; preserve the orientation of the distinctive windows, roof equipment and pantographs."
      ],
      [
        "Lead-end change",
        "Reverse throttle direction. The appropriate end must show white headlamps and the other end red markers."
      ],
      [
        "Shared address",
        "All three decoders have long address 1001 in JMRI; this coordinates movement and lights without requiring a separate DCC consist. No STT consist number supplied."
      ],
      [
        "Interior lighting",
        "Owner\u2019s interior customization work includes painted details and printed car-specific decor; individual lighting circuitry is not independently decoded by the FL12 or EM13 boards."
      ],
      [
        "Full-train operation",
        "Check all couplers and tracking in both directions; maintain smooth starts, especially with the ten cars coupled."
      ]
    ],
    "equipment": [
      [
        "Prototype traction",
        "Six motorized cars, two diesel-generator end vehicles; overhead or generated electricity. [5,10,11]"
      ],
      [
        "Model traction",
        "Car 3 flywheel motor; only EM13 drives the model."
      ],
      [
        "End lighting",
        "Cars 1 and 10, FL12; white headlamps / red tail lights."
      ],
      [
        "Car-specific hardware",
        "Car 1: Lead observation car - Kizashi; FL12 light outputs only."
      ],
      [
        "Passenger cabin",
        "Interior lighting and distinctive room details; no independent sound or auxiliary-function decoder recorded."
      ]
    ],
    "rec": [
      [
        "Address",
        "DCC long address",
        "1001",
        "Matches EM13 car 3 and other FL12 end car. FL12 cannot read CV values back."
      ],
      [
        "Lighting",
        "F0",
        "Directional head / tail",
        "Published default; JMRI has no saved custom labels."
      ],
      [
        "Opposite orientation",
        "Physical FL12 orientation",
        "White leading, red trailing",
        "If the directional effect is wrong, follow Kato manual orientation procedure. Isolate before programming."
      ],
      [
        "Motor / speed",
        "None",
        "Not applicable",
        "This model end car has no motor; calibration belongs to car 3."
      ]
    ],
    "forms": [
      {
        "label": "Complete owned Kato 10-1447 ten-car formation",
        "direction": "left",
        "units": [
          [
            "E001-1",
            "Lead / FL12",
            "lead",
            628
          ],
          [
            "E001-2",
            "Suite",
            "box",
            631
          ],
          [
            "E001-3",
            "Suite / EM13",
            "box",
            629
          ],
          [
            "E001-4",
            "Suite (accessible)",
            "box",
            632
          ],
          [
            "E001-5",
            "Lounge",
            "box",
            633
          ],
          [
            "E001-6",
            "Dining",
            "box",
            634
          ],
          [
            "E001-7",
            "Deluxe suites",
            "box",
            635
          ],
          [
            "E001-8",
            "Suite",
            "box",
            636
          ],
          [
            "E001-9",
            "Suite",
            "box",
            637
          ],
          [
            "E001-10",
            "End / FL12",
            "rear",
            630
          ]
        ],
        "groups": [
          [
            1,
            "Observation"
          ],
          [
            3,
            "Suites"
          ],
          [
            1,
            "Lounge"
          ],
          [
            1,
            "Dining"
          ],
          [
            3,
            "Suites"
          ],
          [
            1,
            "Observation"
          ]
        ],
        "note": "Cars 1-10 in prototype order. In the model, only car 3 is motorized. Cars 1 and 10 illuminate the ends on shared long address 1001. Reverse the direction of travel as a complete set, not the car order."
      }
    ],
    "design": "68.35 mph",
    "top": "Follows car 3",
    "cruise": "35-55 mph (train)",
    "anchors": [],
    "anchorNote": "Not applicable to an unpowered model car.",
    "calibrationNote": "No independent speed measurements apply. This model end car is unpowered and follows E001-3. Only the EM13 motor car gets STT speed anchors.",
    "photoCaption": "Shared JMRI Shiki-Shima trainset reference (all three roster entries use the same source images)",
    "decoderNote": "Kato / Digitrax FL12 (29-352); two directional lighting circuits, no motor, no CV readback. Long address 1001 recorded in JMRI. No custom function labels or installed CV values supplied.",
    "setupTitle": "End-car lighting decoder reference",
    "setupEquipmentTitle": "Trainset operating equipment",
    "quickReference": "F0 Directional head / tail lights (factory)",
    "saved": [],
    "fnFactory": [
      "Directional white headlights / red tail lights"
    ],
    "functionNotes": {
      "F0": "Published FL12 default; JMRI function labels are empty. Verify correct white/red operation against the other end."
    },
    "choice": [],
    "cv": [
      [
        "1",
        "Short address",
        "3",
        "Factory default; owner uses long 1001."
      ],
      [
        "17 / 18",
        "Long address",
        "\u2014",
        "Address 1001 implies encoded bytes 195 / 233, not read back."
      ],
      [
        "29",
        "Configuration",
        "\u2014",
        "Ensure long-address mode and correct alternate end lighting; installed value not supplied."
      ],
      [
        "61",
        "Transponding selection",
        "2",
        "Published default transponding enabled; consult FL12 manual."
      ],
      [
        "64",
        "Function selection",
        "0",
        "Published default F0; alternate F3 or F5 only if deliberately configured."
      ]
    ],
    "cvSource": "Published Kato instruction-sheet defaults, not readback. Long address 1001 is from JMRI; no numeric installed CV values supplied.",
    "volume": [],
    "lights": [
      [
        "White headlight / red marker",
        "F0",
        "FL12 standard directional head and tail lighting according to direction."
      ],
      [
        "Opposite end",
        "F0 / reverse",
        "Opposite polarity to the other end; verify on track."
      ],
      [
        "Interior illumination",
        "Independent light boards",
        "Not an FL12 output; no separate decoder recorded."
      ]
    ],
    "bench": [
      [
        "1. Backup",
        "Save all three JMRI roster records."
      ],
      [
        "2. Address",
        "Confirm shared address 1001 and isolate this car for any programming."
      ],
      [
        "3. Lights",
        "Verify F0 white at the leading end, red tail lights at the trailing end."
      ],
      [
        "4. Reverse",
        "Confirm both ends swap colors as the whole train reverses direction."
      ],
      [
        "5. Motor",
        "Calibrate car 3 only; do not program motor CVs on this FL12."
      ]
    ],
    "factoryScope": "Kato factory function reference; no saved custom JMRI labels",
    "volumeScope": "No sound decoder in this installation; no applicable sound slots or volume CVs.",
    "tuningNotes": [],
    "advancedTitle": "Model-specific decoder controls",
    "advanced": [
      [
        "Function control",
        "CV61 / CV64",
        "FL12 manual: transponding on/off via CV61; function choice F0, F3 or F5 via CV64. Owner\u2019s actual values not supplied."
      ],
      [
        "Programming limitation",
        "FL12 write-only",
        "No CV readback. Use isolated track to avoid reprogramming the other two decoders on shared address."
      ],
      [
        "Physical orientation",
        "Decoder installation",
        "If head/tail behavior is reversed, follow Kato manual for correct decoder orientation."
      ]
    ]
  },
  "629": {
    "auditedBatch02": true,
    "batch4": true,
    "addr": 1001,
    "address": 1001,
    "long": true,
    "addressText": "1001 (Long address; shared by cars 1, 3, 10)",
    "decType": "kato_em13",
    "savedDate": "December 18, 2026",
    "title": "JR East E001-3 - Train Suite Shiki-Shima | Suite sleeping car - model motor car",
    "intro": [
      "JR East developed the E001 as a purpose-built luxury cruise train for eastern and northern Japan. Kawasaki and J-TREC completed the ten-car train in 2016; service began May 1, 2017. It is a conventional-line train, not a high-speed Shinkansen, despite its ability to traverse shared Shinkansen infrastructure. [5-9,12]",
      "The EDC dual-mode train can draw power from several overhead voltages or generate its own electricity on unelectrified lines. Two end-car diesel engines feed the traction equipment; the actual train has six powered vehicles in two three-car groups. Active suspension, quiet interiors and broad observation windows emphasize comfort and scenery rather than maximum speed. [5,10,11]",
      "The train carries just 34 guests in 17 private rooms, with two observation lounges, dedicated lounge and dining cars and a premium suite car. The owned Kato 10-1447 set reproduces all ten distinct car bodies. In this model only car 3 has a traction motor; cars 1 and 10 have directional lighting control. [1-4,13]",
      "In the model, E001-3 is the sole powered car with an EM13 decoder. The two end cars on the same address handle lights separately."
    ],
    "specs": {
      "Identity & production": [
        [
          "Operator",
          "East Japan Railway Company (JR East) [1,5]"
        ],
        [
          "Class / identity",
          "E001 series: TRAIN SUITE Shiki-Shima (Japanese luxury cruise train) [1]"
        ],
        [
          "Built",
          "2016; Kawasaki Heavy Industries (cars 1-4, 8-10) and J-TREC (cars 5-7) [7-9,11]"
        ],
        [
          "Entered service",
          "May 1, 2017 [5,12]"
        ],
        [
          "Trainset",
          "One fixed ten-car set; cars E001-1 through E001-10 [6,12]"
        ],
        [
          "Carbody construction",
          "Double-skin aluminium alloy (cars 1-4, 8-10), stainless steel (cars 5-7) [9,11]"
        ],
        [
          "Livery",
          "Shiki-Shima gold, sculpted cab glazing and irregular observation windows [3,7]"
        ],
        [
          "Formation",
          "6 motored / 4 trailers in prototype; powered groups 1-3 and 8-10 [5,11]"
        ]
      ],
      "Dimensions & capacity": [
        [
          "Nominal class car length",
          "20.8 m (68 ft 3 in) [12]"
        ],
        [
          "Nominal width",
          "2.9 m (9 ft 6 in) [12]"
        ],
        [
          "Nominal height",
          "4.07 m (13 ft 4 in) [12]"
        ],
        [
          "Prototype gauge",
          "1,067 mm (3 ft 6 in) conventional Japanese track [12]"
        ],
        [
          "Guests",
          "34 passengers, 17 two-person suites [4]"
        ],
        [
          "Sleeping accommodation",
          "15 standard suites (cars 2,3,4,8,9), two premium suites in car 7 [1,2,4]"
        ],
        [
          "Public areas",
          "Observation cars 1/10; lounge car 5; dining car 6 [1,3]"
        ],
        [
          "Accessible accommodation",
          "Accessible suite provided; car 4 in documented formation [2,12]"
        ]
      ],
      "Traction & electrical": [
        [
          "System",
          "EDC dual-mode: overhead electricity or onboard diesel-electric generation [5,10,11]"
        ],
        [
          "DC supply",
          "1,500 V overhead [11]"
        ],
        [
          "AC conventional",
          "20 kV at 50 or 60 Hz [11]"
        ],
        [
          "AC shared route",
          "25 kV at 50 Hz for shared Shinkansen infrastructure [11]"
        ],
        [
          "Diesel units",
          "Two MTU 12V 4000 R43L V12 engines in cars 1 and 10 [5,10,11]"
        ],
        [
          "Engine output references",
          "JR East presentation lists 1,400 kW x 2; MTU lists 3,600 kW combined engine output. Different published ratings; not directly interchangeable [5,10]."
        ],
        [
          "Power conversion",
          "CI25 main converters; IGBT VVVF drive [11]"
        ],
        [
          "Traction motors",
          "MT75B AC induction design [11]"
        ],
        [
          "Pantographs",
          "PS37C single-arm; cars 2,3,8,9 in documented formation [11,12]"
        ],
        [
          "Electrical grouping",
          "Two three-car powered groups, four intermediate trailers [5,11]"
        ]
      ],
      "Performance, ride & braking": [
        [
          "Maximum speed",
          "110 km/h (68.35 mph), JR East fleet listing [6]"
        ],
        [
          "Acceleration",
          "1.5 km/h/s (0.93 mph/s) [11]"
        ],
        [
          "Deceleration",
          "3.6 km/h/s (2.24 mph/s) [11]"
        ],
        [
          "Truck types",
          "DT83 end-car motor trucks; DT84 / TR266 / TR267 intermediate types [11]"
        ],
        [
          "Ride control",
          "Active lateral suspension and semi-active vertical damping [11]"
        ],
        [
          "Electric brake",
          "Regenerative and resistor-backed dynamic braking; generation braking off-wire [11]"
        ],
        [
          "Winter operation",
          "Snow-resistant, cold-weather design and sound-insulated floor [11]"
        ]
      ],
      "Passenger experience": [
        [
          "Observation terraces",
          "Kizashi car 1 and Ibuki car 10, panoramic views [3]"
        ],
        [
          "Suites",
          "Convertible beds, private shower/WC, Japanese craft interiors [2]"
        ],
        [
          "Lounge",
          "Komorebi, car 5, forest-inspired design with social gathering spaces [1]"
        ],
        [
          "Dining",
          "Car 6, dedicated onboard restaurant [1]"
        ],
        [
          "Premium suites",
          "Car 7 Shiki-Shima maisonette with tatami and cypress bath; separate flat deluxe suite [18,19]"
        ]
      ],
      "Individual car / installed decoder": [
        [
          "Vehicle",
          "E001-3 - Suite sleeping car - model motor car"
        ],
        [
          "Prototype builder",
          "Kawasaki Heavy Industries [7,9,11]"
        ],
        [
          "Prototype car weight",
          "51.3 metric tonnes [11,12]"
        ],
        [
          "Prototype propulsion",
          "Powered intermediate suite car with pantograph [11,12]"
        ],
        [
          "Model motor",
          "Present; drives full ten-car model"
        ],
        [
          "Decoder",
          "Kato / Digitrax EM13, part 29-351 [15,16]"
        ],
        [
          "Electrical output",
          "1.0 A continuous / 1.5 A peak motor output; no function circuits [16]"
        ],
        [
          "CV readback",
          "EM13 supports readback; JMRI family identifies silent / readback"
        ],
        [
          "Common control",
          "Long DCC address 1001; no custom JMRI key labels stored."
        ]
      ]
    },
    "refs": [
      [
        "JR East - Shiki-Shima train overview and exact car roles",
        "https://www.jreast.co.jp/shiki-shima/en/train.html"
      ],
      [
        "JR East - floor layouts and suite amenities",
        "https://www.jreast.co.jp/shiki-shima/en/suite.html"
      ],
      [
        "JR East - observation cars Kizashi and Ibuki",
        "https://www.jreast.co.jp/shiki-shima/en/view_terrace.html"
      ],
      [
        "JR East - train capacity and room types",
        "https://www.jreast.co.jp/shiki-shima/faq.html"
      ],
      [
        "JR East - E001 technical presentation, February 2017 (p. 17)",
        "https://www.jreast.co.jp/e/data/procurement/pdf/20170227_presentation_6th-dialogue.pdf#page=17"
      ],
      [
        "JR East - E001 fleet data and maximum speed",
        "https://www.jreast.co.jp/order/procurement/pdf/list-of-rollingstock.pdf#page=1"
      ],
      [
        "Kawasaki Heavy Industries - 2016 builder announcement",
        "https://www.khi.co.jp/news/detail/20160824_1.html"
      ],
      [
        "J-TREC - builder of cars 5-7",
        "https://www.j-trec.co.jp/eng/jr-east-e001-2/"
      ],
      [
        "Japan Aluminium Association - materials and builders",
        "https://www.aluminum.or.jp/railway_vehicle/products/introduction/railway/introduction.php?c=2&page=3"
      ],
      [
        "MTU - E001 diesel installation and engine ratings",
        "https://www.mtu-solutions.com/seai/en/stories/rail/railcars/cruise-train-on-rails.html"
      ],
      [
        "E001 technical overview - traction, bogies and braking",
        "https://j-tetsu.net/HP1/chinsya-htm/jre_e001/jre_e001.html"
      ],
      [
        "E001 class data - dimensions, car weights and gauge",
        "https://en.wikipedia.org/wiki/Train_Suite_Shiki-shima"
      ],
      [
        "Kato - E001 model family, original 10-1447 specification",
        "https://www.katomodels.com/product/n/e001_shikishima"
      ],
      [
        "10-1447 exact product reference - 1:150, train length and minimum radius",
        "https://www.dm-toys.de/en/product-details/Kato_10-1447.html"
      ],
      [
        "Kato / Digitrax 29-352 FL12 instruction sheet",
        "https://katousa.com/wp-content/uploads/2021/04/29-352-FL12-English.pdf"
      ],
      [
        "Kato / Digitrax 29-351 EM13 instruction sheet",
        "https://katousa.com/wp-content/uploads/2021/04/29-351-EM13-English.pdf"
      ],
      [
        "JR East - four-day autumn 2026 itinerary",
        "https://www.jreast.co.jp/shiki-shima/en/2026course34autumn.html"
      ],
      [
        "JR East - Shiki-Shima suite car 7 layout",
        "https://www.jreast.co.jp/shiki-shima/en/shikishima_suite.html"
      ],
      [
        "JR East - Deluxe suite car 7 layout",
        "https://www.jreast.co.jp/shiki-shima/en/dx_suite.html"
      ]
    ],
    "decoderRefs": [
      [
        "Kato / Digitrax 29-351 EM13 instruction sheet",
        "https://katousa.com/wp-content/uploads/2021/04/29-351-EM13-English.pdf"
      ]
    ],
    "owned": [
      [
        "Scale",
        "N (Japanese 1:150), 9 mm track [14]"
      ],
      [
        "Model / maker",
        "Kato E001 TRAIN SUITE Shiki-Shima"
      ],
      [
        "Catalog",
        "10-1447 limited ten-car set (original flywheel drive) [13]"
      ],
      [
        "Full set length",
        "Approx. 1,420 mm / 55.9 in (exact-SKU retailer reference) [14]"
      ],
      [
        "Motor unit",
        "Car 3, E001-3; Kato flywheel drive [13,14]"
      ],
      [
        "Cab lighting",
        "Directional head / tail lights in cars 1 and 10 [13]"
      ],
      [
        "Couplers",
        "Dummy front-end couplers; body-mounted close-coupled intermediate connections [13]"
      ],
      [
        "Interior",
        "Factory light guides in all cars; optional Kato LED lighting units 11-213/11-214 [13]"
      ],
      [
        "Factory interior features",
        "Lighted dining table fixtures and lounge fireplace/entrance lighting; molded lounge piano and room partitions [13]"
      ],
      [
        "Owner custom work",
        "Interior painting and car-specific printed decor, documented during December 2026 project."
      ],
      [
        "Minimum radius",
        "240 mm (9.45 in) retailer reference [14]; verify full consist on layout."
      ],
      [
        "DCC architecture",
        "One EM13 motor decoder + two FL12 end-light decoders; all use address 1001."
      ],
      [
        "Sound",
        "No model sound decoder in this installation."
      ],
      [
        "Individual car",
        "E001-3: Suite sleeping car - model motor car"
      ],
      [
        "Model propulsion",
        "Only powered model car"
      ],
      [
        "Installed decoder",
        "Kato EM13 (29-351); motor only, BEMF, no function outputs"
      ],
      [
        "JMRI roster ID",
        "N JR East E001-3"
      ],
      [
        "DCC address",
        "1001 (long); matches other two decoders"
      ],
      [
        "JMRI function labels",
        "None stored in December 18 roster record; factory functions referenced separately."
      ]
    ],
    "speeds": [
      [
        "Prototype class maximum",
        "110 km/h (68.35 mph) [6]"
      ],
      [
        "Railroad authorized speed",
        "Route- and section-dependent; a 110 km/h class maximum is not blanket permission to run every line at that speed."
      ],
      [
        "Electrified / diesel operation",
        "Same train can operate in both modes; no separate diesel-mode limit asserted."
      ],
      [
        "Published service",
        "Multi-day cruise itineraries include sightseeing stops and extended onboard dwell periods [17]."
      ],
      [
        "Recommended model top",
        "68 scale mph, a rounded class maximum for the entire 10-car model on suitable track."
      ],
      [
        "Recommended model cruise",
        "35-55 scale mph for scenic conventional-line operation (owner-selectable model target)."
      ],
      [
        "Departure / arrival",
        "Slow smooth starts and gradual braking; use lower speeds through station approaches and turnouts."
      ],
      [
        "Model scale basis",
        "Japanese N 1:150; verify STT scale-factor configuration if it currently assumes 1:160."
      ],
      [
        "Curve guidance",
        "Exact-SKU retailer lists minimum 240 mm (9.45 in); test with the entire train before use near this limit [14]."
      ],
      [
        "STT status",
        "No measurements supplied for this train. Only model motor car E001-3 should be calibrated."
      ]
    ],
    "service": [
      [
        "2016",
        "Ten-car set completed by Kawasaki and J-TREC [7-9,12]."
      ],
      [
        "2017 onward",
        "JR East luxury excursion service; full ten-car set rather than a mixed passenger consist."
      ],
      [
        "Northern routes",
        "Electric and diesel-electric operation permits journeys through Tohoku and southern Hokkaido [10,17]."
      ],
      [
        "2026 example",
        "Published autumn four-day itinerary: Ueno, Hakodate and southern Hokkaido, then Tohoku and return to Ueno [17]."
      ]
    ],
    "eraRuns": [
      {
        "role": "2017 onward - luxury cruise service",
        "identity": "JR East E001, fixed 10-car Shiki-Shima",
        "cars": "Observation car 1; suites 2-4; lounge 5; dining 6; premium suites 7; suites 8-9; observation car 10.",
        "prototype": "110 km/h class maximum; slower on restricted lines and scenic sections.",
        "model": "Use the complete 10-car formation at 35-55 scale mph for touring, maximum target 68 mph on suitable track.",
        "evidence": [
          "https://www.jreast.co.jp/shiki-shima/en/train.html",
          "https://www.jreast.co.jp/order/procurement/pdf/list-of-rollingstock.pdf#page=1",
          "https://j-tetsu.net/HP1/chinsya-htm/jre_e001/jre_e001.html"
        ]
      },
      {
        "role": "2026 autumn - northern Japan excursion",
        "identity": "Ueno to southern Hokkaido and back via Tohoku",
        "cars": "The same ten fixed cars, with dining, overnight stays and sightseeing intervals.",
        "prototype": "EDC supports wired and unwired sections; normal route-specific restrictions apply.",
        "model": "Re-create the relaxed departure, scenic running, station dwell and reversal as a single unit.",
        "evidence": [
          "https://www.mtu-solutions.com/seai/en/stories/rail/railcars/cruise-train-on-rails.html",
          "https://www.jreast.co.jp/shiki-shima/en/2026course34autumn.html"
        ]
      }
    ],
    "ops": [
      [
        "Order",
        "Cars 1 through 10 are always coupled as a set; preserve the orientation of the distinctive windows, roof equipment and pantographs."
      ],
      [
        "Lead-end change",
        "Reverse throttle direction. The appropriate end must show white headlamps and the other end red markers."
      ],
      [
        "Shared address",
        "All three decoders have long address 1001 in JMRI; this coordinates movement and lights without requiring a separate DCC consist. No STT consist number supplied."
      ],
      [
        "Interior lighting",
        "Owner\u2019s interior customization work includes painted details and printed car-specific decor; individual lighting circuitry is not independently decoded by the FL12 or EM13 boards."
      ],
      [
        "Full-train operation",
        "Check all couplers and tracking in both directions; maintain smooth starts, especially with the ten cars coupled."
      ]
    ],
    "equipment": [
      [
        "Prototype traction",
        "Six motorized cars, two diesel-generator end vehicles; overhead or generated electricity. [5,10,11]"
      ],
      [
        "Model traction",
        "Car 3 flywheel motor; only EM13 drives the model."
      ],
      [
        "End lighting",
        "Cars 1 and 10, FL12; white headlamps / red tail lights."
      ],
      [
        "Car-specific hardware",
        "Car 3: Suite sleeping car - model motor car; EM13 motor output only."
      ],
      [
        "Passenger cabin",
        "Interior lighting and distinctive room details; no independent sound or auxiliary-function decoder recorded."
      ]
    ],
    "rec": [
      [
        "Address synchronization",
        "DCC address",
        "1001 long",
        "Matches both FL12 end cars; isolate individual decoder before changing."
      ],
      [
        "Speed",
        "CV5",
        "Measure first",
        "Full ten-car set target 68 mph; preserve current CV until calibrated."
      ],
      [
        "Momentum",
        "CV3 / CV4",
        "Adjust to suit",
        "Smooth starts/stops without abrupt coupler loads."
      ],
      [
        "Load compensation",
        "CV57",
        "Published default 6",
        "Retain actual values; test low speed before adjusting."
      ],
      [
        "Lighting",
        "F0",
        "Shared address - end cars",
        "EM13 has no lighting outputs. F0 commands the FL12 boards."
      ]
    ],
    "forms": [
      {
        "label": "Complete owned Kato 10-1447 ten-car formation",
        "direction": "left",
        "units": [
          [
            "E001-1",
            "Lead / FL12",
            "lead",
            628
          ],
          [
            "E001-2",
            "Suite",
            "box",
            631
          ],
          [
            "E001-3",
            "Suite / EM13",
            "box",
            629
          ],
          [
            "E001-4",
            "Suite (accessible)",
            "box",
            632
          ],
          [
            "E001-5",
            "Lounge",
            "box",
            633
          ],
          [
            "E001-6",
            "Dining",
            "box",
            634
          ],
          [
            "E001-7",
            "Deluxe suites",
            "box",
            635
          ],
          [
            "E001-8",
            "Suite",
            "box",
            636
          ],
          [
            "E001-9",
            "Suite",
            "box",
            637
          ],
          [
            "E001-10",
            "End / FL12",
            "rear",
            630
          ]
        ],
        "groups": [
          [
            1,
            "Observation"
          ],
          [
            3,
            "Suites"
          ],
          [
            1,
            "Lounge"
          ],
          [
            1,
            "Dining"
          ],
          [
            3,
            "Suites"
          ],
          [
            1,
            "Observation"
          ]
        ],
        "note": "Cars 1-10 in prototype order. In the model, only car 3 is motorized. Cars 1 and 10 illuminate the ends on shared long address 1001. Reverse the direction of travel as a complete set, not the car order."
      }
    ],
    "design": "68.35 mph",
    "top": "68 mph",
    "cruise": "35-55 mph (train)",
    "anchors": [],
    "anchorNote": "No measurements supplied.",
    "calibrationNote": "No STT measurements supplied. Calibrate E001-3 with all ten cars coupled, recording forward and reverse SS15, 32, 63, 94 and 126. Confirm STT scale ratio for Japanese N (1:150) before interpreting mph. Only this motor car has independent calibration.",
    "photoCaption": "Shared JMRI Shiki-Shima trainset reference (all three roster entries use the same source images)",
    "decoderNote": "Kato / Digitrax EM13 (29-351); motor-only decoder with BEMF, no physical function circuits. Long address 1001 recorded in JMRI. No custom function labels or installed CV values supplied.",
    "setupTitle": "Motor decoder and shared train lighting reference",
    "setupEquipmentTitle": "Trainset operating equipment",
    "quickReference": "F0 End-car lighting (shared address)",
    "saved": [],
    "fnFactory": [
      "Shared address F0 operates FL12 end lighting; EM13 itself has no function output"
    ],
    "functionNotes": {
      "F0": "No output on EM13. F0 is a train-level command to the two FL12 boards on the shared address."
    },
    "choice": [],
    "cv": [
      [
        "1",
        "Short address",
        "3",
        "Factory short address only; installed long address is 1001."
      ],
      [
        "2",
        "Start voltage",
        "0",
        "Check smooth starts with full train before changing."
      ],
      [
        "3",
        "Acceleration",
        "0",
        "Published range 0-31; tune gentle acceleration if needed."
      ],
      [
        "4",
        "Deceleration",
        "0",
        "Published range 0-31; tune gentle deceleration if needed."
      ],
      [
        "5",
        "Maximum voltage",
        "0",
        "Manual default 0; do not substitute another decoder family\u2019s default. Adjust only after speed measurement."
      ],
      [
        "6",
        "Midpoint voltage",
        "0",
        "Manual default 0; preserve until speed is measured."
      ],
      [
        "8",
        "Manufacturer ID",
        "129",
        "Digitrax maker ID; do not write reset command during routine tuning."
      ],
      [
        "17 / 18",
        "Long address",
        "\u2014",
        "Address 1001 implies encoded bytes 195 / 233; not a CV readback."
      ],
      [
        "29",
        "Configuration",
        "6",
        "Factory default; installed long address is recorded, exact CV29 not supplied."
      ],
      [
        "57",
        "BEMF effects",
        "6",
        "Published single-motor range 0-15; change only after observing operation."
      ]
    ],
    "cvSource": "Published Kato instruction-sheet defaults, not readback. Long address 1001 is from JMRI; no numeric installed CV values supplied.",
    "volume": [],
    "lights": [
      [
        "Shared light control",
        "F0",
        "Cars 1 and 10 FL12 boards respond to F0 on address 1001; EM13 has no light outputs."
      ],
      [
        "Interior illumination",
        "Independent light boards",
        "No EM13 auxiliary-function outputs."
      ]
    ],
    "bench": [
      [
        "1. Backup",
        "Save JMRI settings for all three car records before changes."
      ],
      [
        "2. Address",
        "Verify EM13 1001 long, then check both FL12 boards separately."
      ],
      [
        "3. Full train",
        "Check orientation and free running of all ten cars."
      ],
      [
        "4. Speed measurement",
        "Measure the five STT speed anchors in both directions."
      ],
      [
        "5. Tuning",
        "Use measured speed to guide motor voltage and momentum; verify lamps after changes."
      ]
    ],
    "factoryScope": "Kato factory function reference; no saved custom JMRI labels",
    "volumeScope": "No sound decoder in this installation; no applicable sound slots or volume CVs.",
    "tuningNotes": [],
    "advancedTitle": "Model-specific decoder controls",
    "advanced": [
      [
        "Motor control",
        "CV2 / CV3 / CV4 / CV5 / CV6",
        "Record existing values before making adjustments; only motor-equipped car applies."
      ],
      [
        "Back EMF",
        "CV57",
        "Published single-motor setting; verify stable starts under the complete 10-car load."
      ],
      [
        "Shared control",
        "Address 1001",
        "The two FL12 boards receive lighting commands on the same address, not through EM13 function outputs."
      ]
    ]
  },
  "630": {
    "auditedBatch02": true,
    "batch4": true,
    "addr": 1001,
    "address": 1001,
    "long": true,
    "addressText": "1001 (Long address; shared by cars 1, 3, 10)",
    "decType": "kato_fl12",
    "savedDate": "December 18, 2026",
    "title": "JR East E001-10 - Train Suite Shiki-Shima | End observation car - Ibuki",
    "intro": [
      "JR East developed the E001 as a purpose-built luxury cruise train for eastern and northern Japan. Kawasaki and J-TREC completed the ten-car train in 2016; service began May 1, 2017. It is a conventional-line train, not a high-speed Shinkansen, despite its ability to traverse shared Shinkansen infrastructure. [5-9,12]",
      "The EDC dual-mode train can draw power from several overhead voltages or generate its own electricity on unelectrified lines. Two end-car diesel engines feed the traction equipment; the actual train has six powered vehicles in two three-car groups. Active suspension, quiet interiors and broad observation windows emphasize comfort and scenery rather than maximum speed. [5,10,11]",
      "The train carries just 34 guests in 17 private rooms, with two observation lounges, dedicated lounge and dining cars and a premium suite car. The owned Kato 10-1447 set reproduces all ten distinct car bodies. In this model only car 3 has a traction motor; cars 1 and 10 have directional lighting control. [1-4,13]",
      "E001-10 is a powered observation / generator car in the full-size train. In the Kato model, it is an unpowered lighting-only end car with an FL12 decoder."
    ],
    "specs": {
      "Identity & production": [
        [
          "Operator",
          "East Japan Railway Company (JR East) [1,5]"
        ],
        [
          "Class / identity",
          "E001 series: TRAIN SUITE Shiki-Shima (Japanese luxury cruise train) [1]"
        ],
        [
          "Built",
          "2016; Kawasaki Heavy Industries (cars 1-4, 8-10) and J-TREC (cars 5-7) [7-9,11]"
        ],
        [
          "Entered service",
          "May 1, 2017 [5,12]"
        ],
        [
          "Trainset",
          "One fixed ten-car set; cars E001-1 through E001-10 [6,12]"
        ],
        [
          "Carbody construction",
          "Double-skin aluminium alloy (cars 1-4, 8-10), stainless steel (cars 5-7) [9,11]"
        ],
        [
          "Livery",
          "Shiki-Shima gold, sculpted cab glazing and irregular observation windows [3,7]"
        ],
        [
          "Formation",
          "6 motored / 4 trailers in prototype; powered groups 1-3 and 8-10 [5,11]"
        ]
      ],
      "Dimensions & capacity": [
        [
          "Nominal class car length",
          "20.8 m (68 ft 3 in) [12]"
        ],
        [
          "Nominal width",
          "2.9 m (9 ft 6 in) [12]"
        ],
        [
          "Nominal height",
          "4.07 m (13 ft 4 in) [12]"
        ],
        [
          "Prototype gauge",
          "1,067 mm (3 ft 6 in) conventional Japanese track [12]"
        ],
        [
          "Guests",
          "34 passengers, 17 two-person suites [4]"
        ],
        [
          "Sleeping accommodation",
          "15 standard suites (cars 2,3,4,8,9), two premium suites in car 7 [1,2,4]"
        ],
        [
          "Public areas",
          "Observation cars 1/10; lounge car 5; dining car 6 [1,3]"
        ],
        [
          "Accessible accommodation",
          "Accessible suite provided; car 4 in documented formation [2,12]"
        ]
      ],
      "Traction & electrical": [
        [
          "System",
          "EDC dual-mode: overhead electricity or onboard diesel-electric generation [5,10,11]"
        ],
        [
          "DC supply",
          "1,500 V overhead [11]"
        ],
        [
          "AC conventional",
          "20 kV at 50 or 60 Hz [11]"
        ],
        [
          "AC shared route",
          "25 kV at 50 Hz for shared Shinkansen infrastructure [11]"
        ],
        [
          "Diesel units",
          "Two MTU 12V 4000 R43L V12 engines in cars 1 and 10 [5,10,11]"
        ],
        [
          "Engine output references",
          "JR East presentation lists 1,400 kW x 2; MTU lists 3,600 kW combined engine output. Different published ratings; not directly interchangeable [5,10]."
        ],
        [
          "Power conversion",
          "CI25 main converters; IGBT VVVF drive [11]"
        ],
        [
          "Traction motors",
          "MT75B AC induction design [11]"
        ],
        [
          "Pantographs",
          "PS37C single-arm; cars 2,3,8,9 in documented formation [11,12]"
        ],
        [
          "Electrical grouping",
          "Two three-car powered groups, four intermediate trailers [5,11]"
        ]
      ],
      "Performance, ride & braking": [
        [
          "Maximum speed",
          "110 km/h (68.35 mph), JR East fleet listing [6]"
        ],
        [
          "Acceleration",
          "1.5 km/h/s (0.93 mph/s) [11]"
        ],
        [
          "Deceleration",
          "3.6 km/h/s (2.24 mph/s) [11]"
        ],
        [
          "Truck types",
          "DT83 end-car motor trucks; DT84 / TR266 / TR267 intermediate types [11]"
        ],
        [
          "Ride control",
          "Active lateral suspension and semi-active vertical damping [11]"
        ],
        [
          "Electric brake",
          "Regenerative and resistor-backed dynamic braking; generation braking off-wire [11]"
        ],
        [
          "Winter operation",
          "Snow-resistant, cold-weather design and sound-insulated floor [11]"
        ]
      ],
      "Passenger experience": [
        [
          "Observation terraces",
          "Kizashi car 1 and Ibuki car 10, panoramic views [3]"
        ],
        [
          "Suites",
          "Convertible beds, private shower/WC, Japanese craft interiors [2]"
        ],
        [
          "Lounge",
          "Komorebi, car 5, forest-inspired design with social gathering spaces [1]"
        ],
        [
          "Dining",
          "Car 6, dedicated onboard restaurant [1]"
        ],
        [
          "Premium suites",
          "Car 7 Shiki-Shima maisonette with tatami and cypress bath; separate flat deluxe suite [18,19]"
        ]
      ],
      "Individual car / installed decoder": [
        [
          "Vehicle",
          "E001-10 - End observation car - Ibuki"
        ],
        [
          "Prototype builder",
          "Kawasaki Heavy Industries [7,9,11]"
        ],
        [
          "Prototype car weight",
          "63.9 metric tonnes [11,12]"
        ],
        [
          "Prototype propulsion",
          "Powered observation end car with diesel-generator equipment [10,11]"
        ],
        [
          "Model motor",
          "Absent; lighting only"
        ],
        [
          "Decoder",
          "Kato / Digitrax FL12, part 29-352 [15,16]"
        ],
        [
          "Electrical output",
          "Two directional light circuits, 125 mA each [15]"
        ],
        [
          "CV readback",
          "FL12 is write-only; no CV readback [15]"
        ],
        [
          "Common control",
          "Long DCC address 1001; no custom JMRI key labels stored."
        ]
      ]
    },
    "refs": [
      [
        "JR East - Shiki-Shima train overview and exact car roles",
        "https://www.jreast.co.jp/shiki-shima/en/train.html"
      ],
      [
        "JR East - floor layouts and suite amenities",
        "https://www.jreast.co.jp/shiki-shima/en/suite.html"
      ],
      [
        "JR East - observation cars Kizashi and Ibuki",
        "https://www.jreast.co.jp/shiki-shima/en/view_terrace.html"
      ],
      [
        "JR East - train capacity and room types",
        "https://www.jreast.co.jp/shiki-shima/faq.html"
      ],
      [
        "JR East - E001 technical presentation, February 2017 (p. 17)",
        "https://www.jreast.co.jp/e/data/procurement/pdf/20170227_presentation_6th-dialogue.pdf#page=17"
      ],
      [
        "JR East - E001 fleet data and maximum speed",
        "https://www.jreast.co.jp/order/procurement/pdf/list-of-rollingstock.pdf#page=1"
      ],
      [
        "Kawasaki Heavy Industries - 2016 builder announcement",
        "https://www.khi.co.jp/news/detail/20160824_1.html"
      ],
      [
        "J-TREC - builder of cars 5-7",
        "https://www.j-trec.co.jp/eng/jr-east-e001-2/"
      ],
      [
        "Japan Aluminium Association - materials and builders",
        "https://www.aluminum.or.jp/railway_vehicle/products/introduction/railway/introduction.php?c=2&page=3"
      ],
      [
        "MTU - E001 diesel installation and engine ratings",
        "https://www.mtu-solutions.com/seai/en/stories/rail/railcars/cruise-train-on-rails.html"
      ],
      [
        "E001 technical overview - traction, bogies and braking",
        "https://j-tetsu.net/HP1/chinsya-htm/jre_e001/jre_e001.html"
      ],
      [
        "E001 class data - dimensions, car weights and gauge",
        "https://en.wikipedia.org/wiki/Train_Suite_Shiki-shima"
      ],
      [
        "Kato - E001 model family, original 10-1447 specification",
        "https://www.katomodels.com/product/n/e001_shikishima"
      ],
      [
        "10-1447 exact product reference - 1:150, train length and minimum radius",
        "https://www.dm-toys.de/en/product-details/Kato_10-1447.html"
      ],
      [
        "Kato / Digitrax 29-352 FL12 instruction sheet",
        "https://katousa.com/wp-content/uploads/2021/04/29-352-FL12-English.pdf"
      ],
      [
        "Kato / Digitrax 29-351 EM13 instruction sheet",
        "https://katousa.com/wp-content/uploads/2021/04/29-351-EM13-English.pdf"
      ],
      [
        "JR East - four-day autumn 2026 itinerary",
        "https://www.jreast.co.jp/shiki-shima/en/2026course34autumn.html"
      ],
      [
        "JR East - Shiki-Shima suite car 7 layout",
        "https://www.jreast.co.jp/shiki-shima/en/shikishima_suite.html"
      ],
      [
        "JR East - Deluxe suite car 7 layout",
        "https://www.jreast.co.jp/shiki-shima/en/dx_suite.html"
      ]
    ],
    "decoderRefs": [
      [
        "Kato / Digitrax 29-352 FL12 instruction sheet",
        "https://katousa.com/wp-content/uploads/2021/04/29-352-FL12-English.pdf"
      ]
    ],
    "owned": [
      [
        "Scale",
        "N (Japanese 1:150), 9 mm track [14]"
      ],
      [
        "Model / maker",
        "Kato E001 TRAIN SUITE Shiki-Shima"
      ],
      [
        "Catalog",
        "10-1447 limited ten-car set (original flywheel drive) [13]"
      ],
      [
        "Full set length",
        "Approx. 1,420 mm / 55.9 in (exact-SKU retailer reference) [14]"
      ],
      [
        "Motor unit",
        "Car 3, E001-3; Kato flywheel drive [13,14]"
      ],
      [
        "Cab lighting",
        "Directional head / tail lights in cars 1 and 10 [13]"
      ],
      [
        "Couplers",
        "Dummy front-end couplers; body-mounted close-coupled intermediate connections [13]"
      ],
      [
        "Interior",
        "Factory light guides in all cars; optional Kato LED lighting units 11-213/11-214 [13]"
      ],
      [
        "Factory interior features",
        "Lighted dining table fixtures and lounge fireplace/entrance lighting; molded lounge piano and room partitions [13]"
      ],
      [
        "Owner custom work",
        "Interior painting and car-specific printed decor, documented during December 2026 project."
      ],
      [
        "Minimum radius",
        "240 mm (9.45 in) retailer reference [14]; verify full consist on layout."
      ],
      [
        "DCC architecture",
        "One EM13 motor decoder + two FL12 end-light decoders; all use address 1001."
      ],
      [
        "Sound",
        "No model sound decoder in this installation."
      ],
      [
        "Individual car",
        "E001-10: End observation car - Ibuki"
      ],
      [
        "Model propulsion",
        "Unpowered model end car; prototype car has traction and diesel-generating equipment"
      ],
      [
        "Installed decoder",
        "Kato FL12 (29-352); directional lighting only, no motor; write-only CV programming"
      ],
      [
        "JMRI roster ID",
        "N JR East E001-10"
      ],
      [
        "DCC address",
        "1001 (long); matches other two decoders"
      ],
      [
        "JMRI function labels",
        "None stored in December 18 roster record; factory functions referenced separately."
      ]
    ],
    "speeds": [
      [
        "Prototype class maximum",
        "110 km/h (68.35 mph) [6]"
      ],
      [
        "Railroad authorized speed",
        "Route- and section-dependent; a 110 km/h class maximum is not blanket permission to run every line at that speed."
      ],
      [
        "Electrified / diesel operation",
        "Same train can operate in both modes; no separate diesel-mode limit asserted."
      ],
      [
        "Published service",
        "Multi-day cruise itineraries include sightseeing stops and extended onboard dwell periods [17]."
      ],
      [
        "Recommended model top",
        "68 scale mph, a rounded class maximum for the entire 10-car model on suitable track."
      ],
      [
        "Recommended model cruise",
        "35-55 scale mph for scenic conventional-line operation (owner-selectable model target)."
      ],
      [
        "Departure / arrival",
        "Slow smooth starts and gradual braking; use lower speeds through station approaches and turnouts."
      ],
      [
        "Model scale basis",
        "Japanese N 1:150; verify STT scale-factor configuration if it currently assumes 1:160."
      ],
      [
        "Curve guidance",
        "Exact-SKU retailer lists minimum 240 mm (9.45 in); test with the entire train before use near this limit [14]."
      ],
      [
        "STT status",
        "No measurements supplied for this train. Only model motor car E001-3 should be calibrated."
      ]
    ],
    "service": [
      [
        "2016",
        "Ten-car set completed by Kawasaki and J-TREC [7-9,12]."
      ],
      [
        "2017 onward",
        "JR East luxury excursion service; full ten-car set rather than a mixed passenger consist."
      ],
      [
        "Northern routes",
        "Electric and diesel-electric operation permits journeys through Tohoku and southern Hokkaido [10,17]."
      ],
      [
        "2026 example",
        "Published autumn four-day itinerary: Ueno, Hakodate and southern Hokkaido, then Tohoku and return to Ueno [17]."
      ]
    ],
    "eraRuns": [
      {
        "role": "2017 onward - luxury cruise service",
        "identity": "JR East E001, fixed 10-car Shiki-Shima",
        "cars": "Observation car 1; suites 2-4; lounge 5; dining 6; premium suites 7; suites 8-9; observation car 10.",
        "prototype": "110 km/h class maximum; slower on restricted lines and scenic sections.",
        "model": "Use the complete 10-car formation at 35-55 scale mph for touring, maximum target 68 mph on suitable track.",
        "evidence": [
          "https://www.jreast.co.jp/shiki-shima/en/train.html",
          "https://www.jreast.co.jp/order/procurement/pdf/list-of-rollingstock.pdf#page=1",
          "https://j-tetsu.net/HP1/chinsya-htm/jre_e001/jre_e001.html"
        ]
      },
      {
        "role": "2026 autumn - northern Japan excursion",
        "identity": "Ueno to southern Hokkaido and back via Tohoku",
        "cars": "The same ten fixed cars, with dining, overnight stays and sightseeing intervals.",
        "prototype": "EDC supports wired and unwired sections; normal route-specific restrictions apply.",
        "model": "Re-create the relaxed departure, scenic running, station dwell and reversal as a single unit.",
        "evidence": [
          "https://www.mtu-solutions.com/seai/en/stories/rail/railcars/cruise-train-on-rails.html",
          "https://www.jreast.co.jp/shiki-shima/en/2026course34autumn.html"
        ]
      }
    ],
    "ops": [
      [
        "Order",
        "Cars 1 through 10 are always coupled as a set; preserve the orientation of the distinctive windows, roof equipment and pantographs."
      ],
      [
        "Lead-end change",
        "Reverse throttle direction. The appropriate end must show white headlamps and the other end red markers."
      ],
      [
        "Shared address",
        "All three decoders have long address 1001 in JMRI; this coordinates movement and lights without requiring a separate DCC consist. No STT consist number supplied."
      ],
      [
        "Interior lighting",
        "Owner\u2019s interior customization work includes painted details and printed car-specific decor; individual lighting circuitry is not independently decoded by the FL12 or EM13 boards."
      ],
      [
        "Full-train operation",
        "Check all couplers and tracking in both directions; maintain smooth starts, especially with the ten cars coupled."
      ]
    ],
    "equipment": [
      [
        "Prototype traction",
        "Six motorized cars, two diesel-generator end vehicles; overhead or generated electricity. [5,10,11]"
      ],
      [
        "Model traction",
        "Car 3 flywheel motor; only EM13 drives the model."
      ],
      [
        "End lighting",
        "Cars 1 and 10, FL12; white headlamps / red tail lights."
      ],
      [
        "Car-specific hardware",
        "Car 10: End observation car - Ibuki; FL12 light outputs only."
      ],
      [
        "Passenger cabin",
        "Interior lighting and distinctive room details; no independent sound or auxiliary-function decoder recorded."
      ]
    ],
    "rec": [
      [
        "Address",
        "DCC long address",
        "1001",
        "Matches EM13 car 3 and other FL12 end car. FL12 cannot read CV values back."
      ],
      [
        "Lighting",
        "F0",
        "Directional head / tail",
        "Published default; JMRI has no saved custom labels."
      ],
      [
        "Opposite orientation",
        "Physical FL12 orientation",
        "White leading, red trailing",
        "If the directional effect is wrong, follow Kato manual orientation procedure. Isolate before programming."
      ],
      [
        "Motor / speed",
        "None",
        "Not applicable",
        "This model end car has no motor; calibration belongs to car 3."
      ]
    ],
    "forms": [
      {
        "label": "Complete owned Kato 10-1447 ten-car formation",
        "direction": "left",
        "units": [
          [
            "E001-1",
            "Lead / FL12",
            "lead",
            628
          ],
          [
            "E001-2",
            "Suite",
            "box",
            631
          ],
          [
            "E001-3",
            "Suite / EM13",
            "box",
            629
          ],
          [
            "E001-4",
            "Suite (accessible)",
            "box",
            632
          ],
          [
            "E001-5",
            "Lounge",
            "box",
            633
          ],
          [
            "E001-6",
            "Dining",
            "box",
            634
          ],
          [
            "E001-7",
            "Deluxe suites",
            "box",
            635
          ],
          [
            "E001-8",
            "Suite",
            "box",
            636
          ],
          [
            "E001-9",
            "Suite",
            "box",
            637
          ],
          [
            "E001-10",
            "End / FL12",
            "rear",
            630
          ]
        ],
        "groups": [
          [
            1,
            "Observation"
          ],
          [
            3,
            "Suites"
          ],
          [
            1,
            "Lounge"
          ],
          [
            1,
            "Dining"
          ],
          [
            3,
            "Suites"
          ],
          [
            1,
            "Observation"
          ]
        ],
        "note": "Cars 1-10 in prototype order. In the model, only car 3 is motorized. Cars 1 and 10 illuminate the ends on shared long address 1001. Reverse the direction of travel as a complete set, not the car order."
      }
    ],
    "design": "68.35 mph",
    "top": "Follows car 3",
    "cruise": "35-55 mph (train)",
    "anchors": [],
    "anchorNote": "Not applicable to an unpowered model car.",
    "calibrationNote": "No independent speed measurements apply. This model end car is unpowered and follows E001-3. Only the EM13 motor car gets STT speed anchors.",
    "photoCaption": "Shared JMRI Shiki-Shima trainset reference (all three roster entries use the same source images)",
    "decoderNote": "Kato / Digitrax FL12 (29-352); two directional lighting circuits, no motor, no CV readback. Long address 1001 recorded in JMRI. No custom function labels or installed CV values supplied.",
    "setupTitle": "End-car lighting decoder reference",
    "setupEquipmentTitle": "Trainset operating equipment",
    "quickReference": "F0 Directional head / tail lights (factory)",
    "saved": [],
    "fnFactory": [
      "Directional white headlights / red tail lights"
    ],
    "functionNotes": {
      "F0": "Published FL12 default; JMRI function labels are empty. Verify correct white/red operation against the other end."
    },
    "choice": [],
    "cv": [
      [
        "1",
        "Short address",
        "3",
        "Factory default; owner uses long 1001."
      ],
      [
        "17 / 18",
        "Long address",
        "\u2014",
        "Address 1001 implies encoded bytes 195 / 233, not read back."
      ],
      [
        "29",
        "Configuration",
        "\u2014",
        "Ensure long-address mode and correct alternate end lighting; installed value not supplied."
      ],
      [
        "61",
        "Transponding selection",
        "2",
        "Published default transponding enabled; consult FL12 manual."
      ],
      [
        "64",
        "Function selection",
        "0",
        "Published default F0; alternate F3 or F5 only if deliberately configured."
      ]
    ],
    "cvSource": "Published Kato instruction-sheet defaults, not readback. Long address 1001 is from JMRI; no numeric installed CV values supplied.",
    "volume": [],
    "lights": [
      [
        "White headlight / red marker",
        "F0",
        "FL12 standard directional head and tail lighting according to direction."
      ],
      [
        "Opposite end",
        "F0 / reverse",
        "Opposite polarity to the other end; verify on track."
      ],
      [
        "Interior illumination",
        "Independent light boards",
        "Not an FL12 output; no separate decoder recorded."
      ]
    ],
    "bench": [
      [
        "1. Backup",
        "Save all three JMRI roster records."
      ],
      [
        "2. Address",
        "Confirm shared address 1001 and isolate this car for any programming."
      ],
      [
        "3. Lights",
        "Verify F0 white at the leading end, red tail lights at the trailing end."
      ],
      [
        "4. Reverse",
        "Confirm both ends swap colors as the whole train reverses direction."
      ],
      [
        "5. Motor",
        "Calibrate car 3 only; do not program motor CVs on this FL12."
      ]
    ],
    "factoryScope": "Kato factory function reference; no saved custom JMRI labels",
    "volumeScope": "No sound decoder in this installation; no applicable sound slots or volume CVs.",
    "tuningNotes": [],
    "advancedTitle": "Model-specific decoder controls",
    "advanced": [
      [
        "Function control",
        "CV61 / CV64",
        "FL12 manual: transponding on/off via CV61; function choice F0, F3 or F5 via CV64. Owner\u2019s actual values not supplied."
      ],
      [
        "Programming limitation",
        "FL12 write-only",
        "No CV readback. Use isolated track to avoid reprogramming the other two decoders on shared address."
      ],
      [
        "Physical orientation",
        "Decoder installation",
        "If head/tail behavior is reversed, follow Kato manual for correct decoder orientation."
      ]
    ]
  }
};
  const details = {
  "628": {
    "prototype": "JR East E001 Train Suite Shiki-Shima",
    "model": [
      [
        "Scale",
        "N (Japanese 1:150), 9 mm track [14]"
      ],
      [
        "Model / maker",
        "Kato E001 TRAIN SUITE Shiki-Shima"
      ],
      [
        "Catalog",
        "10-1447 limited ten-car set (original flywheel drive) [13]"
      ],
      [
        "Full set length",
        "Approx. 1,420 mm / 55.9 in (exact-SKU retailer reference) [14]"
      ],
      [
        "Motor unit",
        "Car 3, E001-3; Kato flywheel drive [13,14]"
      ],
      [
        "Cab lighting",
        "Directional head / tail lights in cars 1 and 10 [13]"
      ],
      [
        "Couplers",
        "Dummy front-end couplers; body-mounted close-coupled intermediate connections [13]"
      ],
      [
        "Interior",
        "Factory light guides in all cars; optional Kato LED lighting units 11-213/11-214 [13]"
      ],
      [
        "Factory interior features",
        "Lighted dining table fixtures and lounge fireplace/entrance lighting; molded lounge piano and room partitions [13]"
      ],
      [
        "Owner custom work",
        "Interior painting and car-specific printed decor, documented during December 2026 project."
      ],
      [
        "Minimum radius",
        "240 mm (9.45 in) retailer reference [14]; verify full consist on layout."
      ],
      [
        "DCC architecture",
        "One EM13 motor decoder + two FL12 end-light decoders; all use address 1001."
      ],
      [
        "Sound",
        "No model sound decoder in this installation."
      ],
      [
        "Individual car",
        "E001-1: Lead observation car - Kizashi"
      ],
      [
        "Model propulsion",
        "Unpowered model end car; prototype car has traction and diesel-generating equipment"
      ],
      [
        "Installed decoder",
        "Kato FL12 (29-352); directional lighting only, no motor; write-only CV programming"
      ],
      [
        "JMRI roster ID",
        "N JR East E001-1"
      ],
      [
        "DCC address",
        "1001 (long); matches other two decoders"
      ],
      [
        "JMRI function labels",
        "None stored in December 18 roster record; factory functions referenced separately."
      ]
    ],
    "anchors": [],
    "source": [
      "https://www.jreast.co.jp/shiki-shima/en/train.html",
      "https://www.jreast.co.jp/shiki-shima/en/suite.html",
      "https://www.jreast.co.jp/shiki-shima/en/view_terrace.html",
      "https://www.jreast.co.jp/shiki-shima/faq.html",
      "https://www.jreast.co.jp/e/data/procurement/pdf/20170227_presentation_6th-dialogue.pdf#page=17",
      "https://www.jreast.co.jp/order/procurement/pdf/list-of-rollingstock.pdf#page=1",
      "https://www.khi.co.jp/news/detail/20160824_1.html",
      "https://www.j-trec.co.jp/eng/jr-east-e001-2/",
      "https://www.aluminum.or.jp/railway_vehicle/products/introduction/railway/introduction.php?c=2&page=3",
      "https://www.mtu-solutions.com/seai/en/stories/rail/railcars/cruise-train-on-rails.html",
      "https://j-tetsu.net/HP1/chinsya-htm/jre_e001/jre_e001.html",
      "https://en.wikipedia.org/wiki/Train_Suite_Shiki-shima",
      "https://www.katomodels.com/product/n/e001_shikishima",
      "https://www.dm-toys.de/en/product-details/Kato_10-1447.html",
      "https://katousa.com/wp-content/uploads/2021/04/29-352-FL12-English.pdf",
      "https://katousa.com/wp-content/uploads/2021/04/29-351-EM13-English.pdf",
      "https://www.jreast.co.jp/shiki-shima/en/2026course34autumn.html",
      "https://www.jreast.co.jp/shiki-shima/en/shikishima_suite.html",
      "https://www.jreast.co.jp/shiki-shima/en/dx_suite.html"
    ]
  },
  "629": {
    "prototype": "JR East E001 Train Suite Shiki-Shima",
    "model": [
      [
        "Scale",
        "N (Japanese 1:150), 9 mm track [14]"
      ],
      [
        "Model / maker",
        "Kato E001 TRAIN SUITE Shiki-Shima"
      ],
      [
        "Catalog",
        "10-1447 limited ten-car set (original flywheel drive) [13]"
      ],
      [
        "Full set length",
        "Approx. 1,420 mm / 55.9 in (exact-SKU retailer reference) [14]"
      ],
      [
        "Motor unit",
        "Car 3, E001-3; Kato flywheel drive [13,14]"
      ],
      [
        "Cab lighting",
        "Directional head / tail lights in cars 1 and 10 [13]"
      ],
      [
        "Couplers",
        "Dummy front-end couplers; body-mounted close-coupled intermediate connections [13]"
      ],
      [
        "Interior",
        "Factory light guides in all cars; optional Kato LED lighting units 11-213/11-214 [13]"
      ],
      [
        "Factory interior features",
        "Lighted dining table fixtures and lounge fireplace/entrance lighting; molded lounge piano and room partitions [13]"
      ],
      [
        "Owner custom work",
        "Interior painting and car-specific printed decor, documented during December 2026 project."
      ],
      [
        "Minimum radius",
        "240 mm (9.45 in) retailer reference [14]; verify full consist on layout."
      ],
      [
        "DCC architecture",
        "One EM13 motor decoder + two FL12 end-light decoders; all use address 1001."
      ],
      [
        "Sound",
        "No model sound decoder in this installation."
      ],
      [
        "Individual car",
        "E001-3: Suite sleeping car - model motor car"
      ],
      [
        "Model propulsion",
        "Only powered model car"
      ],
      [
        "Installed decoder",
        "Kato EM13 (29-351); motor only, BEMF, no function outputs"
      ],
      [
        "JMRI roster ID",
        "N JR East E001-3"
      ],
      [
        "DCC address",
        "1001 (long); matches other two decoders"
      ],
      [
        "JMRI function labels",
        "None stored in December 18 roster record; factory functions referenced separately."
      ]
    ],
    "anchors": [],
    "source": [
      "https://www.jreast.co.jp/shiki-shima/en/train.html",
      "https://www.jreast.co.jp/shiki-shima/en/suite.html",
      "https://www.jreast.co.jp/shiki-shima/en/view_terrace.html",
      "https://www.jreast.co.jp/shiki-shima/faq.html",
      "https://www.jreast.co.jp/e/data/procurement/pdf/20170227_presentation_6th-dialogue.pdf#page=17",
      "https://www.jreast.co.jp/order/procurement/pdf/list-of-rollingstock.pdf#page=1",
      "https://www.khi.co.jp/news/detail/20160824_1.html",
      "https://www.j-trec.co.jp/eng/jr-east-e001-2/",
      "https://www.aluminum.or.jp/railway_vehicle/products/introduction/railway/introduction.php?c=2&page=3",
      "https://www.mtu-solutions.com/seai/en/stories/rail/railcars/cruise-train-on-rails.html",
      "https://j-tetsu.net/HP1/chinsya-htm/jre_e001/jre_e001.html",
      "https://en.wikipedia.org/wiki/Train_Suite_Shiki-shima",
      "https://www.katomodels.com/product/n/e001_shikishima",
      "https://www.dm-toys.de/en/product-details/Kato_10-1447.html",
      "https://katousa.com/wp-content/uploads/2021/04/29-352-FL12-English.pdf",
      "https://katousa.com/wp-content/uploads/2021/04/29-351-EM13-English.pdf",
      "https://www.jreast.co.jp/shiki-shima/en/2026course34autumn.html",
      "https://www.jreast.co.jp/shiki-shima/en/shikishima_suite.html",
      "https://www.jreast.co.jp/shiki-shima/en/dx_suite.html"
    ]
  },
  "630": {
    "prototype": "JR East E001 Train Suite Shiki-Shima",
    "model": [
      [
        "Scale",
        "N (Japanese 1:150), 9 mm track [14]"
      ],
      [
        "Model / maker",
        "Kato E001 TRAIN SUITE Shiki-Shima"
      ],
      [
        "Catalog",
        "10-1447 limited ten-car set (original flywheel drive) [13]"
      ],
      [
        "Full set length",
        "Approx. 1,420 mm / 55.9 in (exact-SKU retailer reference) [14]"
      ],
      [
        "Motor unit",
        "Car 3, E001-3; Kato flywheel drive [13,14]"
      ],
      [
        "Cab lighting",
        "Directional head / tail lights in cars 1 and 10 [13]"
      ],
      [
        "Couplers",
        "Dummy front-end couplers; body-mounted close-coupled intermediate connections [13]"
      ],
      [
        "Interior",
        "Factory light guides in all cars; optional Kato LED lighting units 11-213/11-214 [13]"
      ],
      [
        "Factory interior features",
        "Lighted dining table fixtures and lounge fireplace/entrance lighting; molded lounge piano and room partitions [13]"
      ],
      [
        "Owner custom work",
        "Interior painting and car-specific printed decor, documented during December 2026 project."
      ],
      [
        "Minimum radius",
        "240 mm (9.45 in) retailer reference [14]; verify full consist on layout."
      ],
      [
        "DCC architecture",
        "One EM13 motor decoder + two FL12 end-light decoders; all use address 1001."
      ],
      [
        "Sound",
        "No model sound decoder in this installation."
      ],
      [
        "Individual car",
        "E001-10: End observation car - Ibuki"
      ],
      [
        "Model propulsion",
        "Unpowered model end car; prototype car has traction and diesel-generating equipment"
      ],
      [
        "Installed decoder",
        "Kato FL12 (29-352); directional lighting only, no motor; write-only CV programming"
      ],
      [
        "JMRI roster ID",
        "N JR East E001-10"
      ],
      [
        "DCC address",
        "1001 (long); matches other two decoders"
      ],
      [
        "JMRI function labels",
        "None stored in December 18 roster record; factory functions referenced separately."
      ]
    ],
    "anchors": [],
    "source": [
      "https://www.jreast.co.jp/shiki-shima/en/train.html",
      "https://www.jreast.co.jp/shiki-shima/en/suite.html",
      "https://www.jreast.co.jp/shiki-shima/en/view_terrace.html",
      "https://www.jreast.co.jp/shiki-shima/faq.html",
      "https://www.jreast.co.jp/e/data/procurement/pdf/20170227_presentation_6th-dialogue.pdf#page=17",
      "https://www.jreast.co.jp/order/procurement/pdf/list-of-rollingstock.pdf#page=1",
      "https://www.khi.co.jp/news/detail/20160824_1.html",
      "https://www.j-trec.co.jp/eng/jr-east-e001-2/",
      "https://www.aluminum.or.jp/railway_vehicle/products/introduction/railway/introduction.php?c=2&page=3",
      "https://www.mtu-solutions.com/seai/en/stories/rail/railcars/cruise-train-on-rails.html",
      "https://j-tetsu.net/HP1/chinsya-htm/jre_e001/jre_e001.html",
      "https://en.wikipedia.org/wiki/Train_Suite_Shiki-shima",
      "https://www.katomodels.com/product/n/e001_shikishima",
      "https://www.dm-toys.de/en/product-details/Kato_10-1447.html",
      "https://katousa.com/wp-content/uploads/2021/04/29-352-FL12-English.pdf",
      "https://katousa.com/wp-content/uploads/2021/04/29-351-EM13-English.pdf",
      "https://www.jreast.co.jp/shiki-shima/en/2026course34autumn.html",
      "https://www.jreast.co.jp/shiki-shima/en/shikishima_suite.html",
      "https://www.jreast.co.jp/shiki-shima/en/dx_suite.html"
    ]
  }
};
  for (const key of Object.keys(profiles)) {
    const k = Number(key);
    trainDetailData[k] = details[key];
    fullRosterAdded.delete(k);
    b2Profile[k] = profiles[key];
    operatingExamples[k] = profiles[key].eraRuns;
  }
  // The seven intermediate cars reuse the actual imported trainset photograph only,
  // not a misleading end-car avatar. If the import is absent, use the normal missing-image state.
  window.addEventListener("DOMContentLoaded", function () {
    const leadMedia = window.collectionMedia[data[628].mediaKey];
    if (leadMedia?.photo) {
      window.collectionMedia["shikishima-10-1447-set-photo"] = {photo: leadMedia.photo, imageNote: "Shared trainset reference (not individual car)"};
      render();
    }
  });
  filters();
})();

// December 26, 2026 - Con-Cor 1601C Baby Ruth chemical tank car.
(function () {
  "use strict";
  const k = 638;
  if (data.length !== k || data.some(d => d.scale === "N" && d.road === "GATX" && d.number === "12578" && String(d.catalog).includes("1601C"))) {
    throw new Error("Unexpected Baby Ruth tank car baseline; no record added.");
  }
  addRollingStock({
    kind: "Tank",
    road: "GATX",
    number: "12578",
    model: "Curtiss Baby Ruth Single-Dome Chemical Tank Car",
    mfg: "Con-Cor",
    catalog: "Con-Cor 1601C (0001-01601C)",
    desc: "Baby Ruth billboard lettering; single-dome tank car",
    length: "46'",
    qty: 1,
    modelMotor: "absent",
    searchAliases: "General American Transportation GATX Baby Ruth Curtiss Candy Con Cor Kato 1601 C",
    comments: "N scale Con-Cor/Kato 1601C (0001-01601C), GATX #12578, Baby Ruth chemical tank car. Collector catalog listing identifies the nominal length as 46 ft; American billboard decoration. Exact prototype dimensions and load not established."
  });
  // Use the normal rolling-stock filename convention; show the image only when present.
  const photo = "images/n_concor_1601C_gatx-12578_tank.jpg";
  const imageKey = "rs-custom-" + (k + 1);
  const probe = new Image();
  probe.onload = function () {
    window.collectionMedia[imageKey] = { photo: photo };
    data[k].mediaKey = imageKey;
    render();
  };
  probe.onerror = function () {};
  probe.src = photo;
  filters();
})();
