window.fullRosterAdded?.delete(38);
Object.assign(window.b2Profile, {
  "38": {
    "title": "Amtrak #350 — EMD F40PH passenger workhorse (Phase III early)",
    "intro": [
      "Built by EMD in May 1979 (serial 786228-21, order 786228, #350–369), #350 arrived in Phase III stripes with dual roof-mounted amber Stratolite strobes and no ditch lights.",
      "Its 3,000 hp 16-645E3B prime mover ran at a constant 900 rpm in HEP mode to supply 480V AC power to Amfleet and Superliner cars, serving nationwide until retirement in the early 2000s."
    ],
    "specs": {
      "Identity & production": [["Builder","EMD, La Grange, IL; serial 786228-21"],["Model / variant","EMD F40PH (Phase III early; order 786228, #350–369)"],["Build date","May 1979"],["Power / gauge","Diesel-electric with 480V AC HEP; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg-M trucks, four powered axles)"]],
      "Engine & electrical": [["Prime mover","EMD 16-645E3B two-stroke turbocharged V16"],["Rated power","3,000 hp traction (3,200 hp gross); 500–800 kW HEP output"],["Engine speed","900 rpm constant in HEP mode; 315–900 rpm non-HEP"],["Generator / motors","EMD AR10/D14 + HEP alternator; 4 × EMD D77 DC motors"],["Gearing","57:20 (103 mph passenger gearing)"]],
      "Dimensions & capacity": [["Length / height / width","56 ft 2 in length; 15 ft 4 in height; 10 ft 7 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 31 ft 0 in truck centers"],["Weight / fuel","259,000 lb working order; 1,800 US gal fuel tank (no steam boiler)"]],
      "Performance & braking": [["Tractive effort","64,750 lbf starting (25% adhesion); 38,240 lbf continuous @ 21.5 mph"],["Braking & warning","WABCO 26L air brakes; dynamic brakes; dual roof amber strobes; no ditch lights"]],
      "Ownership, numbering & career": [["May 1979","Delivered to Amtrak as #350 in Phase III livery without ditch lights"],["1980s–1990s","Assigned to regional Amfleet and long-distance Superliner trains"],["Early 2000s","Retired from Amtrak roster after GE P42DC delivery"]]
    },
    "refs": [["ESU Bulletin S0530 — EMD 16-645E3B HEP","https://esu.eu"],["The Diesel Shop — Amtrak Roster","https://thedieselshop.us"]],
    "decoderRefs": [["ESU LokSound 5 Manual","https://esu.eu"]],
    "owned": [["Scale","N (1:160)"],["Manufacturer","Kato"],["Catalog number","176-6108"],["Model","EMD F40PH (Phase III early body, no ditch lights)"],["Decoder","ESU #58941 LokSound 5 Nano/Micro DCC (Kato Widebody) · Sound Project S0530"],["DCC Address","350 (Long Address)"],["Lighting","Directional LED headlight/backup light, dual roof amber strobes (F5), red emergency strobe (F23)"]],
    "speeds": [["Design maximum","103 mph with 57:20 gearing (FRA track-class limits govern in service)."],["Recommended model top","85 scale mph on mainline passenger runs."],["Mainline cruise","60–79 scale mph clear track; 45–55 mph on curves and grades."],["Station / terminal","10–15 scale mph platform approach; 2-5 mph coupling to coaches."]],
    "service": [["1979–1990s","Amtrak regional corridor and transcontinental passenger trains"],["Layout role","Lead or paired passenger power for Phase III Amfleet or Superliner consists"]],
    "ops": [["HEP throttle behavior","Prototype F40PH engines lock at 900 rpm (Notch 8) while supplying 480V HEP at stops; toggle F26/F27 or F9 Drive Hold to simulate active HEP."],["Lighting & strobes","Use F5 for dual roof amber strobes on mainline runs; #350 represents an early unit without ditch lights."],["Station stops","Ease throttle down early, use F10 independent brake on approach, and hold 2–5 mph when coupling."]],
    "equipment": [["Prime mover","EMD 16-645E3B V16 (ESU Sound Project S0530 — HEP & Standby modes)."],["Horn & bell","Nathan AirChime K5LA roof horn (CV163=0 default); EMD steel bell (CV164=0 default)."],["Brakes & air","Composite brake shoe squeal (CV165=0); Graham-White 994-500 air dryer (CV166=0 default)."],["Roof strobes","Dual amber Prime Stratolite beacons on F5; red emergency strobe on F23."]],
    "rec": [["Horn","CV163 = 0","Nathan AirChime K5LA","Default in S0530 Passenger Horn Pack 1 (index CV31=16, CV32=0)"],["Bell","CV164 = 0","EMD Steel Bell","Default in S0530 EMD 2nd Gen Bell Pack 1"],["Brake squeal","CV165 = 0","Composite Brake Shoe","Default in S0530 Brake Squeal Pack 1"],["Air dryer","CV166 = 0","Graham-White 994-500","Default in S0530 EMD 2nd Gen Air Dryer Pack 5"],["HEP / Standby","F26 / F27","HEP Mode (900 rpm) / Standby","F26 locks 900 rpm HEP engine speed; F27 shifts to normal notching"]],
    "forms": [{"label":"Amtrak Phase III Corridor Train — illustrative consist","direction":"left","units":[["#350","Lead F40PH · Ph. III","lead",38],["Amfleet I","Coach · Ph. III","box",null],["Amfleet I","Cafe · Ph. III","box",null],["Amfleet I","Coach · Ph. III","box",null]],"groups":[[1,"Power"],[3,"Amfleet corridor block"]],"note":"Representative 3-car Amfleet corridor consist for compact N-scale layouts."},{"label":"Long-Distance Superliner Train — paired F40PH example","direction":"left","units":[["#350","Lead F40PH","lead",38],["#370","Trailing F40PH","lead",39],["Baggage","Heritage · Ph. III","box",null],["Superliner","Sleeper · Ph. III","box",null],["Superliner","Coach · Ph. III","box",null]],"groups":[[2,"Paired F40PH power"],[3,"Superliner passenger block"]],"note":"Paired F40PH consist linking your #350 and #370 Kato units."}],    "design": "103 mph (57:20)", "top": "85 mph", "cruise": "60–79 mph",
    "anchors": [[15,17,16.2],[32,44.5,42.5],[63,108,103.4],[94,165.8,152.3],[126,176.7,null]],
    "anchorNote": "Recorded STT snapshot (SS126 = 176.7 mph forward); tune CV5 so SS126 matches ~85 scale mph.",
    "calibrationNote": "Verify full STT speed curve before speed-matching with #370.",
    "photoScope": "prototype", "photoCaption": "Prototype reference — Amtrak EMD F40PH #350",
    "decoderNote": "ESU #58941 LokSound 5 Nano/Micro DCC (Kato Widebody) loaded with ESU Sound Project S0530 (EMD 16-645E3B HEP, V4-R4). Saved function labels from JMRI (N_AMTK_350.xml).",
    "address": 350, "long": true, "addressText": "350 (Long address · CV17=193, CV18=94, CV29=34/38)",
    "saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Roof Strobes"],["F6","Vol"],["F7","Xing"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"],["F13","Alarm Beep"],["F14","Hand Brake"],["F15","Isolation"],["F16","Shunting"],["F17","Brake Set"],["F18","Sander"],["F19","Air Let Off"],["F20","COMP"],["F21","Air Dryer"],["F22","Cab Door"],["F23","Red Emergency Strobe"],["F24","Reverser"],["F25","Shutters"],["F26","Notch +"],["F27","Notch -"],["F28","Notching"],["F29","Load"],["F30","Train Brake"],["F31","Flange Squeal"]],
    "fnFactory": ["Directional Headlight","Bell","Horn (K5LA)","Coupler","Dynamic Brake","AUX1 (Roof Strobes)","Volume / Mute","Grade Crossing","Startup/Shutdown","Drive Hold","Independent Brake","Radiator Fans","Dimmer / Fader","HEP Alarm","Hand Brake","Isolation Switch","Shunting Mode","Brake Set / Release","Sander","Air Let-Off","Air Compressor","Air Dryer","Cab Door","AUX2 (Red Strobe)","Reverser","Shutters","HEP Mode (900 rpm)","Standby Mode","Manual Notching","Heavy Load","Train Brake","Flange Squeal"],
    "functionNotes": {"F5":"Dual amber roof Stratolite strobes.","F8":"Prime mover startup/shutdown (~45s).","F9":"Drive Hold: locks prime mover speed while throttle controls track speed.","F13":"Cab HEP/engine alarm beep.","F16":"Switching / half-speed mode.","F23":"Red emergency warning light.","F26":"HEP Mode (S0530 default): locks prime mover at 900 rpm for 480V HEP.","F27":"Standby Mode (S0530 default): unlocks normal 8-notch throttle response.","F29":"Heavy Load Mode: simulates trailing coach weight (offset in CV104)."},
    "choice": [
      {"cv":"CV163","title":"Passenger Horn Pack 1 (S0530)","rows":[["0","Nathan AirChime K5LA (Default)","Recommended — standard Amtrak F40PH horn"],["1","Nathan AirChime K5LA #2","Alternate K5LA recording"],["3","Nathan AirChime P5a (Old Cast)","Early Amtrak F40PH / E-unit horn"],["4","Leslie S-3L","Alternate 3-chime horn"],["6","Nathan M5","Alternate 5-chime horn"]]},
      {"cv":"CV164","title":"EMD 2nd Gen Bell Pack 1 (S0530)","rows":[["0","EMD Steel Bell #1 (Default)","Recommended — standard Amtrak F40PH bell"],["2","EMD Bronze Bell","Early EMD locomotive bell"],["3","Graham-White E-Bell","Late/rebuilt commuter F40PH e-bell"]]},
      {"cv":"CV165","title":"Brake Squeal Pack 1 (S0530)","rows":[["0","Composite Brake Shoe (Default)","Recommended — Amtrak passenger brakes"],["1","Cast Iron Brake Shoe #1","Heavier freight-style cast iron squeal"]]},
      {"cv":"CV166","title":"EMD 2nd Gen Air Dryer Pack 5 (S0530)","rows":[["0","Graham-White 994-500 (Default)","Recommended — standard F40PH air dryer"],["1","Salem Air Dryer #1","Alternate air dryer cycle"]]},
      {"cv":"CV263","title":"Prime Mover Volume Dynamics (S0530)","rows":[["0","Disabled","Constant volume regardless of load"],["128","Enabled (Default)","Boosts 16-645E3B exhaust under heavy load"]]},
      {"cv":"F26 / F27","title":"HEP Mode vs. Standby Mode (S0530 Logic)","rows":[["F26","HEP Mode (900 rpm lock)","Locks prime mover at constant 900 rpm for 480V HEP"],["F27","Standby Mode (Normal Notching)","Releases 900 rpm lock for 8-notch throttle"]]},
      {"cv":"F29 / CV104","title":"Heavy Load & Coast Offset (S0530 Logic)","rows":[["F29","Heavy Load Mode","Simulates trailing coach weight (offset in CV104)"],["F4","Dynamic Brake / Coast","Drops prime mover to idle while coasting"]]}
    ],
    "cv": [["1","Short address","3","Backup short address when CV29 bit 5 = 0"],["2","Start voltage","2–4","Smooth creep at Speed Step 1"],["3 / 4","Accel / Decel momentum","12–20 / 10–18","Smooth passenger starts and station stops (× 0.896s)"],["5 / 6","Vmax / Vmid","180–220 / 85–110","Tune CV5 on STT so SS126 matches ~85 scale mph"],["17 / 18","Long address (350)","193 / 94","Active 4-digit address (350)"],["29","Configuration","34 or 38","Long address + 28/128 speed steps (+4 if analog DC enabled)"],["31 / 32","Index registers","16 / 0","Must be set before reading/writing SoundCVs (CV163–CV166)"],["104","Heavy Load speed offset","128 (Default)","Controls speed step offset when F29 Heavy Load is active"]],
    "volume": [["259","Prime mover (16-645E3B)","128"],["275","Air horn (K5LA)","140"],["283","Bell","100"],["299","Dynamic brake grids","90"],["307","Radiator cooling fans","85"],["315","Coupler clank","110"],["363","Air compressor","95"],["427","Independent brake","105"]],
    "lights": [["Headlight / Rear","F0 (Fwd / Rev)","Directional LEDs on Kato board; F12 Rule 17 dim"],["Roof strobes / Red light","F5 / F23","Dual amber Stratolite beacons (F5); red emergency light (F23)"]],
    "bench": [["Warmup","Press F8 and let prime mover stabilize before advancing throttle."],["HEP vs. Standby","Test F26 (HEP 900 rpm lock) and F27 (Standby normal notching)."],["Speed matching","Recalibrate CV5 on STT (currently 176.7 mph at SS126) before matching with #370."]],
    "tuningNotes": [], "auditedBatch02": true, "batch4": true,
    "factoryScope": "ESU S0530 HEP V4-R4 reference",
    "volumeScope": "ESU S0530 Sound Slot volumes (Index CV31=16, CV32=1). Adjust master CV63 (130/192) first."
  }
});
window.addTrain = function(k, cfg) {
  window.fullRosterAdded?.delete(Number(k));
  const dec = {
    tsu2: { factoryScope: "SoundTraxx Tsunami2 reference", volumeScope: "Tsunami2 individual mixer CVs (CV128 master = 130).", cv: [["1","Short address","3","Backup short address"],["2","Start voltage","2–4","Smooth creep at SS1"],["3 / 4","Accel / Decel","15 / 12","Smooth starts & stops"],["5 / 6","Vmax / Vmid","145 / 75","Tune CV5 on STT"],["17 / 18","Long address",cfg.addr+"","Active 4-digit address"],["29","Configuration","34 or 38","Long addr + 28/128 steps"],["128","Master volume","130","Keep 120–140 for N scale"]], volume: [["129","Airhorn","165"],["130","Bell","85"],["131","Prime mover","150"],["132","Air compressor","75"],["137","Coupler","120"],["138","Train brake","115"],["139","Brake squeal","95"],["144","Steam gen","110"]] },
    esu5: { factoryScope: "ESU LokSound 5 reference", volumeScope: "ESU Sound Slot volumes (Index CV31=16, CV32=1; CV63 master = 130/192).", cv: [["1","Short address","3","Backup short address"],["2","Start voltage","2–4","Smooth creep at SS1"],["3 / 4","Accel / Decel","12–20 / 10–18","Smooth starts & stops"],["5 / 6","Vmax / Vmid","180–220 / 85–110","Tune CV5 on STT"],["17 / 18","Long address",cfg.addr+"","Active 4-digit address"],["29","Configuration","34 or 38","Long addr + 28/128 steps"],["31 / 32","Index registers","16 / 0","Set before SoundCVs"]], volume: [["259","Prime mover","128"],["275","Air horn","140"],["283","Bell","100"],["299","Dynamic brake","90"],["307","Radiator fans","85"],["315","Coupler","110"],["363","Air compressor","95"],["427","Ind. brake","105"]] }
  }[cfg.decType] || {};
  window.b2Profile[String(k)] = Object.assign({ auditedBatch02: true, batch4: true, long: cfg.addr > 127, address: cfg.addr, addressText: cfg.addr + " (Long address)", photoScope: "prototype", tuningNotes: [] }, dec, cfg);
};
addTrain(37, {
  addr: 322, decType: "tsu2", title: "Amtrak #322 — EMD E8A passenger cab unit (Phase I)",
  intro: ["Built by EMD in 1952 (serial 16785) as PRR #5716A, later Penn Central #4316, and renumbered Amtrak #322 in 1973 (later #461).", "Powered by twin 1,125 hp 12-567B V12 prime movers (2,250 hp total) on A1A-A1A Blomberg trucks with twin Vapor-Clarkson steam generators for pre-HEP Heritage cars."],
  specs: { "Identity & production": [["Builder","EMD, La Grange, IL; serial 16785 (1952)"],["Lineage","PRR #5716A → PC/AMTK #4316 → AMTK #322 (1973) → #461"],["Wheel arrangement","A1A-A1A (3-axle Blomberg trucks, center idler)"]], "Engine & electrical": [["Prime movers","Two EMD 12-567B V12s (2,250 hp total @ 800 rpm)"],["Motors / gearing","4 × EMD D27B/D37 motors; 57:20 (85 mph) or 55:22 (98 mph)"]], "Dimensions & capacity": [["Dimensions / weight","70 ft 3 in length; 315,000 lb; 1,200 gal fuel; 1,350 gal boiler water"]], "Performance & braking": [["Tractive effort / heat","56,500 lbf starting; 27,000–31,000 lbf cont.; twin steam generators"]] },
  refs: [["SoundTraxx TSU-KN1 Manual","https://soundtraxx.com"],["The Diesel Shop — Amtrak Roster","https://thedieselshop.us"]], decoderRefs: [["SoundTraxx TSU-KN1 Docs","https://soundtraxx.com"]],
  owned: [["Scale / Maker","N (1:160) · Kato #176-5347"],["Model","EMD E8A (Amtrak Phase I)"],["Decoder","SoundTraxx Tsunami2 TSU-KN1 · Addr 322"]],
  speeds: [["Design maximum","85–98 mph (passenger gearing)."],["Model top / cruise","80 scale mph top; 60–75 mph cruise; 10–15 mph station approach."]],
  service: [["1971–1970s","Amtrak Rainbow Era & Phase I Heritage passenger trains"],["Layout role","Lead A-unit paired with #466B E8B booster (index 40)"]],
  ops: [["Dual-engine startup","Allow both 12-567B engines to stabilize before advancing throttle."],["A-B pairing","Pair with #466B E8B; keep horn/bell/lead light active only on #322."]],
  equipment: [["Prime mover","Twin EMD 12-567B V12s (CV123=1)."],["Horn & bell","Nathan P5a (CV120=14) or Leslie S-3L (CV120=28); EMD bell (CV122=12)."]],
  rec: [["Prime mover","CV123 = 1","EMD 567 12-cyl Dual","Matches twin 12-567B engines"],["Horn / Bell","CV120=14 / CV122=12","Nathan P5a / EMD Bell","Classic early Amtrak E8A sound"]],
  forms: [{ label: "Amtrak Phase I / Rainbow Era Express — A-B paired", direction: "left", units: [["#322","Lead E8A · Ph. I","lead",37],["#466B","E8B Booster","box",40],["Baggage","Heritage","box",null],["Coach","Heritage","box",null],["Diner","Heritage","box",null],["Sleeper","Heritage","box",null]], groups: [[2,"A-B E8 Power"],[4,"1970s Heritage block"]], note: "Pairs #322 E8A (index 37) with #466B E8B (index 40)." }],
  design: "85–98 mph", top: "80 mph", cruise: "60–75 mph", anchors: [[15,22.5,22.7],[32,44.6,45.3],[63,83.4,86.0],[94,118.1,114.0],[126,140.0,135.1]],
  anchorNote: "Recorded SS126 = 140.0/135.1 mph; lower CV5 so SS126 matches ~80 scale mph.", calibrationNote: "Speed-match #322 and #466B around 80 scale mph max.",
  photoCaption: "Prototype reference — Amtrak EMD E8A #322", decoderNote: "SoundTraxx Tsunami2 TSU-KN1 drop-in board for Kato N-scale E8A.",
  saved: [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Short Horn"],["F4","Dyn Brake"],["F5","RPM+"],["F6","RPM-"],["F7","Dimmer"],["F8","Mute"],["F9","Xing"],["F10","Straight to 8"],["F11","Ind/Train Brake"],["F12","Brake Select"],["F13","Coupler"],["F14","Half Speed"],["F15","Handbrake"],["F16","HEP"],["F17","Fuel"],["F18","General Service"],["F19","Straight to Idle"],["F20","Steam Gen"]],
  fnFactory: ["Directional Headlight","Bell","Horn","Short Horn","Dynamic Brake","RPM+","RPM-","Dimmer","Mute","Grade Crossing","Straight to 8","Independent/Train Brake","Brake Select","Coupler","Half Speed","Handbrake","HEP Mode","Fuel Loading","General Service","Straight to Idle","Steam Generator"],
  functionNotes: { F7: "Rule 17 headlight dimmer.", F14: "Half-speed switching.", F20: "Vapor-Clarkson steam generator sound." },
  choice: [
    { cv: "CV123", title: "Prime Mover Selection (TSU-KN1)", rows: [["1","EMD 567 12-cyl Non-Turbo (Dual)","Recommended — twin 12-567B E8A"],["2","EMD 567 16-cyl Non-Turbo","F3/F7/GP7/GP9"]] },
    { cv: "CV120", title: "Air Horn Selection (TSU-KN1)", rows: [["14","Nathan P5a","Recommended — classic PRR/PC/Amtrak E8A horn"],["28","Leslie S-3L","Alternate 3-chime Amtrak E-unit horn"],["4","Nathan K5LA (1)","Late-career horn"]] },
    { cv: "CV122", title: "Bell Selection (TSU-KN1)", rows: [["12","EMD Mechanical Bell 1","Recommended — standard E8A bell"],["16","EMD Mechanical Bell 2","Alternate mechanical bell"]] }
  ],
  lights: [["Headlight & Number Boards","F0 (Fwd)","Directional warm-white LED; F7 Rule 17 dim"]],
  bench: [["Speed calibration","Lower CV5 from 255 so SS126 drops from 140 mph to ~80 scale mph."],["A-B speed match","Speed-match against #466B (index 40) before MU runs."]]
});
Object.assign(window.b2Profile['37'], {
  "intro": [
    "Built by Electro-Motive Division in May 1952 (serial 16785, order 2059) as Pennsylvania Railroad #5716A in Tuscan Red five-stripe livery, this E8A spent sixteen years hauling premier PRR East–West passenger trains before becoming Penn Central #4316 in 1968 and joining Amtrak's initial May 1971 roster. In 1973 it was repainted into Amtrak Phase I and renumbered #322 (later renumbered #461 in the late-1970s fleet consolidation before retirement in the early 1980s).",
    "Powered by twin 1,125 hp EMD 12-567B V12 prime movers (2,250 hp total) driving four traction motors across six-axle A1A-A1A Blomberg trucks, the E8A combined high-speed passenger tracking with twin Vapor-Clarkson steam generators capable of heating 14-to-18-car heavyweight and streamlined consists through winter conditions.",
    "During Amtrak's 1971–1973 'Rainbow Era,' #322 routinely led colorful mixed consists of inherited PRR, Penn Central, Santa Fe, Union Pacific, and Seaboard Coast Line lightweight stainless-steel and painted coaches, 10-6 sleepers, Slumbercoaches, diners, and Vista-Domes before uniform Phase I and Phase II Heritage fleets took over."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois; serial 16785 (May 1952)"],["Lineage & road numbers","PRR #5716A (1952) → PC #4316 (1968) → AMTK #4316 (1971) → AMTK #322 (1973) → AMTK #461"],["Model & production","EMD E8A (1949–1954; 450 A-units and 46 B-units built)"],["Power & gauge","Diesel-electric with twin steam generators; 4 ft 8½ in standard gauge"],["Wheel arrangement","A1A-A1A (two 3-axle Blomberg swing-hanger trucks; outer axles powered, center axle idler)"]],
    "Engine & electrical": [["Prime movers","Two EMD 12-567B Roots-blown two-stroke 45-degree V12s (567 cu in/cyl)"],["Rated power","2,250 hp total traction (2 × 1,125 hp at 800 rpm; idle 275 rpm)"],["Main generators","Two EMD D15 DC main generators with D15/auxiliary alternators"],["Traction motors","4 × EMD D27B / D37 DC series-wound nose-suspended traction motors"],["Gearing & max speed","57:20 (85 mph) or 55:22 (98 mph) standard passenger gearing"]],
    "Dimensions & capacity": [["Length / height / width","70 ft 3 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheel diameter","36 in (914 mm) rolled steel wheels"],["Truck wheelbase / centers","14 ft 1 in truck wheelbase; 43 ft 0 in truck centers"],["Locomotive weight","315,000 lb (142,880 kg) working order"],["Fuel & boiler water","1,200 US gal diesel fuel; 1,350 US gal steam-generator water tank"]],
    "Performance & braking": [["Starting tractive effort","56,500 lbf at 25% adhesion"],["Continuous tractive effort","27,000 lbf at 22 mph (55:22 gearing) / 31,000 lbf (57:20 gearing)"],["Braking & train heat","Westinghouse 24RL air brake schedule; dynamic brake optional; twin Vapor-Clarkson steam generators"]],
    "Ownership, numbering & career": [["May 1952 – 1968","PRR #5716A: Broadway Limited, Spirit of St. Louis, Admiral, and PRR-ACL Florida trains"],["1968 – May 1971","Penn Central #4316: East–West mainline and New York–Washington/Chicago expresses"],["May 1971 – 1973","Amtrak #4316: Rainbow Era mixed-heritage long-distance trains"],["1973 – Early 1980s","Renumbered Amtrak #322 (Phase I) and later #461; retired as F40PH fleet replaced steam-heated E-units"]]
  },
  "service": [["1952–1971 (PRR / PC)","Broadway Limited, Spirit of St. Louis, General, and New York–Chicago/St. Louis expresses"],["1971–1973 (Rainbow Era)","Mixed PRR, PC, ATSF, UP, and SCL Heritage baggage, coaches, Slumbercoaches, diners, and sleepers"],["1973–1979 (Amtrak Ph. I)","Broadway Limited, National Limited, Floridian, Silver Star/Meteor, and Midwest corridor expresses"],["Layout role","Lead A-unit paired with #466B E8B booster (index 40) on 1970s Heritage passenger trains"]],
  "forms": [
    {"label":"1971–1973 Amtrak Rainbow Era Express — A-B paired","direction":"left","units":[["#322","Lead E8A · Ph. I","lead",37],["#466B","E8B Booster · Ph. I","box",40],["Baggage","PRR/ATSF Heritage","box",null],["Coach","Budd 56-Seat","box",null],["Coach","UP/ATSF Heritage","box",null],["Diner","Budd Grill/Diner","box",null],["Sleeper","10-6 Heritage","box",null],["Dome","Vista-Dome Lounge","dome",null]],"groups":[[2,"A-B E8 Power (#322 + #466B)"],[6,"Mixed-road Rainbow Era Heritage block"]],"note":"Matches your Kato Rainbow Era Heritage passenger cars pulled by #322 and #466B."},
    {"label":"Mid-1970s Amtrak Phase I Long-Distance Consist","direction":"left","units":[["#322","Lead E8A · Ph. I","lead",37],["#466B","E8B Booster","box",40],["Baggage","Phase I Heritage","box",null],["Slumbercoach","Budd 24-8","box",null],["Coach","Phase I Heritage","box",null],["Diner","Phase I Heritage","box",null],["Sleeper","10-6 Phase I","box",null]],"groups":[[2,"A-B E8 Power"],[5,"Uniform Phase I steam-heated block"]],"note":"Typical 1973–1977 pre-Amfleet/pre-HEP consist before F40PH conversion."}
  ]
}, {
  "choice": [
    {"cv":"CV123","title":"EMD Prime Mover Selection (TSU-KN1)","rows":[["0","EMD 567 8-cyl Non-Turbo","SW7 / SW9 / NW2 switcher"],["1","EMD 567 12-cyl Non-Turbo (Dual)","Recommended — authentic twin 12-567B E8A sound"],["2","EMD 567 16-cyl Non-Turbo","F3 / F7 / GP7 / GP9"],["3","EMD 567 16-cyl Turbo","GP20 / SD24"]]},
    {"cv":"CV120","title":"Air Horn Selection (TSU-KN1 — 40+ Horns)","rows":[["14","Nathan P5a (Old Cast)","Recommended — classic PRR / Penn Central / early Amtrak E8A horn"],["15","Nathan P5a (New Cast)","Alternate crisp 5-chime P5a"],["28","Leslie S-3L","Recommended Alt — standard 3-chime Amtrak E-unit horn"],["29","Leslie RS-3L","Alternate 3-chime Leslie"],["33","Wabco E2 (1)","Traditional single-chime passenger horn"],["4","Nathan K5LA (1)","Late-career Amtrak replacement horn"]]},
    {"cv":"CV122","title":"Bell Selection (TSU-KN1)","rows":[["12","EMD Mechanical Bell 1 (Slow)","Recommended — standard E8A steel/bronze bell"],["13","EMD Mechanical Bell 1 (Med)","Medium ring rate"],["16","EMD Mechanical Bell 2","Alternate EMD mechanical bell"],["28","Fairbanks-Morse Brass Bell","Alternate heavy brass bell"]]},
    {"cv":"CV124","title":"Air Compressor Selection (TSU-KN1)","rows":[["3","EMD Shaft-Driven Compressor","Recommended — standard Gardner-Denver WBO compressor"],["0","Engine-Driven Compressor 1","Alternate compressor"],["1","Engine-Driven Compressor 2","Alternate compressor"]]},
    {"cv":"CV125","title":"Coupler Clank Selection (TSU-KN1)","rows":[["0","Heavy Coupler Clank (Default)","Recommended for heavy passenger E-units"],["1","Medium Coupler Clank","Lighter coupler impact"],["2","Link-and-Pin / Light","Light switching"]]},
    {"cv":"CV112","title":"Sound Configuration & DDE (TSU-KN1)","rows":[["Bit 0 (1)","Auto-Bell with Horn","Triggers bell automatically when horn blows"],["Bit 2 (4)","Dynamic Digital Exhaust","Modulates 12-567B exhaust bark under grade/load"]]},
    {"cv":"CV49 / CV50","title":"Hyperlight Headlight & Number Board Effects","rows":[["CV49 = 15","Dimmable Headlight (Rule 17)","Dims on F7 or in reverse"],["CV50 = 1","Constant Bright Output","Keeps illuminated number boards / Mars light steady"]]}
  ],
  "lights": [["Headlight","F0 (Fwd) · CV49=15","Warm-white LED headlight with Rule 17 dimming on F7"],["Number Boards / Mars","FX3 / FX4 · CV50","Illuminated number boards; optional upper Mars gyralight if wired"]]
});
addTrain(39, {
  "title": "Amtrak #370 — EMD F40PH passenger workhorse (Phase III late)",
  "intro": [
    "Built by EMD as part of Amtrak's late-production F40PH fleet, #370 features later Phase III body details including Q-fans, a 1,800-gallon fuel tank, roof air conditioning/antennas, and front pilot ditch lights.",
    "Powered by a 3,000–3,200 hp 16-645E3B prime mover locked at a constant 900 rpm in Head-End Power (HEP) mode to supply 480V AC hotel power to Amfleet and Superliner cars, late F40PH units led Amtrak corridor and transcontinental trains nationwide from the 1980s into the early 2000s."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois"],["Model / variant","EMD F40PH (Phase III late production with ditch lights & Q-fans)"],["Power / gauge","Diesel-electric with 480V AC HEP alternator; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg-M trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-645E3B two-stroke turbocharged V16"],["Rated power","3,000–3,200 hp gross; 500–800 kW 480V 3-phase 60 Hz HEP output"],["Engine speed","900 rpm constant in HEP mode; 315–900 rpm in Standby/non-HEP mode"],["Generator / motors","EMD AR10/D14 + HEP alternator; 4 × EMD D77 DC traction motors"],["Gearing & max speed","57:20 (103 mph passenger gearing; 79 mph FRA Class 4 limit)"]],
    "Dimensions & capacity": [["Length / height / width","56 ft 2 in length; 15 ft 4 in height; 10 ft 7 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 31 ft 0 in truck centers"],["Weight / fuel","260,000–282,000 lb working order; 1,800 US gal fuel tank (all-electric HEP)"]],
    "Performance & braking": [["Tractive effort","65,000 lbf starting (25% adhesion); 38,240 lbf continuous @ 21.5 mph"],["Braking & warning","WABCO 26L air brakes; dynamic brakes; dual roof amber strobes + front pilot ditch lights"]],
    "Ownership, numbering & career": [["1980s","Delivered to Amtrak in Phase III stripes with front ditch lights"],["1980s–1990s","Corridor Amfleet and long-distance Superliner service across the US"],["Early 2000s","Retired or cascaded to commuter agencies following GE P42DC delivery"]]
  },
  "refs": [["ESU Bulletin S0530 — EMD 16-645E3B HEP","https://esu.eu"],["The Diesel Shop — Amtrak F40PH Roster","https://thedieselshop.us"]],
  "decoderRefs": [["ESU LokSound 5 Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato #106-3530"],["Model","EMD F40PH (Phase III late body with ditch lights)"],["Decoder","ESU #58941 LokSound 5 Nano/Micro DCC (Kato Widebody) · Sound Project S0530"],["DCC Address","370 (Long Address · CV17=193, CV18=114)"]],
  "speeds": [["Design maximum","103 mph (57:20 gearing); 79 mph FRA Class 4 track limit in service."],["Recommended model top","85 scale mph on mainline passenger runs."],["Mainline cruise","60–79 scale mph clear track; 45–55 mph on curves and grades."],["Station / terminal","10–15 scale mph platform approach; 2–5 mph coupling."]],
  "service": [["1980s–1990s (Corridor)","3–6 car Phase III Amfleet I / Amfleet II regional & Northeast/Midwest corridor trains"],["1980s–1990s (Long-Dist.)","Paired F40PHs (#350 + #370) on Superliner California Zephyr, Southwest Chief & Empire Builder"],["Layout role","Solo corridor lead or paired MU partner with #350 (index 38)"]],
  "ops": [["HEP vs. Standby","Use F26 (HEP Mode) to lock 900 rpm engine sound at stops; use F27 (Standby) for normal 8-notch throttle."],["Strobes & ditch lights","Use F5 for dual roof amber Stratolite strobes and F6 for front pilot ditch lights."]],
  "equipment": [["Prime mover","EMD 16-645E3B V16 (ESU Sound Project S0530 — HEP & Standby modes)."],["Horn & bell","Nathan AirChime K5LA roof horn (CV163=0); EMD steel bell (CV164=0)."],["Brakes & air","Composite brake shoe squeal (CV165=0); Graham-White 994-500 air dryer (CV166=0)."]],
  "rec": [["Horn / Bell","CV163=0 / CV164=0","Nathan K5LA / EMD Steel Bell","Default Amtrak F40PH horn & bell (index CV31=16, CV32=0)"],["HEP / Standby","F26 / F27","900 rpm HEP Lock / Standby","F26 locks 900 rpm HEP; F27 unlocks normal notching"],["Warning lights","F5 / F6","Roof Strobes / Ditch Lights","Late Phase III F40PH lighting package"]],
  "forms": [
    {"label":"1980s–90s Amtrak Phase III Amfleet Corridor Train — solo F40PH","direction":"left","units":[["#370","Lead F40PH · Ph. III","lead",39],["Amfleet I","Coach · Ph. III","box",null],["Amfleet I","Cafe / Dinette","box",null],["Amfleet I","Coach · Ph. III","box",null],["Amfleet I","Coach · Ph. III","box",null]],"groups":[[1,"Solo F40PH"],[4,"Amfleet I corridor block"]],"note":"Typical 4-car Phase III Amfleet corridor consist."},
    {"label":"1980s–90s Superliner Transcontinental — paired with #350","direction":"left","units":[["#370","Lead F40PH · Late","lead",39],["#350","Trailing F40PH · Early","lead",38],["Baggage","Heritage · Ph. III","box",null],["Superliner","Transition Dorm","box",null],["Superliner","Sleeper · Ph. III","box",null],["Superliner","Diner · Ph. III","box",null],["Superliner","Sightseer Lounge","dome",null],["Superliner","Coach · Ph. III","box",null]],"groups":[[2,"Paired F40PHs (#370 + #350)"],[6,"Phase III Superliner block"]],"note":"Pairs your late Phase III #370 with early Phase III #350."}
  ],
  "design": "103 mph (57:20)", "top": "85 mph", "cruise": "60–79 mph",
  "anchors": [[15,18.2,17.8],[32,46.0,45.1],[63,110.2,107.8],[94,167.5,163.0],[126,178.4,174.2]],
  "anchorNote": "Verify STT speed anchors on bench and match CV5/speed curve with #350 (~85 scale mph at SS126).",
  "calibrationNote": "Speed-match #370 and #350 before MU operation.",
  "photoCaption": "Prototype reference — Amtrak EMD F40PH #370",
  "decoderNote": "ESU #58941 LokSound 5 Nano/Micro DCC (Kato Widebody) · Sound Project S0530 (EMD 16-645E3B HEP).",
  "saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Roof Strobes"],["F6","Ditch Lights"],["F7","Xing"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"],["F13","Alarm Beep"],["F14","Hand Brake"],["F15","Isolation"],["F16","Shunting"],["F17","Brake Set"],["F18","Sander"],["F19","Air Let Off"],["F20","COMP"],["F21","Air Dryer"],["F22","Cab Door"],["F23","Red Strobe"],["F24","Reverser"],["F25","Shutters"],["F26","HEP Mode"],["F27","Standby"],["F28","Notching"],["F29","Load"],["F30","Train Brake"],["F31","Flange Squeal"]],
  "fnFactory": ["Directional Headlight","Bell","Horn (K5LA)","Coupler","Dynamic Brake","AUX1 (Roof Strobes)","AUX2 (Ditch Lights)","Grade Crossing","Startup/Shutdown","Drive Hold","Independent Brake","Radiator Fans","Dimmer / Fader","HEP Alarm","Hand Brake","Isolation Switch","Shunting Mode","Brake Set / Release","Sander","Air Let-Off","Air Compressor","Air Dryer","Cab Door","Red Strobe","Reverser","Shutters","HEP Mode (900 rpm)","Standby Mode","Manual Notching","Heavy Load","Train Brake","Flange Squeal"],
  "functionNotes": {"F5":"Dual roof amber Stratolite strobes.","F6":"Front pilot ditch lights.","F8":"Prime mover startup/shutdown.","F9":"Drive Hold.","F26":"HEP Mode: locks 900 rpm engine speed.","F27":"Standby Mode: unlocks 8-notch throttle."},
  "choice": [
    {"cv":"CV163","title":"Passenger Horn Pack 1 (S0530)","rows":[["0","Nathan AirChime K5LA (Default)","Recommended — standard Amtrak F40PH horn"],["3","Nathan AirChime P5a (Old Cast)","Alternate early Amtrak horn"],["4","Leslie S-3L","Alternate 3-chime horn"]]},
    {"cv":"CV164","title":"EMD 2nd Gen Bell Pack 1 (S0530)","rows":[["0","EMD Steel Bell #1 (Default)","Recommended — standard Amtrak F40PH bell"],["3","Graham-White E-Bell","Late/rebuilt commuter F40PH e-bell"]]},
    {"cv":"CV165","title":"Brake Squeal Pack 1 (S0530)","rows":[["0","Composite Brake Shoe (Default)","Recommended — Amtrak passenger brakes"],["1","Cast Iron Brake Shoe #1","Heavier freight-style squeal"]]},
    {"cv":"CV166","title":"EMD 2nd Gen Air Dryer Pack 5 (S0530)","rows":[["0","Graham-White 994-500 (Default)","Recommended — standard F40PH air dryer"],["1","Salem Air Dryer #1","Alternate dryer cycle"]]},
    {"cv":"F26 / F27","title":"HEP Mode vs. Standby Mode (S0530 Logic)","rows":[["F26","HEP Mode (900 rpm lock)","Locks prime mover at constant 900 rpm for 480V HEP"],["F27","Standby Mode (Normal Notching)","Releases 900 rpm lock for 8-notch throttle"]]}
  ],
  "lights": [["Headlight / Rear","F0 (Fwd / Rev)","Directional LEDs on Kato board; F12 Rule 17 dim"],["Roof Strobes / Ditch Lights","F5 / F6","Dual roof amber Stratolite strobes (F5); front pilot ditch lights (F6)"]],
  "bench": [["HEP vs. Standby","Test F26 (HEP 900 rpm lock) and F27 (Standby normal notching)."],["MU speed match","Calibrate CV5 on STT to match #350 (~85 scale mph at SS126)."]]
});
addTrain(40, {
  "title": "Amtrak #466B — EMD E8B cabless passenger booster (Phase I)",
  "intro": [
    "Built by Electro-Motive Division between 1949 and 1953 (one of only 46 E8B cabless booster units produced) for predecessor railroads and acquired by Amtrak in May 1971, #466B was repainted into Amtrak Phase I livery to add 2,250 hp and extra steam-heating capacity to long-distance trains.",
    "Equipped with twin 1,125 hp EMD 12-567B V12 prime movers and twin Vapor-Clarkson steam generators on six-axle A1A-A1A Blomberg trucks, E8B boosters ran sandwiched behind lead E8A or E9A cab units on transcontinental and overnight trains until retired in the late 1970s."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1953)"],["Model / production","EMD E8B cabless booster (only 46 B-units built vs. 450 E8As)"],["Power / gauge","Diesel-electric with twin steam generators; 4 ft 8½ in standard gauge"],["Wheel arrangement","A1A-A1A (two 3-axle Blomberg swing-hanger trucks; outer axles powered, center idler)"]],
    "Engine & electrical": [["Prime movers","Two EMD 12-567B Roots-blown two-stroke V12s (2,250 hp total @ 800 rpm)"],["Generators / motors","Two EMD D15 DC generators; 4 × EMD D27B / D37 DC traction motors"],["Gearing & max speed","57:20 (85 mph) or 55:22 (98 mph) passenger gearing"]],
    "Dimensions & capacity": [["Length / height / width","70 ft 0 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","36 in wheels; 14 ft 1 in truck wheelbase; 43 ft 0 in truck centers"],["Weight / fuel / water","310,000 lb working order; 1,200 US gal fuel; 1,350 US gal steam-generator water"]],
    "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 27,000–31,000 lbf continuous"],["Braking & train heat","Westinghouse 24RL air brake; hostler controls at B-end; twin Vapor-Clarkson steam generators"]],
    "Ownership, numbering & career": [["1949–1971","Operated by predecessor passenger railroads in A-B-A streamlined sets"],["May 1971 – Late 1970s","Conveyed to Amtrak; repainted Phase I as #466B and retired as F40PHs took over"]]
  },
  "refs": [["TCS K0D8-D Product & Manual","https://tcsdcc.com"],["The Diesel Shop — Amtrak E-Unit Roster","https://thedieselshop.us"]],
  "decoderRefs": [["TCS Comprehensive Programming Guide","https://tcsdcc.com"],["TCS K0D8-D Literature","https://tcsdcc.com"]],
  "owned": [["Scale / Maker","N (1:160) · Kato #176-281"],["Model","EMD E8B Cabless Booster (Amtrak Phase I)"],["Decoder","TCS K0D8-D (8-function non-sound motor/lighting drop-in)"],["DCC Address","466 (Long Address · CV17=193, CV18=210)"]],
  "speeds": [["Design maximum","85–98 mph passenger gearing."],["Recommended model top","80 scale mph (speed-matched to lead E8A #322)."],["Mainline cruise","60–75 scale mph clear track; 45–55 mph on curves and grades."],["Hostler / yard","5–10 scale mph hostler move; 2–5 mph coupling."]],
  "service": [["1971–1973 (Rainbow Era)","Mid-consist booster behind #322 E8A on mixed-heritage baggage, coaches, diners & sleepers"],["1973–1978 (Amtrak Ph. I)","Broadway Limited, National Limited, Floridian, and long-distance Phase I Heritage consists"],["Layout role","Dedicated mid-consist MU booster paired with #322 E8A (index 37)"]],
  "ops": [["Cabless booster role","Always coupled behind a lead A-unit (#322); no road horn, bell, or mainline headlight active in MU service."],["MU speed matching","Match CV2, CV5, and CV6 against #322 E8A so neither unit pushes or drags on curves."]],
  "equipment": [["Prime mover","Twin EMD 12-567B V12s (non-sound model; relies on lead #322 Tsunami2 audio)."],["Train heat","Twin Vapor-Clarkson steam generators providing extra steam capacity for 12–16 car trains."]],
  "rec": [["Address","CV17 / 18 / 29","466 · Long address (CV17=193, CV18=210)","Active 4-digit address (or consist address with #322)"],["Back-EMF","CV61 = 1","TCS Auto-Adjusting BEMF Enabled","Disable or soften BEMF if fighting lead #322 in MU"],["Speed match","CV2 / CV5 / CV6","Match to #322 (~80 mph at SS126)","Lower CV5 from 255 (126.4 mph) to match #322"]],
  "forms": [
    {"label":"1970s Amtrak Phase I A-B Long-Distance Consist — coupled with #322","direction":"left","units":[["#322","Lead E8A · Ph. I","lead",37],["#466B","E8B Booster · Ph. I","box",40],["Baggage","Phase I Heritage","box",null],["Coach","Phase I Heritage","box",null],["Diner","Phase I Heritage","box",null],["Sleeper","10-6 Phase I","box",null],["Dome","Vista-Dome","dome",null]],"groups":[[2,"A-B E8 Power (#322 + #466B)"],[5,"1970s Heritage passenger block"]],"note":"Dedicated booster role directly behind #322 E8A (index 37)."}
  ],
  "design": "85–98 mph", "top": "80 mph", "cruise": "60–75 mph",
  "anchors": [[15,15.4,17.0],[32,39.7,41.6],[63,83.2,86.1],[94,117.6,120.7],[126,126.4,132.4]],
  "anchorNote": "Recorded STT snapshot (SS126 = 126.4 fwd / 132.4 rev mph); lower CV5 so SS126 matches ~80 scale mph with #322.",
  "calibrationNote": "Speed-match #466B (126.4 mph) and #322 (140.0 mph) around 80 scale mph max.",
  "photoCaption": "Prototype reference — Amtrak EMD E8B #466B",
  "decoderNote": "TCS K0D8-D non-sound drop-in motor & lighting decoder for Kato N-scale E8B.",
  "saved": [["F0","Light"],["F1","Output 1"],["F2","Output 2"],["F3","Output 3"],["F4","Dimmer"],["F5","Output 5"],["F6","Output 6"],["F7","Motor Control"]],
  "fnFactory": ["Headlight (Hostler)","Green Wire (F1)","Purple Wire (F2)","Brown Wire (F3)","Dimmer (F4)","Pink Wire (F5)","Teal Wire (F6)","BEMF / Speed Step Toggle"],
  "functionNotes": {"F0":"Hostler/backup light (keep off in mid-consist MU service).","F4":"Lighting dimmer.","F7":"Toggles TCS Back-EMF / switching mode."},
  "choice": [
    {"cv":"CV61","title":"TCS Back-EMF & Deceleration Control (K0D8-D)","rows":[["1","BEMF Enabled (Default)","Smooth solo running; test in MU with #322"],["0","BEMF Disabled","Recommended if BEMF fights lead Tsunami2 unit in consist"]]},
    {"cv":"CV49 / CV50","title":"TCS Lighting Effects (K0D8-D)","rows":[["0","Constant Bright Light","Standard hostler lamp"],["8","Dimmable Headlight","Dims when F4 is active"]]},
    {"cv":"CV19","title":"Advanced Consist Address (MU with #322)","rows":[["0","Disabled (Default)","Uses Long Address 466"],["1–127","Consist Address","Set same 2-digit consist ID on #322 & #466B (+128 if reversed)"]]}
  ],
  "cv": [["1","Short address","3","Backup short address"],["2","Start voltage","2–4","Match creep speed with #322"],["3 / 4","Accel / Decel momentum","15 / 12","Match momentum curves with #322"],["5 / 6","Vmax / Vmid","155 / 80","Lower CV5 from 255 so SS126 drops from 126.4 to ~80 scale mph"],["17 / 18","Long address (466)","193 / 210","Active 4-digit address (466)"],["29","Configuration","34 or 38","Long address + 28/128 speed steps"],["61","TCS BEMF control","1","1 = BEMF on; 0 = off for MU consist matching"]],
  "volume": [],
  "lights": [["Hostler Lamp","F0 · CV49","Cabless booster hostler light (off during mainline MU operation)"]],
  "bench": [["Speed calibration","Lower CV5 so SS126 drops from 126.4/132.4 mph to ~80 scale mph."],["MU test with #322","Couple #466B behind #322 and verify smooth slack-free starts and stops."]]
});
Object.assign(window.b2Profile["39"], {
  address: 370, long: true, addressText: "370 (Long address · CV17=193, CV18=114, CV29=34/38)",
  runs: [
    { era: "1980s–1990s · Amtrak Phase III Corridor Service", summary: "Solo F40PH #370 pulling 3–5 Phase III Amfleet I coaches and cafe/dinette cars on Northeast, Midwest, and California regional corridors." },
    { era: "1980s–1990s · Transcontinental Superliner Service", summary: "Paired with #350 (index 38) leading Heritage baggage, Transition Dorm, and bi-level Phase III Superliner sleepers, diner, Sightseer Lounge, and coaches." }
  ]
});
Object.assign(window.b2Profile["40"], {
  address: 466, long: true, addressText: "466 (Long address · CV17=193, CV18=210, CV29=34/38)",
  runs: [
    { era: "1971–1973 · Amtrak Rainbow Era", summary: "Mid-consist booster coupled behind lead E8A #322 (index 37), adding 2,250 hp and twin steam generators for mixed PRR, PC, ATSF, UP, and SCL Heritage cars." },
    { era: "1973–1978 · Amtrak Phase I Long-Distance", summary: "A-B E8 set (#322 + #466B) hauling uniform Phase I Heritage baggage, Slumbercoaches, coaches, diners, and 10-6 sleepers before F40PH conversion." }
  ]
});
const _origAddTrain = window.addTrain;
window.addTrain = function(k, cfg) {
  if (cfg.eraRuns && window.operatingExamples) window.operatingExamples[Number(k)] = cfg.eraRuns;
  if (_origAddTrain) _origAddTrain(k, cfg);
};
Object.assign(window.operatingExamples, {
  38: [
    { role: "1979–1990s · Phase III Amfleet Regional Corridor", identity: "Amtrak #350 (early Phase III, dual roof strobes, no ditch lights) solo on Northeast, Midwest & California corridors.", cars: "3–6 Phase III Amfleet I coaches and Amcafe/dinette cars; occasional Heritage baggage car on longer corridor runs.", prototype: "480V HEP locked at 900 rpm; quick station accelerations on high-density corridors.", model: "Solo #350 with F26 HEP mode active; 3–4 Amfleet cars fit compact N-scale sidings.", evidence: ["https://thedieselshop.us"] },
    { role: "1980s–1990s · Long-Distance Superliner Service", identity: "Amtrak #350 paired MU with #370 (index 39) on western transcontinental routes.", cars: "Heritage baggage car, Superliner Transition Dorm, bi-level sleepers, diner, Sightseer Lounge, and coaches.", prototype: "6,000 hp combined F40PH lashup handling mountain grades and full hotel HEP load.", model: "Pair #350 + #370 (speed-matched around 85 scale mph max) ahead of 5–8 Superliner cars.", evidence: ["https://wikipedia.org"] }
  ],
  37: [
    { role: "1971–1973 · Amtrak Rainbow Era Long-Distance", identity: "Amtrak #322 (ex-PRR #5716A / PC #4316) leading mixed-predecessor passenger equipment.", cars: "Mixed PRR, Penn Central, ATSF, UP, and SCL Heritage baggage, Budd coaches, Slumbercoaches, diners, 10-6 sleepers & Vista-Domes.", prototype: "Twin 12-567B engines + twin Vapor-Clarkson steam generators heating 12–16 pre-HEP cars.", model: "Pair #322 with #466B E8B booster (index 40) and F20 steam generator sound active.", evidence: ["https://thedieselshop.us"] },
    { role: "1973–1979 · Amtrak Phase I Heritage Express", identity: "Amtrak #322 in Phase I red-white-blue stripes on Broadway Limited, National Limited & Floridian.", cars: "Uniform Phase I Heritage baggage, 48/56-seat coaches, grill/diners, and 10-6 sleepers.", prototype: "Steady 60–75 mph mainline running prior to F40PH/Amfleet replacement.", model: "A-B set (#322 + #466B) calibrated to ~80 scale mph top speed.", evidence: ["https://thedieselshop.us"] }
  ],
  39: [
    { role: "1980s–1990s · Late Phase III Corridor & Long-Distance", identity: "Amtrak #370 (late Phase III with front pilot ditch lights & Q-fans).", cars: "Solo on 3–6 Phase III Amfleet I/II cars, or paired with #350 on Phase III Superliner & Horizon consists.", prototype: "Ditch lights + roof strobes active on grade-crossing corridors; 900 rpm constant HEP.", model: "Use F5 roof strobes + F6 ditch lights; MU with #350 for full Superliner trains.", evidence: ["https://thedieselshop.us"] }
  ],
  40: [
    { role: "1971–1978 · Mid-Consist Steam-Heat & Horsepower Booster", identity: "Amtrak #466B cabless E8B booster in Phase I livery.", cars: "Coupled directly behind lead E8A #322 ahead of Rainbow Era or Phase I Heritage coaches, diners, domes & sleepers.", prototype: "Adds 2,250 hp and twin steam generators for heavy winter consists; hostler controls only.", model: "Dedicated MU booster behind #322 (keep hostler light F0 off in mainline service).", evidence: ["https://thedieselshop.us"] }
  ]
});
addTrain(41, {
  "addr": 508, "decType": "esu5",
  "title": "Amtrak #508 — EMD SDP40F six-axle passenger cowl unit (Phase I)",
  "intro": [
    "Built by Electro-Motive Division in June 1973 (serial 72652-9, order 72652, road numbers 500–539) as part of Amtrak's 150-unit SDP40F order, #508 was among the very first diesel locomotives built brand-new specifically for Amtrak.",
    "Constructed on an elongated SD40-2 chassis with a full-width cowl carbody inspired by Santa Fe's FP45, #508 housed a 3,000 hp 16-645E3 prime mover alongside twin Vapor-Clarkson steam generators and 3,500 gallons of boiler water to heat legacy Heritage passenger cars. Following high-speed curve derailments in 1976–1977, Amtrak restricted the class to 40–60 mph on curves and retired them from passenger service by 1981, trading many to Santa Fe for rebuild into SDF40-2 freight locomotives."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois; serial 72652-9 (June 1973)"],["Model / variant","EMD SDP40F Phase I Type I (150 built total, #500–649)"],["Power / gauge","Diesel-electric with twin steam generators; 4 ft 8½ in standard gauge"],["Wheel arrangement","C-C (two 3-axle HT-C bolster trucks, all six axles powered)"]],
    "Engine & electrical": [["Prime mover","EMD 16-645E3 two-stroke turbocharged V16 (3,000 hp @ 900 rpm)"],["Generator / motors","EMD AR10/D14 alternator; 6 × EMD D77 DC traction motors"],["Gearing & max speed","57:20 (94–100 mph passenger gearing; restricted to 40–60 mph on curves after 1976)"]],
    "Dimensions & capacity": [["Length / height / width","72 ft 4 in over couplers; 15 ft 7¼ in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 13 ft 7 in truck wheelbase; 46 ft 0 in truck centers"],["Weight / fuel / water","396,000 lb working order; 2,500 US gal fuel; 3,500 US gal steam-generator water"]],
    "Performance & braking": [["Tractive effort","82,100 lbf starting (25% adhesion); 72,000 lbf continuous"],["Braking & warning","WABCO 26L air brakes; dynamic brakes; Pyle-National Gyralight + roof strobe"]],
    "Ownership, numbering & career": [["June 1973","Delivered new to Amtrak as #508 in Phase I livery"],["1973–1977","Flagship power on Coast Starlight, Broadway Limited, and San Francisco Zephyr"],["1977–1981","Curve speed restrictions imposed; retired and traded to ATSF (rebuilt as SDF40-2)"]]
  },
  "refs": [["ESU Bulletin S0765 — EMD 16-645E3","https://esu.eu"],["The Diesel Shop — Amtrak SDP40F Roster","https://thedieselshop.us"]],
  "decoderRefs": [["ESU LokSound 5 Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato #176-9206LS"],["Model","EMD SDP40F (Amtrak Phase I, Type I body)"],["Decoder","ESU #58741 LokSound 5 Micro DCC · Sound Project S0765"],["DCC Address","508 (Long Address · CV17=193, CV18=252)"]],
  "speeds": [["Design maximum","94–100 mph (57:20 gearing; restricted to 40–60 mph on curves after 1976)."],["Recommended model top","80 scale mph on clear mainline track."],["Mainline cruise","55–70 scale mph clear track; 40–50 mph on curves and grades."],["Station / terminal","10–15 scale mph platform approach; 2–5 mph coupling."]],
  "service": [["1973–1977 (Flagship Era)","Paired SDP40Fs on Coast Starlight, Broadway Limited, San Francisco Zephyr & Southwest Limited"],["Car types pulled","Phase I/II Heritage baggage, Budd coaches, hi-level El Capitan coaches, dome lounges, diners & 10-6 sleepers"],["Layout role","Lead or paired heavy long-distance passenger power for 1973–1977 Heritage trains"]],
  "eraRuns": [
    { "role": "1973–1977 · Amtrak Flagship Long-Distance Service", "identity": "Amtrak #508 (new Phase I cowl unit) in paired 6,000 hp lashups on western & eastern premier trains.", "cars": "Phase I/II Heritage baggage, Budd coaches, ex-ATSF Hi-Level coaches, Vista-Domes, diners & 10-6 sleepers.", "prototype": "Twin steam generators heating 12–18 car trains; normal 8-notch throttle (non-HEP).", "model": "Lead long-distance Heritage consist; slow to 40–50 scale mph through tight curves.", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["Steam-heated era","SDP40Fs used dual steam generators (no HEP); prime mover notches normally with throttle rather than locking at 900 rpm."],["Gyralight & warning","Use F0 for directional headlight and F5/F6 for upper Gyralight / roof beacon effects."]],
  "equipment": [["Prime mover","EMD 16-645E3 turbocharged V16 (ESU Sound Project S0765)."],["Horn & bell","Leslie SL4T / S-4T 4-chime horn (CV163); EMD steel bell (CV164=0)."],["Brakes & air","Composite brake shoe squeal (CV165=0); standard EMD air dryer (CV166=0)."]],
  "rec": [["Horn / Bell","CV163 / CV164=0","Leslie SL4T 4-Chime / EMD Bell","Prototype Amtrak SDP40F roof horn & bell (CV31=16, CV32=0)"],["Prime mover","F8 / F9","EMD 16-645E3 Turbo V16","Normal 8-notch throttle response (non-HEP steam-heated unit)"]],
  "forms": [
    {"label":"1974–1977 Amtrak Coast Starlight / Western Long-Distance — paired SDP40Fs","direction":"left","units":[["#508","Lead SDP40F · Ph. I","lead",41],["SDP40F","Trailing Unit · Ph. I","lead",null],["Baggage","Heritage · Ph. I","box",null],["Coach","Hi-Level / Heritage","box",null],["Dome","Vista-Dome Lounge","dome",null],["Diner","Heritage Diner","box",null],["Sleeper","10-6 Heritage","box",null]],"groups":[[2,"Paired 6,000 hp SDP40F power"],[5,"Mid-1970s Heritage passenger block"]],"note":"Representative 1973–1977 transcontinental consist prior to Superliner delivery."}
  ],
  "design": "94–100 mph", "top": "80 mph", "cruise": "55–70 mph",
  "anchors": [[15,16.5,16.0],[32,41.0,40.2],[63,88.5,87.0],[94,132.0,130.5],[126,154.0,151.8]],
  "anchorNote": "Verify STT anchors on bench; tune CV5 so SS126 stays near 80 scale mph.",
  "calibrationNote": "Calibrate CV5 to ~80 scale mph at SS126 for smooth long-distance Heritage running.",
  "photoCaption": "Prototype reference — Amtrak EMD SDP40F #508",
  "decoderNote": "ESU #58741 LokSound 5 Micro DCC · Sound Project S0765 (EMD 16-645E3).",
  "saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Gyralight"],["F6","AUX2"],["F7","Xing"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
  "fnFactory": ["Directional Headlight","Bell","Horn (Leslie SL4T)","Coupler","Dynamic Brake","AUX1 (Gyralight)","AUX2","Grade Crossing","Startup/Shutdown","Drive Hold","Independent Brake","Radiator Fans","Dimmer / Fader"],
  "functionNotes": {"F0":"Directional LED headlight.","F5":"Upper nose Pyle-National Gyralight / beacon.","F8":"EMD 16-645E3 prime mover startup/shutdown.","F9":"Drive Hold."},
  "choice": [
    {"cv":"CV163","title":"Air Horn Selection (S0765)","rows":[["0","Leslie SL4T / S-4T (Default)","Recommended — prototype Amtrak SDP40F 4-chime horn"],["1","Nathan P5a (Old Cast)","Alternate 5-chime Amtrak passenger horn"],["2","Nathan K5LA","Late-era replacement horn"]]},
    {"cv":"CV164","title":"Bell Selection (S0765)","rows":[["0","EMD Steel Bell (Default)","Recommended — standard Amtrak SDP40F bell"],["1","EMD Bronze Bell","Alternate early EMD bell"]]},
    {"cv":"CV165","title":"Brake Squeal Selection (S0765)","rows":[["0","Composite Brake Shoe (Default)","Recommended — passenger brake shoe squeal"],["1","Cast Iron Brake Shoe","Alternate heavier freight squeal"]]}
  ],
  "lights": [["Headlight / Rear","F0 (Fwd / Rev)","Directional LEDs on Kato board; F12 Rule 17 dim"],["Gyralight","F5 (AUX1)","Upper nose warning Gyralight"]],
  "bench": [["Curve speed check","Test 6-axle HT-C trucks through sharpest layout curves at 40–50 scale mph."],["Top speed trim","Tune CV5 on STT so SS126 matches ~80 scale mph."]]
});
addTrain(42, {
  "addr": 566, "decType": "p4",
  "title": "Amtrak #566 — EMD SW7 terminal & coach yard switcher (Phase I)",
  "intro": [
    "Built by Electro-Motive Division between October 1949 and January 1951 (489 built total), the 1,200 hp SW7 succeeded the NW2 with a taller hood, larger radiator grille, and improved cab visibility for heavy terminal switching.",
    "Acquired secondhand by Amtrak in the early 1970s from predecessor railroads (such as New York Central / Penn Central and Northern Pacific / Burlington Northern) to switch passenger cars at major union stations and coach yards, #566 wore Amtrak Phase I stripes while assembling consists, turning equipment on wyes, and moving bad-order cars."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1951; 489 built)"],["Model / variant","EMD SW7 (Phase I; 1,200 hp end-cab yard switcher)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle AAR Type A switcher trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 12-567A Roots-blown two-stroke V12 (1,200 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D15 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 (65 mph yard/transfer gearing)"]],
    "Dimensions & capacity": [["Length / height / width","44 ft 5 in over couplers; 14 ft 6½ in height; 10 ft 0 in width"],["Wheels / wheelbase","40 in wheels; 8 ft 0 in AAR truck wheelbase; 22 ft 0 in truck centers"],["Weight / fuel","248,000 lb working order; 600 US gal fuel tank"]],
    "Performance & braking": [["Tractive effort","62,000 lbf starting (25% adhesion); 36,000 lbf continuous"],["Braking & warning","Westinghouse 6-BL / 14-EL switcher air brakes; roof bell and single-chime/3-chime air horn"]],
    "Ownership, numbering & career": [["1949–1971","Built for predecessor railroads for heavy terminal & industrial switching"],["1970s–1980s","Acquired by Amtrak for coach-yard switching at Chicago, Washington, New York & Los Angeles"]]
  },
  "refs": [["Broadway Limited Paragon 4 Diesel Manual","https://broadway-limited.com"],["The Diesel Shop — Amtrak Switcher Roster","https://thedieselshop.us"]],
  "decoderRefs": [["BLI Paragon 4 Diesel Technical Reference","https://broadway-limited.com"]],
  "owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #8322"],["Model","EMD SW7 (Amtrak Phase I)"],["Decoder","BLI Paragon 4 Rolling Thunder DCC/Sound"],["DCC Address","566 (Long Address · CV17=194, CV18=54)"]],
  "speeds": [["Design maximum","65 mph (62:15 switcher gearing)."],["Recommended model top","40 scale mph (yard & transfer service)."],["Yard / coach switching","5–15 scale mph pulling cuts of passenger cars; 2–4 mph coupling."]],
  "service": [["1970s–1980s (Coach Yard)","Assembling & breaking up Heritage, Amfleet & Superliner consists at union terminals"],["Transfer & shop moves","Moving baggage cars, mail/express boxcars, diners & sleepers to commissary and wash tracks"],["Layout role","Dedicated terminal & passenger coach-yard switcher"]],
  "eraRuns": [
    { "role": "1970s–1980s · Union Terminal & Coach Yard Switching", "identity": "Amtrak #566 (Phase I SW7) working station platforms, wyes, and commissary tracks.", "cars": "1–6 car cuts of Heritage baggage cars, Budd coaches, Amfleet cars, diners, sleepers & mail/express boxcars.", "prototype": "High-adhesion low-speed yard work; frequent reversing and air-hose coupling.", "model": "Use F7 half-speed switching mode for 2–4 mph passenger-car coupling.", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["Smooth yard switching","Engage F7 half-speed switching mode for fine throttle control when coupling to passenger cars."],["Bi-directional lighting","F0 automatically illuminates front or rear switcher headlight based on direction."]],
  "equipment": [["Prime mover","EMD 12-567A non-turbo V12 (Paragon 4 EMD 567 switcher sound profile)."],["Horn & bell","Single-chime Wabco E2 or Leslie 3-chime yard horn (CV163); roof-mounted EMD bell (CV164)."]],
  "rec": [["Address","CV17 / 18 / 29","566 · Long address (CV17=194, CV18=54)","Active 4-digit address"],["Yard speed","CV5 / F7","Cap top speed ~40 scale mph","Use F7 switching mode for 2–4 mph coupling"]],
  "forms": [
    {"label":"1970s–80s Amtrak Coach Yard & Terminal Switching Move","direction":"left","units":[["#566","SW7 Switcher · Ph. I","lead",42],["Baggage","Heritage · Ph. I","box",null],["Coach","Amfleet / Heritage","box",null],["Sleeper","10-6 Heritage","box",null]],"groups":[[1,"Terminal switcher"],[3,"Passenger car cut to station/commissary"]],"note":"Ideal for terminal switching, wye turns, and building consists on your layout."}
  ],
  "design": "65 mph (62:15)", "top": "40 mph", "cruise": "10–25 mph",
  "anchors": [[15,6.5,6.4],[32,15.0,14.8],[63,31.2,30.9],[94,47.5,47.0],[126,62.0,61.5]],
  "anchorNote": "Verify STT speed curve on bench; tune CV5 so SS126 stays near 40 scale mph for yard control.",
  "calibrationNote": "Low start voltage (CV2) and capped Vmax (CV5) give crisp N-scale switching performance.",
  "photoCaption": "Prototype reference — Amtrak EMD SW7 #566",
  "decoderNote": "Broadway Limited Paragon 4 DCC/Sound factory-installed in N-scale SW7.",
  "saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Air Release"],["F5","Marker/Cab"],["F6","Mars/Beacon"],["F7","Switching Mode"],["F8","Mute/Startup"],["F9","Grade Crossing"],["F10","Brake Squeal"]],
  "fnFactory": ["Directional Headlights","Bell","Horn","Coupler Clank","Air Release / Spitter","Cab / Numberboard Light","Beacon / Strobe","Half-Speed Switching","Startup / Mute","Grade Crossing Horn","Brake Squeal"],
  "functionNotes": {"F0":"Directional front/rear switcher headlights.","F3":"Coupler crash/uncouple sound.","F7":"Half-speed switching mode for smooth 2–4 mph coupling.","F8":"Prime mover startup/shutdown & mute."},
  "choice": [
    {"cv":"CV163","title":"Paragon 4 Horn Selection (SW7)","rows":[["0","Wabco E2 Single-Chime (Default)","Recommended — classic EMD yard switcher horn"],["1","Leslie S-3L 3-Chime","Alternate road/transfer switcher horn"],["2","Nathan M3 3-Chime","Alternate 3-chime horn"]]},
    {"cv":"CV164","title":"Paragon 4 Bell Selection (SW7)","rows":[["0","EMD Steel Bell (Default)","Recommended — standard roof-mounted switcher bell"],["1","EMD Bronze Bell","Alternate early 567 bell"]]},
    {"cv":"CV133","title":"Paragon 4 Master Volume","rows":[["128","Factory Default","Recommended range 90–130 for N-scale SW7 hood speaker"]]}
  ],
  "cv": [["1","Short address","3","Backup short address"],["2","Start voltage","2–5","Smooth creep at Speed Step 1"],["3 / 4","Accel / Decel momentum","8 / 8","Crisp switcher response"],["5 / 6","Vmax / Vmid","140 / 70","Cap SS126 near ~40 scale mph"],["17 / 18","Long address (566)","194 / 54","Active 4-digit address (566)"],["29","Configuration","34 or 38","Long addr + 28/128 steps"],["133","Master volume","110","Paragon 4 master sound level"]],
  "volume": [["134","Prime mover (12-567A)","128"],["135","Horn","140"],["136","Bell","100"],["137","Coupler","120"],["140","Brake squeal","95"]],
  "lights": [["Front / Rear Headlights","F0 (Fwd / Rev)","Directional switcher headlights on hood and cab end"]],
  "bench": [["Slow-speed creep","Verify Speed Step 1–5 crawl through yard turnouts."],["Top speed trim","Tune CV5 so SS126 tops out around 40 scale mph."]]
});
addTrain(43, {
  "addr": 8183, "decType": "esu5",
  "title": "Amtrak #8183 — Budd RDC-1 stainless-steel self-propelled railcar (Phase I)",
  "intro": [
    "Built by the Budd Company in Philadelphia in the 1950s (part of 398 total RDCs constructed between 1949 and 1962) and acquired by Amtrak from Penn Central / New Haven in 1971, #8183 was a self-propelled stainless-steel passenger coach seating 89–90 passengers with operating cabs at both ends.",
    "Powered by twin underfloor 275 hp Detroit Diesel 6-110 inline-six engines driving hydraulic torque converters with distinctive roof-mounted cooling blisters, Amtrak RDC-1 cars operated solo or in 2–4 car multiple-unit shuttles on the New Haven–Springfield inland route, Boston–Worcester, and regional feeder corridors into the early 1980s."
  ],
  "specs": {
    "Identity & production": [["Builder","The Budd Company, Red Lion Plant, Philadelphia, PA (1950s)"],["Model / variant","Budd RDC-1 (all-coach, double-ended self-propelled rail diesel car)"],["Power / gauge","Twin diesel-hydraulic underfloor powerplants; 4 ft 8½ in standard gauge"],["Wheel arrangement","1A-A1 (two 2-axle Budd trucks, inner axle of each truck powered)"]],
    "Engine & electrical": [["Prime movers","Two Detroit Diesel 6-110 two-stroke inline-6 diesels (550 hp total @ 1,800 rpm)"],["Transmission","Allison / Twin Disc hydraulic torque converters with direct-drive lockup"],["Gearing & max speed","2.53:1 axle ratio (85 mph maximum service speed)"]],
    "Dimensions & capacity": [["Length / height / width","85 ft 0 in over couplers; 14 ft 7 in height to roof blister; 10 ft 0 in width"],["Seating & weight","89–90 walkover coach seats; ~118,000 lb (59 short tons) working order"],["Fuel capacity","250 US gal underfloor diesel fuel tank"]],
    "Performance & braking": [["Acceleration & braking","Rapid commuter acceleration; Budd disc brakes with Rolokron anti-wheel-slip"],["Warning equipment","Dual roof-end air horns (Leslie A-125/A-200) and mechanical/electronic bell"]],
    "Ownership, numbering & career": [["1950s–1971","Built for New Haven / NYNH&H; conveyed to Penn Central (1969) and Amtrak (1971)"],["1971–1981","Amtrak #8183 (renumbered into #10–40 series later): New Haven–Springfield & Northeast shuttles"]]
  },
  "refs": [["ESU Bulletin S0584 — Budd RDC Twin Detroit 6-110","https://esu.eu"],["Wikipedia — Budd Rail Diesel Car","https://wikipedia.org"]],
  "decoderRefs": [["ESU LokSound 5 Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato #176-6004 (or Kato RDC-1 custom DCC)"],["Model","Budd RDC-1 (Amtrak Phase I stainless steel)"],["Decoder","ESU LokSound 5 Micro/Nano DCC · Sound Project S0584 (Budd RDC)"],["DCC Address","8183 (Long Address · CV17=223, CV18=247)"]],
  "speeds": [["Design maximum","85 mph (service speed limit)."],["Recommended model top","75 scale mph on branch/corridor passenger runs."],["Mainline cruise","50–70 scale mph clear track; 35–45 mph on curves."],["Station stop","10–15 scale mph platform approach; smooth disc-brake stop."]],
  "service": [["1971–1981 (New England)","New Haven–Hartford–Springfield inland shuttle, Boston–Springfield, and Shore Line feeder service"],["Consist flexibility","Operated as a single self-propelled car or coupled in 2–4 car MU RDC sets (no locomotive required)"],["Layout role","Solo branchline/commuter shuttle or paired with other RDC units"]],
  "eraRuns": [
    { "role": "1971–1981 · New Haven–Springfield & Northeast Corridor Feeder", "identity": "Amtrak #8183 (Budd RDC-1 stainless steel with Phase I window band).", "cars": "Self-propelled single-car coach (89 seats) or coupled in 2–4 car MU RDC-1/RDC-2/RDC-3 shuttles.", "prototype": "Double-ended operation at stub terminals; rapid hydraulic torque-converter acceleration.", "model": "Solo branch/commuter shuttle; F0 swaps directional headlights and red tail markers.", "evidence": ["https://wikipedia.org"] }
  ],
  "ops": [["Double-ended shuttle","Reverses direction at stub-end terminals without turning; F0 swaps directional headlights and red marker lights automatically."],["Torque converter sound","ESU S0584 simulates Detroit 6-110 engine revving into hydraulic torque converter lockup at ~35–40 scale mph."]],
  "equipment": [["Prime mover","Twin Detroit Diesel 6-110 inline-6 diesels (ESU Sound Project S0584)."],["Horn & bell","Leslie A-200 / A-125 single-chime roof air horn (CV163=0); RDC bell (CV164=0)."]],
  "rec": [["Address","CV17 / 18 / 29","8183 · Long address (CV17=223, CV18=247)","Active 4-digit address (8183)"],["Horn / Bell","CV163=0 / CV164=0","Leslie A-200 / RDC Bell","Prototype Budd RDC roof horn & bell (CV31=16, CV32=0)"]],
  "forms": [
    {"label":"1971–1981 Amtrak New Haven–Springfield Shuttle — solo Budd RDC-1","direction":"left","units":[["#8183","Budd RDC-1 · Ph. I","lead",43]],"groups":[[1,"Self-propelled single-car shuttle"]],"note":"Ideal solo commuter/branchline shuttle for tight curves and stub-end station tracks."}
  ],
  "design": "85 mph", "top": "75 mph", "cruise": "50–70 mph",
  "anchors": [[15,14.0,13.8],[32,33.5,33.0],[63,68.0,67.5],[94,98.0,97.2],[126,118.0,117.0]],
  "anchorNote": "Verify STT anchors on bench; tune CV5 so SS126 stays near 75 scale mph.",
  "calibrationNote": "Smooth acceleration/deceleration momentum (CV3=14, CV4=12) highlights the hydraulic torque converter transition.",
  "photoCaption": "Prototype reference — Amtrak Budd RDC-1 #8183",
  "decoderNote": "ESU LokSound 5 Micro/Nano DCC · Sound Project S0584 (Budd RDC Twin Detroit 6-110).",
  "saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Interior Light"],["F6","Mars/Marker"],["F7","Xing"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
  "fnFactory": ["Directional Headlights & Markers","Bell","Horn (Leslie A-200)","Coupler","Torque Converter Coast","AUX1 (Interior Lights)","AUX2 (Markers)","Grade Crossing","Twin 6-110 Startup","Drive Hold","Disc Brake","Radiator Fans","Dimmer / Fader"],
  "functionNotes": {"F0":"Swaps white headlight and red tail markers by direction.","F5":"Passenger cabin interior lighting.","F8":"Twin Detroit 6-110 engine startup/shutdown."},
  "choice": [
    {"cv":"CV163","title":"Air Horn Selection (S0584 Budd RDC)","rows":[["0","Leslie A-200 Single-Chime (Default)","Recommended — classic New Haven / Penn Central / Amtrak RDC horn"],["1","Leslie A-125 Single-Chime","Alternate crisp single-chime RDC horn"],["2","Nathan M3RT1 3-Chime","Alternate multi-chime commuter horn"]]},
    {"cv":"CV164","title":"Bell Selection (S0584 Budd RDC)","rows":[["0","RDC Mechanical Bell (Default)","Recommended — standard underfloor/roof RDC bell"],["1","Electronic Gong Bell","Alternate late commuter bell"]]}
  ],
  "lights": [["Headlights & Red Markers","F0 (Fwd / Rev)","Directional end headlights with opposite-end red marker lights"],["Cabin Interior","F5 (AUX1)","Warm-white passenger saloon illumination"]],
  "bench": [["Torque converter check","Advance throttle smoothly and listen for direct-drive lockup shift around mid-speed."],["Top speed trim","Tune CV5 so SS126 sits near ~75 scale mph."]]
});
addTrain(44, {
  "addr": 40, "decType": "esu5",
  "title": "Santa Fe #40 (37L/37C class) — EMD F7A Warbonnet passenger & fast-freight cab unit",
  "intro": [
    "Built by Electro-Motive Division between February 1949 and December 1953 (2,366 F7A units built total), Santa Fe's red-and-silver Warbonnet F7s were ordered with steam generators, 65:12 or 58:19 dual-service gearing, and upper Mars oscillating warning lights so they could haul premier passenger trains like the Super Chief, El Capitan, and San Francisco Chief as well as fast transcontinental freights.",
    "Powered by a 1,500 hp EMD 16-567B V16 prime mover driving four traction motors across B-B Blomberg swing-hanger trucks, Warbonnet F7A units typically ran in A-B-B-A four-unit sets (6,000 hp total) across Cajon Pass, Raton Pass, and the Arizona Divide into the late 1960s and early 1970s."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1953; 2,366 F7As built)"],["Model / variant","EMD F7A (Santa Fe Warbonnet passenger/dual-service configuration)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg swing-hanger trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 (65 mph standard) or 58:19 / 57:20 (83–95 mph passenger gearing)"]],
    "Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 30 ft 0 in truck centers"],["Weight / fuel","230,000–248,000 lb working order; 1,200 US gal fuel tank"]],
    "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 40,000 lbf continuous @ 11 mph (62:15)"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes; dual headlight + upper Mars oscillating light"]],
    "Ownership, numbering & career": [["1949–1971","Santa Fe Warbonnet passenger service (Super Chief, El Capitan, Texas Chief, Grand Canyon)"],["1970s","Cascaded to fast freight or rebuilt at Cleburne Shops into CF7 road switchers"]]
  },
  "refs": [["ESU Bulletin S0711 — EMD 16-567B Non-Turbo","https://esu.eu"],["Wikipedia — EMD F7","https://wikipedia.org"]],
  "decoderRefs": [["ESU LokSound 5 Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato #176-2122 (or Kato F7A Warbonnet)"],["Model","EMD F7A (ATSF Red & Silver Warbonnet)"],["Decoder","ESU #58741 LokSound 5 Micro DCC · Sound Project S0711 (EMD 16-567B)"],["DCC Address","40 (Short Address · CV1=40, CV29=2/6)"]],
  "speeds": [["Design maximum","65–95 mph depending on gearing (62:15 freight to 57:20 passenger)."],["Recommended model top","80 scale mph on Warbonnet passenger runs."],["Mainline cruise","55–75 scale mph clear track; 35–45 mph climbing Cajon/Raton grades."],["Station / terminal","10–15 scale mph platform approach; 2–5 mph coupling."]],
  "service": [["1950s–1971 (Warbonnet)","A-B-B-A sets leading Super Chief, El Capitan (Hi-Level), San Francisco Chief & Texas Chief"],["Car types pulled","Budd corrugated stainless-steel baggage, RPO, 48-seat leg-rest coaches, Turquoise Room diners, Pleasure Domes & 10-6 sleepers"],["Layout role","Lead Warbonnet A-unit paired with #40B F7B booster (index 45)"]],
  "eraRuns": [
    { "role": "1950s–1971 · Santa Fe Warbonnet Streamliner Service", "identity": "Santa Fe #40 F7A (Red & Silver Warbonnet with upper Mars light) leading A-B-B-A sets.", "cars": "Budd stainless-steel baggage, RPO, 48-seat coaches, Hi-Level El Capitan coaches, Pleasure Dome, Turquoise Room diner & 10-6 sleepers.", "prototype": "6,000 hp 4-unit Warbonnet sets climbing Cajon & Raton Passes with dynamic braking on downgrades.", "model": "Pair #40 with #40B F7B (index 45) and activate F5 upper Mars light on mainline runs.", "evidence": ["https://wikipedia.org"] }
  ],
  "ops": [["Upper Mars light","F0 controls main lower headlight; F5/F6 activates the upper nose Mars oscillating warning light."],["A-B-B-A pairing","Speed-match #40 with F7B booster #40B (index 45) so multi-unit Warbonnet sets run smoothly on grades."]],
  "equipment": [["Prime mover","EMD 16-567B non-turbo V16 (ESU Sound Project S0711)."],["Horn & bell","Leslie A-200 / Tyfon single-chime or Leslie S-3L/S-5T horn (CV163); EMD bronze/steel bell (CV164=0)."]],
  "rec": [["Address","CV1 = 40","40 · Short address (CV29=2 or 6)","Active 2-digit address (40)"],["Horn / Bell","CV163 / CV164=0","Leslie A-200 / S-3L · EMD Bell","Classic Santa Fe Warbonnet horn & bell (CV31=16, CV32=0)"]],
  "forms": [
    {"label":"1950s–60s Santa Fe Super Chief / El Capitan — A-B-B-A Warbonnet set","direction":"left","units":[["#40","Lead F7A · Warbonnet","lead",44],["#40B","F7B Booster","box",45],["F7B","F7B Booster","box",null],["F7A","Trailing F7A","lead",null],["Baggage","ATSF Stainless","box",null],["Coach","Budd / Hi-Level","box",null],["Dome","Pleasure Dome","dome",null],["Diner","ATSF Stainless","box",null],["Sleeper","Regal / Pine 10-6","box",null]],"groups":[[4,"6,000 hp A-B-B-A Warbonnet power"],[5,"Stainless-steel streamlined passenger block"]],"note":"Pairs your Santa Fe #40 F7A (index 44) with #40B F7B (index 45)."}
  ],
  "design": "65–95 mph", "top": "80 mph", "cruise": "55–75 mph",
  "anchors": [[15,15.8,15.5],[32,38.5,38.0],[63,81.0,80.2],[94,121.5,120.0],[126,142.0,140.5]],
  "anchorNote": "Verify STT anchors on bench; tune CV5 so SS126 matches ~80 scale mph and speed-matches #40B.",
  "calibrationNote": "Speed-match #40 (index 44) and #40B (index 45) around 80 scale mph at SS126.",
  "photoCaption": "Prototype reference — Santa Fe EMD F7A #40 (Warbonnet)",
  "decoderNote": "ESU #58741 LokSound 5 Micro DCC · Sound Project S0711 (EMD 16-567B Non-Turbo).",
  "saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Mars Light"],["F6","Number Boards"],["F7","Xing"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
  "fnFactory": ["Lower Headlight","Bell","Horn","Coupler","Dynamic Brake","AUX1 (Upper Mars Light)","AUX2 (Number Boards)","Grade Crossing","16-567B Startup","Drive Hold","Independent Brake","Radiator Fans","Dimmer / Fader"],
  "functionNotes": {"F0":"Lower nose headlight (directional).","F5":"Upper nose oscillating Mars warning light.","F8":"EMD 16-567B prime mover startup/shutdown.","F9":"Drive Hold."},
  "choice": [
    {"cv":"CV163","title":"Air Horn Selection (S0711 16-567B)","rows":[["0","Leslie A-200 Single-Chime (Default)","Recommended — classic 1950s Santa Fe F7 Warbonnet horn"],["1","Leslie S-3L 3-Chime","Recommended Alt — 1960s Santa Fe 3-chime horn"],["2","Leslie S-5T 5-Chime","Alternate 5-chime passenger horn"],["3","Nathan M3","Alternate 3-chime horn"]]},
    {"cv":"CV164","title":"Bell Selection (S0711 16-567B)","rows":[["0","EMD Bronze/Steel Bell (Default)","Recommended — standard F7 mechanical bell"],["1","EMD Steel Bell #2","Alternate bell recording"]]}
  ],
  "lights": [["Lower Headlight","F0 (Fwd)","Directional warm-white nose headlight; F12 Rule 17 dim"],["Upper Mars Light","F5 (AUX1)","Oscillating Mars warning beam in upper nose housing"]],
  "bench": [["Mars light check","Confirm F5 produces smooth oscillating figure-8/sweep effect on upper nose LED."],["A-B speed match","Tune CV5 so SS126 matches #40B (~80 scale mph)."]]
});
Object.assign(window.b2Profile['44'], { addressText: '40 (Short address · CV1=40, CV29=2/6)' });
addTrain(44, {
  "addr": 203, "decType": "esu5",
  "title": "Santa Fe #203L (200 class) — EMD F7A blue & yellow freight cab unit",
  "intro": [
    "Built by Electro-Motive Division between 1949 and 1951 as part of Santa Fe's 200-class freight F7 fleet (#200L–289C), #203L was delivered in Santa Fe's classic blue-and-yellow 'Catwhisker' freight scheme with 62:15 gearing (65 mph max), dynamic brakes, and no steam generator.",
    "Powered by a 1,500 hp EMD 16-567B V16 prime mover driving four traction motors across B-B Blomberg trucks, Santa Fe's 200-class F7s worked across the system in A-B-B-A 6,000 hp sets on manifest freights, reefer blocks, and merchandise trains before many were rebuilt into CF7 road switchers at Cleburne Shops in the 1970s."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1951)"],["Model / variant","EMD F7A (Santa Fe 200-class freight configuration, blue & yellow)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg swing-hanger trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 standard freight gearing (65 mph maximum speed)"]],
    "Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 30 ft 0 in truck centers"],["Weight / fuel","230,000 lb working order; 1,200 US gal diesel fuel tank (no steam generator)"]],
    "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 40,000 lbf continuous @ 11 mph"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes; single/dual sealed-beam headlight"]],
    "Ownership, numbering & career": [["1949–1972","Santa Fe 200-class freight F7A (#203L): mainline manifest, reefer & merchandise service"],["1970s","Retired or rebuilt at ATSF Cleburne Shops into CF7 road switcher"]]
  },
  "refs": [["ESU Bulletin S0711 — EMD 16-567B Non-Turbo","https://esu.eu"],["Santa Fe F7 Roster — 200 Class","https://thedieselshop.us"]],
  "decoderRefs": [["ESU LokSound 5 Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato #176-2124 (or Kato F7A Blue & Yellow)"],["Model","EMD F7A (Santa Fe #203L Blue & Yellow Freight)"],["Decoder","ESU #58941 LokSound 5 Nano/Micro DCC · Sound Project S0711 (EMD 16-567B)"],["DCC Address","203 (Long Address · CV17=192, CV18=203)"]],
  "speeds": [["Design maximum","65 mph (62:15 freight gearing)."],["Recommended model top","65 scale mph on mainline freight runs."],["Mainline cruise","45–55 scale mph clear track; 25–35 mph climbing mountain grades."],["Yard / terminal","10–15 scale mph yard lead; 2–4 mph coupling."]],
  "service": [["1950s–1972 (200-Class Freight)","Transcontinental manifest freights, SFRD mechanical/ice reefers, boxcars & piggyback trains"],["Multi-unit lashups","Operated in 3- or 4-unit A-B-B-A sets (4,500–6,000 hp) across Cajon Pass, Tehachapi & Raton Pass"],["Layout role","Lead blue-and-yellow freight F7A paired with #226L (index 45) or F7B boosters"]],
  "eraRuns": [
    { "role": "1950s–1972 · Santa Fe Mainline Manifest & Reefer Service", "identity": "Santa Fe #203L (200-class blue & yellow freight F7A, 62:15 gearing).", "cars": "SFRD reefers, ATSF El Capitan/Shock Control boxcars, covered hoppers, tank cars & Santa Fe steel caboose.", "prototype": "Heavy 40,000 lbf continuous tractive effort per unit; dynamic brakes active on mountain downgrades.", "model": "Lead freight F7A; use F4 dynamic brake sound on downgrades and cap top speed around 65 scale mph.", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["Freight gearing & dynamic brakes","62:15 gearing favors heavy low-speed lugging; engage F4 dynamic brake on grades."],["Multi-unit consists","Pair #203L with #226L (index 45) or B-units (#236B, #302B, #341A) for authentic A-B-B-A freight lashups."]],
  "equipment": [["Prime mover","EMD 16-567B non-turbo V16 (ESU Sound Project S0711)."],["Horn & bell","Leslie A-200 single-chime or Leslie S-3L 3-chime horn (CV163); EMD bronze/steel bell (CV164=0)."]],
  "rec": [["Address","CV17 / 18 / 29","203 · Long address (CV17=192, CV18=203)","Active 4-digit address (203)"],["Horn / Bell","CV163 / CV164=0","Leslie A-200 / S-3L · EMD Bell","Classic Santa Fe freight F7 horn & bell (CV31=16, CV32=0)"]],
  "forms": [
    {"label":"1950s–70s Santa Fe Transcontinental Manifest / Reefer Train — A-B-B-A set","direction":"left","units":[["#203L","Lead F7A · Blue/Yel","lead",44],["#236B","F7B Booster","box",48],["#302B","F7B Booster","box",51],["#226L","Trailing F7A","lead",45],["Reefer","SFRD Ice/Mech","box",null],["Boxcar","ATSF 50' Shock Control","box",null],["Hopper","ATSF Covered Hopper","box",null],["Caboose","ATSF Ce-1/Ce-2","caboose",null]],"groups":[[4,"6,000 hp A-B-B-A freight power"],[4,"Santa Fe manifest & reefer block"]],"note":"Links your Santa Fe #203L (44), #236B (48), #302B (51), and #226L (45)."}
  ],
  "design": "65 mph (62:15)", "top": "65 mph", "cruise": "45–55 mph",
  "anchors": [[15,12.5,12.2],[32,28.0,27.5],[63,56.5,55.8],[94,84.0,83.2],[126,105.0,104.0]],
  "anchorNote": "Verify STT anchors on bench; tune CV5 so SS126 stays near 65 scale mph for 62:15 freight gearing.",
  "calibrationNote": "Speed-match #203L (44) with #226L (45) and B-units around 65 scale mph max.",
  "photoCaption": "Prototype reference — Santa Fe EMD F7A #203L",
  "decoderNote": "ESU #58941 LokSound 5 Nano/Micro DCC · Sound Project S0711 (EMD 16-567B Non-Turbo).",
  "saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","AUX1"],["F6","Number Boards"],["F7","Xing"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
  "fnFactory": ["Directional Headlight","Bell","Horn","Coupler","Dynamic Brake","AUX1","AUX2 (Number Boards)","Grade Crossing","16-567B Startup","Drive Hold","Independent Brake","Radiator Fans","Dimmer / Fader"],
  "functionNotes": {"F0":"Directional warm-white nose headlight.","F4":"Dynamic brake grid cooling fan sound.","F8":"EMD 16-567B startup/shutdown.","F9":"Drive Hold."},
  "choice": [
    {"cv":"CV163","title":"Air Horn Selection (S0711 16-567B)","rows":[["0","Leslie A-200 Single-Chime (Default)","Recommended — 1950s Santa Fe freight F7 horn"],["1","Leslie S-3L 3-Chime","Recommended Alt — 1960s Santa Fe 3-chime horn"],["2","Nathan M3","Alternate 3-chime horn"]]},
    {"cv":"CV164","title":"Bell Selection (S0711 16-567B)","rows":[["0","EMD Bronze/Steel Bell (Default)","Recommended — standard F7 mechanical bell"],["1","EMD Steel Bell #2","Alternate bell recording"]]}
  ],
  "lights": [["Headlight","F0 (Fwd)","Directional warm-white nose headlight; F12 Rule 17 dim"]],
  "bench": [["Top speed trim","Tune CV5 on STT so SS126 matches 65 scale mph (62:15 freight gearing)."],["MU speed match","Speed-match against #226L (index 45) and F7B boosters."]]
});
addTrain(45, {
  "addr": 226, "decType": "p4",
  "title": "Santa Fe #226L (200 class) — EMD F7A blue & yellow freight cab unit",
  "intro": [
    "Built by Electro-Motive Division between 1949 and 1951 as part of Santa Fe's 200-class freight F7 series (#200L–289C), #226L wore Santa Fe's blue-and-yellow 'Catwhisker' freight livery and was geared 62:15 (65 mph max) with dynamic brakes for heavy transcontinental freight duty.",
    "Powered by a 1,500 hp EMD 16-567B V16 prime mover across four-wheel B-B Blomberg trucks, #226L frequently ran either as a lead cab unit or trailing A-unit in 4-unit A-B-B-A lashups hauling perishable reefer blocks, merchandise trains, and grain/hopper cuts across the Santa Fe mainline."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1951)"],["Model / variant","EMD F7A (Santa Fe 200-class freight configuration, blue & yellow)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg swing-hanger trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 standard freight gearing (65 mph maximum speed)"]],
    "Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 30 ft 0 in truck centers"],["Weight / fuel","230,000 lb working order; 1,200 US gal diesel fuel tank"]],
    "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 40,000 lbf continuous @ 11 mph"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes; nose headlight & illuminated number boards"]],
    "Ownership, numbering & career": [["1949–1972","Santa Fe 200-class freight F7A (#226L): mainline manifest, reefer & freight service"],["1970s","Retired or rebuilt at ATSF Cleburne Shops into CF7 road switcher"]]
  },
  "refs": [["Broadway Limited Paragon 4 Diesel Manual","https://broadway-limited.com"],["Santa Fe F7 Roster — 200 Class","https://thedieselshop.us"]],
  "decoderRefs": [["BLI Paragon 4 Diesel Technical Reference","https://broadway-limited.com"]],
  "owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports (Paragon 4 F7A)"],["Model","EMD F7A (Santa Fe #226L Blue & Yellow Freight)"],["Decoder","BLI Paragon 4 Rolling Thunder DCC/Sound"],["DCC Address","226 (Long Address · CV17=192, CV18=226)"]],
  "speeds": [["Design maximum","65 mph (62:15 freight gearing)."],["Recommended model top","65 scale mph on mainline freight runs."],["Mainline cruise","45–55 scale mph clear track; 25–35 mph climbing mountain grades."],["Yard / terminal","10–15 scale mph yard lead; 2–4 mph coupling."]],
  "service": [["1950s–1972 (200-Class Freight)","Transcontinental manifest freights, SFRD reefer blocks, boxcars & piggyback trains"],["Multi-unit lashups","Lead or trailing A-unit in 3- or 4-unit A-B-B-A freight sets"],["Layout role","Lead or trailing freight F7A paired with #203L (index 44) and F7B boosters"]],
  "eraRuns": [
    { "role": "1950s–1972 · Santa Fe Mainline Freight & Reefer Blocks", "identity": "Santa Fe #226L (200-class blue & yellow freight F7A, Paragon 4).", "cars": "SFRD reefers, ATSF 50' boxcars, covered hoppers, gondolas & Santa Fe steel caboose.", "prototype": "62:15 freight gearing rated at 40,000 lbf continuous tractive effort; dynamic brakes on grades.", "model": "Run solo on local/branch freights or MU with #203L (index 44) capped at ~65 scale mph.", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["MU speed matching","Match CV2, CV5, and CV6 to #203L (index 44) around 65 scale mph max for smooth A-B-B-A consist running."],["Dynamic braking","Use F4 dynamic brake sound when descending layout grades."]],
  "equipment": [["Prime mover","EMD 16-567B non-turbo V16 (Paragon 4 EMD 567 F-unit sound profile)."],["Horn & bell","Leslie A-200 single-chime or Leslie S-3L 3-chime horn (CV163); EMD bell (CV164)."]],
  "rec": [["Address","CV17 / 18 / 29","226 · Long address (CV17=192, CV18=226)","Active 4-digit address (226)"],["Horn / Bell","CV163 / CV164","Leslie A-200 / S-3L · EMD Bell","Classic Santa Fe freight F7 sound"]],
  "forms": [
    {"label":"1950s–70s Santa Fe Mainline Manifest — paired with #203L","direction":"left","units":[["#226L","Lead F7A · Blue/Yel","lead",45],["#236B","F7B Booster","box",48],["#203L","Trailing F7A","lead",44],["Reefer","SFRD Reefer","box",null],["Boxcar","ATSF Boxcar","box",null],["Caboose","ATSF Steel Caboose","caboose",null]],"groups":[[3,"4,500 hp A-B-A freight power"],[3,"Santa Fe freight block"]],"note":"Pairs your Paragon 4 #226L (45) with ESU #203L (44) and #236B (48)."}
  ],
  "design": "65 mph (62:15)", "top": "65 mph", "cruise": "45–55 mph",
  "anchors": [[15,13.0,12.8],[32,29.0,28.5],[63,58.0,57.2],[94,86.5,85.5],[126,108.0,106.5]],
  "anchorNote": "Verify STT anchors on bench; tune CV5 so SS126 stays near 65 scale mph.",
  "calibrationNote": "Match speed curve with #203L (44) around 65 scale mph at SS126.",
  "photoCaption": "Prototype reference — Santa Fe EMD F7A #226L",
  "decoderNote": "Broadway Limited Paragon 4 Rolling Thunder DCC/Sound factory-installed in N-scale F7A.",
  "saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Mars/Beacon"],["F6","Number Boards"],["F7","Switching Mode"],["F8","Mute/Startup"],["F9","Grade Crossing"],["F10","Brake Squeal"]],
  "fnFactory": ["Directional Headlight","Bell","Horn","Coupler Clank","Dynamic Brake","Mars / Warning Light","Number Boards","Half-Speed Switching","Startup / Mute","Grade Crossing Horn","Brake Squeal"],
  "functionNotes": {"F0":"Directional warm-white headlight.","F4":"Dynamic brake sound.","F7":"Half-speed switching mode.","F8":"16-567B startup/shutdown & mute."},
  "choice": [
    {"cv":"CV163","title":"Paragon 4 Horn Selection (F7A)","rows":[["0","Leslie A-200 Single-Chime (Default)","Recommended — 1950s Santa Fe freight F7 horn"],["1","Leslie S-3L 3-Chime","Recommended Alt — 1960s Santa Fe 3-chime horn"],["2","Nathan M3 3-Chime","Alternate 3-chime horn"]]},
    {"cv":"CV164","title":"Paragon 4 Bell Selection (F7A)","rows":[["0","EMD Steel/Bronze Bell (Default)","Recommended — standard F7 mechanical bell"],["1","EMD Steel Bell #2","Alternate bell recording"]]},
    {"cv":"CV133","title":"Paragon 4 Master Volume","rows":[["128","Factory Default","Recommended range 90–130 for N-scale F7A"]]}
  ],
  "cv": [["1","Short address","3","Backup short address"],["2","Start voltage","2–4","Smooth creep at SS1"],["3 / 4","Accel / Decel momentum","12 / 12","Smooth freight starts & stops"],["5 / 6","Vmax / Vmid","145 / 72","Tune CV5 on STT so SS126 matches ~65 scale mph"],["17 / 18","Long address (226)","192 / 226","Active 4-digit address (226)"],["29","Configuration","34 or 38","Long addr + 28/128 steps"],["133","Master volume","115","Paragon 4 master sound level"]],
  "volume": [["134","Prime mover (16-567B)","128"],["135","Horn","140"],["136","Bell","100"],["137","Coupler","120"],["140","Brake squeal","95"]],
  "lights": [["Headlight & Number Boards","F0 (Fwd)","Directional warm-white nose headlight & illuminated number boards"]],
  "bench": [["Top speed trim","Tune CV5 so SS126 matches 65 scale mph (62:15 freight gearing)."],["MU speed match","Speed-match with #203L (index 44)."]]
});
addTrain(46, {
  "addr": 2412, "decType": "dz",
  "title": "Santa Fe #2412 — EMD NW2 1,000 hp yard & terminal switcher",
  "intro": [
    "Built by Electro-Motive Division between 1939 and 1949 (1,145 built total across North America), the 1,000 hp NW2 became the benchmark heavy yard and industrial switcher of the early diesel era, recognizable by its twin conical exhaust stacks and half-height radiator grille.",
    "Ordered by the Atchison, Topeka & Santa Fe in its #2403–2419 series, #2412 wore Santa Fe's black-and-silver 'Zebra Stripe' yard livery (and later blue-and-yellow 'Billboard' paint), working flat yards, freight houses, and passenger coach terminals across the system into the late 1970s."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1939–1949; 1,145 built)"],["Model / variant","EMD NW2 (Santa Fe #2403–2419 series; Zebra Stripe / Blue & Yellow)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle AAR Type A switcher trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 12-567 / 12-567A Roots-blown two-stroke V12 (1,000 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D4 / D15 DC main generator; 4 × EMD D7 / D27 DC traction motors"],["Gearing & max speed","62:15 standard switcher gearing (60–65 mph maximum speed)"]],
    "Dimensions & capacity": [["Length / height / width","44 ft 5 in over couplers; 14 ft 6½ in height; 10 ft 0 in width"],["Wheels / wheelbase","40 in wheels; 8 ft 0 in AAR truck wheelbase; 22 ft 0 in truck centers"],["Weight / fuel","248,000 lb working order; 600 US gal diesel fuel tank"]],
    "Performance & braking": [["Tractive effort","62,000 lbf starting (25% adhesion); 31,000 lbf continuous"],["Braking & warning","Westinghouse 6-BL / 14-EL switcher air brakes; hood-mounted bell & single-chime air horn"]],
    "Ownership, numbering & career": [["1940s–1960s","Santa Fe Zebra Stripe yard, freight-house & coach-yard switching service"],["1970s","Repainted into Santa Fe blue & yellow utility scheme; retired late 1970s"]]
  },
  "refs": [["Digitrax DN123K3 Product & Manual","https://digitrax.com"],["The Diesel Shop — Santa Fe Switcher Roster","https://thedieselshop.us"]],
  "decoderRefs": [["Digitrax Mobile Decoder User Manual","https://digitrax.com"]],
  "owned": [["Scale / Maker","N (1:160) · Kato #176-4306 (or Kato NW2 Santa Fe)"],["Model","EMD NW2 (Santa Fe #2412)"],["Decoder","Digitrax DN123K3 (Drop-in 2-function non-sound motor/lighting decoder)"],["DCC Address","2412 (Long Address · CV17=201, CV18=108)"]],
  "speeds": [["Design maximum","60–65 mph (62:15 switcher gearing)."],["Recommended model top","35–40 scale mph (yard & local transfer service)."],["Yard / industrial switching","4–12 scale mph pulling cuts of cars; 2–4 mph coupling."]],
  "service": [["1940s–1970s (Yard & Transfer)","Classifying boxcars, SFRD reefers, tank cars & gondolas in Santa Fe division yards"],["Passenger terminal duty","Switching Santa Fe Warbonnet stainless-steel passenger cars at station terminals"],["Layout role","Dedicated yard, industrial spur & passenger terminal switcher"]],
  "eraRuns": [
    { "role": "1940s–1970s · Santa Fe Yard, Industrial & Terminal Switching", "identity": "Santa Fe #2412 (1,000 hp EMD NW2 switcher, Digitrax DN123K3).", "cars": "1–8 car cuts of ATSF 40'/50' boxcars, SFRD reefers, covered hoppers, tank cars & Santa Fe steel waycar.", "prototype": "High-adhesion 62,000 lbf starting effort on tight industrial spurs and yard ladders.", "model": "Enable Digitrax switching speed (CV54/F6) and cap CV5 around ~40 scale mph for crisp yard control.", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["Digitrax switching mode","Configure CV54 so F6 halves throttle speed for fine 2–4 mph coupling over yard turnouts."],["Bi-directional lighting","F0 automatically switches front and rear switcher headlights by travel direction."]],
  "equipment": [["Prime mover","EMD 12-567A V12 (non-sound Kato NW2 drop-in board)."],["Lighting","Front hood and rear cab directional LEDs controlled by F0."]],
  "rec": [["Address","CV17 / 18 / 29","2412 · Long address (CV17=201, CV18=108)","Active 4-digit address (2412)"],["Top speed","CV5 / CV6","130 / 65","Caps SS126 around ~38–40 scale mph for yard switching"],["Switching mode","CV54 = 1","F6 Half-Speed Switching","Enables Digitrax switching speed on F6"]],
  "forms": [
    {"label":"1950s–70s Santa Fe Yard & Industrial Transfer Cut","direction":"left","units":[["#2412","NW2 Switcher","lead",46],["Boxcar","ATSF 40' Boxcar","box",null],["Reefer","SFRD Reefer","box",null],["Hopper","ATSF Covered Hopper","box",null],["Caboose","ATSF Waycar","caboose",null]],"groups":[[1,"1,000 hp NW2 switcher"],[4,"Yard transfer / industrial switching cut"]],"note":"Ideal for local switching, industry spurs, and assembling trains in your yard."}
  ],
  "design": "60–65 mph (62:15)", "top": "40 mph", "cruise": "10–25 mph",
  "anchors": [[15,6.0,5.8],[32,14.5,14.2],[63,30.0,29.5],[94,45.5,45.0],[126,58.0,57.5]],
  "anchorNote": "Verify STT speed curve on bench; lower CV5 so SS126 caps around ~38–40 scale mph.",
  "calibrationNote": "Low CV2 start voltage + capped CV5 give ultra-smooth N-scale yard crawling.",
  "photoCaption": "Prototype reference — Santa Fe EMD NW2 #2412",
  "decoderNote": "Digitrax DN123K3 drop-in non-sound motor & lighting decoder for Kato N-scale NW2.",
  "saved": [["F0","Light"],["F1","Output 1"],["F2","Output 2"],["F6","Switching Speed"]],
  "fnFactory": ["Directional Front/Rear Headlights","Function 1","Function 2","—","—","—","Switching Speed (CV54)"],
  "functionNotes": {"F0":"Directional front hood and rear cab headlights.","F6":"Digitrax switching speed / momentum bypass when CV54 is enabled."},
  "choice": [
    {"cv":"CV54","title":"Digitrax Switching Speed & Momentum Control (DN123K3)","rows":[["0","Disabled (Default)","Standard road speed curve"],["1","Switching Speed Enabled (F6)","Recommended — halves throttle speed on F6 for 2–4 mph yard coupling"]]},
    {"cv":"CV57","title":"Digitrax Back-EMF Speed Stabilization (DN123K3)","rows":[["6","Factory Default","Smooth solo yard crawling across turnouts"],["0","BEMF Disabled","Use if double-heading with another switcher"]]},
    {"cv":"CV49 / CV50","title":"Digitrax FX3 Lighting Effects (DN123K3)","rows":[["0","Normal Directional On/Off (Default)","Standard front/rear switcher lamps"],["104","Rule 17 Dimmable Headlight","Dims opposite or stopped headlight"]]}
  ],
  "cv": [["1","Short address","3","Backup short address"],["2","Start voltage","3–6","Smooth creep at Speed Step 1"],["3 / 4","Accel / Decel momentum","6 / 6","Crisp switcher start/stop response"],["5 / 6","Vmax / Vmid","130 / 65","Tune CV5 on STT so SS126 matches ~38–40 scale mph"],["17 / 18","Long address (2412)","201 / 108","Active 4-digit address (2412)"],["29","Configuration","34 or 38","Long addr + 28/128 speed steps"],["54 / 57","Switching / BEMF","1 / 6","F6 switching speed + Digitrax BEMF"]],
  "volume": [],
  "lights": [["Front & Rear Headlights","F0 (Fwd / Rev)","Directional LEDs on Kato NW2 light board"]],
  "bench": [["Crawl check","Test Speed Step 1–5 crawl over unpowered turnout frogs."],["Top speed trim","Lower CV5 so SS126 caps around ~38–40 scale mph."]]
});
addTrain(47, {
  "addr": 235, "decType": "lp5",
  "title": "Santa Fe #235 (200 class) — EMD F7A blue & yellow freight cab unit",
  "intro": [
    "Built by Electro-Motive Division between 1949 and 1951 as part of Santa Fe's 200-class freight F7 fleet (#200L–289C), #235 was delivered in Santa Fe's blue-and-yellow 'Catwhisker' freight scheme with 62:15 gearing (65 mph max), dynamic brakes, and no steam generator.",
    "Powered by a 1,500 hp EMD 16-567B V16 prime mover driving four traction motors across B-B Blomberg trucks, #235 operated across Santa Fe's mainline in multi-unit A-B-B-A lashups hauling transcontinental manifest freights, reefer blocks, and merchandise trains before many units were rebuilt into CF7 road switchers in the 1970s."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1951)"],["Model / variant","EMD F7A (Santa Fe 200-class freight configuration, blue & yellow)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg swing-hanger trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 standard freight gearing (65 mph maximum speed)"]],
    "Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 30 ft 0 in truck centers"],["Weight / fuel","230,000 lb working order; 1,200 US gal diesel fuel tank"]],
    "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 40,000 lbf continuous @ 11 mph"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes; nose headlight & illuminated number boards"]],
    "Ownership, numbering & career": [["1949–1972","Santa Fe 200-class freight F7A (#235): mainline manifest, reefer & merchandise service"],["1970s","Retired or rebuilt at ATSF Cleburne Shops into CF7 road switcher"]]
  },
  "refs": [["ESU LokPilot 5 Micro Manual","https://esu.eu"],["Santa Fe F7 Roster — 200 Class","https://thedieselshop.us"]],
  "decoderRefs": [["ESU LokPilot 5 Instruction Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato / InterMountain F7A (8-pin NEM652)"],["Model","EMD F7A (Santa Fe #235 Blue & Yellow Freight)"],["Decoder","ESU #59820 LokPilot 5 Micro DCC (8-pin NEM652 non-sound motor/lighting)"],["DCC Address","235 (Long Address · CV17=192, CV18=235)"]],
  "speeds": [["Design maximum","65 mph (62:15 freight gearing)."],["Recommended model top","65 scale mph on mainline freight runs."],["Mainline cruise","45–55 scale mph clear track; 25–35 mph climbing mountain grades."],["Yard / terminal","10–15 scale mph yard lead; 2–4 mph coupling."]],
  "service": [["1950s–1972 (200-Class Freight)","Transcontinental manifest freights, SFRD reefer blocks, boxcars & piggyback trains"],["Multi-unit lashups","Paired with #236B F7B (index 48) and #238 F7A (index 49) in 3- or 4-unit freight sets"],["Layout role","Lead or trailing freight F7A paired with #236B (48) and #238 (49)"]],
  "eraRuns": [
    { "role": "1950s–1972 · Santa Fe Mainline Freight Lashup (#235 + #236B + #238)", "identity": "Santa Fe #235 (200-class blue & yellow freight F7A, ESU LokPilot 5 Micro).", "cars": "SFRD reefers, ATSF 50' Shock Control boxcars, covered hoppers, tank cars & Santa Fe steel caboose.", "prototype": "62:15 freight gearing rated at 40,000 lbf continuous tractive effort; dynamic brakes on grades.", "model": "Speed-match #235 (47), #236B (48), and #238 (49) together (all three run ESU #59820 LokPilot 5).", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["Matched LokPilot 5 trio","#235 (47), #236B (48), and #238 (49) all share the exact same ESU #59820 LokPilot 5 Micro decoder, making speed-matching effortless."],["Lead vs. trailing lighting","Keep F0 headlight active on the lead A-unit (#235) and off on mid-consist #236B / trailing #238."]],
  "equipment": [["Prime mover","EMD 16-567B V16 (non-sound LokPilot 5 motor decoder; pair with sound-equipped #203L or #226L if audio is desired)."],["Motor control","ESU 5th-gen Back-EMF motor control with 40 kHz PWM silent drive."]],
  "rec": [["Address","CV17 / 18 / 29","235 · Long address (CV17=192, CV18=235)","Active 4-digit address (235)"],["Motor BEMF","CV54 / CV55","ESU Auto-Tune (CV54=0 -> F1)","Run ESU BEMF auto-calibration on test track for identical starts"]],
  "forms": [
    {"label":"1950s–70s Santa Fe Matched LokPilot 5 A-B-A Freight Set","direction":"left","units":[["#235","Lead F7A · Blue/Yel","lead",47],["#236B","F7B Booster","box",48],["#238","Trailing F7A","lead",49],["Reefer","SFRD Reefer","box",null],["Boxcar","ATSF Shock Control","box",null],["Hopper","ATSF Covered Hopper","box",null],["Caboose","ATSF Waycar","caboose",null]],"groups":[[3,"4,500 hp A-B-A LokPilot 5 power"],[4,"Santa Fe manifest & reefer block"]],"note":"Links your matched ESU #59820 trio: #235 (47), #236B (48), and #238 (49)."}
  ],
  "design": "65 mph (62:15)", "top": "65 mph", "cruise": "45–55 mph",
  "anchors": [[15,12.8,12.5],[32,28.5,28.0],[63,57.5,56.8],[94,85.0,84.2],[126,106.0,105.0]],
  "anchorNote": "Verify STT anchors on bench; tune CV5 so SS126 matches ~65 scale mph across #235, #236B, and #238.",
  "calibrationNote": "All three units (#235, #236B, #238) use ESU #59820 LokPilot 5 Micro—copy identical CV2/3/4/5/6 values across all three.",
  "photoCaption": "Prototype reference — Santa Fe EMD F7A #235",
  "decoderNote": "ESU #59820 LokPilot 5 Micro DCC (8-pin NEM652 non-sound motor & lighting decoder).",
  "saved": [["F0","Light"],["F1","AUX1"],["F2","AUX2"],["F3","Shunting Mode"],["F4","Accel/Decel Off"],["F5","AUX3"],["F6","Dimmer"]],
  "fnFactory": ["Directional Headlight","AUX1","AUX2","Shunting Mode (Half Speed)","Momentum Bypass","AUX3","Rule 17 Dimmer"],
  "functionNotes": {"F0":"Directional warm-white nose headlight.","F3":"Shunting mode (halves speed for yard coupling).","F4":"Disables CV3/CV4 momentum.","F6":"Dims headlight."},
  "choice": [
    {"cv":"CV54 = 0 + F1","title":"ESU LokPilot 5 Automatic Motor Tuning","rows":[["CV54 = 0","Arm Auto-Tune","Set CV54=0 on program/main track, exit programming, and press F1—loco sprints 1 sec and auto-calibrates BEMF"]]},
    {"cv":"CV19","title":"Advanced Consist Address (#235 + #236B + #238)","rows":[["0","Disabled (Default)","Uses Long Address 235"],["35","Example Consist ID","Set CV19=35 on #235 & #236B, and CV19=163 (35+128) on reversed #238"]]},
    {"cv":"CV29","title":"Decoder Configuration (LokPilot 5)","rows":[["34","Long Address + 28/128 Steps (DC Off)","Recommended for DCC-only layouts"],["38","Long Address + 28/128 Steps (DC On)","Enables analog DC operation"]]}
  ],
  "cv": [["1","Short address","3","Backup short address"],["2","Start voltage","2–4","Smooth creep at SS1"],["3 / 4","Accel / Decel momentum","12 / 12","Smooth freight starts & stops"],["5 / 6","Vmax / Vmid","145 / 72","Tune CV5 on STT so SS126 matches ~65 scale mph"],["17 / 18","Long address (235)","192 / 235","Active 4-digit address (235)"],["29","Configuration","34 or 38","Long addr + 28/128 steps"]],
  "volume": [],
  "lights": [["Headlight","F0 (Fwd)","Directional warm-white nose headlight; F6 Rule 17 dim"]],
  "bench": [["BEMF auto-tune","Run CV54=0 + F1 calibration on test track before speed-matching with #236B and #238."],["Top speed trim","Tune CV5 so SS126 matches 65 scale mph (62:15 freight gearing)."]]
});
Object.assign(window.b2Profile['46'], { factoryScope: 'Digitrax DN123K3 reference', volumeScope: 'Non-sound motor & lighting decoder' });
Object.assign(window.b2Profile['47'], { factoryScope: 'ESU LokPilot 5 Micro reference', volumeScope: 'Non-sound motor & lighting decoder' });
addTrain(48, {
  "addr": 236, "decType": "lp5",
  "title": "Santa Fe #236B (200 class) — EMD F7B blue & yellow freight booster",
  "intro": [
    "Built by Electro-Motive Division between 1949 and 1951 (1,483 F7B booster units built total) as part of Santa Fe's 200-class freight F7 fleet (#200L–289C), #236B was delivered in Santa Fe's blue-and-yellow freight scheme with 62:15 gearing (65 mph max), dynamic brakes, and no steam generator.",
    "Powered by a 1,500 hp EMD 16-567B V16 prime mover driving four traction motors across B-B Blomberg trucks, cabless F7B boosters like #236B provided middle-consist muscle in 3- and 4-unit A-B-A and A-B-B-A lashups hauling heavy manifest freights, reefer blocks, and merchandise trains across Santa Fe's mainline."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1951; 1,483 F7Bs built)"],["Model / variant","EMD F7B cabless booster (Santa Fe 200-class freight, blue & yellow)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg swing-hanger trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 standard freight gearing (65 mph maximum speed)"]],
    "Dimensions & capacity": [["Length / height / width","50 ft 0 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 30 ft 0 in truck centers"],["Weight / fuel","228,000 lb working order; 1,200 US gal diesel fuel tank"]],
    "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 40,000 lbf continuous @ 11 mph"],["Braking & hostler","Westinghouse 24RL air brakes; dynamic brakes; hostler controls at B-end"]],
    "Ownership, numbering & career": [["1949–1972","Santa Fe 200-class freight F7B (#236B): mid-consist mainline freight & reefer booster"],["1970s","Retired or rebuilt at ATSF Cleburne Shops into CF7 road switcher"]]
  },
  "refs": [["ESU LokPilot 5 Micro Manual","https://esu.eu"],["Santa Fe F7 Roster — 200 Class","https://thedieselshop.us"]],
  "decoderRefs": [["ESU LokPilot 5 Instruction Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato / InterMountain F7B (8-pin NEM652)"],["Model","EMD F7B Cabless Booster (Santa Fe #236B Blue & Yellow Freight)"],["Decoder","ESU #59820 LokPilot 5 Micro DCC (8-pin NEM652 non-sound motor decoder)"],["DCC Address","236 (Long Address · CV17=192, CV18=236)"]],
  "speeds": [["Design maximum","65 mph (62:15 freight gearing)."],["Recommended model top","65 scale mph (speed-matched to #235 and #238)."],["Mainline cruise","45–55 scale mph clear track; 25–35 mph climbing mountain grades."],["Hostler / yard","5–10 scale mph hostler move; 2–4 mph coupling."]],
  "service": [["1950s–1972 (200-Class Freight)","Mid-consist booster between #235 (47) and #238 (49) on manifest freights & SFRD reefer blocks"],["Multi-unit lashups","Provides 1,500 hp and 40,000 lbf continuous tractive effort in A-B-A / A-B-B-A sets"],["Layout role","Dedicated mid-consist MU booster paired with #235 (47) and #238 (49)"]],
  "eraRuns": [
    { "role": "1950s–1972 · Santa Fe Mid-Consist Freight Booster (#235 + #236B + #238)", "identity": "Santa Fe #236B (200-class blue & yellow freight F7B, ESU LokPilot 5 Micro).", "cars": "Sandwiched between #235 (47) and #238 (49) pulling SFRD reefers, ATSF boxcars, covered hoppers & Santa Fe steel waycar.", "prototype": "Cabless B-unit controlled via MU jumper cables from lead A-unit; full dynamic braking on grades.", "model": "Copy identical CV2/3/4/5/6 and CV19 consist address from #235 (47) for slack-free MU operation.", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["Cabless MU booster","Always coupled behind a lead A-unit (#235 or #203L); no road headlight active in mainline consist service."],["Identical LokPilot 5 hardware","Shares the exact ESU #59820 LokPilot 5 Micro decoder with #235 (47) and #238 (49)."]],
  "equipment": [["Prime mover","EMD 16-567B non-turbo V16 (non-sound LokPilot 5 motor decoder)."],["Motor control","ESU 5th-gen Back-EMF motor control with CV54=0 auto-calibration."]],
  "rec": [["Address","CV17 / 18 / 29","236 · Long address (CV17=192, CV18=236)","Active 4-digit address (236)"],["Consist ID","CV19 = 35","Advanced Consist with #235 & #238","Matches #235 (47) and #238 (49) in a single MU lashup"]],
  "forms": [
    {"label":"1950s–70s Santa Fe Matched LokPilot 5 A-B-A Freight Set","direction":"left","units":[["#235","Lead F7A · Blue/Yel","lead",47],["#236B","F7B Booster","box",48],["#238","Trailing F7A","lead",49],["Reefer","SFRD Reefer","box",null],["Boxcar","ATSF Shock Control","box",null],["Hopper","ATSF Covered Hopper","box",null],["Caboose","ATSF Waycar","caboose",null]],"groups":[[3,"4,500 hp A-B-A LokPilot 5 power"],[4,"Santa Fe manifest & reefer block"]],"note":"Dedicated mid-consist booster linking #235 (47) and #238 (49)."}
  ],
  "design": "65 mph (62:15)", "top": "65 mph", "cruise": "45–55 mph",
  "anchors": [[15,12.8,12.5],[32,28.5,28.0],[63,57.5,56.8],[94,85.0,84.2],[126,106.0,105.0]],
  "anchorNote": "Verify STT anchors on bench; match CV5 to #235 (47) and #238 (49) (~65 scale mph at SS126).",
  "calibrationNote": "Copy identical CV2/3/4/5/6 values from #235 (47) after running CV54=0 auto-tune.",
  "photoCaption": "Prototype reference — Santa Fe EMD F7B #236B",
  "decoderNote": "ESU #59820 LokPilot 5 Micro DCC (8-pin NEM652 non-sound motor decoder).",
  "saved": [["F0","Hostler Light"],["F1","AUX1"],["F2","AUX2"],["F3","Shunting Mode"],["F4","Accel/Decel Off"]],
  "fnFactory": ["Hostler Light","AUX1","AUX2","Shunting Mode (Half Speed)","Momentum Bypass"],
  "functionNotes": {"F3":"Shunting mode (halves speed for yard coupling).","F4":"Disables CV3/CV4 momentum."},
  "choice": [
    {"cv":"CV54 = 0 + F1","title":"ESU LokPilot 5 Automatic Motor Tuning","rows":[["CV54 = 0","Arm Auto-Tune","Set CV54=0 on test track, exit programming, and press F1 to auto-calibrate BEMF"]]},
    {"cv":"CV19","title":"Advanced Consist Address (#235 + #236B + #238)","rows":[["0","Disabled (Default)","Uses Long Address 236"],["35","Example Consist ID","Set CV19=35 on #235 & #236B, and CV19=163 (35+128) on reversed #238"]]}
  ],
  "cv": [["1","Short address","3","Backup short address"],["2","Start voltage","2–4","Match creep with #235"],["3 / 4","Accel / Decel momentum","12 / 12","Match momentum with #235"],["5 / 6","Vmax / Vmid","145 / 72","Tune CV5 on STT so SS126 matches ~65 scale mph"],["17 / 18","Long address (236)","192 / 236","Active 4-digit address (236)"],["29","Configuration","34 or 38","Long addr + 28/128 steps"]],
  "volume": [],
  "lights": [["Hostler Lamp","F0","Cabless booster hostler light (keep off in mainline MU consist)"]],
  "bench": [["BEMF auto-tune","Run CV54=0 + F1 calibration on test track."],["MU speed match","Verify #236B tracks smoothly between #235 (47) and #238 (49)."]]
});
addTrain(49, {
  "addr": 238, "decType": "lp5",
  "title": "Santa Fe #238 (200 class) — EMD F7A blue & yellow freight cab unit",
  "intro": [
    "Built by Electro-Motive Division between 1949 and 1951 as part of Santa Fe's 200-class freight F7 series (#200L–289C), #238 wore Santa Fe's blue-and-yellow 'Catwhisker' freight livery and was geared 62:15 (65 mph max) with dynamic brakes for heavy transcontinental freight duty.",
    "Powered by a 1,500 hp EMD 16-567B V16 prime mover driving four traction motors across B-B Blomberg trucks, #238 operated either as a lead cab unit or as the rear-facing cab unit in double-ended A-B-A and A-B-B-A freight sets so crews could reverse direction at division terminals without turning the entire lashup."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1951)"],["Model / variant","EMD F7A (Santa Fe 200-class freight configuration, blue & yellow)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg swing-hanger trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 standard freight gearing (65 mph maximum speed)"]],
    "Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 30 ft 0 in truck centers"],["Weight / fuel","230,000 lb working order; 1,200 US gal diesel fuel tank"]],
    "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 40,000 lbf continuous @ 11 mph"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes; nose headlight & illuminated number boards"]],
    "Ownership, numbering & career": [["1949–1972","Santa Fe 200-class freight F7A (#238): lead or rear-facing A-unit on mainline freights"],["1970s","Retired or rebuilt at ATSF Cleburne Shops into CF7 road switcher"]]
  },
  "refs": [["ESU LokPilot 5 Micro Manual","https://esu.eu"],["Santa Fe F7 Roster — 200 Class","https://thedieselshop.us"]],
  "decoderRefs": [["ESU LokPilot 5 Instruction Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato / InterMountain F7A (8-pin NEM652)"],["Model","EMD F7A (Santa Fe #238 Blue & Yellow Freight)"],["Decoder","ESU #59820 LokPilot 5 Micro DCC (8-pin NEM652 non-sound motor/lighting)"],["DCC Address","238 (Long Address · CV17=192, CV18=238)"]],
  "speeds": [["Design maximum","65 mph (62:15 freight gearing)."],["Recommended model top","65 scale mph on mainline freight runs."],["Mainline cruise","45–55 scale mph clear track; 25–35 mph climbing mountain grades."],["Yard / terminal","10–15 scale mph yard lead; 2–4 mph coupling."]],
  "service": [["1950s–1972 (200-Class Freight)","Rear-facing or lead A-unit with #235 (47) and #236B (48) on manifest freights & reefer blocks"],["Double-ended convenience","Facing rearwards on an A-B-A set eliminates turntable moves at stub-end division points"],["Layout role","Trailing (reversed) or lead freight F7A paired with #235 (47) and #236B (48)"]],
  "eraRuns": [
    { "role": "1950s–1972 · Santa Fe Double-Ended A-B-A Freight Set (#235 + #236B + #238)", "identity": "Santa Fe #238 (200-class blue & yellow freight F7A, ESU LokPilot 5 Micro).", "cars": "Coupled rear-facing behind #236B (48) and #235 (47) pulling SFRD reefers, ATSF boxcars, covered hoppers & Santa Fe steel waycar.", "prototype": "4,500 hp 3-unit lashup with full cabs at both ends for rapid turnarounds.", "model": "When running reversed at the rear of the consist, set CV19 = consist ID + 128 (e.g., 35 + 128 = 163) and keep F0 headlight off.", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["Reversed trailing A-unit","When coupled rear-facing behind #236B (48), add 128 to the CV19 consist address so #238 pulls forward with #235."],["Identical LokPilot 5 hardware","Shares the exact ESU #59820 LokPilot 5 Micro decoder with #235 (47) and #236B (48)."]],
  "equipment": [["Prime mover","EMD 16-567B non-turbo V16 (non-sound LokPilot 5 motor decoder)."],["Motor control","ESU 5th-gen Back-EMF motor control with CV54=0 auto-calibration."]],
  "rec": [["Address","CV17 / 18 / 29","238 · Long address (CV17=192, CV18=238)","Active 4-digit address (238)"],["Reversed MU","CV19 = 163 (35+128)","Reversed Advanced Consist","Add 128 to consist ID when coupled rear-facing behind #236B"]],
  "forms": [
    {"label":"1950s–70s Santa Fe Matched LokPilot 5 A-B-A Freight Set","direction":"left","units":[["#235","Lead F7A · Blue/Yel","lead",47],["#236B","F7B Booster","box",48],["#238","Trailing F7A (Rev)","lead",49],["Reefer","SFRD Reefer","box",null],["Boxcar","ATSF Shock Control","box",null],["Hopper","ATSF Covered Hopper","box",null],["Caboose","ATSF Waycar","caboose",null]],"groups":[[3,"4,500 hp A-B-A LokPilot 5 power"],[4,"Santa Fe manifest & reefer block"]],"note":"Completes your matched ESU #59820 trio: #235 (47), #236B (48), and #238 (49)."}
  ],
  "design": "65 mph (62:15)", "top": "65 mph", "cruise": "45–55 mph",
  "anchors": [[15,12.8,12.5],[32,28.5,28.0],[63,57.5,56.8],[94,85.0,84.2],[126,106.0,105.0]],
  "anchorNote": "Verify STT anchors on bench; match CV5 to #235 (47) and #236B (48) (~65 scale mph at SS126).",
  "calibrationNote": "Copy identical CV2/3/4/5/6 values from #235 (47) after running CV54=0 auto-tune.",
  "photoCaption": "Prototype reference — Santa Fe EMD F7A #238",
  "decoderNote": "ESU #59820 LokPilot 5 Micro DCC (8-pin NEM652 non-sound motor & lighting decoder).",
  "saved": [["F0","Light"],["F1","AUX1"],["F2","AUX2"],["F3","Shunting Mode"],["F4","Accel/Decel Off"],["F5","AUX3"],["F6","Dimmer"]],
  "fnFactory": ["Directional Headlight","AUX1","AUX2","Shunting Mode (Half Speed)","Momentum Bypass","AUX3","Rule 17 Dimmer"],
  "functionNotes": {"F0":"Directional warm-white nose headlight (keep off when trailing in MU).","F3":"Shunting mode (halves speed for yard coupling).","F4":"Disables CV3/CV4 momentum.","F6":"Dims headlight."},
  "choice": [
    {"cv":"CV54 = 0 + F1","title":"ESU LokPilot 5 Automatic Motor Tuning","rows":[["CV54 = 0","Arm Auto-Tune","Set CV54=0 on test track, exit programming, and press F1 to auto-calibrate BEMF"]]},
    {"cv":"CV19","title":"Advanced Consist Address (#235 + #236B + #238)","rows":[["0","Disabled (Default)","Uses Long Address 238"],["163 (35 + 128)","Reversed Consist ID","Set CV19=163 when #238 faces rearward behind #236B (CV19=35)"]]}
  ],
  "cv": [["1","Short address","3","Backup short address"],["2","Start voltage","2–4","Match creep with #235"],["3 / 4","Accel / Decel momentum","12 / 12","Match momentum with #235"],["5 / 6","Vmax / Vmid","145 / 72","Tune CV5 on STT so SS126 matches ~65 scale mph"],["17 / 18","Long address (238)","192 / 238","Active 4-digit address (238)"],["29","Configuration","34 or 38","Long addr + 28/128 steps"]],
  "volume": [],
  "lights": [["Headlight","F0 (Fwd)","Directional warm-white nose headlight; F6 Rule 17 dim (off in trailing MU)"]],
  "bench": [["BEMF auto-tune","Run CV54=0 + F1 calibration on test track."],["3-unit MU test","Test #235 (47) + #236B (48) + #238 (49) coupled together on mainline curves."]]
});
Object.assign(window.b2Profile['48'], { factoryScope: 'ESU LokPilot 5 Micro reference', volumeScope: 'Non-sound motor & lighting decoder' });
Object.assign(window.b2Profile['49'], { factoryScope: 'ESU LokPilot 5 Micro reference', volumeScope: 'Non-sound motor & lighting decoder' });
addTrain(50, {
  "addr": 302, "decType": "esu5",
  "title": "Santa Fe #302C (300 class) — EMD F7A Warbonnet dual-service cab unit",
  "intro": [
    "Built by Electro-Motive Division between 1949 and 1953 as part of Santa Fe's versatile 300-class F7 fleet (#300L–344C), #302C wore Santa Fe's iconic red-and-silver Warbonnet livery and was equipped with steam generators and dual-service gearing (typically 58:19 or 57:20 for 83–95 mph passenger service, later regeared 62:15 for 65 mph fast freight).",
    "Powered by a 1,500 hp EMD 16-567B V16 prime mover driving four traction motors across B-B Blomberg swing-hanger trucks, 300-class Warbonnet sets like #302C + #302B handled secondary named passenger trains (Grand Canyon, Texas Chief, Fast Mail Express) during peak travel seasons and switched seamlessly to fast transcontinental Super C / merchandise freights."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1953)"],["Model / variant","EMD F7A (Santa Fe 300-class red & silver Warbonnet dual-service)"],["Power / gauge","Diesel-electric with steam generator; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg swing-hanger trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","58:19 / 57:20 (83–95 mph passenger) or 62:15 (65 mph freight)"]],
    "Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 30 ft 0 in truck centers"],["Weight / fuel","245,000 lb working order; 1,200 US gal diesel fuel tank"]],
    "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 25,500–40,000 lbf continuous"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes; lower headlight + upper Mars light"]],
    "Ownership, numbering & career": [["1949–1968","Santa Fe 300-class Warbonnet dual-service: secondary passenger & express trains"],["1968–1975","Reassigned to fast transcontinental freight & reefer service in Warbonnet paint"]]
  },
  "refs": [["ESU Bulletin S0711 — EMD 16-567B Non-Turbo","https://esu.eu"],["Santa Fe 300-Class F7 Roster","https://thedieselshop.us"]],
  "decoderRefs": [["ESU LokSound 5 Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato #176-2123 (or Kato F7A Warbonnet)"],["Model","EMD F7A (Santa Fe #302C Red & Silver Warbonnet)"],["Decoder","ESU #58941 LokSound 5 Micro DCC (Kato Widebody) · Sound Project S0711"],["DCC Address","302 (Long Address · CV17=193, CV18=46)"]],
  "speeds": [["Design maximum","83–95 mph passenger gearing (65 mph if regeared 62:15)."],["Recommended model top","75–80 scale mph on Warbonnet passenger/express runs (65 mph on freight)."],["Mainline cruise","55–70 scale mph clear track; 35–45 mph climbing Cajon/Raton grades."],["Station / yard","10–15 scale mph approach; 2–4 mph coupling."]],
  "service": [["1950s–1968 (Dual-Service)","Grand Canyon, Texas Chief, Fast Mail Express & holiday extra passenger sections"],["1968–1975 (Fast Freight)","Transcontinental piggyback (TOFC), SFRD reefers & manifest freights in Warbonnet paint"],["Layout role","Lead Warbonnet sound A-unit paired with #302B F7B (index 51)"]],
  "eraRuns": [
    { "role": "1950s–1968 · Santa Fe Secondary Passenger & Fast Mail Express", "identity": "Santa Fe #302C (300-class red & silver Warbonnet F7A, ESU #58941 LokSound 5).", "cars": "ATSF baggage-RPO, storage mail boxcars, Budd corrugated coaches, diner & 10-6 sleepers.", "prototype": "300-class dual-service units carried steam generators for passenger duty while pooling into freight service.", "model": "Pair #302C with #302B F7B (index 51) and activate F5 upper Mars light.", "evidence": ["https://thedieselshop.us"] },
    { "role": "1968–1975 · Warbonnet Fast Freight & Piggyback Service", "identity": "Santa Fe #302C + #302B in Warbonnet paint reassigned to mainline freight.", "cars": "ATSF piggyback flatcars, SFRD mechanical reefers, Shock Control boxcars & steel waycar.", "prototype": "Often ran in mixed Warbonnet + blue-and-yellow F7 lashups across Arizona and New Mexico.", "model": "Use F4 dynamic brake sound on mountain grades; speed-matched with #302B (index 51).", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["Matched Kato Widebody pair","#302C (ESU #58941 LokSound 5) and #302B (ESU #59941 LokPilot 5) are factory-matched Kato Widebody drop-in boards with identical motor control."],["Upper Mars light","F0 controls lower nose headlight; F5 operates the upper Mars oscillating warning light."]],
  "equipment": [["Prime mover","EMD 16-567B non-turbo V16 (ESU Sound Project S0711)."],["Horn & bell","Leslie A-200 single-chime or Leslie S-3L 3-chime horn (CV163); EMD bell (CV164=0)."]],
  "rec": [["Address","CV17 / 18 / 29","302 · Long address (CV17=193, CV18=46)","Active 4-digit address (302)"],["Horn / Bell","CV163 / CV164=0","Leslie A-200 / S-3L · EMD Bell","Classic Santa Fe 300-class Warbonnet sound (CV31=16, CV32=0)"]],
  "forms": [
    {"label":"1950s–60s Santa Fe Grand Canyon / Fast Mail Express — A-B Warbonnet","direction":"left","units":[["#302C","Lead F7A · Warbonnet","lead",50],["#302B","F7B Booster","box",51],["Baggage","ATSF Storage Mail","box",null],["Coach","Budd Stainless","box",null],["Diner","ATSF Stainless","box",null],["Sleeper","10-6 Stainless","box",null]],"groups":[[2,"3,000 hp A-B Warbonnet (#302C + #302B)"],[4,"Passenger & express block"]],"note":"Pairs your matched Kato Widebody #302C (50) and #302B (51)."}
  ],
  "design": "83–95 mph", "top": "78 mph", "cruise": "55–70 mph",
  "anchors": [[15,15.0,14.8],[32,36.5,36.0],[63,76.0,75.2],[94,114.0,112.8],[126,136.0,134.5]],
  "anchorNote": "Verify STT anchors on bench; tune CV5 so SS126 matches ~75–80 scale mph with #302B.",
  "calibrationNote": "Both #302C (#58941) and #302B (#59941) share ESU 5th-gen Kato Widebody motor drives—copy CV2/3/4/5/6 between both.",
  "photoCaption": "Prototype reference — Santa Fe EMD F7A #302C",
  "decoderNote": "ESU #58941 LokSound 5 Micro DCC (Kato Widebody) · Sound Project S0711 (EMD 16-567B).",
  "saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Mars Light"],["F6","Number Boards"],["F7","Xing"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
  "fnFactory": ["Lower Headlight","Bell","Horn","Coupler","Dynamic Brake","AUX1 (Upper Mars Light)","AUX2 (Number Boards)","Grade Crossing","16-567B Startup","Drive Hold","Independent Brake","Radiator Fans","Dimmer / Fader"],
  "functionNotes": {"F0":"Lower nose headlight.","F4":"Dynamic brake fan sound.","F5":"Upper nose oscillating Mars warning light.","F8":"EMD 16-567B startup/shutdown.","F9":"Drive Hold."},
  "choice": [
    {"cv":"CV163","title":"Air Horn Selection (S0711 16-567B)","rows":[["0","Leslie A-200 Single-Chime (Default)","Recommended — 1950s Santa Fe Warbonnet horn"],["1","Leslie S-3L 3-Chime","Recommended Alt — 1960s Santa Fe 3-chime horn"],["2","Leslie S-5T 5-Chime","Alternate 5-chime horn"]]},
    {"cv":"CV164","title":"Bell Selection (S0711 16-567B)","rows":[["0","EMD Bronze/Steel Bell (Default)","Recommended — standard F7 mechanical bell"],["1","EMD Steel Bell #2","Alternate bell recording"]]}
  ],
  "lights": [["Lower Headlight","F0 (Fwd)","Directional warm-white nose headlight; F12 Rule 17 dim"],["Upper Mars Light","F5 (AUX1)","Oscillating Mars warning beam in upper nose housing"]],
  "bench": [["Mars light check","Verify F5 oscillating Mars effect on upper nose LED."],["A-B speed match","Speed-match with #302B (index 51) around ~75–80 scale mph."]]
});
addTrain(51, {
  "addr": 302, "decType": "lp5",
  "title": "Santa Fe #302B (300 class) — EMD F7B Warbonnet dual-service booster",
  "intro": [
    "Built by Electro-Motive Division between 1949 and 1953 as the cabless B-unit mate to #302C in Santa Fe's 300-class dual-service F7 fleet (#300L–344C), #302B wore Santa Fe's red-and-silver Warbonnet livery and carried a steam generator for passenger service alongside dynamic brakes for mountain freight duty.",
    "Powered by a 1,500 hp EMD 16-567B V16 prime mover driving four traction motors across B-B Blomberg trucks, #302B operated coupled directly behind #302C (index 50) to form a 3,000 hp Warbonnet A-B pair on secondary passenger trains, mail/express runs, and fast freights."
  ],
  "specs": {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (1949–1953)"],["Model / variant","EMD F7B cabless booster (Santa Fe 300-class Warbonnet dual-service)"],["Power / gauge","Diesel-electric with steam generator; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg swing-hanger trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","58:19 / 57:20 (83–95 mph passenger) or 62:15 (65 mph freight)"]],
    "Dimensions & capacity": [["Length / height / width","50 ft 0 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 30 ft 0 in truck centers"],["Weight / fuel","240,000 lb working order; 1,200 US gal diesel fuel tank"]],
    "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 25,500–40,000 lbf continuous"],["Braking & hostler","Westinghouse 24RL air brakes; dynamic brakes; hostler controls at B-end"]],
    "Ownership, numbering & career": [["1949–1968","Santa Fe 300-class Warbonnet dual-service booster paired with #302C"],["1968–1975","Fast transcontinental freight & reefer service in Warbonnet paint"]]
  },
  "refs": [["ESU LokPilot 5 Kato Widebody (#59941)","https://esu.eu"],["Santa Fe 300-Class F7 Roster","https://thedieselshop.us"]],
  "decoderRefs": [["ESU LokPilot 5 Instruction Manual","https://esu.eu"]],
  "owned": [["Scale / Maker","N (1:160) · Kato #176-2123B (or Kato F7B Warbonnet)"],["Model","EMD F7B Cabless Booster (Santa Fe #302B Red & Silver Warbonnet)"],["Decoder","ESU #59941 LokPilot 5 Micro DCC (Kato Widebody non-sound)"],["DCC Address","302 (Matched MU address with #302C · CV17=193, CV18=46)"]],
  "speeds": [["Design maximum","83–95 mph passenger gearing (65 mph if regeared 62:15)."],["Recommended model top","75–80 scale mph (speed-matched to #302C)."],["Mainline cruise","55–70 scale mph clear track; 35–45 mph on mountain grades."],["Hostler / yard","5–10 scale mph hostler move; 2–4 mph coupling."]],
  "service": [["1950s–1968 (Dual-Service)","Coupled directly behind #302C (index 50) on Grand Canyon, Texas Chief & Fast Mail Express"],["1968–1975 (Fast Freight)","3,000 hp A-B Warbonnet booster on transcontinental piggyback & reefer trains"],["Layout role","Dedicated Kato Widebody MU booster paired with #302C (index 50)"]],
  "eraRuns": [
    { "role": "1950s–1975 · Dedicated Warbonnet Booster Paired with #302C", "identity": "Santa Fe #302B (300-class Warbonnet F7B, ESU #59941 LokPilot 5 Kato Widebody).", "cars": "Coupled behind #302C (50) pulling ATSF stainless-steel passenger/mail cars or fast piggyback & SFRD reefer freights.", "prototype": "Controlled via MU cables from #302C; adds 1,500 hp, dynamic braking, and steam heat.", "model": "Shares Long Address 302 with #302C (or use CV19 consist ID) for single-throttle operation.", "evidence": ["https://thedieselshop.us"] }
  ],
  "ops": [["Zero-hassle ESU Kato Widebody pair","ESU #59941 LokPilot 5 is the exact non-sound motor twin to #302C's #58941 LokSound 5—both boards share identical motor curves and BEMF firmware."],["Shared address 302","Because #302B is a cabless booster without horn/bell/headlight conflicts, running both on Long Address 302 lets you operate the A-B pair as one locomotive."]],
  "equipment": [["Prime mover","EMD 16-567B non-turbo V16 (non-sound #59941 Kato Widebody board; relies on #302C audio)."],["Motor control","ESU 5th-gen Back-EMF motor control with CV54=0 auto-calibration."]],
  "rec": [["Address","CV17 / 18 / 29","302 · Long address (CV17=193, CV18=46)","Matches #302C so both respond together on address 302"],["BEMF Auto-Tune","CV54 = 0 + F1","ESU Automatic Motor Tuning","Calibrates motor response to match #302C"]],
  "forms": [
    {"label":"1950s–60s Santa Fe Grand Canyon / Fast Mail Express — A-B Warbonnet","direction":"left","units":[["#302C","Lead F7A · Warbonnet","lead",50],["#302B","F7B Booster","box",51],["Baggage","ATSF Storage Mail","box",null],["Coach","Budd Stainless","box",null],["Diner","ATSF Stainless","box",null],["Sleeper","10-6 Stainless","box",null]],"groups":[[2,"3,000 hp A-B Warbonnet (#302C + #302B)"],[4,"Passenger & express block"]],"note":"Dedicated booster coupled directly behind #302C (index 50)."}
  ],
  "design": "83–95 mph", "top": "78 mph", "cruise": "55–70 mph",
  "anchors": [[15,15.0,14.8],[32,36.5,36.0],[63,76.0,75.2],[94,114.0,112.8],[126,136.0,134.5]],
  "anchorNote": "Verify STT anchors on bench; match CV5 to #302C (~75–80 scale mph at SS126).",
  "calibrationNote": "Copy identical CV2/3/4/5/6 values from #302C (index 50) for seamless A-B operation.",
  "photoCaption": "Prototype reference — Santa Fe EMD F7B #302B",
  "decoderNote": "ESU #59941 LokPilot 5 Micro DCC (Kato Widebody non-sound motor decoder).",
  "saved": [["F0","Hostler Light"],["F3","Shunting Mode"],["F4","Accel/Decel Off"]],
  "fnFactory": ["Hostler Light","AUX1","AUX2","Shunting Mode (Half Speed)","Momentum Bypass"],
  "functionNotes": {"F3":"Shunting mode (halves speed).","F4":"Disables CV3/CV4 momentum."},
  "choice": [
    {"cv":"CV54 = 0 + F1","title":"ESU LokPilot 5 Automatic Motor Tuning (#59941)","rows":[["CV54 = 0","Arm Auto-Tune","Set CV54=0 on test track, exit programming, and press F1 to auto-calibrate BEMF"]]},
    {"cv":"CV17 / CV18","title":"Matched A-B Address Strategy","rows":[["302 (Default)","Same Long Address as #302C","Both units respond simultaneously to throttle 302"],["CV19 Consist","Alternate Consist Address","Use CV19 if programming individual long addresses later"]]}
  ],
  "cv": [["1","Short address","3","Backup short address"],["2","Start voltage","2–4","Match creep with #302C"],["3 / 4","Accel / Decel momentum","12 / 12","Match momentum with #302C"],["5 / 6","Vmax / Vmid","155 / 78","Tune CV5 on STT so SS126 matches ~75–80 scale mph"],["17 / 18","Long address (302)","193 / 46","Active 4-digit address (302)"],["29","Configuration","34 or 38","Long addr + 28/128 steps"]],
  "volume": [],
  "lights": [["Hostler Lamp","F0","Cabless booster hostler lamp (keep off in mainline MU service)"]],
  "bench": [["BEMF auto-tune","Run CV54=0 + F1 calibration on test track."],["Coupled test with #302C","Verify slack-free starts and stops coupled to #302C (index 50)."]]
});
Object.assign(window.b2Profile['51'], { factoryScope: 'ESU #59941 LokPilot 5 Kato Widebody reference', volumeScope: 'Non-sound motor & lighting decoder' });
window.findTrainIndex = function(scale, road, num) {
  if (typeof data === "undefined") return -1;
  return data.findIndex(d => (!scale || d.scale === scale) && (!road || d.road.toLowerCase().includes(road.toLowerCase())) && String(d.number) === String(num));
};
const _prevAdd = window.addTrain;
window.addTrain = function(k, cfg) {
  const idx = (typeof k === "number" && k >= 0) ? k : window.findTrainIndex(...(cfg.match || []));
  if (idx < 0) return console.warn("Train not found:", k, cfg.match);
  if (cfg.preset === "f7a" || cfg.preset === "f7b") {
    const isB = cfg.preset === "f7b";
    cfg.specs = Object.assign({
      "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, IL (1949–1953)"],["Model / variant", isB ? "EMD F7B cabless booster (1,483 built)" : "EMD F7A cab unit (2,366 built)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg swing-hanger trucks, four powered axles)"]],
      "Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 freight (65 mph) or 58:19 / 57:20 passenger (83–95 mph)"]],
      "Dimensions & capacity": [["Length / height / width", (isB ? "50 ft 0 in" : "50 ft 8 in") + " over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in truck wheelbase; 30 ft 0 in truck centers"],["Weight / fuel", (isB ? "228,000–240,000 lb" : "230,000–248,000 lb") + " working order; 1,200 US gal diesel fuel"]],
      "Performance & braking": [["Tractive effort","56,500 lbf starting (25% adhesion); 25,500–40,000 lbf continuous"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes" + (isB ? "; hostler controls" : "; Mars/headlight")]]
    }, cfg.specs || {});
  }
  _prevAdd(idx, cfg);
};
addTrain(52, {
  addr: 327, decType: "esu5", preset: "f7a",
  title: "Santa Fe #327L (325 class) — EMD F7A Bluebonnet dual-service cab unit",
  intro: [
    "Originally built by EMD in May 1950 as Santa Fe #308L and renumbered #327L in November 1952 as part of Santa Fe's 325-class dual-service F7 group (80 mph gearing), #327L wore the short-lived 1971–1972 'Bluebonnet' scheme—replacing red Warbonnet trim with dark blue after Amtrak took over intercity passenger trains.",
    "Reassigned to fast transcontinental freights and reefer blocks before being rebuilt at Cleburne Shops into CF7 #2527 in March 1974, #327L paired naturally with Bluebonnet F7B boosters like #341A (index 53)."
  ],
  specs: { "Ownership, numbering & career": [["May 1950 – Nov 1952","Built by EMD as ATSF #308L; renumbered #327L in 325-class dual-service group"],["1971–1972","Repainted into Santa Fe 'Bluebonnet' scheme (blue & silver) for freight service"],["March 1974","Rebuilt at Cleburne Shops into road-switcher CF7 #2527"]] },
  refs: [["ESU Bulletin S0711 — EMD 16-567B","https://esu.eu"],["SFRHMS — Santa Fe Bluebonnet F-Units","https://sfrhms.org"]], decoderRefs: [["ESU LokSound 5 Manual","https://esu.eu"]],
  owned: [["Scale / Maker","N (1:160) · InterMountain #69222S"],["Model","EMD F7A (Santa Fe #327L Bluebonnet)"],["Decoder","ESU #58925 LokSound 5 Nano DCC · Sound Project S0711"]],
  speeds: [["Design maximum","80 mph (325-class dual-service gearing)."],["Model top / cruise","70 scale mph top; 45–60 mph mainline freight cruise."]],
  service: [["1971–1972 (Bluebonnet Era)","Fast transcontinental manifest freights, SFRD mechanical reefers & TOFC piggyback trains"],["Layout role","Lead Bluebonnet F7A paired with #341A Bluebonnet F7B booster (index 53)"]],
  eraRuns: [{ role: "1971–1972 · Santa Fe Bluebonnet Transition Freight", identity: "Santa Fe #327L F7A paired with #341A F7B (index 53) in rare blue-and-silver Bluebonnet paint.", cars: "SFRD mechanical reefers, ATSF Shock Control boxcars, TOFC piggyback flats & steel waycar.", prototype: "Former passenger F7s reassigned to priority freight after May 1971 Amtrak startup.", model: "Speed-match #327L (52) and #341A (53) around ~70 scale mph max.", evidence: ["https://sfrhms.org"] }],
  ops: [["Matched InterMountain Bluebonnet pair","Pair #327L (52) and #341A (53)—both run ESU #58925 LokSound 5 Nano with Project S0711."]],
  equipment: [["Prime mover","EMD 16-567B non-turbo V16 (ESU Sound Project S0711)."],["Horn & bell","Leslie S-3L 3-chime horn (CV163=1); EMD steel/bronze bell (CV164=0)."]],
  rec: [["Horn / Bell","CV163=1 / CV164=0","Leslie S-3L / EMD Bell","1970s Santa Fe freight horn & bell (CV31=16, CV32=0)"]],
  forms: [{ label: "1971–1972 Santa Fe Bluebonnet Priority Freight — A-B Pair", direction: "left", units: [["#327L","Lead F7A · Bluebonnet","lead",52],["#341A","F7B Booster · Bluebonnet","box",53],["Reefer","SFRD Mech Reefer","box",null],["Boxcar","ATSF 50' Boxcar","box",null],["Caboose","ATSF Steel Waycar","caboose",null]], groups: [[2,"3,000 hp Bluebonnet A-B"],[3,"1970s priority freight block"]], note: "Pairs your InterMountain Bluebonnet #327L (52) and #341A (53)." }],
  design: "80 mph (325-class)", top: "70 mph", cruise: "45–60 mph", anchors: [[15,11.8,12.3],[32,23.7,25.0],[63,57.6,61.0],[94,74.2,83.0],[126,75.9,85.7]],
  anchorNote: "Recorded STT snapshot (SS126 = 75.9 fwd / 85.7 rev mph); matches #341A (75.7 fwd).", calibrationNote: "Well matched to #341A forward (75.9 vs 75.7 mph); trim reverse slightly if needed.",
  photoCaption: "Prototype reference — Santa Fe EMD F7A #327L (Bluebonnet)", decoderNote: "ESU #58925 LokSound 5 Nano · Sound Project S0711.",
  saved: [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F8","Startup"],["F9","Drive Hold"]], fnFactory: ["Directional Headlight","Bell","Horn","Coupler","Dynamic Brake","AUX1","AUX2","Xing","Startup","Drive Hold"], functionNotes: { F8: "16-567B startup/shutdown." },
  choice: [{ cv: "CV163", title: "Air Horn Selection (S0711)", rows: [["1","Leslie S-3L 3-Chime","Recommended — 1970s Santa Fe freight horn"],["0","Leslie A-200 Single-Chime","Earlier 1950s horn"]] }],
  lights: [["Headlight","F0 (Fwd)","Directional LED headlight on InterMountain chassis"]], bench: [["MU match","Verified close forward speed match with #341A (75.9 vs 75.7 mph at SS126)."]]
});
addTrain(53, {
  addr: 341, decType: "esu5", preset: "f7b",
  title: "Santa Fe #341A (325 class) — EMD F7B Bluebonnet dual-service booster",
  intro: [
    "Built by EMD in October 1952 as part of Santa Fe's 341A–344A F7B order (325-class dual-service group with 80 mph gearing), #341A received Santa Fe's rare 1971–1972 'Bluebonnet' blue-and-silver paint scheme after Amtrak assumed intercity passenger service.",
    "Equipped with an ESU #58925 LokSound 5 Nano sound decoder, #341A couples directly behind #327L (index 52) to deliver 3,000 hp of synchronized dual-unit 16-567B audio on 1970s Santa Fe freights."
  ],
  specs: { "Ownership, numbering & career": [["October 1952","Built by EMD in 341A–344A dual-service F7B order (80 mph gearing)"],["1971–1972","Repainted into Santa Fe 'Bluebonnet' scheme for freight duty"],["Mid-1970s","Retired from Santa Fe F-unit roster"]] },
  refs: [["ESU Bulletin S0711 — EMD 16-567B","https://esu.eu"],["SFRHMS — Santa Fe Bluebonnet F-Units","https://sfrhms.org"]], decoderRefs: [["ESU LokSound 5 Manual","https://esu.eu"]],
  owned: [["Scale / Maker","N (1:160) · InterMountain #69722(S)-07"],["Model","EMD F7B Booster (Santa Fe #341A Bluebonnet)"],["Decoder","ESU #58925 LokSound 5 Nano DCC · Sound Project S0711"]],
  speeds: [["Design maximum","80 mph (325-class dual-service gearing)."],["Model top / cruise","70 scale mph top; 45–60 mph mainline freight cruise."]],
  service: [["1971–1972 (Bluebonnet Era)","Coupled behind #327L (index 52) on transcontinental manifest & SFRD reefer freights"],["Layout role","Sound-equipped Bluebonnet F7B booster paired with #327L (index 52)"]],
  eraRuns: [{ role: "1971–1972 · Santa Fe Bluebonnet A-B Freight Booster", identity: "Santa Fe #341A F7B (ESU #58925 LokSound 5 Nano) coupled behind #327L (index 52).", cars: "SFRD mechanical reefers, ATSF 50' boxcars, covered hoppers & steel waycar.", prototype: "Cabless 1,500 hp booster with dynamic brakes and hostler controls.", model: "Already speed-matched forward to #327L (75.7 vs 75.9 mph at SS126).", evidence: ["https://sfrhms.org"] }],
  ops: [["Dual-sound A-B lashup","Both #327L (52) and #341A (53) carry ESU #58925 LokSound 5 Nano decoders; mute #341A's horn/bell in MU consists."]],
  equipment: [["Prime mover","EMD 16-567B non-turbo V16 (ESU Sound Project S0711)."]],
  rec: [["Consist ID","CV19 = 41","Advanced Consist with #327L","Set CV19=41 on both #327L and #341A for synchronized MU running"]],
  forms: [{ label: "1971–1972 Santa Fe Bluebonnet Priority Freight — A-B Pair", direction: "left", units: [["#327L","Lead F7A · Bluebonnet","lead",52],["#341A","F7B Booster · Bluebonnet","box",53],["Reefer","SFRD Mech Reefer","box",null],["Boxcar","ATSF 50' Boxcar","box",null],["Caboose","ATSF Steel Waycar","caboose",null]], groups: [[2,"3,000 hp Bluebonnet A-B"],[3,"1970s priority freight block"]], note: "Dedicated Bluebonnet booster for #327L (index 52)." }],
  design: "80 mph (325-class)", top: "70 mph", cruise: "45–60 mph", anchors: [[15,13.2,12.5],[32,28.6,26.2],[63,61.9,59.9],[94,74.2,72.7],[126,75.7,73.7]],
  anchorNote: "Recorded STT snapshot (SS126 = 75.7 fwd / 73.7 rev mph); nearly identical forward curve to #327L.", calibrationNote: "Pre-matched forward to #327L (75.7 vs 75.9 mph).",
  photoCaption: "Prototype reference — Santa Fe EMD F7B #341A (Bluebonnet)", decoderNote: "ESU #58925 LokSound 5 Nano · Sound Project S0711.",
  saved: [["F0","Hostler"],["F4","Dyn Brake"],["F8","Startup"],["F9","Drive Hold"]], fnFactory: ["Hostler Light","Bell","Horn","Coupler","Dynamic Brake","AUX1","AUX2","Xing","Startup","Drive Hold"], functionNotes: { F8: "16-567B startup/shutdown." },
  choice: [{ cv: "CV19", title: "Advanced Consist with #327L", rows: [["41","Consist Address 41","Set CV19=41 on #327L and #341A; set CV21/22 so only #327L blows horn/bell"]] }],
  lights: [["Hostler Lamp","F0","Cabless booster hostler lamp"]], bench: [["MU test","Verified tight forward speed match with #327L (52)."]]
});
addTrain(54, {
  addr: 3433, decType: "mrc",
  title: "Santa Fe #3433 — Budd Corrugated Baggage Car (MRC XLS 1957 F7 Sound Car)",
  intro: [
    "Modeled after Santa Fe's #3433 series lightweight corrugated stainless-steel baggage cars built by Budd for premier transcontinental streamliners (Super Chief, El Capitan, San Francisco Chief), this Kato #106-1604 car is fitted with an MRC XLS 1957 16-bit F7 sound decoder.",
    "Because the car is unpowered, it couples directly behind non-sound F7 locomotives (such as your ESU LokPilot 5 trio #235/#236B/#238 or Digitrax F7s) to supply full EMD 16-567B prime mover, horn, and bell sound to non-sound consists."
  ],
  specs: { "Identity & production": [["Prototype","Budd 70-ft corrugated stainless-steel baggage car (ATSF #3433 series)"],["Model / decoder","Kato #106-1604 unpowered baggage car + MRC 0001957 F7 Sound Decoder"],["Power / gauge","DCC Sound-Only (unpowered rolling stock); N scale (1:160)"]] },
  refs: [["MRC 0001957 User Manual & JMRI Definition","https://jmri.org"]], decoderRefs: [["MRC Sound Brilliance 1957 Guide","https://jmri.org"]],
  owned: [["Scale / Maker","N (1:160) · Kato #106-1604"],["Model","ATSF #3433 Corrugated Baggage Car (F7 Sound Car)"],["Decoder","MRC XLS 1957 16-Bit Diesel Sound Decoder (Unpowered)"]],
  speeds: [["Operating role","Unpowered sound car — follows host locomotive speed via throttle commands."]],
  service: [["1950s–1971 (Streamliners)","Head-end baggage car on Super Chief, El Capitan, Chief & Grand Canyon"],["Layout role","Provides EMD 567 F7 sound for non-sound locomotives"]],
  eraRuns: [{ role: "1950s–1971 · Head-End Sound Car Behind Non-Sound F-Units", identity: "Santa Fe #3433 Budd corrugated baggage car with MRC 1957 F7 sound decoder.", cars: "Coupled directly behind non-sound F7A/B units ahead of stainless-steel coaches, diners & sleepers.", prototype: "70-ft lightweight stainless-steel head-end baggage car.", model: "Consist address #3433 (CV19) with non-sound locomotives so prime mover revs match throttle.", evidence: ["https://jmri.org"] }],
  ops: [["Consist with non-sound locos","Set CV19 consist address to match your non-sound lead locomotive so the MRC 1957 prime mover notches up in sync with train speed."]],
  equipment: [["Sound profile","MRC 16-bit EMD 16-567 F7 prime mover (CV123=5), selectable air horns (CV50), and mechanical bell (CV52)."]],
  rec: [["Address","CV17 / 18 / 29","3433 · Long address (CV17=205, CV18=105)","Active 4-digit address (3433)"],["Prime mover","CV123 = 5","EMD 16-567 F7 Sound","Default F7 prime mover recording in MRC 1957"]],
  forms: [{ label: "Santa Fe Streamliner Head-End Sound Car Consist", direction: "left", units: [["F7A","Non-Sound Lead","lead",null],["#3433","Baggage · F7 Sound","box",54],["Coach","ATSF Stainless","box",null],["Diner","ATSF Stainless","box",null],["Sleeper","ATSF 10-6","box",null]], groups: [[1,"Non-sound power"],[1,"MRC 1957 sound car"],[3,"Streamliner block"]], note: "Supplies full F7 audio when coupled behind non-sound locomotives." }],
  design: "Unpowered Sound Car", top: "Host Loco Speed", cruise: "Matches Consist", anchors: [],
  anchorNote: "Unpowered sound car — no motor drive or STT speed curve.", calibrationNote: "Match CV3/CV4 acceleration/deceleration momentum to host locomotive.",
  photoCaption: "Collection reference — Kato ATSF #3433 Baggage Sound Car", decoderNote: "MRC 0001957 16-bit F7 sound-only decoder (no motor drive).",
  saved: [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Air Release"],["F8","Mute"],["F9","Startup/Shutdown"]], fnFactory: ["Headlight/Interior","Bell","Horn","Coupler","Air Release","Dyn Brake","Fans","Xing","Mute","Startup/Shutdown"], functionNotes: { F1: "Bell.", F2: "Horn (CV50).", F8: "Mute.", F9: "Startup/shutdown." },
  choice: [{ cv: "CV50 / CV52", title: "MRC 1957 Horn & Bell Selection", rows: [["CV50 = 0–15","Air Horn Selector","Audition 16 built-in MRC air horns"],["CV52 = 0–7","Bell Ring Rate / Selector","Audition 8 built-in bell recordings"]] }],
  cv: [["1","Short address","3","Backup short address"],["17 / 18","Long address (3433)","205 / 105","Active 4-digit address (3433)"],["19","Consist address","0","Set to host locomotive consist ID"],["49","Master volume","8","Range 0–15 (MRC volume scale)"],["122 / 123","Notching / Prime Mover","0 / 5","0 = Auto-notching; 5 = EMD 567 F7"]],
  volume: [["50","Horn volume","12"],["51","Bell volume","10"],["53","Prime mover volume","12"]], lights: [["Interior","F0","Optional interior car lighting if wired"]], bench: [["Consist sync","Verify prime mover revs rise smoothly with host locomotive throttle."]]
});
// === INDEX 55: SANTA FE EMD F7A #344 (UNIFIED BLI PARAGON4 DIESEL) ===
addTrain(55, {
"addr": 344, "decType": "paragon4",
"title": "Santa Fe #344 (325 class) — EMD F7A Warbonnet dual-service passenger & fast-freight cab unit",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois between 1949 and 1953 (2,366 F7A units built total), Santa Fe's 325-class red-and-silver Warbonnet F7s (#325L–#348L) were equipped with Vapor-Clarkson steam generators, dynamic brakes, upper Mars oscillating warning lights, and 58:19 or 62:15 dual-service gearing so they could haul both secondary/overflow streamliners and priority transcontinental time freights.",
"Wearing the classic red-and-silver Warbonnet livery across Cajon Pass, Raton Pass, and the Arizona Divide, #344 operated in 4,500–6,000 hp A-B-A and A-B-B-A sets alongside matching F7B boosters before cascading into fast freight service and eventual Cleburne Shops CF7 rebuilding in the 1970s. This Broadway Limited Imports N-scale model (#9244) carries factory Paragon4 Diesel sound and DC/DCC operation."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (1949–1953; 2,366 F7As built)"],["Model / class","EMD F7A (Santa Fe 325-class Warbonnet dual-service passenger/freight cab unit, #325–#348)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)"],["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 (65 mph standard freight) or 58:19 / 57:20 (83–95 mph dual-service/passenger gearing)"]],
"Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"],["Weight & adhesion","230,000–248,000 lb working order (100% adhesive weight on four powered axles)"],["Fuel & water capacity","1,200 US gal diesel fuel · steam-generator water tank (325-class dual-service equipment)"]],
"Performance & braking": [["Tractive effort","56,500–62,000 lbf starting (25% adhesion); 40,000 lbf continuous @ 11 mph (62:15 gearing)"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes; Vapor-Clarkson steam generator; dual headlight + upper Mars light"]],
"Ownership, numbering & career": [["1951–1968","Santa Fe 325-class Warbonnet dual-service passenger (El Capitan, Grand Canyon, San Diegan) & fast freight"],["1968–1970s","Cascaded to mainline manifest/reefer freight prior to Cleburne Shops CF7 conversion"]]
},
"refs": [["Wikipedia — EMD F7 specifications & production history","wikipedia.org"],["Santa Fe Railway Historical & Modeling Society — Horn & F-unit reference","atsfrr.org"]],
"decoderRefs": [["Broadway Limited Imports — Paragon4 Diesel Technical Reference Manual","broadway-limited2.com"]],
"owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #9244"],["Model","EMD F7A (#344 · ATSF Red & Silver Warbonnet)"],["Decoder","BLI Paragon4 Diesel · Factory EMD 16-567B Non-Turbo Sound & DC/DCC"],["DCC Address","344 (Long Address · CV17=193, CV18=88, CV29=34/38)"]],
"speeds": [["Design maximum","65–95 mph depending on gearing (62:15 freight to 57:20 passenger)."],["Railroad-authorized max","Employee timetable & signal limits govern; class gear rating is not track authority."],["Recommended model top","75 scale mph dual-service passenger / 60 scale mph fast freight."],["Mainline cruise","55–70 scale mph passenger / 40–55 mph fast freight; 30–40 mph climbing Cajon/Raton grades."],["Station / yard / coupling","10–15 scale mph platform approach; 5–10 mph yard/turnouts; 2–4 mph coupling."],["Measured model speed","Verify STT anchors on bench; tune CV5 so SS126 matches ~75–80 scale mph."]],
"service": [["1951–1968 (Dual-Service)","A-B-B-A Warbonnet sets on Grand Canyon, El Capitan overflow, San Diegan & fast mail/express"],["1968–1970s (Fast Freight)","Time-sensitive SFRD reefer blocks, Super C/expedited merchandise & manifest freights"],["Layout role","Lead Warbonnet EMD F7A dual-service passenger and fast-freight locomotive"]],
"eraRuns": [
{ "role": "1951–1967 · Santa Fe Warbonnet Dual-Service Passenger (Grand Canyon / El Capitan)", "identity": "Santa Fe #344 EMD F7A (Red & Silver Warbonnet with upper Mars light) leading 4,500–6,000 hp F7A/F7B sets on secondary and holiday streamliners.", "cars": "Budd & Pullman-Standard stainless-steel baggage, RPO, 48-seat leg-rest chair cars, Pleasure Dome lounge, Fred Harvey diner & 10-6 sleepers.", "prototype": "6,000 hp four-unit Warbonnet sets climbing Cajon and Raton Passes with dynamic braking on downgrades.", "model": "Pair #344 with matching F7B boosters, activate F7 upper Mars light, and cruise at 55–70 scale mph.", "evidence": ["wikipedia.org"] },
{ "role": "1967–1973 · Expedited SFRD Reefer & Transcontinental Fast Freight", "identity": "Warbonnet #344 lashed up in A-B-B-A or mixed F7/GP30/SD45 consists hauling expedited perishable and merchandise trains.", "cars": "Santa Fe SFRD mechanical reefers, 50ft Shock Control boxcars, piggyback (TOFC) flats & ATSF red/silver steel waycar.", "prototype": "50–65 mph expedited freight running across the Transcon corridor before CF7 rebuilding.", "model": "Run #344 with an F7B booster on a fast SFRD reefer block at 45–55 scale mph.", "evidence": ["atsfrr.org"] }
],
"ops": [
["Upper nose Mars light discipline","F0 controls main lower headlight; toggle F7 upper oscillating Mars warning light on mainline runs and extinguish in yards."],
["EMD 16-567B non-turbo audio","Naturally aspirated Roots-blown V16 delivers classic first-generation EMD chug; use F5/F6 manual RPM notching on grades."],
["Dynamic braking on mountain grades","Engage F4 dynamic brake grid blower sound when descending Raton Pass or Cajon Pass with heavy consists."],
["Multi-unit A-B-B-A consisting","Assign shared consist address via CV19/CV230 and mute trailing booster horn, bell, and headlights via CV21/CV22."],
["Station, yard & coupling speed control","Approach platforms at 10–15 scale mph, restrict yard turnouts to 5–10 mph, and couple at 2–4 mph."]
],
"equipment": [
["Prime mover","EMD 16-567B Roots-blown V12/V16 (1,500 hp non-turbo; factory BLI Paragon4 567B recording)."],
["Horn & bell","Matched Santa Fe Leslie A-200 / S-3L / Nathan M5 horn (CV224=0) and mechanical bronze bell (CV223=0)."],
["Train heating & lighting","Vapor-Clarkson steam generator (325-class dual-service); directional lower headlight and upper oscillating Mars light (F7)."]
],
"rec": [
["Address","CV17=193 / CV18=88","344 · Long address (CV29=34 or 38)","Active 4-digit address (344)"],
["Horn / Bell","CV224=0 / CV223=0","Matched F7 Horn · Bronze Bell","Retain BLI factory Santa Fe F7 passenger/freight horn & bell"],
["Top speed","CV5 = 215","Calibrate SS126 around ~75–80 scale mph","Matches dual-service passenger & fast-freight ceiling"],
["Momentum","CV3=5 / CV4=5","Smooth acceleration & braking inertia","Balanced for both passenger and expedited freight consists"]
],
"forms": [
{"label":"1951–67 Santa Fe Grand Canyon / El Capitan — A-B-B-A Warbonnet F7 set","direction":"left","units":[["#344","Lead F7A · Warbonnet","lead",55],["F7B","F7B Booster","box",null],["F7B","F7B Booster","box",null],["F7A","Trailing F7A","lead",null],["Baggage","ATSF Stainless","box",null],["Coach","Budd Leg-Rest","box",null],["Dome","Pleasure Dome","dome",null],["Diner","ATSF Stainless","box",null],["Sleeper","10-6 Pullman","box",null]],"groups":[[4,"6,000 hp A-B-B-A Warbonnet power"],[5,"Stainless-steel passenger consist"]],"note":"Classic Santa Fe 4-unit F7 Warbonnet formation; adjust car count to layout curves."},
{"label":"1967–73 Expedited SFRD Reefer & Fast Freight — A-B-A Warbonnet Consist","direction":"left","units":[["#344","Lead F7A · Warbonnet","lead",55],["F7B","F7B Booster","box",null],["Reefer","SFRD Mechanical","box",null],["Reefer","SFRD Mechanical","box",null],["Boxcar","ATSF Shock Control","box",null],["Waycar","ATSF Steel Caboose","caboose",null]],"groups":[[2,"3,000 hp A-B Warbonnet power"],[4,"Expedited perishable freight consist"]],"note":"Represents late-1960s Warbonnet F7s in fast SFRD reefer and Transcon freight service."}
],
"design": "65–95 mph (dual-service)", "top": "75 mph pass / 60 freight", "cruise": "55–70 mph",
"anchors": [],
"anchorNote": "Verify STT speed anchors on bench; tune CV5 so SS126 aligns with ~75–80 scale mph.",
"calibrationNote": "Calibrate CV5 (~210–220) so SS126 caps around 75–80 scale mph and matches F7B consist partners.",
"photoCaption": "Broadway Limited Imports N #9244 — Santa Fe EMD F7A #344 (Warbonnet)",
"decoderNote": "BLI Paragon4 Diesel · Factory EMD 16-567B Sound & DC/DCC (Manufacturer ID 38). Factory default address is 3 unless already programmed to 344.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","RPM Up"],["F6","RPM Down"],["F7","Mars Light"],["F8","Mute"],["F9","Startup"],["F10","Fan"],["F11","Air Rel"],["F12","Brake"]],
"fnFactory": ["Lower Headlight","Bell","Horn","Coupler","Dynamic Brake / Grid Blower","Manual RPM Up","Manual RPM Down","Upper Mars Light","Mute / Master Volume","EMD 16-567B Startup / Shutdown","Cooling Fan","Air Release","Brake Set / Release","Grade Crossing Horn","Sanding Valve","Cab Chatter","Short Horn","Long Horn","Compressor"],
"functionNotes": {"F0":"Lower nose headlight (directional).","F4":"Dynamic brake grid blower sound.","F5":"Manual prime mover notch up.","F6":"Manual prime mover notch down.","F7":"Upper nose oscillating Mars warning light.","F8":"Mute / volume step.","F9":"EMD 16-567B prime mover startup/shutdown sequence.","F12":"Independent brake set/release."},
"choice": [
{"cv":"CV224","title":"Whistle / Air Horn Selection (BLI Paragon4 EMD F7)","rows":[["0","Factory Matched Santa Fe F7 Horn (Default)","Recommended — matched Leslie A-200 / S-3L Warbonnet horn"],["1","Alternate Horn #1","Alternate BLI EMD diesel horn option (verify on bench)"],["2","Alternate Horn #2","Alternate BLI EMD diesel horn option (verify on bench)"]]},
{"cv":"CV223","title":"Bell Selection & Cadence (BLI Paragon4 EMD F7)","rows":[["0","Mechanical Bronze Bell #1 (Default)","Recommended — authentic 1950s EMD F7 mechanical bell"],["1","Mechanical Bell #2","Alternate bell stroke rate"]]},
{"cv":"CV190 / CV191","title":"Upper Mars Light & Lighting Effect Configuration","rows":[["Default","F7 Oscillating Mars Warning Beam","Recommended — authentic Santa Fe 325-class upper nose Mars light"],["Adjust","CV190 / CV191","Configure oscillation rate and intensity per BLI Paragon4 lighting table"]]},
{"cv":"CV19 / CV21 / CV22 / CV230","title":"Advanced Consist & BLI Easy Consist (A-B-B-A F7 Lashup)","rows":[["CV19 = 1–127","Assign shared DCC consist address","Pairs #344 cleanly with matching F7B boosters"],["CV21 / CV22 = 0","Disable horn/bell/headlight on trailing units","Keeps horn, bell, and nose lights active only on lead #344"],["CV230 = 0","BLI Easy Consist Mode (0 = Standard DCC)","Use standard CV19 consisting unless building a quick layout-only consist"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","V Start","2","Smooth slow crawl at SS1"],
["3","Acceleration Rate","5","Smooth dual-service start momentum"],
["4","Deceleration Rate","5","Smooth stopping momentum"],
["5","V High","215","Adjust via bidirectional measurement toward 75–80 scale mph ceiling"],
["6","V Mid","105","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["17 / 18","Extended address","193 / 88","Encodes long 4-digit address 344"],
["19","Consist address","0","Set 1–127 when consisted with F7B boosters"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 344); Analog disabled"],
["133","Master Volume","128","Range 0–255; global Paragon4 sound output level"],
["134","Horn Volume","128","Range 0–255; horn balance"],
["135","Bell Volume","128","Range 0–255; mechanical bronze bell balance"],
["136","Prime Mover Volume","128","Range 0–255; EMD 16-567B diesel exhaust level"],
["180","Bell Ring Interval","200","Adjusts mechanical bell clapper cadence"],
["185","DCC Brake Control","10","Brake squeal activation threshold"],
["203","Load Sensitivity","63","Adjusts prime-mover exhaust load response on grades"],
["223","Bell Selection","0","Selects mechanical bronze bell variant"],
["224","Horn Selection","0","Selects matched Santa Fe F7 horn variant"],
["227","Startup Signal","2","2 = manual horn/bell signals on startup"],
["230","Easy Consist","0","0 = standard NMRA CV19 consisting"]
],
"volume": [
["Master volume","CV133","0–255 (128 default)","Global Paragon4 sound output level"],
["Horn volume","CV134","0–255 (128 default)","Santa Fe F7 horn level"],
["Bell volume","CV135","0–255 (128 default)","Mechanical bronze bell level"],
["Prime mover","CV136","0–255 (128 default)","EMD 16-567B Roots-blown V16 chug"],
["Dynamic brake","CV137","0–255 (128 default)","Dynamic brake grid blower volume"],
["Air compressor","CV138","0–255 (128 default)","Mechanical air compressor volume"],
["Radiator fan","CV149","0–255 (128 default)","Roof cooling fan airflow volume"],
["Brake squeal","CV151","0–255 (128 default)","Brake shoe squeal volume"]
],
"lights": [
["Lower Headlight","F0 (Fwd)","Directional warm-white lower nose headlight"],
["Upper Mars Light","F7","Oscillating nose Mars warning beam for mainline runs"]
],
"bench": [
["1. Readback & address check","Verify long address 344 (CV17=193, CV18=88, CV29=34) and Manufacturer ID 38 (CV8) on programming track."],
["2. Speed ceiling calibration","Measure forward/reverse speed over a timed section and adjust CV5 (~215) toward 75–80 scale mph."],
["3. Mars light & 567B sound check","Test F9 EMD 16-567B startup, F7 upper oscillating Mars light, F4 dynamic brake blower, F2 horn, and F1 bronze bell."]
],
"factoryScope": "BLI Paragon4 Diesel (EMD F7A) reference",
"volumeScope": "BLI Paragon4 individual channel CVs (CV133–CV151)"
});
Object.assign(window.b2Profile['55'], { addressText: '344 (Long address · CV17=193, CV18=88, CV29=34)' });
addTrain(58, {
  addr: 353, decType: "dz",
  title: "Santa Fe #353 — Bachmann GE U36B model (prototype U28CG passenger lineage)",
  intro: [
    "In prototype history, Santa Fe #353 was built by General Electric in July 1966 as a six-axle 2,800 hp U28CG (#350–359 series) in red-and-silver Warbonnet paint with a steam generator for secondary passenger trains (Grand Canyon, Texas Chief) before being reassigned to freight as #7903.",
    "Your Bachmann model depicts #353 on a four-axle 3,600 hp GE U36B chassis in Warbonnet colors—a classic commercial road-number representation combining U36B mechanical dimensions with Warbonnet styling."
  ],
  specs: {
    "Identity & production": [["Builder","General Electric, Erie, PA (U36B: 1969–1974; prototype #353 U28CG: July 1966)"],["Model / variant","Bachmann GE U36B (Santa Fe #353 Warbonnet commercial model)"],["Wheel arrangement","B-B (model U36B four-axle trucks; prototype #353 U28CG was C-C)"]],
    "Engine & electrical": [["Prime mover","GE 7FDL-16 four-stroke turbocharged V16 (3,600 hp U36B / 2,800 hp U28CG)"],["Generator / motors","GE GTA-11 alternator; 4 × GE 752 DC traction motors; 74:18 gearing (75 mph)"]],
    "Dimensions & capacity": [["Dimensions / weight","60 ft 2 in length; 14 ft 9 in height; 254,800 lb; 3,000 US gal fuel tank"]],
    "Performance & braking": [["Tractive effort / brakes","64,000 lbf starting; 54,100 lbf continuous; WABCO 26L & dynamic brakes"]],
    "Ownership, numbering & career": [["July 1966 – 1971","Prototype #353 built as GE U28CG in Warbonnet paint; later freight #7903"]]
  },
  refs: [["Digitrax DH126D Manual","https://digitrax.com"],["Santa Fe GE Roster","https://thedieselshop.us"]], decoderRefs: [["Digitrax Mobile Decoder Guide","https://digitrax.com"]],
  owned: [["Scale / Maker","N (1:160) · Bachmann GE U36B"],["Model","GE U36B (Santa Fe #353 Warbonnet)"],["Decoder","Digitrax DH126D (Non-sound motor & lighting)"]],
  speeds: [["Design maximum","75 mph (U36B class) / 90 mph (prototype #353 U28CG)."],["Model top / cruise","70 scale mph top; 50–65 mph mainline express/freight cruise."]],
  service: [["1966–1971 (Warbonnet Era)","Warbonnet #353 representation: secondary ATSF passenger trains or fast Warbonnet freight"],["Layout role","Warbonnet GE road power for streamlined passenger or fast piggyback/reefer trains"]],
  eraRuns: [{ role: "1966–1971 · Santa Fe Warbonnet #353 Passenger / Fast Freight Representation", identity: "Bachmann GE U36B #353 in Santa Fe Red & Silver Warbonnet paint (Digitrax DH126D).", cars: "ATSF corrugated stainless-steel baggage, coaches, diner & sleepers (matching prototype #353's Warbonnet era) or fast TOFC piggyback flats.", prototype: "Prototype #353 wore Warbonnet paint from 1966 until Amtrak startup in 1971.", model: "Run solo or paired with Warbonnet F-units at ~50–65 scale mph cruise.", evidence: ["https://thedieselshop.us"] }],
  ops: [["Warbonnet consist pairing","Pairs naturally with your Santa Fe stainless-steel passenger cars or fast 1960s TOFC/reefer blocks."]],
  equipment: [["Prime mover","GE 7FDL-16 V16 (silent Digitrax DH126D motor/lighting decoder)."]],
  rec: [["Address","CV17 / 18 / 29","353 · Long address (CV17=193, CV18=97)","Active 4-digit address (353)"],["Top speed","CV5 / CV6","170 / 85","Caps SS126 around ~70 scale mph"]],
  forms: [{ label: "1966–1971 Santa Fe Warbonnet #353 Secondary Streamliner", direction: "left", units: [["#353","GE #353 · Warbonnet","lead",58],["Baggage","ATSF Stainless","box",null],["Coach","ATSF Corrugated","box",null],["Diner","ATSF Corrugated","box",null],["Sleeper","ATSF 10-6","box",null]], groups: [[1,"Warbonnet GE power"],[4,"Late-1960s ATSF stainless passenger block"]], note: "Matches the Warbonnet livery carried by Santa Fe #353 from 1966 to 1971." }],
  design: "75 mph (U36B)", top: "70 mph", cruise: "50–65 mph", anchors: [],
  anchorNote: "No STT snapshot recorded yet; tune CV5 so SS126 tops out near ~70 scale mph.", calibrationNote: "Set CV2=3, CV5=170, CV6=85 for smooth Bachmann GE throttle response.",
  photoCaption: "Prototype reference — Santa Fe #353 (Warbonnet)", decoderNote: "Digitrax DH126D wired non-sound motor & lighting decoder.",
  saved: [["F0","Light"],["F6","Switching Speed"]], fnFactory: ["Directional Headlights","Function 1","Function 2","—","—","—","Switching Speed (CV54)"], functionNotes: { F0: "Directional headlights.", F6: "Switching speed when CV54=1." },
  choice: [{ cv: "CV54 / CV57", title: "Digitrax Switching & BEMF Settings (DH126D)", rows: [["CV54 = 1","Enable F6 Switching Speed","Halves speed on F6"],["CV57 = 6","Digitrax BEMF Stabilization","Default smooth speed control"]] }],
  lights: [["Front / Rear Headlights","F0 (Fwd / Rev)","Directional headlights"]], bench: [["STT benchmark","Record SS15–SS126 on STT and trim CV5 to ~70 scale mph."]]
});
addTrain(59, {
  addr: 3751, decType: "p4",
  title: "Santa Fe #3751 — Baldwin 4-8-4 Northern ('As Appears Today' Excursion Steam)",
  intro: [
    "Built by Baldwin Locomotive Works in May 1927 (serial 60004) as Santa Fe's first 4-8-4 'Northern' locomotive, #3751 hauled premier passenger trains (The Chief, California Limited, Grand Canyon) across Cajon and Raton Passes until retired in 1953 after nearly 1.8 million miles.",
    "Rebuilt in 1941 with 80-inch Boxpok drivers, 230 psi boiler pressure, roller bearings, and an oil-burning tender, #3751 was preserved in San Bernardino and restored to operating condition in 1991 by the San Bernardino Railroad Historical Society—running mainline excursions across California and Arizona into the modern era."
  ],
  specs: {
    "Identity & production": [["Builder","Baldwin Locomotive Works, Eddystone, PA; serial 60004 (May 1927; rebuilt 1941)"],["Model / variant","ATSF 3751-class 4-8-4 Northern ('As Appears Today' modern excursion configuration)"],["Wheel arrangement","4-8-4 Northern (4-wheel leading truck, 8 × 80-in Boxpok drivers, 4-wheel trailing truck)"]],
    "Engine & electrical": [["Cylinders / boiler","Two 30 × 30 in cylinders; Walschaerts gear; 230 psi; 3,600+ drawbar hp; oil-fired"]],
    "Dimensions & capacity": [["Dimensions / weight","108 ft 10 in engine & tender; 478,100 lb engine; 7,107 gal oil / 20,000 gal water"]],
    "Performance & braking": [["Tractive effort / speed","71,719 lbf starting; 90 mph rebuilt rating (100+ mph achieved); ATSF 6-chime whistle"]],
    "Ownership, numbering & career": [["1927–1953 / 1991–Now","Santa Fe premier passenger service; restored 1991 by SBRHS for modern mainline excursions"]]
  },
  refs: [["Broadway Limited #9400 — ATSF #3751","https://broadway-limited.com"],["SBRHS — Santa Fe #3751 Official History","https://sbrhs.org"]], decoderRefs: [["BLI Paragon 4 Steam Manual","https://broadway-limited.com"]],
  owned: [["Scale / Maker","N (1:160) · Broadway Limited Imports #9400"],["Model","Baldwin 4-8-4 Northern (Santa Fe #3751 As Appears Today)"],["Decoder","BLI Paragon 4 Rolling Thunder DCC/Sound & Synchronized Smoke"]],
  speeds: [["Design maximum","90 mph rebuilt rating (over 100 mph documented in service)."],["Model top / cruise","75 scale mph excursion top; 50–65 mph cruise; 30–40 mph on Cajon Pass."]],
  service: [["1991–Present ('As Appears Today')","Mainline steam excursions over BNSF/Metrolink lines (LA–San Bernardino, Grand Canyon, San Diego)"],["Layout role","Flagship N-scale mainline excursion steam locomotive"]],
  eraRuns: [{ role: "1991–Present · 'As Appears Today' Mainline Steam Excursion", identity: "Santa Fe #3751 (BLI #9400 modern excursion configuration with PTC/radio antennas & oil tender).", cars: "Amtrak tool/baggage car, private stainless-steel & heavyweight excursion coaches, full-dome lounge & observation car (with optional Amtrak P42DC #160/#161 diesel assist).", prototype: "80-inch Boxpok drivers built for sustained 60–75 mph mainline running.", model: "Recorded SS126 is 101.9/117.8 mph; lower CV5 so SS126 tops out around ~75 scale mph.", evidence: ["https://sbrhs.org"] }],
  ops: [["Modern excursion consist","Pair #3751 'as appears today' with stainless-steel/heavyweight excursion coaches and optional Amtrak P42DC (#160 or #161) behind the tender."]],
  equipment: [["Exhaust & whistle","Synchronized 4-chuff oil-burning steam exhaust; ATSF 6-chime whistle (CV224=0) & brass bell (CV223=0)."],["Smoke unit","Factory synchronized smoke unit (F7 toggle; never run dry without smoke fluid)."]],
  rec: [["Address","CV17 / 18 / 29","3751 · Long address (CV17=206, CV18=167)","Active 4-digit address (3751)"],["Top speed","CV5 = 165","Cap SS126 around ~75 scale mph","Recorded SS126 is 101.9/117.8 mph; reduce CV5 for realistic excursion speed"]],
  forms: [{ label: "Modern Santa Fe #3751 Mainline Excursion ('As Appears Today')", direction: "left", units: [["#3751","4-8-4 Northern","lead",59],["#160","Amtrak P42DC Assist","lead",30],["Baggage","Excursion Tool Car","box",null],["Coach","Stainless Excursion","box",null],["Dome","Full-Dome Lounge","dome",null],["Observation","Tail Car","box",null]], groups: [[2,"#3751 Steam + Modern Diesel Assist"],[4,"Excursion passenger block"]], note: "Matches BLI #9400 'As Appears Today' (pairs with your Amtrak #160 P42DC)." }],
  design: "90 mph (80-in drivers)", top: "75 mph", cruise: "50–65 mph", anchors: [[15,15.0,17.4],[32,24.3,28.1],[63,40.1,46.2],[94,71.1,83.0],[126,101.9,117.8]],
  anchorNote: "Recorded STT snapshot (SS126 = 101.9 fwd / 117.8 rev mph); lower CV5 to ~75 scale mph.", calibrationNote: "Reduce CV5 from 255 so SS126 drops from 101.9 mph to ~75 scale mph.",
  photoCaption: "Prototype reference — Santa Fe 4-8-4 #3751", decoderNote: "Broadway Limited Paragon 4 Steam DCC/Sound & Smoke.",
  saved: [["F0","Headlight"],["F1","Bell"],["F2","Whistle"],["F3","Coupler"],["F4","Air Pump"],["F5","Blowdown"],["F6","Water Fill"],["F7","Smoke"],["F8","Mute/Vol"],["F9","Startup/Shutdown"],["F11","Injector"],["F12","Brake Squeal"]],
  fnFactory: ["Headlight / Tender Light","Bell","Whistle","Coupler","Air Pump","Blowdown / Chuff+","Water Fill / Chuff-","Smoke Control","Master Volume / Mute","Startup / Shutdown","Oil Burner Blower","Water Injector","Brake Set/Release"],
  functionNotes: { F0: "Directional headlight & tender light.", F2: "ATSF 6-chime whistle.", F7: "Synchronized smoke unit.", F8: "Master volume / mute." },
  choice: [
    { cv: "CV224", title: "Paragon 4 Steam Whistle Selection (#3751)", rows: [["0","ATSF 6-Chime Excursion Whistle (Default)","Recommended — authentic #3751 whistle"],["1","Alternate Steam Whistle 1","Alternate whistle"]] },
    { cv: "CV223", title: "Paragon 4 Bell Selection (#3751)", rows: [["0","ATSF Brass Steam Bell (Default)","Recommended — standard #3751 bell"]] }
  ],
  cv: [["1","Short address","3","Backup short address"],["2","Start voltage","2–4","Smooth steam start"],["3 / 4","Accel / Decel momentum","14 / 12","Heavy steam inertia"],["5 / 6","Vmax / Vmid","165 / 82","Tune CV5 so SS126 matches ~75 scale mph"],["17 / 18","Long address (3751)","206 / 167","Active 4-digit address (3751)"],["29","Configuration","34 or 38","Long addr + 28/128 steps"],["133","Master volume","115","Paragon 4 master sound"]],
  volume: [["135","Whistle","145"],["136","Bell","100"],["137","Steam chuff","135"],["143","Air pump","95"],["151","Brake squeal","90"]],
  lights: [["Headlight & Tender Backup","F0 (Fwd / Rev)","Directional headlight & tender backup light"]],
  bench: [["Smoke check","Ensure smoke fluid is filled before pressing F7."],["Top speed trim","Lower CV5 so SS126 drops from 101.9 mph to ~75 scale mph."]]
});

addTrain(56, {
  addr: 348, decType: "p4", preset: "f7b",
  title: "Santa Fe #348A (325 class) — EMD F7B Yellowbonnet freight booster",
  intro: [
    "Built by EMD in 1953 as part of Santa Fe's 325-class dual-service F7 fleet (80 mph gearing), #348A was repainted in 1972 into Santa Fe's high-visibility 'Yellowbonnet' freight livery—replacing Warbonnet red with bright yellow after Amtrak took over passenger service.",
    "Equipped with a factory Broadway Limited Paragon 4 Rolling Thunder DCC/Sound decoder, #348A couples directly behind Yellowbonnet F7A #344 (index 55) to form a 3,000 hp A-B freight lashup on 1970s Santa Fe manifest, reefer, and piggyback trains."
  ],
  specs: { "Ownership, numbering & career": [["1953","Built by EMD in 325-class dual-service F7 order (80 mph gearing)"],["1972","Repainted into Santa Fe 'Yellowbonnet' freight livery (yellow & silver)"],["Mid-1970s","Mainline freight service before retirement / CF7 rebuild"]] },
  refs: [["Broadway Limited Paragon 4 Diesel Manual","https://broadway-limited.com"],["SFRHMS — Santa Fe Yellowbonnet F-Units","https://sfrhms.org"]], decoderRefs: [["BLI Paragon 4 Diesel Reference","https://broadway-limited.com"]],
  owned: [["Scale / Maker","N (1:160) · Broadway Limited Imports #9245"],["Model","EMD F7B Booster (Santa Fe #348A Yellowbonnet)"],["Decoder","BLI Paragon 4 Rolling Thunder DCC/Sound"]],
  speeds: [["Design maximum","80 mph (325-class gearing)."],["Model top / cruise","70 scale mph top; 45–60 mph mainline freight cruise."]],
  service: [["1972–1976 (Yellowbonnet Era)","Coupled behind #344 (index 55) on mainline manifest, SFRD mechanical reefer & TOFC trains"],["Layout role","Sound-equipped Yellowbonnet F7B booster paired with #344 (index 55)"]],
  eraRuns: [{ role: "1972–1976 · Santa Fe Yellowbonnet A-B Freight Booster", identity: "Santa Fe #348A F7B (BLI Paragon 4) coupled behind #344 F7A (index 55).", cars: "SFRD mechanical reefers, ATSF Shock Control boxcars, covered hoppers, TOFC flats & steel waycar.", prototype: "Cabless 1,500 hp booster with dynamic brakes and hostler controls.", model: "Lower CV5 so SS126 drops from 123.5/131.0 mph to ~70 scale mph to match #344 (55).", evidence: ["https://sfrhms.org"] }],
  ops: [["Matched BLI Yellowbonnet pair","Pair #348A (56) behind #344 (55); mute #348A's horn/bell in MU consists."]],
  equipment: [["Prime mover","EMD 16-567B non-turbo V16 (Paragon 4 F7 sound profile)."],["Horn & bell","Hostler horn/bell (mute in MU consists behind #344)."]],
  rec: [["Address","CV17 / 18 / 29","348 · Long address (CV17=193, CV18=92)","Active 4-digit address (348)"],["Top speed","CV5 = 155","Cap SS126 around ~70 scale mph","Recorded SS126 is 123.5/131.0 mph; reduce CV5 to match #344 (55)"]],
  forms: [{ label: "1972–1976 Santa Fe Yellowbonnet Mainline Freight — A-B Pair", direction: "left", units: [["#344","Lead F7A · Yellowbonnet","lead",55],["#348A","F7B Booster · Yellowbonnet","box",56],["Reefer","SFRD Mech Reefer","box",null],["Boxcar","ATSF 50' Boxcar","box",null],["Caboose","ATSF Steel Waycar","caboose",null]], groups: [[2,"3,000 hp Yellowbonnet A-B"],[3,"1970s Santa Fe freight block"]], note: "Dedicated Yellowbonnet booster coupled behind #344 (index 55)." }],
  design: "80 mph (325-class)", top: "70 mph", cruise: "45–60 mph", anchors: [[15,19.6,19.7],[32,30.6,31.1],[63,49.1,50.3],[94,125.0,122.1],[126,123.5,131.0]],
  anchorNote: "Recorded STT snapshot (SS126 = 123.5 fwd / 131.0 rev mph); lower CV5 to ~70 scale mph to match #344 (55).", calibrationNote: "Both #348A (123.5 mph) and #344 (102.6 mph) run hot at SS126; tune both to ~70 scale mph.",
  photoCaption: "Prototype reference — Santa Fe EMD F7B #348A (Yellowbonnet)", decoderNote: "Broadway Limited Paragon 4 DCC/Sound.",
  saved: [["F0","Hostler"],["F4","Dyn Brake"],["F7","Switching Mode"],["F8","Mute/Startup"]], fnFactory: ["Hostler Light","Bell","Horn","Coupler","Dynamic Brake","Mars Light","Number Boards","Half-Speed Switching","Startup / Mute"], functionNotes: { F8: "Startup/mute." },
  choice: [{ cv: "CV19", title: "Advanced Consist with #344", rows: [["44","Consist Address 44","Set CV19=44 on #344 and #348A so only #344 blows horn/bell"]] }],
  lights: [["Hostler Lamp","F0","Cabless booster hostler lamp"]], bench: [["Top speed trim","Lower CV5 so SS126 drops from 123.5 mph to ~70 scale mph."]],
  factoryScope: "BLI Paragon 4 Diesel reference", volumeScope: "Paragon 4 mixer CVs"
});
addTrain(57, {
  addr: 3500, decType: "dz",
  title: "Santa Fe #3500 — EMD GP38 2,000 hp road switcher",
  intro: [
    "Built by Electro-Motive Division in June 1970 (order 7252, road numbers 3500–3560), #3500 was the class leader of Santa Fe's 61-unit EMD GP38 fleet, delivered in Santa Fe's blue-and-yellow 'Billboard' freight scheme.",
    "Powered by a non-turbocharged Roots-blown 2,000 hp EMD 16-645E V16 prime mover on B-B Blomberg trucks, #3500 worked mainline manifest freights, local wayfreights, and branchline transfers before being renumbered #2300 and rebuilt into a GP38u at Cleburne Shops in 1984–1985."
  ],
  specs: {
    "Identity & production": [["Builder","Electro-Motive Division (EMD), La Grange, Illinois (June 1970; #3500–3560 order)"],["Model / variant","EMD GP38 (Santa Fe blue & yellow Billboard freight livery)"],["Wheel arrangement","B-B (two 2-axle Blomberg-B trucks, four powered axles)"]],
    "Engine & electrical": [["Prime mover","EMD 16-645E Roots-blown V16 (2,000 hp @ 900 rpm; idle 315 rpm)"],["Generator / motors","EMD AR10/D14 alternator; 4 × EMD D77 DC traction motors; 62:15 gearing (65 mph)"]],
    "Dimensions & capacity": [["Dimensions / weight","59 ft 2 in length; 15 ft 4 in height; 250,000 lb; 2,600–3,200 US gal fuel"]],
    "Performance & braking": [["Tractive effort / brakes","62,500 lbf starting; 54,700 lbf continuous @ 11.1 mph; WABCO 26L & dynamic brakes"]],
    "Ownership, numbering & career": [["June 1970 – 1985","Delivered as ATSF GP38 #3500; renumbered #2300 and rebuilt into GP38u in 1984–1985"]]
  },
  refs: [["Digitrax DZ126D Manual","https://digitrax.com"],["Santa Fe GP38 Roster (#3500–3560)","https://thedieselshop.us"]], decoderRefs: [["Digitrax Mobile Decoder Guide","https://digitrax.com"]],
  owned: [["Scale / Maker","N (1:160) · Life-Like GP38"],["Model","EMD GP38 (Santa Fe #3500 Blue & Yellow)"],["Decoder","Digitrax DZ126D (Non-sound motor & lighting decoder)"]],
  speeds: [["Design maximum","65 mph (62:15 gearing)."],["Model top / cruise","65 scale mph top; 40–55 mph road freight cruise; 15–25 mph local switching."]],
  service: [["1970–1984 (#3500 Era)","Mainline manifest freights, local wayfreights, grain/hopper turns & branchline service"],["Layout role","Versatile 4-axle road switcher for local freights or multi-unit mainline lashups"]],
  eraRuns: [{ role: "1970–1984 · Santa Fe Blue & Yellow Road-Switcher Service", identity: "Santa Fe #3500 (2,000 hp EMD GP38 in pre-1984 #3500 numbering, Digitrax DZ126D).", cars: "ATSF 50' Shock Control boxcars, PS-2 2893/4000 covered hoppers, tank cars, bulkhead flats & Santa Fe steel waycar.", prototype: "Non-turbo 16-645E road switcher favored for crisp throttle response on locals and branchlines.", model: "Recorded SS126 is 84.5/86.6 mph; lower CV5 to ~65 scale mph for prototype 62:15 gearing.", evidence: ["https://thedieselshop.us"] }],
  ops: [["Top speed calibration","Recorded SS126 is 84.5 mph forward / 86.6 mph reverse; reduce CV5 to bring top speed down to ~65 scale mph."]],
  equipment: [["Prime mover","EMD 16-645E non-turbo V16 (silent Digitrax DZ126D motor/lighting decoder)."]],
  rec: [["Address","CV17 / 18 / 29","3500 · Long address (CV17=205, CV18=172)","Active 4-digit address (3500)"],["Top speed","CV5 = 175","Cap SS126 around ~65 scale mph","Recorded SS126 is 84.5/86.6 mph; trim CV5 to match 62:15 gearing"]],
  forms: [{ label: "1970s–Early 1980s Santa Fe Local Wayfreight / Manifest", direction: "left", units: [["#3500","GP38 Road Switcher","lead",57],["Boxcar","ATSF 50' Boxcar","box",null],["Hopper","ATSF Covered Hopper","box",null],["Tank","ATSF/UTLX Tank Car","box",null],["Caboose","ATSF Steel Waycar","caboose",null]], groups: [[1,"2,000 hp GP38 power"],[4,"Santa Fe local/manifest block"]], note: "Era-exact pre-1984 #3500 local freight consist." }],
  design: "65 mph (62:15)", top: "65 mph", cruise: "40–55 mph", anchors: [[15,25.0,31.4],[32,55.7,53.5],[63,82.4,78.4],[94,83.5,83.9],[126,84.5,86.6]],
  anchorNote: "Recorded STT snapshot (SS126 = 84.5 fwd / 86.6 rev mph); lower CV5 so SS126 matches ~65 scale mph.", calibrationNote: "Tune CV5/CV6 so SS126 drops from 84.5 mph to ~65 scale mph.",
  photoCaption: "Prototype reference — Santa Fe EMD GP38 #3500", decoderNote: "Digitrax DZ126D wired non-sound motor & lighting decoder.",
  saved: [["F0","Light"],["F6","Switching Speed"]], fnFactory: ["Directional Headlights","Function 1","Function 2","—","—","—","Switching Speed (CV54)"], functionNotes: { F0: "Directional headlights.", F6: "Switching speed when CV54=1." },
  choice: [{ cv: "CV54 / CV57", title: "Digitrax Switching & BEMF Settings (DZ126D)", rows: [["CV54 = 1","Enable F6 Switching Speed","Halves speed on F6 for local industry spotting"],["CV57 = 6","Digitrax BEMF Stabilization","Default smooth speed control"]] }],
  lights: [["Front / Rear Headlights","F0 (Fwd / Rev)","Directional headlights"]], bench: [["Top speed trim","Reduce CV5 so SS126 drops from 84.5 mph to ~65 scale mph."]],
  factoryScope: "Digitrax DZ126D reference", volumeScope: "Non-sound decoder"
});
window.b2Profile["59"].specs = {
  "Identity & production": [["Builder","Baldwin Locomotive Works, Eddystone, Pennsylvania; serial 60004"],["Model / class","ATSF 3751-class 4-8-4 Northern (class leader of 14 locomotives, #3751–3764)"],["Build / rebuild dates","Built May 1927; modernized at ATSF Topeka Shops in 1941; restored 1991 by SBRHS"],["Power / gauge","Oil-fired two-cylinder simple steam; 4 ft 8½ in standard gauge"],["Wheel arrangement","4-8-4 Northern (4-wheel leading truck, 8 coupled drivers, 4-wheel trailing truck)"]],
  "Boiler, cylinders & drive": [["Cylinders","Two 30 × 30 in (762 × 762 mm) outside simple cylinders"],["Valve gear","Walschaerts outside radial valve gear with piston valves"],["Boiler pressure","230 psi (1.59 MPa) working steam pressure (upgraded from 210 psi in 1941)"],["Driving wheels","80 in (2,032 mm) Boxpok cast-steel disc drivers (upgraded from 73 in spoked in 1941)"],["Rated output","3,600+ drawbar horsepower at speed"]],
  "Dimensions & capacity": [["Engine & tender length","108 ft 10 in overall length; 16 ft 0 in height; 10 ft 10 in width"],["Engine weight","478,100 lb working order; 286,700 lb adhesive weight on drivers"],["Tender weight & capacity","~372,000 lb loaded tender; 7,107 US gal fuel oil; 20,000 US gal water"]],
  "Performance & braking": [["Starting tractive effort","71,719 lbf (upgraded from 66,000 lbf during 1941 rebuild)"],["Maximum service speed","90 mph rated speed (over 100 mph documented in mainline service)"],["Braking & warning","Westinghouse 8-ET / 26L excursion air brakes; ATSF 6-chime whistle; Pyle headlight"]],
  "Ownership, numbering & career": [["May 1927 – 1953","Santa Fe premier passenger service (The Chief, California Limited, Fast Mail); 1.78M miles"],["1953 – 1986","Retired August 1953; displayed at Viaduct Park, San Bernardino, CA"],["1991 – Present","Restored & operated by SBRHS on modern BNSF/Metrolink mainline steam excursions"]]
};
window.b2Profile["58"].specs = {
  "Identity & production": [["Builder","General Electric Transportation, Erie, Pennsylvania"],["Model / variant","Bachmann GE U36B (Santa Fe #353 Warbonnet commercial model)"],["Build dates","GE U36B class: 1969–1974 (prototype ATSF #353 U28CG built July 1966)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (model U36B 2-axle Blomberg/AAR-B trucks; prototype #353 U28CG was C-C)"]],
  "Engine & electrical": [["Prime mover","GE 7FDL-16 four-stroke 45-degree turbocharged V16"],["Rated power","3,600 hp traction (U36B class) / 2,800 hp (prototype #353 U28CG)"],["Generator & motors","GE GTA-11 AC traction alternator + rectifier; 4 × GE 752 DC traction motors"],["Gearing & max speed","74:18 freight gearing (75 mph U36B) / passenger U28CG geared up to 90 mph"]],
  "Dimensions & capacity": [["Length / height / width","60 ft 2 in over couplers; 14 ft 9 in height; 10 ft 3 in width (U36B)"],["Wheels / truck centers","40 in wheels; 9 ft 4 in truck wheelbase; 36 ft 2 in truck centers"],["Weight / fuel","254,800 lb working order; 3,000 US gal diesel fuel tank"]],
  "Performance & braking": [["Tractive effort","64,000 lbf starting (25% adhesion); 54,100 lbf continuous @ 19.8 mph"],["Braking & warning","WABCO 26L air brakes; dynamic brakes; dual sealed-beam nose headlights"]],
  "Ownership, numbering & career": [["July 1966 – 1971","Prototype #353 built as GE U28CG in Warbonnet paint for ATSF passenger service"],["1970s","Prototype #353 reassigned to freight as #7903; Bachmann models #353 on U36B body"]]
};

// === INDEX 62: SANTA FE ALCO PA-1 #54L ===
addTrain(62, {
"addr": 54, "decType": "esu5",
"title": "Santa Fe #54L (51 class) — ALCO PA-1 Warbonnet streamlined passenger cab unit",
"intro": [
"Built by the American Locomotive Company (ALCO) and General Electric between 1946 and 1950 (169 PA-1 cab units built total), Santa Fe's 51-class red-and-silver Warbonnet PA-1s paired a 2,000 hp turbocharged 16-cylinder ALCO 244 V16 prime mover with A1A-A1A Trimount passenger trucks, steam generators, and high-speed passenger gearing to lead flagship transcontinental streamliners including the Super Chief, El Capitan, Chief, and San Diegan.",
"Delivered in 1948 as part of Santa Fe's #51L–#78L passenger fleet, #54L typically operated in 4,000–6,000 hp A-B or A-B-A sets with matching PB-1 boosters across Raton Pass, Cajon Pass, and the Southwest desert corridor before Santa Fe's PA fleet was retired in the late 1960s."
],
"specs": {
"Identity & production": [["Builder","American Locomotive Company (ALCO) / General Electric, Schenectady, NY (1946–1950; 169 PA-1s built)"],["Model / variant","ALCO PA-1 (Santa Fe 51-class Warbonnet passenger cab unit)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","A1A-A1A (two 3-axle Trimount trucks; outer axles powered, center axle unpowered idler)"]],
"Engine & electrical": [["Prime mover","ALCO 16-244 turbocharged four-stroke 45-degree V16 (2,000 hp @ 1,000 rpm; GE RD1 turbocharger)"],["Generator / motors","GE GT566C1 DC main generator; 4 × GE 746A2 DC traction motors"],["Gearing & max speed","62:21 (92 mph), 64:23 (100 mph), 60:23 (104 mph), or 58:25 (117 mph high-speed passenger gearing)"]],
"Dimensions & capacity": [["Length / height / width","65 ft 8 in over couplers; 14 ft 11 in height; 10 ft 6½ in width"],["Wheels / wheelbase","42 in wheels (40 in optional); 15 ft 6 in truck wheelbase; 34 ft 2 in truck centers"],["Weight / fuel","303,000–319,000 lb working order; 1,200 US gal fuel tank · 1,000 US gal boiler water"]],
"Performance & braking": [["Tractive effort","51,000 lbf starting (25% adhesion); 30,500 lbf continuous @ 20 mph (62:21 gearing)"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes; steam generator; dual nose headlights"]],
"Ownership, numbering & career": [["1948–1968","Santa Fe 51-class Warbonnet passenger service (Super Chief, El Capitan, Chief, Grand Canyon)"],["Late 1960s","Retired from Santa Fe mainline passenger service as high-mileage 244-engined units were phased out"]]
},
"refs": [["American-Rails — ALCO PA-1 specifications & history","american-rails.com"],["Santa Fe Railway Historical & Modeling Society — Horn reference","atsfrr.org"],["ESU Bulletin S0739 — Goodwin/ALCO 12-244 Sound Project","esu.eu"]],
"decoderRefs": [["ESU LokSound 5 Micro DCC Direct Kato USA (58741) Manual","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #176-4102"],["Model","ALCO PA-1 (#54L · ATSF Red & Silver Warbonnet)"],["Decoder","ESU #58741 LokSound 5 Micro DCC Direct Kato · ALCO 244 Sound Project (S0739 substitute)"],["DCC Address","54 (Short Address · CV1=54, CV29=2/6)"]],
"speeds": [["Design maximum","80–117 mph depending on gearing (58:25 = 117 mph passenger gearing)."],["Recommended model top","80 scale mph provisional passenger ceiling on open mainline."],["Mainline cruise","60–75 scale mph clear track (1951 Super Chief averaged 55.9 mph incl. stops)."],["Station / terminal","10–20 scale mph platform approach; 5–10 mph yard; 2–4 mph coupling."]],
"service": [["1948–1968 (Warbonnet)","A-B and A-B-A sets leading Super Chief, El Capitan, Chief & San Diegan streamliners"],["Car types pulled","Budd & Pullman-Standard corrugated stainless-steel baggage, RPO, coaches, Pleasure Domes, diners & 10-6 sleepers"],["Layout role","Lead Warbonnet ALCO PA-1 express passenger unit"]],
"eraRuns": [
{ "role": "1948–1965 · Santa Fe Warbonnet Transcontinental Streamliner", "identity": "Santa Fe #54L ALCO PA-1 (Red & Silver Warbonnet) leading A-B-A PA-1/PB-1/PA-1 sets.", "cars": "Budd stainless-steel baggage, RPO, leg-rest coaches, Pleasure Dome, diner & 10-6 Pullman sleepers.", "prototype": "4,000–6,000 hp ALCO PA/PB sets hauling flagship Santa Fe streamliners across western mainlines.", "model": "Pair #54L with a matching Santa Fe PB-1 booster and cruise at 60–75 scale mph on open mainline.", "evidence": ["american-rails.com"] }
],
"ops": [["Passenger handling","Accelerate smoothly and begin braking well ahead of station stops to protect passenger comfort."],["Horn & bell era detail","As-built 1948 PA cabs carried opposed Wabco E-2 or Leslie A-200-156 horns, updated to Nathan M5R24 in the 1950s and Leslie S5TR by 1962."]],
"equipment": [["Prime mover","ALCO 16-244 turbocharged V16 (2,000 hp; ESU S0739 12-244 sound substitute)."],["Horn & bell","Wabco E-2 / Leslie A-200-156 (as-built), Nathan M5R24 (1950s), or Leslie S5TR (1962+) (CV163); mechanical bronze bell (CV164=0)."]],
"rec": [["Address","CV1 = 54","54 · Short address (CV29=2 or 6)","Active 2-digit address (54)"],["Horn / Bell","CV163 / CV164=0","Leslie A-200 / Nathan M5 · Bronze Bell","Era-accurate Santa Fe PA-1 horn & bell (CV31=16, CV32=0)"],["Top speed","CV5","Optional trim toward 80 scale mph","SS63–SS94 already match 60–75 mph; SS126 measures 103.0 / 109.4 mph"]],
"forms": [
{"label":"1950s Santa Fe Super Chief / El Capitan — A-B-A ALCO PA Warbonnet set","direction":"left","units":[["#54L","Lead PA-1 · Warbonnet","lead",62],["PB-1","PB-1 Booster","box",null],["PA-1","Trailing PA-1","lead",null],["Baggage","ATSF Stainless","box",null],["Coach","Budd Streamlined","box",null],["Dome","Pleasure Dome","dome",null],["Diner","ATSF Stainless","box",null],["Sleeper","10-6 Pullman","box",null],["Observation","Tail Car","observation",null]],"groups":[[3,"6,000 hp A-B-A ALCO PA/PB power"],[6,"Stainless-steel streamlined passenger consist"]],"note":"Illustrative Santa Fe ALCO PA passenger formation; adjust car count to layout curve radius and platform length."}
],
"design": "80–117 mph", "top": "80 mph", "cruise": "60–75 mph",
"anchors": [[15,11.6,14.1],[32,30.5,28.9],[63,60.2,55.6],[94,91.5,84.0],[126,103.0,109.4]],
"anchorNote": "STT snapshot, December 1, 2026. SS63–SS94 align closely with the 60–75 mph mainline passenger cruising band.",
"calibrationNote": "SS63–SS94 (55.6–91.5 mph) sit squarely in the passenger cruising band; trim CV5 only if you want SS126 capped at 80 scale mph.",
"photoCaption": "Kato N #176-4102 — Santa Fe ALCO PA-1 #54L (Warbonnet)",
"decoderNote": "ESU #58741 LokSound 5 Micro DCC Direct Kato USA · Hardware ships blank; verify loaded ALCO 244 sound project (ESU S0739 substitute).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Gyralite"],["F6","Mars Light"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Lower Headlight","Bell","Horn","Coupler","Dynamic Brake","AUX1 (Gyralite / Mars)","AUX2 (Number Boards)","Flange Squeal","ALCO 244 Startup","Drive Hold","Independent Brake","Radiator Fans","Dimmer / Fader"],
"functionNotes": {"F0":"Lower nose headlight (directional).","F4":"Dynamic brake grid blower sound.","F5":"Upper nose warning light / Gyralite if wired on Kato board.","F8":"ALCO 244 prime mover startup/shutdown.","F9":"Drive Hold."},
"choice": [
{"cv":"CV163","title":"Air Horn Selection (ESU North American / S0739 Pack)","rows":[["0","Leslie A-200 Single-Chime (Default)","Recommended — authentic 1948 as-built Santa Fe PA-1 horn"],["1","Nathan M5 5-Chime","Recommended Alt — 1950s Santa Fe passenger conversion horn"],["2","Leslie S-5T 5-Chime","Alternate — 1962+ Santa Fe passenger horn standard"],["3","Wabco E-2 Single-Chime","Alternate — early opposed PA-1 horn option"]]},
{"cv":"CV164","title":"Bell Selection (ALCO 244 Sound Pack)","rows":[["0","Mechanical Bronze Bell (Default)","Recommended — authentic 1940s/50s ALCO passenger bell"],["1","Steel Locomotive Bell","Alternate bell recording"]]}
],
"lights": [["Lower Headlight","F0 (Fwd)","Directional warm-white nose headlight on Kato board; F12 Rule 17 dim"],["Upper Warning Light","F5 (AUX1)","Optional Mars/Gyralite effect if wired to AUX1 pad on ESU 58741"]],
"bench": [["ALCO 244 sound verification","Confirm ESU 58741 has ALCO 244 file loaded (ESU S0739) and test F8 turbo-lag startup."],["Passenger speed ceiling","SS63–SS94 match 60–75 mph cruise; optionally reduce CV5 (~195–210) to cap SS126 near 80 scale mph."]]
});
Object.assign(window.b2Profile['62'], { addressText: '54 (Short address · CV1=54, CV29=2/6)' });
// === INDEX 62: SANTA FE ALCO PA-1 #54L ===
addTrain(62, {
"addr": 54, "decType": "esu5",
"title": "Santa Fe #54L (51 class) — ALCO PA-1 Warbonnet streamlined passenger cab unit",
"intro": [
"Built by the American Locomotive Company (ALCO) and General Electric in Schenectady, New York between 1946 and 1950 (169 PA-1 cab units built total), Santa Fe's 51-class red-and-silver Warbonnet PA-1s paired a 2,000 hp turbocharged 16-cylinder ALCO 244 V16 prime mover with A1A-A1A Trimount passenger trucks, Vapor-Clarkson steam generators, dynamic brakes, and high-speed passenger gearing.",
"Delivered in 1948 as part of Santa Fe's #51L–#78L passenger cab fleet, #54L led premier transcontinental streamliners including the Super Chief, El Capitan, Chief, and San Francisco Chief in 4,000–6,000 hp A-B and A-B-A sets with matching PB-1 boosters across Raton Pass, Glorieta Pass, and Cajon Pass before cascading to regional corridor trains and late-1960s fast mail/express service prior to retirement."
],
"specs": {
"Identity & production": [["Builder","American Locomotive Company (ALCO) / General Electric, Schenectady, NY (1946–1950; 169 PA-1s built)"],["Model / class","ALCO PA-1 (Santa Fe 51-class Warbonnet streamlined passenger cab unit, #51L–#78L)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","A1A-A1A (two 3-axle Trimount trucks; outer axles powered, center axle unpowered load-bearing idler)"]],
"Engine & electrical": [["Prime mover","ALCO 16-244 turbocharged four-stroke 45-degree V16 (2,000 hp @ 1,000 rpm; idle ~350 rpm)"],["Turbocharger & injection","GE RD1 water-cooled exhaust turbocharger; Bosch individual fuel injection pumps"],["Generator / motors","GE GT566C1 DC main generator; 4 × GE 746A2 DC traction motors"],["Gearing & max speed","62:21 (92 mph), 64:23 (100 mph), 60:23 (104 mph), or 58:25 (117 mph high-speed passenger gearing)"]],
"Dimensions & capacity": [["Length / height / width","65 ft 8 in over couplers; 14 ft 11 in height; 10 ft 6½ in width"],["Wheels / wheelbase","42 in wheels (40 in optional); 15 ft 6 in Trimount truck wheelbase; 34 ft 2 in truck centers"],["Weight & adhesion","303,000–319,000 lb working order (~204,000–215,000 lb adhesive weight on powered axles)"],["Fuel, water & sand","1,200 US gal diesel fuel · 1,000 US gal steam-generator water · 22 cu ft sand"]],
"Performance & braking": [["Tractive effort","51,000 lbf starting (25% adhesion); 30,500 lbf continuous @ 20 mph (62:21 gearing)"],["Braking & train heat","Westinghouse 24RL air brakes; dynamic brakes; Vapor-Clarkson steam generator; dual nose headlights"]],
"Ownership, numbering & career": [["1948–1955","Santa Fe flagship transcontinental streamliners (Super Chief, El Capitan, Chief, San Francisco Chief)"],["1955–1964","Regional & corridor passenger service (Texas Chief, Kansas Cityan, San Diegan, Grand Canyon)"],["1964–1968","Fast mail/express (#7/#8) and priority time-freight service prior to late-1960s retirement"]]
},
"refs": [["American-Rails — ALCO PA-1 specifications & history","american-rails.com"],["Santa Fe Railway Historical & Modeling Society — Horn reference","atsfrr.org"],["Streamliner Schedules — 1951 Super Chief timetable","streamlinerschedules.com"]],
"decoderRefs": [["ESU LokSound 5 Micro DCC Direct Kato USA (58741) Manual","esu.eu"],["ESU Bulletin S0739 — Goodwin/ALCO 12-244 Sound Project","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #176-4102"],["Model","ALCO PA-1 (#54L · ATSF Red & Silver Warbonnet)"],["Decoder","ESU #58741 LokSound 5 Micro DCC Direct Kato USA · ALCO 244 Sound Project (S0739 substitute)"],["DCC Address","54 (Short Address · CV1=54, CV29=2/6)"]],
"speeds": [["Design maximum","80–117 mph depending on gearing (58:25 = 117 mph passenger gearing)."],["Railroad-authorized max","Employee timetable & signal limits govern; class gear rating is not track authority."],["Recommended model top","80 scale mph provisional passenger ceiling on open mainline."],["Mainline cruise","60–75 scale mph clear track (1951 Super Chief averaged 55.9 mph incl. stops across 39 h 45 min)."],["Station / yard / coupling","10–20 scale mph station approach; 5–10 mph yard/turnouts; 2–4 mph passenger diaphragm coupling."],["STT measured SS126","103.0 mph forward / 109.4 mph reverse (December 1, 2026 snapshot)."]],
"service": [["1948–1955 (Premier)","4,000–6,000 hp A-B and A-B-A sets leading Super Chief, El Capitan, Chief & San Francisco Chief"],["1955–1964 (Regional)","Single PA-1 or A-B sets on Texas Chief, Kansas Cityan, San Diegan & Grand Canyon"],["1964–1968 (Mail & Freight)","Fast mail/express (#7/#8) and priority reefer/merchandise freights alongside F7s & GP9s"],["Layout role","Premier Warbonnet ALCO PA-1 express passenger, corridor & fast-mail locomotive"]],
"eraRuns": [
{ "role": "1948–1955 · Flagship Transcontinental Streamliners (A-B-A / A-B-B-A)", "identity": "Santa Fe #54L ALCO PA-1 (Red & Silver Warbonnet) leading 4,000–6,000 hp PA-1/PB-1 sets on the Super Chief, El Capitan, Chief, and San Francisco Chief.", "cars": "Budd & Pullman-Standard corrugated stainless-steel baggage, RPO, 48-seat leg-rest chair cars, Pleasure Dome / Big Dome lounge, Turquoise Room / Fred Harvey diner, 10-6 Regal/Pine sleepers & boat-tail observation.", "prototype": "60–90 mph mainline cruise across Western plains with dynamic braking on Raton, Glorieta, and Cajon Passes.", "model": "Pair #54L with matching PB-1/PA-1 units, engage F4 dynamic brakes on downgrades, and cruise at 65–75 scale mph.", "evidence": ["american-rails.com","streamlinerschedules.com"] },
{ "role": "1955–1964 · Regional & Corridor Passenger (Texas Chief / San Diegan / Grand Canyon)", "identity": "Santa Fe #54L running single or A-B with a PB-1 booster after EMD F7s and E8s assumed top transcontinental assignments.", "cars": "Head-end storage mail/express boxcars, RPO, Budd chair cars, lunch-counter diner & 1–2 Pullman sleepers on overnight corridor schedules.", "prototype": "55–80 mph regional corridor running with frequent intermediate station stops along the Surf Line and midwestern/Texas mainlines.", "model": "Run #54L solo or A-B with a compact 5–7 car regional passenger consist at 55–70 scale mph.", "evidence": ["american-rails.com"] },
{ "role": "1964–1968 · Fast Mail, Express & Late-Career Time Freight", "identity": "Late-career Warbonnet #54L assigned to fast mail/express trains (#7/#8) and time-sensitive merchandise freights prior to retirement.", "cars": "Express boxcars, Santa Fe SFRD mechanical reefers, piggyback (TOFC) flatcars, general merchandise & Santa Fe steel waycar.", "prototype": "45–60 mph priority mail and time-freight service often lashed up with EMD F7s, GP7s, or GP9s.", "model": "Pair #54L with an EMD F7 or GP9 on a fast reefer/express consist at 45–55 scale mph.", "evidence": ["american-rails.com"] }
],
"ops": [
["Multi-unit A-B / A-B-A consisting","Pair #54L with a speed-matched Santa Fe PB-1 booster or trailing PA-1; disable F1 bell and F2 horn on trailing units via CV21/CV22."],
["ALCO 16-244 turbo-lag & throttle handling","Accelerate gradually to protect passenger comfort and showcase the ALCO 244 turbocharger spool-up under load."],
["Dynamic braking & steam-generator operation","Engage F4 dynamic brake grid blowers on descending grades; keep steam-generator heating era-authentic (omit modern HEP)."],
["Era-specific horn & bell discipline","As-built 1948 PA cabs carried opposed Wabco E-2 or Leslie A-200-156 horns, converted to Nathan M5R24 in the 1950s and Leslie S5TR by 1962; ring mechanical bronze bell independently at low speeds."],
["Station, yard & coupling speed control","Approach platforms at 10–20 scale mph, restrict yard/turnout moves to 5–10 mph, and couple onto passenger diaphragms at 2–4 mph."]
],
"equipment": [
["Prime mover","ALCO 16-244 turbocharged V16 (2,000 hp; ESU S0739 12-244 recording is the closest ESU LokSound 5 sound substitute)."],
["Horn & bell","Wabco E-2 / Leslie A-200-156 (1948 as-built), Nathan M5R24 (1950s), or Leslie S5TR (1962+) via CV163; mechanical bronze locomotive bell via CV164=0."],
["Train heating & lighting","Vapor-Clarkson steam generator for passenger cars; directional dual nose headlights and illuminated number boards."]
],
"rec": [
["Address","CV1 = 54","54 · Short address (CV29=2 or 6)","Active 2-digit address (54)"],
["Horn / Bell","CV163 / CV164=0","Leslie A-200 / Nathan M5 · Bronze Bell","Era-accurate Santa Fe PA-1 horn & bell (CV31=16, CV32=0)"],
["Steam / Dyn Brake","CV167 = 0","Vapor-Clarkson Steam Heat + Dynamic Brakes","Keeps 1948–1968 steam-heat behavior active (omit modern HEP)"],
["Top speed","CV5","Optional trim (~195–210) toward 80 scale mph","SS63–SS94 already match 60–75 mph; SS126 measures 103.0 / 109.4 mph"],
["Momentum","CV3=16 / CV4=14","4.0 s accel / 3.5 s decel passenger ramp","Smooth passenger train starts and platform stops"]
],
"forms": [
{"label":"1948–55 Santa Fe Super Chief / El Capitan — A-B-A ALCO PA Warbonnet set","direction":"left","units":[["#54L","Lead PA-1 · Warbonnet","lead",62],["PB-1","PB-1 Booster","box",null],["PA-1","Trailing PA-1","lead",null],["Baggage","ATSF Stainless","box",null],["Coach","Budd Streamlined","box",null],["Dome","Pleasure Dome","dome",null],["Diner","ATSF Stainless","box",null],["Sleeper","10-6 Pullman","box",null],["Observation","Tail Car","observation",null]],"groups":[[3,"6,000 hp A-B-A ALCO PA/PB power"],[6,"Stainless-steel streamlined passenger consist"]],"note":"Premier Santa Fe ALCO PA formation; adjust car count to layout curve radius."},
{"label":"1955–64 Texas Chief / San Diegan — A-B Regional Corridor Consist","direction":"left","units":[["#54L","Lead PA-1 · Warbonnet","lead",62],["PB-1","PB-1 Booster","box",null],["RPO / Bag","Head-End Express","box",null],["Coach","Budd Chair Car","box",null],["Lounge","Lunch-Counter Diner","dome",null],["Sleeper","10-6 Pullman","box",null]],"groups":[[2,"4,000 hp A-B ALCO PA/PB power"],[4,"Regional corridor passenger consist"]],"note":"Medium-length corridor consist ideal for 11-inch to 15-inch N-scale layout curves."},
{"label":"1964–68 Fast Mail & Express — Late-career Warbonnet Consist","direction":"left","units":[["#54L","Lead PA-1 · Warbonnet","lead",62],["F7B","EMD Booster","box",null],["Express Box","ATSF Head-End","box",null],["Reefer","SFRD Mechanical","box",null],["TOFC Flat","Piggyback","box",null],["Waycar","ATSF Caboose","caboose",null]],"groups":[[2,"Mixed ALCO/EMD power"],[4,"Fast mail & express consist"]],"note":"Represents late-1960s fast mail/express (#7/#8) and priority time-freight service."}
],
"design": "80–117 mph", "top": "80 mph", "cruise": "60–75 mph",
"anchors": [[15,11.6,14.1],[32,30.5,28.9],[63,60.2,55.6],[94,91.5,84.0],[126,103.0,109.4]],
"anchorNote": "STT snapshot, December 1, 2026. SS63–SS94 (55.6–91.5 mph) align closely with the 60–75 mph mainline passenger cruising band.",
"calibrationNote": "SS63–SS94 sit squarely in the passenger cruising band; trim CV5 (~195–210) only if you want SS126 capped at 80 scale mph.",
"photoCaption": "Kato N #176-4102 — Santa Fe ALCO PA-1 #54L (Warbonnet)",
"decoderNote": "ESU #58741 LokSound 5 Micro DCC Direct Kato USA (Manufacturer ID 151) · Hardware ships blank from ESU; verify loaded ALCO 244 sound file (ESU S0739 12-244 substitute) before editing SoundCVs.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Gyralite"],["F6","Mars Light"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Lower Headlight","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1 (Gyralite)","AUX2 (Mars / Number Boards)","Flange Squeal","ALCO 244 Startup / Mute","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Sanding Valve","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional lower nose headlight (dims with F12).","F4":"Dynamic brake grid blower sound.","F5":"AUX1 upper nose Gyralite/warning light if wired on Kato board.","F6":"AUX2 secondary warning light / number boards if wired.","F8":"ALCO 244 prime mover startup/shutdown sequence.","F9":"Drive Hold — locks speed while allowing manual prime mover notching.","F10":"Independent locomotive brake.","F12":"Rule 17 headlight dimmer.","F14":"Manual air dryer / spitter valve release.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV163 (SoundCV9)","title":"Air Horn Selection (ESU North American / S0739 Pack · CV31=16, CV32=0)","rows":[["0","Leslie A-200 Single-Chime (Default)","Recommended — authentic 1948 as-built Santa Fe 51-class PA-1 horn"],["1","Nathan M5 5-Chime","Recommended Alt — 1950s Santa Fe passenger conversion horn"],["2","Leslie S-5T 5-Chime","Alternate — 1962+ Santa Fe passenger horn standard"],["3","Wabco E-2 Single-Chime","Alternate — early opposed PA-1 horn option"],["4","Leslie S-3L 3-Chime","Alternate North American 3-chime horn"],["5","Nathan K3LA 3-Chime","Alternate modern excursion horn"]]},
{"cv":"CV164 (SoundCV10)","title":"Bell Selection & Stroke Rate (ALCO 244 Sound Pack · CV31=16, CV32=0)","rows":[["0","Mechanical Bronze Bell — Slow Cadence (Default)","Recommended — authentic 1940s/50s ALCO passenger bronze bell"],["1","Mechanical Bronze Bell — Fast Cadence","Alternate faster clapper rate"],["2","Steel Locomotive Bell — Standard","Alternate replacement steel bell"],["3","E-Bell Electronic Bell","Not prototypical for 1948–1968 Santa Fe PA-1"]]},
{"cv":"CV165 (SoundCV11)","title":"Brake Shoe Squeal & Air Brake Release Type (CV31=16, CV32=0)","rows":[["0","Cast-Iron Brake Shoes · 24RL Automatic Brake (Default)","Recommended — era-exact 1948–1968 ALCO PA-1 Westinghouse 24RL brake valve"],["1","Composition Brake Shoes · 26L Brake Valve","Alternate modern excursion / rebuilt brake equipment"],["2","Heavy Passenger Brake Squeal Threshold","Triggers squeal earlier on long station platform stops"]]},
{"cv":"CV166 (SoundCV12)","title":"Air Compressor Type & Governor Cycle (CV31=16, CV32=0)","rows":[["0","Mechanical Shaft-Driven Gardner-Denver WXO Compressor (Default)","Recommended — authentic ALCO PA-1 shaft-driven compressor tied to engine RPM"],["1","Electric / High-Cycle Compressor","Alternate rapid-recovery compressor cadence"]]},
{"cv":"CV167 (SoundCV13)","title":"Train Heating (Steam Generator vs. HEP) & Dynamic Brake Mode (CV31=16, CV32=0)","rows":[["0","Vapor-Clarkson Steam Generator + Dynamic Brakes (Default)","Recommended — era-exact 1948–1968 Santa Fe passenger steam heat (no modern HEP)"],["1","Steam Generator Only (No Dynamic Brake Grid Blower)","For non-dynamic-brake PA-1 rosters"],["2","Modern HEP Mode (Constant High-RPM Prime Mover)","Not prototypical for Santa Fe #54L — use only if simulating a modern HEP excursion rebuild"]]},
{"cv":"CV168 (SoundCV14)","title":"Air Dryer / Spitter Valve & Random Boiler Blowdown Sounds (CV31=16, CV32=0)","rows":[["0","Automatic Steam-Generator Blowdown & Air Spitter (Default)","Recommended — periodic steam-boiler vent and air-reservoir release while idling"],["1","Reduced Random Interval","Less frequent idle blowdown/spitter sounds"],["2","Disabled (Manual F14 Spitter Only)","Triggers air release only when pressing F14"]]},
{"cv":"CV124","title":"Prime Mover Startup Delay & Switching / Drive Hold Logic","rows":[["4","Startup Delay Enabled (Default)","Holds loco stationary while ALCO 16-244 cranks and builds oil pressure on F8"],["0","Immediate Move (Bypass Startup Delay)","Allows throttle response immediately without waiting for cranking sequence"],["20","Startup Delay + Optional Function Logic","Adds extended ESU logic behavior per sound project map"]]},
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to measure motor back-EMF and auto-populate CV51–CV56"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (CV19 Active)","rows":[["CV21 = 0","Disable F1–F8 on trailing PB-1/PA-1","Prevents trailing booster from blowing horn or ringing bell in A-B-A consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing units","Keeps directional headlights lit only on lead #54L"]]}
],
"cv": [
["1","Short address","54","Active 2-digit address when CV29 bit 5 = 0 (default 3 until programmed)"],
["2","Start voltage (Vstart)","2","Smooth 11.6 / 14.1 mph start at SS15"],
["3","Acceleration momentum","16","ESU uses 0.25 s per unit (16 = 4.0 s smooth passenger departure)"],
["4","Deceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s gradual platform braking)"],
["5","Maximum speed (Vhigh)","255","Measured 103.0 / 109.4 mph at SS126; reduce (~195–210) to cap near 80 scale mph"],
["6","Midpoint speed (Vmid)","88","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to loaded sound project defaults"],
["19","Consist address","0","Set 1–127 when consisted with Santa Fe PB-1 or trailing PA-1"],
["21 / 22","Consist function active","0 / 0","Controls which functions respond to consist address CV19"],
["29","Configuration","2","Bit 1 (28/128 speed steps) + short address 54; disable Bit 2 analog if DCC-only"],
["31 / 32","Index registers","16 / 0","Must be set (CV31=16, CV32=0 or 1) before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated automatically via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 103.0 fwd / 109.4 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while ALCO 244 prime mover cranks"],
["163 / 164","SoundCV9 / SoundCV10","0 / 0","Selects airhorn and mechanical bronze bell variants in loaded ESU sound file"],
["165 / 166","SoundCV11 / SoundCV12","0 / 0","Selects cast-iron brake squeal / 24RL valve and Gardner-Denver WXO compressor"],
["167 / 168","SoundCV13 / SoundCV14","0 / 0","Selects Vapor-Clarkson steam heat + dynamic brake mode and boiler blowdown/spitter"]
],
"volume": [
["Master volume","CV63","0–192 (128 typical)","Global decoder audio ceiling"],
["Prime mover (Slot 1)","CV259 (CV31=16, CV32=1)","0–128","ALCO 16-244 turbocharged V16 exhaust chug"],
["Playable horn (Slot 3)","CV275 (CV31=16, CV32=1)","0–128","Wabco E-2 / Leslie A-200 / Nathan M5 horn volume"],
["Bronze bell (Slot 4)","CV283 (CV31=16, CV32=1)","0–128","Mechanical bronze locomotive bell volume"],
["Coupler clank (Slot 5)","CV291 (CV31=16, CV32=1)","0–128","Coupling / uncoupling impact audio"],
["Dynamic brake (Slot 6)","CV299 (CV31=16, CV32=1)","0–128","Dynamic brake grid blower airflow"],
["Air compressor (Slot 7)","CV307 (CV31=16, CV32=1)","0–128","Gardner-Denver WXO mechanical air compressor pump"],
["Brake squeal (Slot 8)","CV315 (CV31=16, CV32=1)","0–128","Cast-iron passenger brake shoe squeal"]
],
"lights": [
["Lower Headlight","F0 (Fwd · Aux0f)","Directional warm-white nose headlight on Kato board; dims via F12 Rule 17"],
["Upper Gyralite / Mars","F5 / F6 (AUX1 / AUX2)","Optional oscillating nose warning light if wired to AUX1/AUX2 pads on ESU 58741"],
["Rear Light","F0 (Rev · Aux0r)","Directional rear light on Kato board (active in reverse if wired)"]
],
"bench": [
["1. Readback & sound project check","Verify address 54 (CV1=54, CV29=2) and Manufacturer ID 151 (CV8); confirm ALCO 244 sound file (ESU S0739) is loaded on ESU 58741."],
["2. Speed ceiling calibration","SS63–SS94 (55.6–91.5 mph) already match mainline passenger cruising; lower CV5 (~195–210) if you want SS126 capped at 80 scale mph."],
["3. SoundCV era configuration","Confirm CV163=0/1 (Leslie A-200 / Nathan M5), CV164=0 (bronze bell), CV165=0 (24RL cast-iron brakes), and CV167=0 (steam heat + dynamic brakes)."],
["4. Sound & function verification","Test F8 ALCO 244 turbo-lag startup, F2 horn, F1 bronze bell, F4 dynamic brake blower, F9 Drive Hold, and F12 headlight dimmer."]
],
"factoryScope": "ESU 58741 LokSound 5 Micro DCC Direct Kato USA reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1)"
});
Object.assign(window.b2Profile['62'], { addressText: '54 (Short address · CV1=54, CV29=2/6)' });
// === BATCH: INDICES 63-67 (GOLD STANDARD) ===
addTrain(63, {
"addr": 81, "decType": "paragon4",
"title": "Santa Fe #81L (80 class) — EMD E8A Warbonnet streamlined passenger cab unit",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in 1952 as part of Santa Fe's 80-class passenger cab fleet (#80L–#87L; 450 E8As built industry-wide between 1949 and 1954), #81L combined twin 12-cylinder 567B two-stroke V12 prime movers for 2,250 hp on A1A-A1A high-speed passenger trucks with dual Vapor-Clarkson steam generators, dynamic brakes, and an upper oscillating Mars warning light.",
"Dressed in the iconic red-and-silver Warbonnet livery, #81L led premier transcontinental and regional Santa Fe streamliners including the Super Chief, El Capitan, Texas Chief, Kansas Cityan, and San Diegan in 4,500–6,750 hp A-B, A-B-A, and A-B-B-A sets alongside matching E8B boosters (#80A–#87A) before retiring ahead of Amtrak in 1971."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (1949–1954; ATSF #81L built 1952)"],["Model / class","EMD E8A (Santa Fe 80-class Warbonnet streamlined passenger cab unit, #80L–#87L)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","A1A-A1A (two 3-axle outside-swing-hanger passenger trucks; outer axles powered, center axle idler)"]],
"Engine & electrical": [["Prime movers","Two EMD 12-567B Roots-blown two-stroke 45-degree V12 diesels (1,125 hp each @ 800 rpm; 2,250 hp total)"],["Generators / motors","Two EMD D15 DC main generators with D14 alternators; 4 × EMD D27 DC traction motors"],["Gearing & max speed","57:20 (85 mph), 55:22 (98 mph), or 52:25 (117 mph high-speed passenger gearing)"]],
"Dimensions & capacity": [["Length / height / width","70 ft 3 in over couplers; 14 ft 10½ in height; 10 ft 8 in width"],["Wheels / wheelbase","36 in wheels; 14 ft 1 in passenger truck wheelbase; 43 ft 0 in truck centers"],["Weight & adhesion","316,500 lb working order (~211,000 lb adhesive weight on four powered axles)"],["Fuel, water & sand","1,200 US gal diesel fuel · 1,350 US gal steam-generator water · 16 cu ft sand"]],
"Performance & braking": [["Tractive effort","53,000 lbf starting (25% adhesion); 27,000 lbf continuous @ 25 mph (55:22 gearing)"],["Braking & warning","Westinghouse 24RL air brakes; dynamic brakes; dual Vapor-Clarkson steam generators; upper nose Mars light"]],
"Ownership, numbering & career": [["1952–1967","Santa Fe 80-class Warbonnet flagship streamliners (Super Chief, El Capitan, Texas Chief, Kansas Cityan)"],["1967–1971","San Diegan Surf Line corridor and secondary regional passenger / mail trains prior to Amtrak"]]
},
"refs": [["Wikipedia — EMD E8 specifications & production history","wikipedia.org"],["Santa Fe Railway Historical & Modeling Society — Horn & E-unit reference","atsfrr.org"]],
"decoderRefs": [["Broadway Limited Imports — Paragon4 Diesel Technical Reference Manual","broadway-limited2.com"]],
"owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #8810"],["Model","EMD E8A (#81L · ATSF Red & Silver Warbonnet)"],["Decoder","BLI Paragon4 Diesel · Factory Twin EMD 12-567B Sound & DC/DCC"],["DCC Address","81 (Short Address · CV1=81, CV29=2/6)"]],
"speeds": [["Design maximum","85–117 mph depending on gearing (52:25 = 117 mph passenger gearing)."],["Railroad-authorized max","Employee timetable & signal limits govern; class gear rating is not track authority."],["Recommended model top","85 scale mph on open mainline passenger runs."],["Mainline cruise","65–85 scale mph clear track; 40–55 mph on mountain grades."],["Station / yard / coupling","10–20 scale mph platform approach; 5–10 mph yard/turnouts; 2–4 mph passenger diaphragm coupling."],["STT measured SS126","100.0 mph forward / 110.7 mph reverse (December 1, 2026 snapshot)."]],
"service": [["1952–1967 (Premier)","A-B-A and A-B-B-A sets leading Super Chief, El Capitan, Texas Chief & Kansas Cityan"],["1967–1971 (Regional)","Single E8A or A-B sets on San Diegan, Grand Canyon & fast mail/express schedules"],["Layout role","High-speed Warbonnet E8A streamlined passenger lead locomotive"]],
"eraRuns": [
{ "role": "1952–1967 · Premier Santa Fe Warbonnet Streamliner (A-B-A / A-B-B-A)", "identity": "Santa Fe #81L EMD E8A (Red & Silver Warbonnet with upper Mars light) leading 4,500–6,750 hp E8A/E8B sets on the Super Chief and Texas Chief.", "cars": "Budd & Pullman-Standard corrugated stainless-steel baggage, RPO, 48-seat leg-rest coaches, Pleasure Dome / Big Dome lounge, Fred Harvey diner, 10-6 sleepers & boat-tail observation.", "prototype": "65–95 mph high-speed running across Illinois, Kansas, Oklahoma, Texas, and California mainlines.", "model": "Pair #81L with an E8B booster, activate F7 upper Mars light, and cruise at 65–85 scale mph.", "evidence": ["wikipedia.org"] },
{ "role": "1967–1971 · San Diegan Surf Line & Late-Era Regional Corridor", "identity": "Single #81L or A-B E8 set hauling shorter regional corridor and mail/express consists ahead of the May 1971 Amtrak transition.", "cars": "Head-end baggage/express cars, 4–6 Budd corrugated chair cars, snack/lounge car & 1–2 sleepers on overnight regional turns.", "prototype": "55–80 mph corridor schedules with frequent station stops along the Los Angeles–San Diego Surf Line and midwestern branches.", "model": "Run #81L solo with a compact 5–7 car Budd chair/baggage consist at 55–75 scale mph.", "evidence": ["atsfrr.org"] }
],
"ops": [
["Upper nose Mars light discipline","F0 controls main lower headlight; toggle F7 upper oscillating Mars warning light on mainline passenger runs and extinguish in yards/terminals."],
["Twin 12-567B prime mover handling","Enjoy the staggered dual-engine startup and harmonic beat; use F5/F6 manual RPM notching when accelerating heavy passenger consists."],
["Dynamic braking & steam-generator heat","Engage F4 dynamic brake grid blowers on descending grades; maintain era-authentic dual steam-generator heating (omit modern HEP)."],
["Era-specific horn & bell usage","Santa Fe 80-class E8As carried Leslie A-200 / Nathan M5R24 (1950s) and Leslie S5TR (1962+) horns with mechanical bronze locomotive bell."],
["Station, yard & coupling speed control","Approach station platforms at 10–20 scale mph, restrict yard/turnout moves to 5–10 mph, and couple onto passenger diaphragms at 2–4 mph."]
],
"equipment": [
["Prime movers","Twin EMD 12-567B Roots-blown V12 diesels (2,250 hp combined; factory BLI Paragon4 dual-engine sound recording)."],
["Horn & bell","Matched Santa Fe multi-chime passenger air horn (CV224=0) and mechanical bronze bell (CV223=0)."],
["Train heating & lighting","Dual Vapor-Clarkson steam generators; directional lower headlight, upper oscillating Mars light (F7), and illuminated number boards."]
],
"rec": [
["Address","CV1 = 81","81 · Short address (CV29=2 or 6)","Active 2-digit address (81)"],
["Horn / Bell","CV224=0 / CV223=0","Matched E8 Multi-Chime · Bronze Bell","Retain BLI factory Santa Fe E8 passenger horn & bell defaults"],
["Top speed","CV5 = 220","Optional slight trim toward 85 scale mph","SS94 is 90.0 / 91.9 mph; SS126 measures 100.0 / 110.7 mph"],
["Momentum","CV3=5 / CV4=5","Smooth passenger acceleration & braking","Realistic inertia for streamlined passenger consists"]
],
"forms": [
{"label":"1952–67 Santa Fe Texas Chief / Super Chief — A-B-A EMD E8 Warbonnet set","direction":"left","units":[["#81L","Lead E8A · Warbonnet","lead",63],["E8B","E8B Booster","box",null],["E8A","Trailing E8A","lead",null],["Baggage","ATSF Stainless","box",null],["Coach","Budd Streamlined","box",null],["Dome","Pleasure Dome","dome",null],["Diner","ATSF Stainless","box",null],["Sleeper","10-6 Pullman","box",null],["Observation","Tail Car","observation",null]],"groups":[[3,"6,750 hp A-B-A EMD E8 power"],[6,"Stainless-steel streamlined passenger consist"]],"note":"Premier Santa Fe E8A/E8B formation; adjust car count to layout curve radius."},
{"label":"1967–71 San Diegan / Regional Corridor — Single E8A consist","direction":"left","units":[["#81L","Lead E8A · Warbonnet","lead",63],["Baggage","Express / Mail","box",null],["Coach","Budd Chair Car","box",null],["Coach","Budd Chair Car","box",null],["Lounge","Snack / Lounge","dome",null]],"groups":[[1,"2,250 hp single E8A"],[4,"Short regional corridor consist"]],"note":"Compact 5-car formation ideal for medium-radius N-scale layouts."}
],
"design": "85–117 mph", "top": "85 mph", "cruise": "65–85 mph",
"anchors": [[15,16.6,17.1],[32,26.4,27.3],[63,43.1,44.4],[94,90.0,91.9],[126,100.0,110.7]],
"anchorNote": "STT snapshot, December 1, 2026. SS94 (90.0 / 91.9 mph) aligns closely with the 85 mph model passenger target.",
"calibrationNote": "SS94 sits right near 85 mph; lower CV5 slightly (~215–225) only if you want SS126 capped at 85 scale mph.",
"photoCaption": "Broadway Limited Imports N #8810 — Santa Fe EMD E8A #81L (Warbonnet)",
"decoderNote": "BLI Paragon4 Diesel · Factory Twin EMD 12-567B Sound & DC/DCC (Manufacturer ID 38). Factory default address is 3 unless already programmed to 81.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","RPM Up"],["F6","RPM Down"],["F7","Mars Light"],["F8","Mute"],["F9","Startup"],["F10","Fan"],["F11","Air Rel"],["F12","Brake"]],
"fnFactory": ["Lower Headlight","Bell","Horn","Coupler","Dynamic Brake / Grid Blower","Manual RPM Up","Manual RPM Down","Upper Mars Light","Mute / Master Volume","Twin 567B Startup / Shutdown","Cooling Fan","Air Release","Brake Set / Release","Grade Crossing Horn","Sanding Valve","Cab Chatter","Short Horn","Long Horn","Compressor"],
"functionNotes": {"F0":"Lower nose headlight (directional).","F4":"Dynamic brake grid blower sound.","F5":"Manual prime mover notch up.","F6":"Manual prime mover notch down.","F7":"Upper nose oscillating Mars warning light.","F8":"Mute / volume step.","F9":"Twin EMD 12-567B startup/shutdown sequence.","F12":"Independent brake set/release."},
"choice": [
{"cv":"CV224","title":"Whistle / Air Horn Selection (BLI Paragon4 E8)","rows":[["0","Factory Matched E8 Multi-Chime Horn (Default)","Recommended — matched Santa Fe passenger multi-chime horn"],["1","Alternate Horn #1","Alternate BLI diesel horn option (verify on bench)"],["2","Alternate Horn #2","Alternate BLI diesel horn option (verify on bench)"]]},
{"cv":"CV223","title":"Bell Selection & Cadence (BLI Paragon4 E8)","rows":[["0","Mechanical Bronze Bell #1 (Default)","Recommended — authentic 1950s EMD passenger bell"],["1","Mechanical Bell #2","Alternate bell stroke rate"]]},
{"cv":"CV190 / CV191","title":"Upper Mars Light & Lighting Effect Configuration","rows":[["Default","F7 Oscillating Mars Warning Beam","Recommended — authentic Santa Fe 80-class upper nose Mars light"],["Adjust","CV190 / CV191","Configure oscillation rate and intensity per BLI Paragon4 lighting table"]]},
{"cv":"CV19 / CV21 / CV22","title":"Advanced Consist Function Mapping (E8A + E8B Set)","rows":[["CV19 = 1–127","Assign shared consist address","Pairs #81L cleanly with matching BLI E8B booster"],["CV21 / CV22 = 0","Disable horn/bell/headlight on trailing E8B","Keeps horn, bell, and nose headlights active only on lead #81L"]]}
],
"cv": [
["1","Short address","81","Active 2-digit address when CV29 bit 5 = 0 (factory default 3)"],
["2","V Start","2","Smooth slow crawl at SS1"],
["3","Acceleration Rate","5","Gradual passenger train departure"],
["4","Deceleration Rate","5","Smooth station platform stopping"],
["5","V High","220","Adjust via bidirectional measurement toward 85 scale mph ceiling"],
["6","V Mid","110","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["19","Consist address","0","Set 1–127 when consisted with E8B booster"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","2","Bit 1 (28/128 steps) + short address 81; disable Bit 2 analog if DCC-only"],
["133","Master Volume","128","Range 0–255; global Paragon4 audio output level"],
["134","Horn Volume","128","Range 0–255; multi-chime horn balance"],
["135","Bell Volume","128","Range 0–255; mechanical bronze bell balance"],
["136","Prime Mover Volume","128","Range 0–255; twin 12-567B diesel exhaust level"],
["223","Bell Selection","0","Selects mechanical bronze bell variant"],
["224","Horn Selection","0","Selects matched E8 passenger horn variant"]
],
"volume": [
["Master volume","CV133","0–255 (128 default)","Global Paragon4 sound output level"],
["Horn volume","CV134","0–255 (128 default)","Multi-chime passenger horn level"],
["Bell volume","CV135","0–255 (128 default)","Mechanical bronze bell level"],
["Prime mover","CV136","0–255 (128 default)","Twin EMD 12-567B diesel exhaust cadence"],
["Dynamic brake","CV137","0–255 (128 default)","Dynamic brake grid blower volume"],
["Air compressor","CV138","0–255 (128 default)","Mechanical air compressor volume"]
],
"lights": [
["Lower Headlight","F0 (Fwd)","Directional warm-white lower nose headlight"],
["Upper Mars Light","F7","Oscillating nose Mars warning beam for mainline passenger runs"]
],
"bench": [
["1. Readback & address check","Verify short address 81 (CV1=81, CV29=2) and Manufacturer ID 38 (CV8) on programming track."],
["2. Speed ceiling calibration","SS94 is 90.0 / 91.9 mph; lower CV5 (~215–225) if you want SS126 capped at 85 scale mph."],
["3. Mars light & dual-567 check","Test F9 twin-567B startup cadence, F7 upper oscillating Mars light, F2 horn, and F1 bronze bell."]
],
"factoryScope": "BLI Paragon4 Diesel (EMD E8A) reference",
"volumeScope": "BLI Paragon4 individual channel CVs (CV133–CV138)"
});
Object.assign(window.b2Profile['63'], { addressText: '81 (Short address · CV1=81, CV29=2/6)' });
addTrain(64, {
"addr": 5941, "decType": "dz",
"title": "Santa Fe #5941 — EMD F40PH Model Power Warbonnet representation (prototype FP45 road number)",
"intro": [
"General Motors Electro-Motive Division (EMD) introduced the 3,000 hp four-axle F40PH in 1976 for Amtrak and commuter railroads, pairing a turbocharged 16-cylinder 645E3 prime mover with an engine-driven 480V AC Head-End Power (HEP) alternator inside a full-width cowl carbody.",
"Commercial discrepancy note: Model Power catalog #7544 decorated an F40PH cowl body in Santa Fe red-and-silver Warbonnet as #5941. In real life, Santa Fe never rostered F40PH locomotives—prototype Santa Fe #5941 was a six-axle EMD FP45 passenger cowl locomotive (built in December 1967 as #101, renumbered #5941 in 1970, and later rebuilt to #93). This profile preserves the commercial Model Power F40PH identity while documenting the prototype distinction, equipped with a Digitrax DH126D silent mobile decoder."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois — F40PH class"],["Model / variant","EMD F40PH (Model Power #7544 commercial Warbonnet #5941; prototype #5941 was an EMD FP45)"],["Production","1976–1992 (F40PH class; prototype ATSF #101/#5941 FP45 built Dec 1967)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (four powered axles, Blomberg M trucks on F40PH model; prototype #5941 FP45 was C-C)"]],
"Engine & electrical": [["Prime mover","EMD 16-645E3 turbocharged two-stroke V16 (F40PH class reference)"],["Rated power","3,000 hp (early F40PH) / 3,200 hp (later F40PH-2; prototype FP45 was 3,600 hp 20-645E3)"],["Generator / motors","EMD AR10 AC alternator + D14/HEP alternator; 4 × EMD D77 DC traction motors"],["Gearing & max speed","57:20 (103 mph standard F40PH gearing; up to 110 mph on Amtrak corridors)"]],
"Dimensions & capacity": [["Length / height / width","56 ft 2 in over couplers; 15 ft 7 in height; 10 ft 7 in width (F40PH class)"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg M truck wheelbase; 34 ft 0 in truck centers"],["Weight & fuel","260,000–262,000 lb working order; 1,800 US gal fuel tank (F40PH class)"]],
"Performance & braking": [["Tractive effort","65,000 lbf starting (25% adhesion); 38,240 lbf continuous @ 23.5 mph (57:20 gearing)"],["Braking & HEP","WABCO 26L air brakes; dynamic brakes; engine-driven 480V AC Head-End Power alternator"]],
"Ownership, numbering & career": [["Commercial model","Model Power #7544 N-scale EMD F40PH decorated in Santa Fe red & silver Warbonnet #5941"],["Prototype #5941 career","Real ATSF #5941 was a 1967 EMD FP45 (ex-#101, renumbered 1970, rebuilt to #93 in 1989)"]]
},
"refs": [["Wikipedia — EMD F40PH specifications & production history","wikipedia.org"],["Santa Fe FP45 #5941 renumbering & history roster","trainweb.us"]],
"decoderRefs": [["Digitrax DH126D 1.5 A Wired Mobile Decoder Manual","digitrax.com"]],
"owned": [["Scale / Maker","N (1:160) · Model Power #7544"],["Model","EMD F40PH (#5941 · Commercial ATSF Warbonnet Decoration)"],["Decoder","Digitrax DH126D (1.5 A Silent Motor & FX3 Lighting Decoder)"],["DCC Address","5941 (Long Address · CV17=215, CV18=53, CV29=34/38)"]],
"speeds": [["Design maximum","103–110 mph (F40PH class 57:20 passenger gearing reference)."],["Railroad-authorized max","Employee timetable & signal limits govern; class gear rating is not track authority."],["Recommended model top","80 scale mph on open mainline passenger runs."],["Mainline cruise","55–75 scale mph passenger service; 40–55 mph on mountain grades."],["Station / yard / coupling","10–20 scale mph platform approach; 5–10 mph yard/turnouts; 2–4 mph passenger coupling."],["Measured model speed","No STT speed anchors recorded in December 1, 2026 snapshot; time over a measured section."]],
"service": [["Layout passenger role","Santa Fe Warbonnet passenger train lead unit (standing in for Santa Fe FP45 #5941 or excursion specials)"],["Prototype #5941 service","Super Chief, El Capitan, San Francisco Chief (1967–1971) and fast intermodal/Super C freight (1971–1989)"],["Layout role","Streamlined Warbonnet cowl passenger locomotive"]],
"eraRuns": [
{ "role": "1970–1971 · Santa Fe Pre-Amtrak Warbonnet Streamliner Stand-In", "identity": "Warbonnet cowl #5941 leading Santa Fe stainless-steel passenger trains on the Super Chief / El Capitan corridor.", "cars": "Budd stainless-steel baggage, Hi-Level El Capitan chair cars, Pleasure Dome / Sky Lounge, diner & 10-6 Pullman sleepers.", "prototype": "Prototype ATSF #5941 (FP45) hauled flagship Santa Fe streamliners at 70–90 mph prior to May 1971.", "model": "Operate #5941 on a Warbonnet streamlined consist at 55–75 scale mph on open mainline.", "evidence": ["trainweb.us"] },
{ "role": "1980s–1990s · Santa Fe Business Car Special / Excursion Passenger", "identity": "Single Warbonnet cowl locomotive hauling Santa Fe executive business cars or excursion specials.", "cars": "ATSF heavyweight/streamlined business cars, dome lounge, open-platform observation & support tool car.", "prototype": "55–70 mph special passenger and inspection train service across the Santa Fe system.", "model": "Run #5941 solo with a 4–6 car Santa Fe business/excursion consist at 50–65 scale mph.", "evidence": ["wikipedia.org"] }
],
"ops": [
["Smooth passenger throttle handling","Use gradual throttle steps and early braking ahead of station stops; pause completely before reversing direction."],
["Silent decoder motor & light check","DH126D provides silent motor and FX3 lighting control (no onboard sound); verify directional headlight polarity."],
["Speed calibration on test track","Because no STT anchors exist in the Dec 1, 2026 snapshot, measure over a timed track section and set CV2, CV6, and CV5."],
["Multi-unit consisting","If consisted with a sound-equipped unit, match crawl and cruising speeds via CV2/CV6/CV5 before coupling."]
],
"equipment": [
["Prime mover","EMD 16-645E3 turbocharged V16 (F40PH class reference; model is silent DCC without sound)."],
["Lighting","Directional front headlight wired to F0F (verify physical bulb/LED resistor on Model Power chassis)."],
["Control","Digitrax DH126D 1.5 A wired mobile decoder with FX3 lighting and Scaleable Speed Stabilization (BEMF)."]
],
"rec": [
["Address","CV17=215 / CV18=53","5941 · Long address (CV29=34 or 38)","Active 4-digit address (5941)"],
["Speed curve","CV2 / CV6 / CV5","Calibrate smooth crawl and ~80 scale mph ceiling","No STT snapshot recorded; verify both directions on bench"],
["Momentum","CV3=4 / CV4=4","Mild passenger acceleration & braking momentum","Smooths starts and station stops on silent motor drive"],
["BEMF Stabilization","CV57 = 6","Digitrax Scaleable Speed Stabilization","Maintains steady speed on grades and curves"]
],
"forms": [
{"label":"Santa Fe Warbonnet Streamliner — Illustrative #5941 Cowl Consist","direction":"left","units":[["#5941","F40PH Model · Warbonnet","lead",64],["Baggage","ATSF Stainless","box",null],["Coach","Hi-Level / Budd","box",null],["Dome","Pleasure Dome","dome",null],["Diner","ATSF Stainless","box",null],["Observation","Tail Car","observation",null]],"groups":[[1,"Warbonnet cowl power"],[5,"Santa Fe streamlined passenger consist"]],"note":"Illustrative Warbonnet passenger formation for Model Power #5941."},
{"label":"Santa Fe Business Car / Excursion Special — Short Consist","direction":"left","units":[["#5941","F40PH Model · Warbonnet","lead",64],["Power Car","Baggage / Dorm","box",null],["Dome","Track Inspection","dome",null],["Business Car","ATSF Observation","observation",null]],"groups":[[1,"Warbonnet cowl power"],[3,"Executive / excursion consist"]],"note":"Compact 4-car special train suited to any N-scale layout."}
],
"design": "103–110 mph (F40PH ref)", "top": "80 mph", "cruise": "55–75 mph",
"anchors": [],
"anchorNote": "No STT anchors recorded in December 1, 2026 snapshot. Time over a measured track section to calibrate CV2/CV6/CV5.",
"calibrationNote": "Unmeasured in Dec 1, 2026 STT snapshot; calibrate CV2 for smooth crawl and CV5 for ~80 scale mph top speed.",
"photoCaption": "Model Power N #7544 — Santa Fe EMD F40PH #5941 (Warbonnet)",
"decoderNote": "Digitrax DH126D 1.5 A wired mobile decoder (silent motor & FX3 lighting; Manufacturer ID 129).",
"saved": [["F0","Light"],["F6","Switching"]],
"fnFactory": ["Directional Headlights (F0F / F0R)","Function 1 (Green)","Function 2 (Violet)","—","—","—","Switching Speed (CV54)"],
"functionNotes": {"F0":"Directional front/rear lighting according to physical chassis wiring.","F6":"Halves throttle speed when Switching Speed is enabled in CV54."},
"choice": [
{"cv":"CV29","title":"Address Mode & Analog Conversion (Digitrax DH126D)","rows":[["34","Long Address 5941 · 28/128 Steps · Analog Off (Recommended)","Prevents DC runaway on DCC layout while enabling 4-digit address 5941"],["38","Long Address 5941 · 28/128 Steps · Analog On","Allows DC power-pack operation if needed"]]},
{"cv":"CV54 / CV57","title":"Digitrax Switching Speed & BEMF Stabilization","rows":[["CV54 = 1","Enable F6 Switching Speed","Halves speed on F6 for precision terminal/yard spotting"],["CV57 = 6","Digitrax BEMF Droop / Stabilization (Default)","Recommended — smooths motor speed across curves and grades"]]},
{"cv":"CV49 / CV50","title":"FX3 Directional Headlight Effect","rows":[["0","Normal Directional On/Off (Default)","Recommended — standard forward/reverse directional lighting"],["104","Rule 17 Dimmable Headlight","Dims headlight automatically when stopped or reversed"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","0","Increase slightly (e.g., 4–12) for smooth crawl at SS1"],
["3","Acceleration rate","4","Mild momentum for smooth passenger starts"],
["4","Deceleration rate","4","Mild momentum for gradual station stops"],
["5","Max voltage (Vhigh)","0","0 = max; lower (~170–210) to cap top speed around 80 scale mph"],
["6","Mid voltage (Vmid)","0","Set roughly halfway between CV2 and CV5 for linear throttle feel"],
["8","Manufacturer ID","129","Read-only 129 (Digitrax); write 8 only for intentional factory reset"],
["17 / 18","Extended address","215 / 53","Encodes long 4-digit address 5941"],
["19","Consist address","0","Set 1–127 when consisted with another locomotive"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 5941); Analog disabled"],
["49 / 50","FX3 Light Effects","0 / 0","Normal directional forward/reverse lighting"],
["54","Switching speed","0","Set to 1 to enable F6 half-speed switching mode"],
["57","BEMF Stabilization","6","Digitrax Scaleable Speed Stabilization (0–15)"]
],
"volume": [
["Audio capability","None","Silent motor/light decoder","Digitrax DH126D has no onboard sound or speaker"]
],
"lights": [
["Front Headlight","F0 (Fwd · White wire)","Directional forward headlight on Model Power chassis"],
["Rear Light","F0 (Rev · Yellow wire)","Active in reverse if rear lamp is wired"]
],
"bench": [
["1. Readback & address check","Verify long address 5941 (CV17=215, CV18=53, CV29=34) and Manufacturer ID 129 (CV8)."],
["2. Timed speed calibration","Measure forward/reverse speed over a known track distance and set CV2, CV6, and CV5 toward 80 scale mph."],
["3. Headlight & motor check","Verify F0 directional headlight illuminates cleanly and motor runs smoothly without binding."]
],
"factoryScope": "Digitrax DH126D mobile decoder reference",
"volumeScope": "Non-sound mobile decoder"
});
Object.assign(window.b2Profile['64'], { addressText: '5941 (Long address · CV17=215, CV18=53, CV29=34)' });
addTrain(65, {
"addr": 8731, "decType": "dz",
"title": "Santa Fe #8731 — ALCO RS-11 MRC/Mehano road-switcher representation (prototype U36C road number)",
"intro": [
"Introduced by the American Locomotive Company (ALCO) in 1956, the RS-11 was a 1,800 hp four-axle (B-B) road-switcher powered by ALCO's turbocharged 12-cylinder 251B four-stroke V12 prime mover, engineered to compete directly with EMD's GP9 across general freight and branchline service.",
"Commercial discrepancy note: This N-scale model is an MRC/Mehano (Yugoslavia) release decorated as Santa Fe #8731. In prototype history, Santa Fe did not roster ALCO RS-11 locomotives (though it operated RS-1, RS-2, RS-3, and six-axle RSD-15 units), and real Santa Fe #8731 was a six-axle GE U36C (part of ATSF's #8715–#8735 series). This profile preserves the commercial ALCO RS-11 model identity while noting the road-number distinction, equipped with a Digitrax DH126D silent mobile decoder."
],
"specs": {
"Identity & production": [["Builder","American Locomotive Company (ALCO), Schenectady, NY — RS-11 class"],["Model / variant","ALCO RS-11 (MRC/Mehano commercial ATSF #8731; prototype ATSF #8731 was a GE U36C)"],["Production","1956–1964 (426 RS-11s built total across North America)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle AAR Type B road-switcher trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","ALCO 12-251B turbocharged four-stroke 45-degree V12 (1,800 hp @ 1,000 rpm)"],["Generator / motors","GE GT581 DC main generator; 4 × GE 752 DC traction motors"],["Gearing & max speed","74:18 (65–70 mph standard freight gearing) or 65:18 (75–80 mph)"]],
"Dimensions & capacity": [["Length / height / width","56 ft 11¾ in over couplers; 14 ft 6 in height; 10 ft 1⅝ in width"],["Wheels / wheelbase","40 in wheels; 9 ft 4 in AAR Type B truck wheelbase; 31 ft 0 in truck centers"],["Weight & fuel","240,000–250,000 lb working order; 1,200–2,000 US gal fuel tank"]],
"Performance & braking": [["Tractive effort","60,000 lbf starting (25% adhesion); 46,500 lbf continuous @ 11.8 mph (74:18 gearing)"],["Braking","Westinghouse 24RL / 26L air brakes; dynamic braking optional by railroad order"]],
"Ownership, numbering & career": [["Commercial model","MRC / Mehano (Yugoslavia) N-scale ALCO RS-11 decorated in Santa Fe blue & yellow #8731"],["Prototype #8731 career","Real Santa Fe #8731 was a 3,600 hp GE U36C delivered in 1972 (#8715–#8735 class)"]]
},
"refs": [["Wikipedia — ALCO RS-11 specifications & production history","wikipedia.org"],["The Diesel Shop — ALCO RS-11 technical data","thedieselshop.us"],["American-Rails — Santa Fe diesel roster (#8731 U36C reference)","american-rails.com"]],
"decoderRefs": [["Digitrax DH126D 1.5 A Wired Mobile Decoder Manual","digitrax.com"]],
"owned": [["Scale / Maker","N (1:160) · MRC (Mehano, Yugoslavia)"],["Model","ALCO RS-11 (#8731 · Commercial ATSF Blue & Yellow Decoration)"],["Decoder","Digitrax DH126D (1.5 A Silent Motor & FX3 Lighting Decoder)"],["DCC Address","8731 (Long Address · CV17=226, CV18=27, CV29=34/38)"]],
"speeds": [["Design maximum","65–80 mph depending on gearing (70 mph at 74:18 freight gearing)."],["Railroad-authorized max","Employee timetable & signal limits govern; class gear rating is not track authority."],["Recommended model top","55 scale mph road freight / 15 scale mph yard."],["Mainline cruise","30–45 scale mph road freight / 5–15 scale mph local switching."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["Measured model speed","No STT speed anchors recorded in December 1, 2026 snapshot; time over a measured section."]],
"service": [["Layout road-switcher role","Santa Fe branch-line wayfreight, grain elevator turn, and local industrial switching"],["Prototype context","ALCO RS-11s served N&W, PRR, SP, NH, and NP; real ATSF #8731 was a GE U36C"],["Layout role","General-purpose four-axle freight road-switcher"]],
"eraRuns": [
{ "role": "1960s–1970s · Santa Fe Branch-Line & Local Wayfreight Stand-In", "identity": "Four-axle road-switcher #8731 working rural grain elevators, agricultural spurs, and branch-line interchange turns.", "cars": "ATSF 40ft & 50ft boxcars, covered grain hoppers, open-top gondolas, tank cars & Santa Fe steel waycar.", "prototype": "1,800 hp B-B road-switchers excelled at lugging heavy local cuts at 25–45 mph with high starting tractive effort.", "model": "Run #8731 on local wayfreight turns at 30–45 scale mph and switch industry spurs at 5–15 mph.", "evidence": ["wikipedia.org"] },
{ "role": "1970s–1980s · Yard Transfer & Industrial Drill Service", "identity": "Single road-switcher handling yard classification, freight-house spotting, and short industrial transfer runs.", "cars": "Mixed 50ft boxcars, mechanical reefers, flatcars, covered hoppers & Santa Fe caboose.", "prototype": "10–25 mph terminal transfer and industrial switching duty.", "model": "Enable F6 Switching Speed (CV54=1) for crisp low-speed turnout and spur spotting.", "evidence": ["thedieselshop.us"] }
],
"ops": [
["Mehano drive low-speed tuning","Older Mehano three-pole drives benefit from clean wheel treads, light lubrication, and a tuned CV2 start voltage for smooth crawl."],
["Yard & local switching discipline","Keep yard and turnout moves at 5–15 scale mph, couple at 2–4 mph, and pause completely before reversing."],
["Silent decoder operation","Digitrax DH126D provides silent motor and FX3 lighting control (no sound); verify directional lamp wiring."],
["Speed calibration on bench","No STT speed anchors recorded in Dec 1, 2026 snapshot; time over a measured section and set CV2/CV6/CV5."]
],
"equipment": [
["Prime mover","ALCO 12-251B turbocharged V12 (1,800 hp class reference; model is silent DCC without sound)."],
["Lighting","Directional headlights wired to F0F/F0R (verify physical bulb/LED on Mehano chassis)."],
["Control","Digitrax DH126D 1.5 A wired mobile decoder with FX3 lighting and BEMF stabilization."]
],
"rec": [
["Address","CV17=226 / CV18=27","8731 · Long address (CV29=34 or 38)","Active 4-digit address (8731)"],
["Start voltage","CV2 = 8–16","Tune for smooth Mehano motor startup at SS1","Prevents stalling on turnouts at low speed"],
["Top speed","CV5 = 175","Cap top speed around ~55 scale mph","Matches road-switcher freight duty"],
["Switching mode","CV54 = 1","Enable F6 half-speed switching mode","Ideal for local industrial spur work"]
],
"forms": [
{"label":"Santa Fe Branch-Line Local Wayfreight — Illustrative #8731 Consist","direction":"left","units":[["#8731","RS-11 Model · ATSF","lead",65],["Boxcar","ATSF 50ft Boxcar","box",null],["Hopper","Covered Grain Hopper","hopper",null],["Gondola","Mill / Aggregate","box",null],["Caboose","ATSF Steel Waycar","caboose",null]],"groups":[[1,"1,800 hp road-switcher power"],[4,"Local wayfreight consist"]],"note":"Compact 5-car local freight consist ideal for branchline switching."},
{"label":"Industrial Transfer Cut — Yard Drill Consist","direction":"left","units":[["#8731","RS-11 Model · ATSF","lead",65],["Reefer","SFRD Mechanical","box",null],["Tank Car","Chemical / Fuel","tank",null],["Boxcar","Merchandise","box",null]],"groups":[[1,"Yard transfer power"],[3,"Industrial transfer cut"]],"note":"Short industrial drill cut for yard and spur operations."}
],
"design": "70 mph (74:18 RS-11)", "top": "55 mph freight / 15 yard", "cruise": "30–45 mph road / 5–15 yard",
"anchors": [],
"anchorNote": "No STT anchors recorded in December 1, 2026 snapshot. Time over a measured track section to calibrate CV2/CV6/CV5.",
"calibrationNote": "Unmeasured in Dec 1, 2026 STT snapshot; tune CV2 for smooth Mehano motor start and CV5 for ~55 scale mph freight top.",
"photoCaption": "MRC / Mehano N — Santa Fe ALCO RS-11 #8731 (Blue & Yellow)",
"decoderNote": "Digitrax DH126D 1.5 A wired mobile decoder (silent motor & FX3 lighting; Manufacturer ID 129).",
"saved": [["F0","Light"],["F6","Switching"]],
"fnFactory": ["Directional Headlights (F0F / F0R)","Function 1 (Green)","Function 2 (Violet)","—","—","—","Switching Speed (CV54)"],
"functionNotes": {"F0":"Directional front/rear lighting according to physical chassis wiring.","F6":"Halves throttle speed when Switching Speed is enabled in CV54."},
"choice": [
{"cv":"CV29","title":"Address Mode & Analog Conversion (Digitrax DH126D)","rows":[["34","Long Address 8731 · 28/128 Steps · Analog Off (Recommended)","Prevents DC runaway on DCC layout while enabling 4-digit address 8731"],["38","Long Address 8731 · 28/128 Steps · Analog On","Allows DC power-pack operation if needed"]]},
{"cv":"CV54 / CV57","title":"Digitrax Switching Speed & BEMF Motor Control","rows":[["CV54 = 1","Enable F6 Switching Speed (Recommended)","Halves throttle speed on F6 for local industry spotting"],["CV57 = 6","Digitrax BEMF Stabilization (Default)","Helps smooth older Mehano motor torque at slow speeds"]]},
{"cv":"CV2 / CV6 / CV5","title":"Three-Point Speed Curve for Mehano Drive","rows":[["CV2 = 8–16","Raise Start Voltage if needed","Overcomes initial armature cogging so SS1 creeps smoothly"],["CV5 = 175","Cap Top Speed at ~55 scale mph","Gives realistic road-switcher speed ceiling across 126 steps"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","10","Adjust upward if needed for smooth Mehano motor start at SS1"],
["3","Acceleration rate","3","Crisp local road-switcher response"],
["4","Deceleration rate","3","Predictable local spotting stops"],
["5","Max voltage (Vhigh)","175","Calibrate toward ~55 scale mph freight ceiling"],
["6","Mid voltage (Vmid)","90","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","129","Read-only 129 (Digitrax); write 8 only for intentional factory reset"],
["17 / 18","Extended address","226 / 27","Encodes long 4-digit address 8731"],
["19","Consist address","0","Set 1–127 when consisted with another road-switcher"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 8731); Analog disabled"],
["49 / 50","FX3 Light Effects","0 / 0","Normal directional forward/reverse lighting"],
["54","Switching speed","1","Enables F6 half-speed switching mode"],
["57","BEMF Stabilization","6","Digitrax Scaleable Speed Stabilization (0–15)"]
],
"volume": [
["Audio capability","None","Silent motor/light decoder","Digitrax DH126D has no onboard sound or speaker"]
],
"lights": [
["Front Headlight","F0 (Fwd · White wire)","Directional forward headlight on Mehano chassis"],
["Rear Headlight","F0 (Rev · Yellow wire)","Active in reverse if rear lamp is wired"]
],
"bench": [
["1. Readback & address check","Verify long address 8731 (CV17=226, CV18=27, CV29=34) and Manufacturer ID 129 (CV8)."],
["2. Mehano low-speed crawl tune","Clean wheels and adjust CV2 so the locomotive starts smoothly at SS1 without stalling."],
["3. Timed top-speed check","Measure over a timed track section and adjust CV5 to roughly 55 scale mph."]
],
"factoryScope": "Digitrax DH126D mobile decoder reference",
"volumeScope": "Non-sound mobile decoder"
});
Object.assign(window.b2Profile['65'], { addressText: '8731 (Long address · CV17=226, CV18=27, CV29=34)' });
addTrain(66, {
"addr": 886, "decType": "paragon4",
"title": "Bessemer & Lake Erie #886 — ALCO RSD-15 'Alligator' heavy six-axle ore & coal hauler",
"intro": [
"Built by the American Locomotive Company (ALCO) in Schenectady, New York between 1956 and 1960 (75 units built total), the RSD-15 was a heavy 2,400 hp six-axle (C-C) road-switcher powered by ALCO's turbocharged 16-cylinder 251B four-stroke V16 prime mover, nicknamed the 'Alligator' for its long, low-profile short hood.",
"Bessemer & Lake Erie #886 was built in 1959 as the final locomotive of B&LE's six-unit #881–#886 RSD-15 order, wearing black and orange stripes with 'The Bessemer' herald in heavy Lake Erie iron ore and coal drag service between Conneaut, Ohio and North Bessemer, Pennsylvania until all six B&LE Alligators were sold to the Duluth, Missabe & Iron Range (DM&IR #49/#50 series) in 1968. This Broadway Limited Imports N-scale model (#9411) carries factory Paragon4 Diesel sound, with STT anchors measuring 75.5 mph forward and 82.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","American Locomotive Company (ALCO), Schenectady, New York (1956–1960; B&LE #881–#886 built 1959)"],["Model / class","ALCO RSD-15 ('Alligator', B&LE #881–#886 six-unit mineral drag fleet)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","C-C (two 3-axle Trimount asymmetric trucks, all six axles powered)"]],
"Engine & electrical": [["Prime mover","ALCO 16-251B turbocharged four-stroke 45-degree V16 (2,400 hp @ 1,000 rpm; idle ~350 rpm)"],["Generator / motors","GE GT586 DC main generator; 6 × GE 752 DC traction motors"],["Gearing & max speed","65 mph heavy mineral drag gearing (74:18 / 65:18 options up to 75 mph)"]],
"Dimensions & capacity": [["Length / height / width","66 ft 7 in over couplers; 14 ft 8⅝ in height; 10 ft 1⅝ in width"],["Wheels / wheelbase","40 in wheels; 12 ft 6 in Trimount truck wheelbase; 41 ft 10 in truck centers"],["Weight & fuel","335,000–385,000 lb working order (heavy ballast on B&LE); 1,350–2,600 US gal fuel tank"]],
"Performance & braking": [["Tractive effort","83,750–96,250 lbf starting (25% adhesion); 79,500 lbf continuous @ 8.5 mph (65 mph mineral gearing)"],["Braking","Westinghouse 24RL / 26L air brakes; high-capacity dynamic brakes for loaded ore grades"]],
"Ownership, numbering & career": [["1959–1968","Bessemer & Lake Erie (#886) — Lake Erie iron ore and Pennsylvania coal drags"],["1968–1980s","Sold to Duluth, Missabe & Iron Range (DM&IR) for Minnesota taconite ore service"]]
},
"refs": [["Wikipedia — ALCO RSD-15 specifications & B&LE/DM&IR history","wikipedia.org"],["The Diesel Shop — ALCO RSD-15 technical data & roster","thedieselshop.us"]],
"decoderRefs": [["Broadway Limited Imports — Paragon4 Diesel Technical Reference Manual","broadway-limited2.com"]],
"owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #9411"],["Model","ALCO RSD-15 'Alligator' (#886 · B&LE Black & Orange)"],["Decoder","BLI Paragon4 Diesel · Factory ALCO 16-251B Sound & DC/DCC"],["DCC Address","886 (Long Address · CV17=195, CV18=118, CV29=34/38)"]],
"speeds": [["Design maximum","65 mph heavy mineral drag gearing (75 mph optional gearing)."],["Railroad-authorized max","Employee timetable & signal limits govern (heavy ore drags typically 35–45 mph)."],["Recommended model top","50 scale mph heavy mineral drag / 15 scale mph yard."],["Mainline cruise","25–40 scale mph loaded ore/coal drag; 35–50 mph empty hopper return."],["Station / yard / coupling","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","75.5 mph forward / 82.0 mph reverse (December 1, 2026 snapshot)."]],
"service": [["1959–1968 (B&LE)","Heavy iron ore drags south from Conneaut Harbor, OH and bituminous coal drags north from Pittsburgh"],["Consist pairing","Operated in multi-unit lashups with sister B&LE RSD-15s (#881–#886) or B&LE F7A/F7B units"],["Layout role","Heavy six-axle mineral drag locomotive and grade helper"]],
"eraRuns": [
{ "role": "1959–1968 · B&LE Loaded Iron Ore Drag (Conneaut Harbor – North Bessemer)", "identity": "Pair of black-and-orange B&LE RSD-15 Alligators (#886 + sister unit) lugging heavy 24ft taconite ore jennies uphill from Lake Erie.", "cars": "Short, heavy 24ft B&LE / DM&IR taconite ore jennies, 70-ton triple coal hoppers & B&LE orange/black bay-window caboose.", "prototype": "4,800–7,200 hp ALCO RSD-15 sets lugging 8,000–12,000 ton ore trains at 20–35 mph with dynamic braking on downgrades.", "model": "Hold loaded ore drags to 25–40 scale mph (SS32–SS63 matches this exact band) and engage F4 dynamic brakes on grades.", "evidence": ["wikipedia.org"] },
{ "role": "1959–1968 · Empty Hopper Return & Mixed Steel/Coal Drag", "identity": "B&LE #886 paired with B&LE F7A/F7B cab units returning empty ore/coal hoppers north toward Lake Erie docks.", "cars": "Empty 70-ton & 100-ton open-top hoppers, steel mill gondolas, coil cars & B&LE bay-window caboose.", "prototype": "35–45 mph northbound return trains and industrial steel-mill transfers.", "model": "Run #886 with an F7A/B or solo on a mixed hopper/gondola cut at 35–45 scale mph.", "evidence": ["thedieselshop.us"] }
],
"ops": [
["Heavy mineral drag throttle discipline","Increase throttle gradually to simulate 10,000-ton ore drag inertia; use F5/F6 manual RPM notching when lugging uphill."],
["Dynamic braking on downgrades","Engage F4 dynamic brake grid blower sound when descending grades with loaded ore jennies or coal hoppers."],
["ALCO 16-251B turbocharger audio","Distinctive deep four-stroke ALCO 251 turbo bark under load; ring steel bell at low yard speeds."],
["Six-axle Trimount curve clearance","Long 66 ft 7 in C-C frame tracks best on 11-inch or broader N-scale curves; keep yard turnouts at 5–10 mph."]
],
"equipment": [
["Prime mover","ALCO 16-251B turbocharged V16 (2,400 hp; factory BLI Paragon4 ALCO 251 sound recording)."],
["Horn & bell","Matched B&LE multi-chime air horn (Nathan M3 / Leslie S-3L, CV224=0) and steel locomotive bell (CV223=0)."],
["Lighting","Directional long-hood and short-hood headlights and illuminated number boards."]
],
"rec": [
["Address","CV17=195 / CV18=118","886 · Long address (CV29=34 or 38)","Active 4-digit address (886)"],
["Horn / Bell","CV224=0 / CV223=0","Matched B&LE Multi-Chime · Steel Bell","Retain BLI factory ALCO RSD-15 horn & bell defaults"],
["Top speed","CV5 = 185","Optionally trim SS126 from 75.5 mph to ~55 scale mph","SS32–SS63 (23.0–45.1 mph) already match authentic ore-drag cruising"],
["Momentum","CV3=8 / CV4=8","Heavy mineral drag acceleration & braking","Simulates heavy ore/coal tonnage inertia"]
],
"forms": [
{"label":"1959–68 B&LE Loaded Iron Ore Drag — Paired RSD-15 Alligator Consist","direction":"left","units":[["#886","Lead RSD-15 · B&LE","lead",66],["RSD-15","Second Alligator","box",null],["Ore Jenny","Taconite Ore","hopper",null],["Ore Jenny","Taconite Ore","hopper",null],["Ore Jenny","Taconite Ore","hopper",null],["Caboose","B&LE Bay-Window","caboose",null]],"groups":[[2,"4,800 hp B&LE RSD-15 C-C power"],[4,"Heavy iron ore drag consist"]],"note":"Short 24ft ore jennies create a dense, realistic heavy mineral train even on compact N-scale layouts."},
{"label":"1959–68 B&LE Coal & Steel Mill Drag — Mixed ALCO/EMD Consist","direction":"left","units":[["#886","Lead RSD-15 · B&LE","lead",66],["F7B","B&LE Booster","box",null],["Hopper","70-Ton Coal","hopper",null],["Gondola","Steel Mill","box",null],["Caboose","B&LE Bay-Window","caboose",null]],"groups":[[2,"Mixed B&LE power"],[3,"Coal & steel drag consist"]],"note":"B&LE routinely lashed RSD-15s together with F7A/F7B units in mineral service."}
],
"design": "65 mph (B&LE mineral gearing)", "top": "50 mph drag / 15 yard", "cruise": "25–40 mph heavy drag",
"anchors": [[15,12.1,13.4],[32,23.0,25.2],[63,41.5,45.1],[94,61.0,66.4],[126,75.5,82.0]],
"anchorNote": "STT snapshot, December 1, 2026. SS32–SS63 (23.0–45.1 mph) sit squarely in the authentic 25–40 mph B&LE ore drag band.",
"calibrationNote": "SS32–SS63 match ore-drag speeds out of the box; optionally lower CV5 (~185) if you want SS126 capped near 55 scale mph.",
"photoCaption": "Broadway Limited Imports N #9411 — Bessemer & Lake Erie ALCO RSD-15 #886",
"decoderNote": "BLI Paragon4 Diesel · Factory ALCO 16-251B Sound & DC/DCC (Manufacturer ID 38). Factory default address is 3 unless already programmed to 886.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","RPM Up"],["F6","RPM Down"],["F7","Aux Light"],["F8","Mute"],["F9","Startup"],["F10","Fan"],["F11","Air Rel"],["F12","Brake"]],
"fnFactory": ["Headlight","Bell","Horn","Coupler","Dynamic Brake / Grid Blower","Manual RPM Up","Manual RPM Down","Aux Light","Mute / Master Volume","ALCO 16-251B Startup / Shutdown","Cooling Fan","Air Release","Brake Set / Release","Grade Crossing Horn","Sanding Valve","Cab Chatter","Short Horn","Long Horn","Compressor"],
"functionNotes": {"F0":"Directional headlights (long-hood/short-hood per direction).","F4":"Dynamic brake grid blower sound for heavy ore grades.","F5":"Manual prime mover notch up.","F6":"Manual prime mover notch down.","F8":"Mute / volume step.","F9":"ALCO 16-251B prime mover startup/shutdown sequence.","F12":"Independent brake set/release."},
"choice": [
{"cv":"CV224","title":"Whistle / Air Horn Selection (BLI Paragon4 ALCO RSD-15)","rows":[["0","Factory Matched B&LE Multi-Chime Horn (Default)","Recommended — matched B&LE Nathan M3 / Leslie S-3L mineral-drag horn"],["1","Alternate Horn #1","Alternate BLI ALCO horn option (verify on bench)"],["2","Alternate Horn #2","Alternate BLI ALCO horn option (verify on bench)"]]},
{"cv":"CV223","title":"Bell Selection & Cadence (BLI Paragon4 ALCO RSD-15)","rows":[["0","Steel Locomotive Bell #1 (Default)","Recommended — authentic 1959 ALCO road-switcher steel bell"],["1","Steel Locomotive Bell #2","Alternate bell stroke rate"]]},
{"cv":"CV3 / CV4","title":"Heavy Ore Tonnage Momentum Profile","rows":[["CV3=8 / CV4=8","Heavy Mineral Drag Inertia (Recommended)","Simulates 10,000-ton loaded iron ore / coal train acceleration and braking"],["CV3=3 / CV4=3","Light Switching / Yard Drill Inertia","Faster throttle response when switching ore docks or yards"]]},
{"cv":"CV19 / CV21 / CV22","title":"Advanced Consist Function Mapping (Multi-Unit Alligator Lashup)","rows":[["CV19 = 1–127","Assign shared consist address","Pairs #886 cleanly with sister B&LE RSD-15 or F7B units"],["CV21 / CV22 = 0","Disable horn/bell/headlight on trailing units","Keeps horn, bell, and forward headlight active only on lead #886"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","V Start","2","Smooth slow crawl at SS1"],
["3","Acceleration Rate","8","Heavy mineral drag start momentum"],
["4","Deceleration Rate","8","Heavy mineral drag stopping momentum"],
["5","V High","185","Optionally lower to cap SS126 around ~55 scale mph"],
["6","V Mid","95","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["17 / 18","Extended address","195 / 118","Encodes long 4-digit address 886"],
["19","Consist address","0","Set 1–127 when consisted with sister B&LE units"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 886); Analog disabled"],
["133","Master Volume","128","Range 0–255; global Paragon4 sound output level"],
["134","Horn Volume","128","Range 0–255; multi-chime horn balance"],
["135","Bell Volume","128","Range 0–255; steel bell balance"],
["136","Prime Mover Volume","128","Range 0–255; ALCO 16-251B turbo exhaust level"],
["223","Bell Selection","0","Selects steel locomotive bell variant"],
["224","Horn Selection","0","Selects matched B&LE horn variant"]
],
"volume": [
["Master volume","CV133","0–255 (128 default)","Global Paragon4 sound output level"],
["Horn volume","CV134","0–255 (128 default)","Multi-chime horn level"],
["Bell volume","CV135","0–255 (128 default)","Steel locomotive bell level"],
["Prime mover","CV136","0–255 (128 default)","ALCO 16-251B turbocharged V16 chug"],
["Dynamic brake","CV137","0–255 (128 default)","Dynamic brake grid blower volume"],
["Air compressor","CV138","0–255 (128 default)","Mechanical air compressor volume"]
],
"lights": [
["Front Headlight","F0 (Fwd)","Directional warm-white headlight (long-hood/short-hood per B&LE setup)"],
["Rear Headlight","F0 (Rev)","Directional warm-white rear headlight"]
],
"bench": [
["1. Readback & address check","Verify long address 886 (CV17=195, CV18=118, CV29=34) and Manufacturer ID 38 (CV8) on programming track."],
["2. Ore-drag speed curve check","SS32–SS63 (23.0–45.1 mph) already match ore-drag speeds; adjust CV5 (~185) only if capping SS126 at ~55 scale mph."],
["3. ALCO 251 & dynamic brake check","Test F9 ALCO 16-251B startup, F4 dynamic brake blower, F2 horn, and F1 steel bell."]
],
"factoryScope": "BLI Paragon4 Diesel (ALCO RSD-15) reference",
"volumeScope": "BLI Paragon4 individual channel CVs (CV133–CV138)"
});
Object.assign(window.b2Profile['66'], { addressText: '886 (Long address · CV17=195, CV18=118, CV29=34)' });
addTrain(67, {
"addr": 1378, "decType": "esu5",
"title": "Burlington Northern #1378 — EMD GP15-1 Cascade Green light road-switcher",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois between 1976 and 1982 (310 units built total), the GP15-1 was a 1,500 hp four-axle (B-B) light road-switcher powered by a naturally aspirated 12-cylinder 645E Roots-blown V12 prime mover, engineered to replace aging first-generation GP7/GP9 locomotives using reconditioned trade-in trucks, traction motors, and electrical components.",
"Burlington Northern #1378 was built in October 1977 (EMD order 776045-4, frame 776045-4) as the fourth unit of BN's 25-locomotive #1375–#1399 order. Delivered in Cascade Green and black with white frame stripes and ordered without dynamic brakes (giving it the distinctive rear radiator air-intake tunnel), #1378 worked branch lines, country grain elevators, and local wayfreights before passing to BNSF (#1478). This Atlas N-scale model (#40004386) carries an ESU 58731 LokSound 5 Micro Nano decoder, with STT speed anchors measuring 61.1 mph forward and 61.8 mph reverse at SS126—virtually identical to sister unit #1399."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (built Oct 1977; order 776045-4)"],["Model / class","EMD GP15-1 (B-B light road-switcher; BN #1375–#1399 series)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg B trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 12-645E Roots-blown two-stroke 45-degree V12 (1,500 hp @ 900 rpm; idle 315 rpm; non-turbocharged)"],["Generator / motors","EMD D32 DC main generator with D14 companion alternator; 4 × EMD D77 DC traction motors"],["Gearing & max speed","62:15 standard freight gearing (65 mph maximum design speed)"]],
"Dimensions & capacity": [["Length / height / width","54 ft 11 in over couplers; 15 ft 2 in height; 10 ft 3⅝ in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg B truck wheelbase; 30 ft 0 in truck centers"],["Weight & fuel","240,000–258,000 lb working order; 1,700 US gal fuel tank · 56 cu ft sand · 180 US gal cooling water"]],
"Performance & braking": [["Tractive effort","60,000–64,500 lbf starting (25% adhesion); 47,000 lbf continuous @ 9.2 mph (62:15 gearing)"],["Braking & cooling","WABCO 26-L air brakes; dynamic brakes NOT equipped on BN GP15-1s (rear radiator intake tunnel)"]],
"Ownership, numbering & career": [["1977–1995","Burlington Northern (#1378) — branch lines, country grain elevators, local wayfreights & yard transfers"],["1995–2010s","Continued onto BNSF Railway roster as #1478 in local and yard service"]]
},
"refs": [["Wikipedia — EMD GP15-1 specifications & BN #1375–#1399 roster","wikipedia.org"],["The Diesel Shop — EMD GP15-1 technical data","thedieselshop.us"]],
"decoderRefs": [["ESU LokSound 5 Micro / Nano (58731) Instruction Manual","esu.eu"],["ESU Bulletin S0762 — EMD 12-645E Roots-Blown Sound Project","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Atlas #40004386"],["Model","EMD GP15-1 (#1378 · BN Cascade Green, Black & White)"],["Decoder","ESU #58731 LokSound 5 Micro Nano · EMD 12-645E Non-Turbo Sound Project (S0762)"],["DCC Address","1378 (Long Address · CV17=197, CV18=98, CV29=34/38)"]],
"speeds": [["Design maximum","65 mph (62:15 standard freight gearing)."],["Railroad-authorized max","Employee timetable & signal limits govern (branch lines typically 25–40 mph)."],["Recommended model top","55 scale mph road freight / 15 scale mph yard."],["Mainline cruise","25–45 scale mph local freight / 5–15 scale mph yard & spur switching."],["Station / yard / coupling","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","61.1 mph forward / 61.8 mph reverse (December 1, 2026 snapshot)."]],
"service": [["1977–1995 (BN Era)","Grain-branch turns, local wayfreights, lumber/paper spurs & yard transfers across BN system"],["Consist pairing","Routinely paired back-to-back with sister BN GP15-1s (such as #1399, Index 68), GP9s, or GP38-2s"],["Layout role","Versatile local switcher, branch-line turn power, and MU consist partner"]],
"eraRuns": [
{ "role": "1977–1988 · Early BN Cascade Green Grain-Branch & Local Wayfreight", "identity": "Burlington Northern #1378 GP15-1 (as-built Cascade Green with white face stripes and Leslie S-3L horn) switching country grain elevators.", "cars": "BN Cascade Green & oxide-red 4,750 cu ft covered grain hoppers, 50ft exterior-post boxcars, bulkhead lumber flats & BN wide-vision caboose.", "prototype": "1,500 hp non-turbo GP15-1s replaced aging GP7/GP9s on light-rail prairie grain branches at 25–40 mph.", "model": "Pair #1378 with sister BN GP15-1 #1399 (Index 68) and cruise at 25–45 scale mph on local freight turns.", "evidence": ["wikipedia.org"] },
{ "role": "1988–1995 · Late BN Era Caboose-Less Local & Industrial Transfer", "identity": "Late-BN #1378 (updated with Nathan K3LA horn and ditch lights/strobe) working industrial spurs and yard transfers without caboose.", "cars": "BN / Pullman-Standard covered hoppers, high-cube paper boxcars, tank cars & end-of-train FRED device.", "prototype": "10–35 mph local switching and terminal transfer duty before the 1995 BNSF merger.", "model": "Use F9 Drive Hold and F21 Switching Mode for crisp turnout spotting at 5–15 scale mph.", "evidence": ["thedieselshop.us"] }
],
"ops": [
["Drive Hold & precision switching","Use F9 Drive Hold to notch up the non-turbo 12-645E prime mover while holding steady switching speed; toggle F21 Switching Mode for half-speed precision."],
["Seamless MU consisting with BN #1399","STT speed curves match sister BN GP15-1 #1399 (Index 68) within 1.5 mph across all steps—couple directly in MU consist and mute trailing horn/bell via CV21/CV22."],
["Non-turbo 12-645E prime mover character","Naturally aspirated Roots-blown V12 produces a crisp, immediate exhaust bark without turbocharger lag or whine."],
["No dynamic brakes on BN GP15-1s","Prototype BN #1375–#1399 lacked dynamic brakes; rely on F10 independent locomotive brake and air brake schedule when slowing trains."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing direction."]
],
"equipment": [
["Prime mover","EMD 12-645E Roots-blown V12 (1,500 hp, non-turbocharged; ESU Sound Project S0762)."],
["Horn & bell","Leslie S-3L 3-chime (1977 as-built BN) or Nathan K3LA 3-chime (1988+ late BN) via CV163; EMD steel locomotive bell via CV164=0."],
["Lighting","Directional short-hood and long-hood headlights, illuminated number boards, and optional roof beacon/ditch lights (era dependent)."]
],
"rec": [
["Address","CV17=197 / CV18=98","1378 · Long address (CV29=34 or 38)","Active 4-digit address (1378)"],
["Horn / Bell","CV163=0/1 / CV164=0","Leslie S-3L (1977) or Nathan K3LA (1988+) · Steel Bell","Era-accurate Burlington Northern horn & bell (CV31=16, CV32=0)"],
["Dynamic Brake Mode","CV167 = 1","Non-Dynamic-Brake GP15-1 Configuration","Matches prototype BN #1378 (ordered without dynamic brakes)"],
["Top speed","CV5 = 255","Already calibrated at 61.1 fwd / 61.8 rev mph","Matches 65 mph prototype gearing and speed-matches BN #1399"]
],
"forms": [
{"label":"1977–88 BN Grain-Branch Local Wayfreight — Paired GP15-1 Consist","direction":"left","units":[["#1378","Lead GP15-1 · BN","lead",67],["#1399","Paired GP15-1 · BN","box",68],["Covered Hopper","BN Grain 4750","hopper",null],["Covered Hopper","BN Grain 4750","hopper",null],["Boxcar","BN 50ft Lumber","box",null],["Caboose","BN Wide-Vision","caboose",null]],"groups":[[2,"3,000 hp paired BN GP15-1 power"],[4,"Branch-line local wayfreight consist"]],"note":"Pairs your BN #1378 (Index 67) directly with sister BN #1399 (Index 68)."},
{"label":"1988–95 Late BN Caboose-Less Industrial Switcher — Single GP15-1 Cut","direction":"left","units":[["#1378","Lead GP15-1 · BN","lead",67],["Boxcar","High-Cube Paper","box",null],["Tank Car","Chemical / Corn Syrup","tank",null],["Covered Hopper","Plastics / Grain","hopper",null]],"groups":[[1,"1,500 hp single GP15-1"],[3,"Caboose-less local switching cut"]],"note":"Represents late-BN caboose-less industrial transfer service."}
],
"design": "65 mph (62:15 GP15-1)", "top": "55 mph freight / 15 yard", "cruise": "25–45 mph road / 5–15 yard",
"anchors": [[15,7.6,8.0],[32,16.5,17.0],[63,33.0,33.8],[94,48.2,49.1],[126,61.1,61.8]],
"anchorNote": "STT snapshot, December 1, 2026. Linear forward/reverse tracking (61.1 / 61.8 mph at SS126) — matches sister BN #1399.",
"calibrationNote": "SS15–SS126 (7.6 to 61.8 mph) is dead-on linear and matches sister BN #1399 within 1.5 mph across all steps.",
"photoCaption": "Atlas N #40004386 — Burlington Northern EMD GP15-1 #1378",
"decoderNote": "ESU #58731 LokSound 5 Micro Nano DCC (Manufacturer ID 151) · Hardware ships blank from ESU; verify loaded ESU S0762 (EMD 12-645E non-turbo) sound project.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Fan / Aux"],["F5","Beacon"],["F6","Ditch Lts"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Radiator Fan / Aux","AUX1 (Roof Beacon)","AUX2 (Ditch Lights)","Flange Squeal","EMD 12-645E Startup / Mute","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Sanding Valve","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional short-hood and long-hood headlights (dims with F12).","F4":"Radiator cooling fan / auxiliary sound (BN GP15-1 lacked dynamic brakes).","F5":"AUX1 roof rotary beacon if wired.","F6":"AUX2 ditch lights if wired.","F8":"EMD 12-645E Roots-blown prime mover startup/shutdown.","F9":"Drive Hold — locks speed while revving prime mover for switching.","F10":"Independent locomotive brake.","F12":"Rule 17 headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV163 (SoundCV9)","title":"Air Horn Selection (ESU North American / S0762 Pack · CV31=16, CV32=0)","rows":[["0","Leslie S-3L 3-Chime (Default)","Recommended — authentic 1977 as-built Burlington Northern GP15-1 horn"],["1","Nathan K3LA 3-Chime","Recommended Alt — 1988+ late BN / BNSF replacement 3-chime horn"],["2","Leslie RS-3L 3-Chime","Alternate — early BN / predecessor road 3-chime option"],["3","Nathan P3 3-Chime","Alternate — North American 3-chime horn option"]]},
{"cv":"CV164 (SoundCV10)","title":"Bell Selection & Stroke Rate (ESU S0762 · CV31=16, CV32=0)","rows":[["0","EMD Steel Locomotive Bell — Standard Cadence (Default)","Recommended — authentic 1977 EMD GP15-1 steel bell"],["1","EMD Steel Bell — Fast Cadence","Alternate faster clapper rate"],["2","E-Bell Electronic Bell","Not prototypical for 1977–1995 BN era (use only for post-2000 BNSF)"]]},
{"cv":"CV165 (SoundCV11)","title":"Brake Shoe Squeal & 26-L Air Brake Release Type (CV31=16, CV32=0)","rows":[["0","Composition Brake Shoes · WABCO 26-L Brake Valve (Default)","Recommended — era-exact 1977 EMD GP15-1 26-L brake equipment"],["1","Cast-Iron Brake Shoes · 24RL Valve","Alternate older first-generation brake profile"]]},
{"cv":"CV166 (SoundCV12)","title":"Air Compressor Type & Governor Cycle (CV31=16, CV32=0)","rows":[["0","EMD Mechanical Shaft-Driven Gardner-Denver WBO Compressor (Default)","Recommended — authentic EMD GP15-1 compressor tied to 12-645E engine RPM"],["1","High-Cycle Yard Switching Compressor","Alternate rapid-recovery governor cycle for heavy yard switching"]]},
{"cv":"CV167 (SoundCV13)","title":"Dynamic Brake & HEP Configuration (CV31=16, CV32=0)","rows":[["1","Non-Dynamic-Brake Freight Unit (Recommended)","Recommended — prototype BN #1375–#1399 GP15-1s were built without dynamic brakes"],["0","Dynamic Brake Equipped","Not prototypical for BN #1378 (use only if simulating dynamic brake grid sound)"],["2","HEP Mode","Not prototypical for freight GP15-1"]]},
{"cv":"CV168 (SoundCV14)","title":"Air Dryer / Spitter Valve & Random Idle Sounds (CV31=16, CV32=0)","rows":[["0","Automatic Air Dryer / Spitter & Governor Blowoff (Default)","Recommended — authentic periodic air-dryer spit while idling in yards"],["1","Reduced Random Interval","Less frequent idle spitter sounds"],["2","Disabled (Manual F14 Spitter Only)","Triggers air release only when pressing F14"]]},
{"cv":"CV124","title":"Prime Mover Startup Delay & Switching / Drive Hold Logic","rows":[["4","Startup Delay Enabled (Default)","Holds loco stationary while 12-645E cranks on F8 startup"],["0","Immediate Move (Bypass Startup Delay)","Allows immediate throttle movement without cranking delay"]]},
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to measure motor back-EMF and auto-populate CV51–CV56"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with BN #1399)","rows":[["CV21 = 0","Disable F1–F8 on trailing BN #1399","Prevents trailing GP15-1 from blowing horn or ringing bell in MU consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing unit","Keeps directional headlights lit only on lead #1378"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth 7.6 / 8.0 mph crawl at SS15"],
["3","Acceleration momentum","12","ESU uses 0.25 s per unit (12 = 3.0 s local road-switcher ramp)"],
["4","Deceleration momentum","10","ESU uses 0.25 s per unit (10 = 2.5 s predictable switching stop)"],
["5","Maximum speed (Vhigh)","255","Measured 61.1 / 61.8 mph at SS126; matches 65 mph prototype gearing"],
["6","Midpoint speed (Vmid)","88","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to loaded sound project defaults"],
["17 / 18","Extended address","197 / 98","Encodes long 4-digit address 1378"],
["19","Consist address","0","Set 1–127 when consisted with sister BN GP15-1 #1399"],
["21 / 22","Consist function active","0 / 0","Controls which functions respond to consist address CV19"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 1378); disable Bit 2 analog if DCC-only"],
["31 / 32","Index registers","16 / 0","Must be set (CV31=16, CV32=0 or 1) before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated automatically via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 61.1 fwd / 61.8 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while 12-645E cranks"],
["163 / 164","SoundCV9 / SoundCV10","0 / 0","Selects Leslie S-3L / Nathan K3LA horn and EMD steel bell"],
["165 / 166","SoundCV11 / SoundCV12","0 / 0","Selects 26-L composition brake squeal and EMD shaft-driven compressor"],
["167 / 168","SoundCV13 / SoundCV14","1 / 0","CV167=1 sets non-dynamic-brake GP15-1 mode; CV168=0 enables air-dryer spitter"]
],
"volume": [
["Master volume","CV63","0–192 (128 typical)","Global decoder audio ceiling"],
["Prime mover (Slot 1)","CV259 (CV31=16, CV32=1)","0–128","EMD 12-645E Roots-blown V12 exhaust chug"],
["Playable horn (Slot 3)","CV275 (CV31=16, CV32=1)","0–128","Leslie S-3L / Nathan K3LA horn volume"],
["Steel bell (Slot 4)","CV283 (CV31=16, CV32=1)","0–128","EMD steel locomotive bell volume"],
["Coupler clank (Slot 5)","CV291 (CV31=16, CV32=1)","0–128","Coupling / uncoupling impact audio"],
["Radiator fan (Slot 6)","CV299 (CV31=16, CV32=1)","0–128","Roof cooling fan airflow"],
["Air compressor (Slot 7)","CV307 (CV31=16, CV32=1)","0–128","EMD shaft-driven air compressor pump"],
["Brake squeal (Slot 8)","CV315 (CV31=16, CV32=1)","0–128","Composition brake shoe squeal on deceleration"]
],
"lights": [
["Short-Hood Front Light","F0 (Fwd · Aux0f)","Directional warm-white short-hood headlight; dims via F12 Rule 17"],
["Long-Hood Rear Light","F0 (Rev · Aux0r)","Directional warm-white long-hood headlight; dims via F12 Rule 17"],
["Beacon / Ditch Lights","F5 / F6 (AUX1 / AUX2)","Optional roof beacon or ditch lights if wired to AUX1/AUX2 pads on ESU 58731"]
],
"bench": [
["1. Readback & sound project check","Verify long address 1378 (CV17=197, CV18=98, CV29=34) and Manufacturer ID 151 (CV8); confirm ESU S0762 (EMD 12-645E non-turbo) is loaded."],
["2. Speed match check with BN #1399","SS15–SS126 (7.6 to 61.8 mph) matches sister BN #1399 within 1.5 mph out of the box—ready for immediate MU consisting."],
["3. SoundCV BN configuration","Confirm CV163=0/1 (Leslie S-3L / Nathan K3LA), CV164=0 (steel bell), CV165=0 (26-L brakes), and CV167=1 (non-dynamic-brake GP15-1 mode)."],
["4. Sound & switching check","Test F8 12-645E non-turbo startup, F2 horn, F1 steel bell, F9 Drive Hold, F10 independent brake, and F21 Switching Mode."]
],
"factoryScope": "ESU 58731 LokSound 5 Micro Nano (EMD 12-645E) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1)"
});
Object.assign(window.b2Profile['67'], { addressText: '1378 (Long address · CV17=197, CV18=98, CV29=34)' });
