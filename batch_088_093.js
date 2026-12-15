// === BATCH_088_093.JS: INDICES 88-93 ===
addTrain(88, {
"addr": 6116, "decType": "esu5",
"title": "Norfolk Southern #6116 — EMD SD40-2 high-short-hood heavy six-axle road locomotive (ex-N&W)",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois between 1972 and 1989 (3,982 units built total—EMD's best-selling second-generation road locomotive), Norfolk Southern #6116 originated on predecessor Norfolk & Western Railway (which ordered high-short-hood SD40-2s configured for long-hood-forward operation with dual control stands) and retained its #6116 road number in Norfolk Southern's Thoroughbred black-and-white livery following the 1982 N&W–Southern consolidation.",
"Powered by EMD's legendary turbocharged 16-cylinder 645E3 prime mover rated at 3,000 hp riding on six-axle HTC radial/bolsterless trucks with extended-range dynamic brakes, #6116 served across Pocahontas Division coal trains, Appalachian mountain helpers, and mainline intermodal/merchandise manifests. This Kato N-scale model (#176-4827) is fitted with an ESU 58741 LokSound 5 Micro DCC Direct Kato USA decoder, with STT anchors measuring 178.9 mph forward and 92.6 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (SD40-2 production 1972–1989; 3,982 built)"],["Model / class","EMD SD40-2 (C-C 3,000-hp six-axle road locomotive; ex-Norfolk & Western #6116)"],["Lineage & road numbers","Norfolk & Western #6116 → Norfolk Southern #6116 (Thoroughbred black & white)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","C-C (two 3-axle EMD HTC trucks, all six axles powered)"]],
"Engine & electrical": [["Prime mover","EMD 16-645E3 turbocharged two-stroke 45-degree V16 (3,000 hp @ 900 rpm; idle 315 rpm)"],["Generator / motors","EMD AR10 AC traction alternator with D14 companion alternator; 6 × EMD D77 DC traction motors"],["Gearing & max speed","62:15 (65 mph standard freight) or 60:17 (70 mph fast freight gearing)"]],
"Dimensions & capacity": [["Length / height / width","68 ft 10 in over couplers; 15 ft 7 in height; 10 ft 3⅛ in width"],["Wheels / wheelbase","40 in wheels; 13 ft 7 in HTC truck wheelbase; 43 ft 6 in truck centers"],["Weight & adhesion","368,000–415,000 lb working order (100% adhesive weight on six powered axles)"],["Fuel, oil & sand","3,200–4,000 US gal diesel fuel · 243 US gal lube oil · 56 cu ft sand"]],
"Performance & braking": [["Tractive effort","92,000–103,750 lbf starting (25% adhesion); 83,100 lbf continuous @ 11.1 mph (62:15 gearing)"],["Braking","WABCO 26-L air brakes; extended-range dynamic brakes with three 48-inch roof radiator fans"]],
"Ownership, numbering & career": [["1970s–1982","Norfolk & Western #6116 — Pocahontas coal drags & mainline freight"],["1982–2010s","Norfolk Southern #6116 — Appalachian coal, manifest freight, yard hump & helper service"]]
},
"refs": [["NSDash9.com — Norfolk Southern All-Time Diesel Roster (#6116 SD40-2)","nsdash9.com"],["RRPictureArchives — Norfolk Southern #6116 Locomotive Photo & Roster Record","rrpicturearchives.net"],["The Diesel Shop — EMD SD40-2 Technical Data","thedieselshop.us"]],
"decoderRefs": [["ESU 58741 LokSound 5 Micro DCC Direct Kato USA Product & Manual","esu.eu"],["ESU LokSound 5 Family Instruction Manual","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #176-4827"],["Model","EMD SD40-2 (#6116 · Norfolk Southern Thoroughbred Black & White)"],["Decoder","ESU #58741 LokSound 5 Micro DCC Direct Kato USA (EMD 16-645E3 Sound Project)"],["DCC Address","6116 (Long Address · CV17=215, CV18=228, CV29=34/38)"]],
"speeds": [["Design maximum","65–70 mph depending on gearing (65 mph at 62:15 standard freight gearing)."],["Railroad-authorized max","Employee timetable & signal limits govern (Appalachian coal/manifest grades 25–45 mph)."],["Recommended model top","60 scale mph mainline freight / 15 scale mph yard."],["Mainline cruise","35–55 scale mph manifest freight / 20–35 mph heavy coal drag & mountain grades."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","178.9 mph forward / 92.6 mph reverse (December 1, 2026 snapshot; trim CV5 and CV66 forward trim)."]],
"service": [["1982–2010s (Norfolk Southern)","Pocahontas & Appalachian coal trains, mainline merchandise manifests, intermodal & helper sets"],["Consist pairing","Routinely lashed up with NS SD60E #6938 (Index 89), Dash 9-40CW, SD70M, or GP38-2 units"],["Layout role","Workhorse six-axle Norfolk Southern heavy coal and mainline freight locomotive"]],
"eraRuns": [
{ "role": "1982–1995 · Early Norfolk Southern Thoroughbred Coal & Manifest Service", "identity": "Ex-N&W SD40-2 #6116 in fresh Norfolk Southern black-and-white Thoroughbred paint with caboose on Appalachian coal and freight.", "cars": "NS / N&W 100-ton triple coal hoppers, 50ft exterior-post boxcars, steel coil cars, bulkhead lumber flats & NS red/black caboose.", "prototype": "6,000–9,000 hp two- and three-unit SD40-2 sets lugged heavy coal drags over Blue Ridge and Allegheny grades.", "model": "Balance forward/reverse speed via CV66 (~75) and CV5 (~175) so SS126 caps around ~60 scale mph, and cruise at 35–55 mph.", "evidence": ["nsdash9.com","rrpicturearchives.net"] },
{ "role": "1995–2010s · Modern NS Caboose-Less Intermodal, Manifest & Helper Duty", "identity": "Late-career NS #6116 (fitted with ditch lights and FRED telemetry) paired with modern wide-cab NS power like SD60E #6938 (Index 89).", "cars": "NS Triple Crown RoadRailers, double-stack container well cars, 60ft auto-parts boxcars, covered grain/plastics hoppers & FRED.", "prototype": "SD40-2s remained staples of NS mainline manifest, local turn, and helper service well into the 21st century.", "model": "Consist #6116 with NS SD60E #6938 (Index 89) and engage F4 dynamic brakes on descending grades.", "evidence": ["nsdash9.com"] }
],
"ops": [
["Forward vs. reverse speed calibration (Critical)","STT SS126 measures 178.9 mph forward vs. 92.6 mph reverse (nearly 2x faster forward); reduce forward trim CV66 (~70–75) and Vhigh CV5 (~175) and run CV54=0 + F1 BEMF calibration so both directions match around ~60 scale mph."],
["Dynamic braking on heavy coal grades","Engage F4 dynamic brake grid blower sound when descending mountain grades with loaded 100-ton coal hoppers."],
["EMD 16-645E3 turbocharger audio","Turbocharged 16-cylinder 645E3 produces the classic EMD turbo whine at Notch 5–8; use F9 Drive Hold on grades."],
["Multi-unit consisting with NS #6938 (Index 89)","Disable F1 bell and F2 horn on trailing units via CV21/CV22 so only the lead unit sounds signals."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing."]
],
"equipment": [
["Prime mover","EMD 16-645E3 turbocharged V16 (3,000 hp; loaded ESU 58741 EMD 16-645E3 sound project)."],
["Horn & bell","Norfolk Southern Nathan P5 / K5LA air horn (SoundCV9) and EMD steel locomotive bell (SoundCV10)."],
["Lighting & braking","Directional front and rear headlights, illuminated number boards, optional ditch lights, and extended-range dynamic brakes."]
],
"rec": [
["Address","CV17=215 / CV18=228","6116 · Long address (CV29=34 or 38)","Active 4-digit address (6116)"],
["Forward Trim & Vmax","CV66 = 72 / CV5 = 175","Bring 178.9 mph forward down to match 92.6 mph reverse, then cap at ~60 mph","Corrects 2x forward/reverse asymmetry on Kato 58741 drive"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58741 PID motor parameters","Stabilizes bidirectional motor torque across all 126 steps"],
["Momentum","CV3=16 / CV4=14","4.0 s accel / 3.5 s decel heavy freight ramp","Realistic inertia for heavy NS coal and manifest trains"]
],
"forms": [
{"label":"1982–95 Norfolk Southern Appalachian Coal Drag — SD40-2 #6116 Consist","direction":"left","units":[["#6116","Lead SD40-2 · NS","lead",88],["SD40-2","Second NS Unit","box",null],["Coal Hopper","NS 100-Ton","hopper",null],["Coal Hopper","NS 100-Ton","hopper",null],["Coal Hopper","NS 100-Ton","hopper",null],["Caboose","NS Thoroughbred","caboose",null]],"groups":[[2,"6,000 hp NS SD40-2 C-C power"],[4,"Heavy Appalachian coal drag consist"]],"note":"Classic Norfolk Southern black-and-white coal drag."},
{"label":"1995–2010s Modern NS Caboose-Less Manifest — #6116 + SD60E #6938","direction":"left","units":[["#6116","Lead SD40-2 · NS","lead",88],["#6938","SD60E Crescent · NS","box",89],["Boxcar","NS 60ft Auto Parts","box",null],["Coil Car","NS Steel Coil","box",null],["Covered Hopper","Plastics / Grain","hopper",null]],"groups":[[2,"7,000 hp NS SD40-2 + SD60E power"],[3,"Modern NS caboose-less manifest"]],"note":"Pairs your NS #6116 (Index 88) directly with NS SD60E #6938 (Index 89)."}
],
"design": "65–70 mph (SD40-2 freight)", "top": "60 mph freight / 15 yard", "cruise": "35–55 mph manifest / 20–35 coal",
"anchors": [[15,15.8,8],[32,33.9,17.2],[63,73.7,37.8],[94,122.1,62.6],[126,178.9,92.6]],
"anchorNote": "STT snapshot, December 1, 2026. Forward runs nearly 2x faster than reverse (178.9 vs 92.6 mph at SS126); trim CV66 (~72) and CV5 (~175).",
"calibrationNote": "Run CV54=0 + F1 BEMF calibration, reduce forward trim CV66 (~72) to match reverse, and set CV5 (~175) for a ~60 scale mph freight ceiling.",
"photoCaption": "Kato N #176-4827 — Norfolk Southern EMD SD40-2 #6116",
"decoderNote": "ESU #58741 LokSound 5 Micro DCC Direct Kato USA (Manufacturer ID 151) · Hardware ships blank; verify loaded EMD 16-645E3 project SoundCV9/10 indices on bench.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Beacon"],["F6","Ditch Lts"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1 (Beacon)","AUX2 (Ditch Lights)","Flange Squeal","EMD 16-645E3 Startup / Mute","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Isolation Switch","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional front and rear headlights (dims with F12).","F4":"Dynamic brake grid blower sound for coal grades.","F5":"AUX1 roof beacon if wired.","F6":"AUX2 ditch lights if wired.","F8":"EMD 16-645E3 turbocharged prime mover startup/shutdown.","F9":"Drive Hold.","F10":"Independent locomotive brake.","F12":"Rule 17 headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV163 (SoundCV9)","title":"Air Horn Selection (ESU 58741 EMD 16-645E3 · CV31=16, CV32=0)","rows":[["Verify","Read CV163 in JMRI / LokProgrammer","Verify loaded project SoundCV9 table; select Nathan P5 (ex-N&W) or Nathan K5LA (NS standard)"]]},
{"cv":"CV164 (SoundCV10)","title":"Bell Selection & Stroke Rate (ESU 58741 · CV31=16, CV32=0)","rows":[["0","EMD Steel Locomotive Bell (Default)","Recommended — authentic 1972–2010s Norfolk Southern steel bell"],["1+","Alternate Bell / Cadence","Verify loaded project SoundCV10 options on bench"]]},
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with NS #6938)","rows":[["CV21 = 0","Disable F1–F8 on trailing unit","Prevents trailing locomotive from blowing horn or ringing bell in MU consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing unit","Keeps directional headlights lit only on lead locomotive"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth slow crawl at SS1"],
["3","Acceleration momentum","16","ESU uses 0.25 s per unit (16 = 4.0 s heavy freight ramp)"],
["4","Deceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s freight braking)"],
["5","Maximum speed (Vhigh)","175","Trim from 255 to cap SS126 around ~60 scale mph"],
["6","Midpoint speed (Vmid)","85","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to sound project defaults"],
["17 / 18","Extended address","215 / 228","Encodes long 4-digit address 6116"],
["19","Consist address","0","Set 1–127 when consisted with NS SD60E #6938 (Index 89)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 6116); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","72 / 128","Trim CV66 (~72) to match 178.9 mph forward down to 92.6 mph reverse"],
["124","Extended configuration","4","Bit 2 enables startup delay while 16-645E3 cranks"],
["163 / 164","SoundCV9 / SoundCV10","Project specific","Selects NS Nathan P5 / K5LA horn and EMD steel bell"]
],
"volume": [
["259","Prime mover (EMD 16-645E3)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable airhorn","140 (0–128; CV31=16, CV32=1)"],
["283","EMD steel bell","100 (0–128; CV31=16, CV32=1)"],
["299","Dynamic brake grid blower","95 (0–128; CV31=16, CV32=1)"],
["307","Radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Independent brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["Front Headlight","F0 (Fwd · Aux0f)","Directional warm-white headlight on Kato 58741 board; dims via F12 Rule 17"],
["Rear Headlight","F0 (Rev · Aux0r)","Directional warm-white rear headlight; dims via F12 Rule 17"],
["Ditch Lights / Beacon","F5 / F6 (AUX1 / AUX2)","Optional ditch lights or roof beacon if wired on Kato board"]
],
"bench": [
["1. Readback & project check","Verify long address 6116 (CV17=215, CV18=228, CV29=34) and Manufacturer ID 151 (CV8); check loaded EMD 16-645E3 project."],
["2. Bidirectional speed balance","Run CV54=0 + F1 BEMF calibration, lower CV66 (~72) to equalize forward/reverse, and trim CV5 (~175) toward ~60 scale mph."],
["3. Sound & dynamic brake check","Test F8 16-645E3 turbo startup, F4 dynamic brake blower, F9 Drive Hold, F2 horn, and F1 steel bell."]
],
"factoryScope": "ESU 58741 LokSound 5 Micro DCC Direct Kato USA (EMD 16-645E3) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['88'], { addressText: '6116 (Long address · CV17=215, CV18=228, CV29=34)' });
addTrain(89, {
"addr": 6938, "decType": "esu5",
"title": "Norfolk Southern #6938 — EMD SD60E wide-nose 'Crescent Cab' Juniata rebuild (ex-C&NW #8030)",
"intro": [
"Originally built by General Motors Electro-Motive Division (EMD) in September 1986 (EMD serial 867147-30) as Chicago & North Western SD60 #8030—later serving Union Pacific, CRIX, Helm Leasing (HLCX #5960), and Norfolk Southern as standard-cab SD60 #6523—this locomotive was completely rebuilt in January 2013 at Norfolk Southern's Juniata Locomotive Shop in Altoona, Pennsylvania as SD60E #6938. Upgraded to 4,000 hp with an EMD 16-710G3B prime mover, split cooling system, EM2000 microprocessor control, and NS's distinctive crashworthy 'Crescent Cab' wide-nose safety cab, #6938 wears Thoroughbred black-and-white livery with white-outlined cab numbers.",
"This Atlas N-scale model (#40005243) is equipped with an ESU 58925 LokSound 5 Nano E24 decoder loaded with ESU/Atlas project 90706 (EMD 16-710G3B), with STT anchors measuring 79.5 mph forward and 136.4 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder / rebuilder","EMD (serial 867147-30, Sept 1986 as SD60) → rebuilt Jan 2013 by NS Juniata Shops, Altoona, PA as SD60E"],["Model / class","EMD SD60E (C-C 4,000-hp 'Crescent Cab' wide-nose rebuild; NS #6900–#7034 series)"],["Lineage & road numbers","C&NW #8030 (1986) → UP / CRIX / HLCX #5960 → NS SD60 #6523 → NS SD60E #6938 (Jan 2013)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","C-C (two 3-axle EMD HTC trucks, all six axles powered)"]],
"Engine & electrical": [["Prime mover","EMD 16-710G3B turbocharged two-stroke 45-degree V16 (upgraded to 4,000 hp @ 900 rpm)"],["Generator / motors","EMD AR11 AC traction alternator with CA6 companion alternator; 6 × EMD D87 DC traction motors"],["Gearing & max speed","70:17 (70 mph mainline freight gearing)"]],
"Dimensions & capacity": [["Length / height / width","71 ft 2 in over couplers; 15 ft 7 in height; 10 ft 8 in wide-nose Crescent Cab width"],["Wheels / wheelbase","40 in wheels; 13 ft 7 in HTC truck wheelbase; 46 ft 0 in truck centers"],["Weight & fuel","390,000–415,000 lb working order; 4,500 US gal diesel fuel tank"]],
"Performance & braking": [["Tractive effort","100,000+ lbf starting (25% adhesion); 100,000 lbf continuous @ 10.8 mph (70:17 gearing)"],["Braking & safety cab","WABCO 26-L / electronic air brakes; extended-range dynamic brakes; NS-designed 'Crescent Cab' safety nose"]],
"Ownership, numbering & career": [["1986–2012","Built as C&NW SD60 #8030; served UP, HLCX #5960, and Norfolk Southern #6523"],["Jan 2013 – present","Rebuilt at Juniata Shops as NS SD60E #6938 (4,000 hp) — intermodal, manifest, coal & DPU service"]]
},
"refs": [["NSDash9.com — Norfolk Southern SD60E Rebuild Roster (#6938 ex-NS #6523 / C&NW #8030)","nsdash9.com"],["Wikipedia — EMD SD60E Juniata 'Crescent Cab' Rebuild Specifications","wikipedia.org"]],
"decoderRefs": [["ESU 58925 LokSound 5 Nano E24 DCC Product & Manual","esu.eu"],["ESU LokSound 5 Family Instruction Manual","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Atlas #40005243"],["Model","EMD SD60E (#6938 · NS Thoroughbred 'Crescent Cab' Wide-Nose)"],["Decoder","ESU #58925 LokSound 5 Nano E24 · Loaded Project 90706 (EMD 16-710G3B)"],["DCC Address","6938 (Long Address · CV17=219, CV18=26, CV29=34/38)"]],
"speeds": [["Design maximum","70 mph (70:17 mainline freight gearing)."],["Railroad-authorized max","Employee timetable & signal limits govern (intermodal 60–70 mph; coal/manifest 40–55 mph)."],["Recommended model top","65 scale mph intermodal / 55 scale mph manifest / 15 scale mph yard."],["Mainline cruise","45–65 scale mph intermodal & fast freight / 25–40 mph heavy coal grades."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","79.5 mph forward / 136.4 mph reverse (December 1, 2026 snapshot; trim CV95 reverse trim)."]],
"service": [["2013–present (Norfolk Southern)","High-priority NS intermodal trains, mainline merchandise manifests, Appalachian coal & DPU mid-train/rear helper"],["Consist pairing","Routinely lashed up with NS SD40-2 #6116 (Index 88), Dash 9-40CW, ES44AC, or sister SD60Es"],["Layout role","Modern 4,000 hp Norfolk Southern wide-nose mainline road locomotive"]],
"eraRuns": [
{ "role": "2013–Present · Norfolk Southern High-Priority Intermodal & Stack Train", "identity": "Rebuilt Juniata 'Crescent Cab' SD60E #6938 (4,000 hp, ditch lights flashing) leading double-stack container and Triple Crown trains.", "cars": "53ft domestic double-stack container well cars (EMP, UMAX, J.B. Hunt, Hub Group, Schneider), spine cars & FRED telemetry.", "prototype": "70 mph gearing and 4,000 hp 16-710G3B power made SD60Es primary leaders on NS Premier Intermodal corridors.", "model": "Balance reverse trim CV95 (~75) so reverse matches 79.5 mph forward, trim CV5 (~210) toward ~65 mph, and cruise at 45–65 scale mph.", "evidence": ["nsdash9.com","wikipedia.org"] },
{ "role": "2013–Present · Modern NS Manifest Freight & Appalachian Coal DPU", "identity": "NS #6938 paired with standard-cab SD40-2 #6116 (Index 88) on heavy merchandise manifests or Distributed Power (DPU) coal drags.", "cars": "NS 60ft high-cube auto-parts boxcars, steel coil cars, covered plastics/grain hoppers, 100-ton coal gondolas & FRED.", "prototype": "100,000 lbf continuous tractive effort allows SD60Es to lug heavy coal and steel trains across Horseshoe Curve and Blue Ridge grades.", "model": "Consist #6938 with NS SD40-2 #6116 (Index 88) and engage F4 dynamic brakes on downgrades.", "evidence": ["nsdash9.com"] }
],
"ops": [
["Reverse-trim speed balance (Critical)","STT SS126 measures 79.5 mph forward vs. 136.4 mph reverse (1.7x faster in reverse); reduce reverse trim CV95 (~75) and run CV54=0 + F1 BEMF calibration so both directions match around ~65–70 scale mph."],
["EMD 16-710G3B modern prime mover audio","Loaded project 90706 reproduces the deep, throaty 16-710G3B exhaust bark and turbo whine; use F9 Drive Hold on grades."],
["Alternating ditch lights & Nathan K5LA horn","Toggle F6 ditch lights on mainline runs and play F2 Nathan K5LA 5-chime horn at grade crossings."],
["Multi-unit consisting with NS #6116 (Index 88)","Disable F1 bell and F2 horn on trailing units via CV21/CV22 so only the lead unit sounds signals."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing."]
],
"equipment": [
["Prime mover","EMD 16-710G3B turbocharged V16 (4,000 hp Juniata upgrade; loaded ESU project 90706)."],
["Horn & bell","Norfolk Southern Nathan K5LA 5-chime air horn (SoundCV9) and EMD steel/electronic bell (SoundCV10)."],
["Lighting & safety cab","Directional headlights, illuminated number boards, alternating ditch lights (F6), and NS 'Crescent Cab' safety nose."]
],
"rec": [
["Address","CV17=219 / CV18=26","6938 · Long address (CV29=34 or 38)","Active 4-digit address (6938)"],
["Reverse Trim & Vmax","CV95 = 75 / CV5 = 215","Bring 136.4 mph reverse down to match 79.5 mph forward, then cap at ~65–70 mph","Corrects 1.7x forward/reverse asymmetry on Atlas E24 drive"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58925 PID motor parameters","Stabilizes bidirectional motor torque across all 126 steps"],
["Momentum","CV3=16 / CV4=14","4.0 s accel / 3.5 s decel heavy freight ramp","Realistic inertia for 4,000 hp mainline trains"]
],
"forms": [
{"label":"2013–Present NS Premier Intermodal — SD60E #6938 Double-Stack Train","direction":"left","units":[["#6938","Lead SD60E · NS","lead",89],["Dash 9","Second NS Wide-Cab","box",null],["Well Car","53ft Double-Stack","box",null],["Well Car","53ft Double-Stack","box",null],["Well Car","53ft Double-Stack","box",null]],"groups":[[2,"8,000+ hp NS wide-cab power"],[3,"Caboose-less double-stack intermodal consist"]],"note":"Modern Norfolk Southern intermodal consist with end-of-train FRED."},
{"label":"2013–Present NS Mainline Manifest — SD60E #6938 + SD40-2 #6116","direction":"left","units":[["#6938","Lead SD60E · NS","lead",89],["#6116","Trailing SD40-2 · NS","box",88],["Boxcar","NS 60ft Auto Parts","box",null],["Coil Car","NS Steel Coil","box",null],["Covered Hopper","Plastics / Grain","hopper",null]],"groups":[[2,"7,000 hp NS SD60E + SD40-2 power"],[3,"Modern NS caboose-less manifest"]],"note":"Pairs your NS #6938 (Index 89) directly with NS SD40-2 #6116 (Index 88)."}
],
"design": "70 mph (70:17 SD60E)", "top": "65 mph intermodal / 55 freight", "cruise": "45–65 mph intermodal / 25–40 coal",
"anchors": [[15,10.6,17.6],[32,24,39.6],[63,56.3,93.3],[94,77.4,134.3],[126,79.5,136.4]],
"anchorNote": "STT snapshot, December 1, 2026. Reverse runs 1.7x faster than forward (136.4 vs 79.5 mph at SS126); trim CV95 (~75) to equalize both directions.",
"calibrationNote": "Run CV54=0 + F1 BEMF calibration, reduce reverse trim CV95 (~75) to match 79.5 mph forward, and trim CV5 (~215) toward ~65–70 scale mph.",
"photoCaption": "Atlas N #40005243 — Norfolk Southern EMD SD60E #6938 (Project 90706)",
"decoderNote": "ESU #58925 LokSound 5 Nano E24 DCC (Manufacturer ID 151) · Loaded Project 90706 (EMD 16-710G3B). Verify exact horn/bell SoundCV9/10 indices in JMRI.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Aux"],["F6","Ditch Lts"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1","AUX2 (Ditch Lights)","Flange Squeal","EMD 16-710G3B Startup / Mute","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Isolation Switch","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional front and rear headlights (dims with F12).","F4":"Dynamic brake grid blower sound.","F6":"AUX2 alternating front ditch lights.","F8":"EMD 16-710G3B turbocharged prime mover startup/shutdown.","F9":"Drive Hold.","F10":"Independent locomotive brake.","F12":"Rule 17 headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV163 (SoundCV9)","title":"Air Horn Selection (ESU Project 90706 EMD 16-710G3B · CV31=16, CV32=0)","rows":[["Verify","Read CV163 in JMRI / LokProgrammer","Loaded project 90706 includes North American horns; select Nathan K5LA 5-chime (standard on NS SD60E rebuilds)"]]},
{"cv":"CV164 (SoundCV10)","title":"Bell Selection & Stroke Rate (Project 90706 · CV31=16, CV32=0)","rows":[["0","EMD Steel / Electronic Bell (Project 90706 Default)","Recommended — authentic post-2013 NS Juniata rebuild bell"],["1+","Alternate Bell / Cadence","Verify loaded project 90706 SoundCV10 options on bench"]]},
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with NS #6116)","rows":[["CV21 = 0","Disable F1–F8 on trailing unit","Prevents trailing locomotive from blowing horn or ringing bell in MU consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing unit","Keeps directional headlights and ditch lights lit only on lead unit"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth slow crawl at SS1"],
["3","Acceleration momentum","16","ESU uses 0.25 s per unit (16 = 4.0 s heavy freight ramp)"],
["4","Deceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s freight braking)"],
["5","Maximum speed (Vhigh)","215","Trim slightly from 255 (79.5 mph) toward ~65–70 scale mph ceiling"],
["6","Midpoint speed (Vmid)","95","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to 90706 defaults"],
["17 / 18","Extended address","219 / 26","Encodes long 4-digit address 6938"],
["19","Consist address","0","Set 1–127 when consisted with NS SD40-2 #6116 (Index 88)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 6938); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 75","Trim CV95 (~75) to bring 136.4 mph reverse down to match 79.5 mph forward"],
["124","Extended configuration","4","Bit 2 enables startup delay while 16-710G3B cranks"],
["163 / 164","SoundCV9 / SoundCV10","Project 90706","Selects NS Nathan K5LA horn and bell in loaded 90706 project"]
],
"volume": [
["259","Prime mover (EMD 16-710G3B)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable airhorn (Nathan K5LA)","140 (0–128; CV31=16, CV32=1)"],
["283","Bell","100 (0–128; CV31=16, CV32=1)"],
["299","Dynamic brake grid blower","95 (0–128; CV31=16, CV32=1)"],
["307","Radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Independent brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["Front Headlight","F0 (Fwd · Aux0f)","Directional warm-white Crescent Cab headlight; dims via F12 Rule 17"],
["Rear Headlight","F0 (Rev · Aux0r)","Directional warm-white rear headlight; dims via F12 Rule 17"],
["Ditch Lights","F6 (AUX2)","Alternating front safety ditch lights on Atlas E24 board"]
],
"bench": [
["1. Readback & project check","Verify long address 6938 (CV17=219, CV18=26, CV29=34) and Manufacturer ID 151 (CV8); confirm project 90706 is loaded."],
["2. Bidirectional speed balance","Run CV54=0 + F1 BEMF calibration, lower CV95 (~75) to match 79.5 mph forward, and trim CV5 (~215) toward ~65–70 mph."],
["3. Sound & ditch light check","Test F8 16-710G3B startup, F6 ditch lights, F4 dynamic brake blower, F9 Drive Hold, F2 Nathan K5LA horn, and F1 bell."]
],
"factoryScope": "ESU 58925 LokSound 5 Nano E24 (Project 90706 EMD 16-710G3B) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['89'], { addressText: '6938 (Long address · CV17=219, CV18=26, CV29=34)' });
addTrain(90, {
"addr": 4935, "decType": "tsu2",
"title": "Pennsylvania Railroad #4935 ('Blackjack') — Class GG1 2-C+C-2 streamlined electric locomotive",
"intro": [
"Built by General Electric in Erie, Pennsylvania and Pennsylvania Railroad's Altoona Works in May 1943 (the very last of 139 GG1s constructed between 1934 and 1943), #4935 was a 4,620 hp continuous (8,500+ hp short-term) 11,000 V, 25 Hz AC streamlined electric locomotive riding on an articulated 2-C+C-2 cast-steel frame with twelve GEA-627-A1 twin-armature traction motors and quill drives. Wearing Raymond Loewy's iconic Brunswick Green livery with five Dulux gold pinstripes, #4935 hauled premier Northeast Corridor passenger trains including the Broadway Limited, Congressional, and Senator under PRR, Penn Central, Conrail, and Amtrak.",
"Restored to its classic PRR Brunswick Green five-stripe scheme in 1977, #4935 pulled the final run of a U.S. Railway Post Office (RPO) train in July 1977 before retiring in 1981 and entering permanent preservation at the Railroad Museum of Pennsylvania in Strasburg. This Bachmann N-scale model (#65353) carries a factory SoundTraxx TSU-Sound Value electric sound decoder, with STT anchors measuring 81.0 mph forward and 105.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Electric (Erie, PA) & PRR Altoona Works (built May 1943; last of 139 GG1s)"],["Model / class","PRR Class GG1 (#4935 · 11 kV 25 Hz AC streamlined electric locomotive)"],["Lineage & preservation","PRR #4935 (1943) → Penn Central → Conrail → Amtrak #4935 → Railroad Museum of Pennsylvania (1981)"],["Power / gauge","11,000 V, 25 Hz AC overhead catenary electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","2-C+C-2 (articulated cast-steel frames; two 4-wheel guiding trucks + six 57-inch driving axles)"]],
"Electrical & traction": [["Traction motors","12 × GEA-627-A1 AC commutator motors (6 twin-armature sets with Westinghouse quill drives)"],["Rated output","4,620 hp continuous rating (8,500+ hp short-term accelerating overload capacity)"],["Gearing & max speed","22:79 passenger gearing (100 mph design service speed; 90 mph freight-geared GG1s existed)"]],
"Dimensions & capacity": [["Length / height / width","79 ft 6 in over couplers; 15 ft 0 in pantograph-down height; 10 ft 4⅜ in width"],["Wheels / weight","57 in driving wheels; 36 in guiding wheels; 475,000 lb working weight (303,000 lb on drivers)"]],
"Performance & braking": [["Tractive effort","65,500 lbf starting tractive effort (25% adhesion); 17,300 lbf continuous @ 100 mph"],["Braking & train heat","Westinghouse 8-ET air brakes; oil-fired Vapor-Clarkson steam generator for passenger train heating"]],
"Ownership, numbering & career": [["1943–1968","Pennsylvania Railroad #4935 — New York–Philadelphia–Washington–Harrisburg premier passenger"],["1968–1981","Penn Central, Conrail & Amtrak #4935 (restored 1977; pulled last U.S. RPO train July 1977; preserved Strasburg, PA)"]]
},
"refs": [["Railroad Museum of Pennsylvania — PRR GG1 #4935 Official Preservation History","rrmuseumpa.org"],["Wikipedia — Pennsylvania Railroad #4935 & GG1 Technical Specifications","wikipedia.org"]],
"decoderRefs": [["SoundTraxx Sound Value & Tsunami Electric Decoder Manuals","soundtraxx.com"]],
"owned": [["Scale / Maker","N (1:160) · Bachmann #65353"],["Model","Class GG1 (#4935 · PRR Brunswick Green 5-Stripe Streamlined Electric)"],["Decoder","SoundTraxx TSU-Sound Value (Factory Electric Traction Sound & DC/DCC)"],["DCC Address","4935 (Long Address · CV17=211, CV18=71, CV29=34/38)"]],
"speeds": [["Design maximum","100 mph (22:79 passenger gearing)."],["Railroad-authorized max","PRR / NEC timetable & signal limits govern (typically 80–100 mph on Northeast Corridor)."],["Recommended model top","85–90 scale mph on open mainline passenger runs."],["Mainline cruise","65–85 scale mph Northeast Corridor express passenger / 45–55 mph freight."],["Station / yard / coupling","10–20 scale mph platform approach; 5–10 mph yard/turnouts; 2–4 mph passenger coupling."],["STT measured SS126","81.0 mph forward / 105.0 mph reverse (December 1, 2026 snapshot)."]],
"service": [["1943–1968 (PRR)","Broadway Limited, Congressional, Senator & Northeast Corridor heavyweight/streamlined trains"],["1968–1981 (PC / Amtrak)","Northeast Corridor passenger & mail/RPO service (restored to PRR 5-stripe Brunswick Green in 1977)"],["Layout role","Signature Northeast Corridor streamlined electric passenger locomotive"]],
"eraRuns": [
{ "role": "1943–1968 · PRR Brunswick Green 5-Stripe Congressional / Broadway Limited", "identity": "PRR GG1 #4935 in Brunswick Green with five Dulux gold pinstripes hauling Tuscan-red heavyweight and streamlined NEC trains.", "cars": "PRR Tuscan-red baggage, RPO, P70 / Budd stainless-steel coaches, twin-unit diner, parlor cars & round-end observation.", "prototype": "8,500+ hp short-term acceleration lifted 18-car NEC express trains smoothly up to 80–100 mph under 11 kV catenary.", "model": "Forward SS126 (81.0 mph) is right in the 80–85 scale mph Northeast Corridor passenger band—cruise at 65–80 scale mph.", "evidence": ["rrmuseumpa.org","wikipedia.org"] },
{ "role": "1977 · Restored Bicentennial/PRR #4935 Final U.S. Railway Post Office (RPO) Run", "identity": "Restored #4935 in PRR five-stripe Brunswick Green hauling the historic last U.S. Railway Post Office train in July 1977.", "cars": "PRR / Penn Central / Amtrak RPO cars, storage mail boxcars, Heritage coaches & snack-bar coach.", "prototype": "Preserved by enthusiasts and railroaders in 1977 to commemorate GG1 heritage prior to 1981 museum donation.", "model": "Run #4935 on an RPO/mail-and-coach consist at 55–75 scale mph.", "evidence": ["rrmuseumpa.org"] }
],
"ops": [
["Pantograph orientation (Raise rear pantograph)","Prototype GG1s operated with the rear pantograph raised against the overhead contact wire (leaving the front pantograph lowered so a dewirement wouldn't wipe out both pans)."],
["Electric traction sound effects (Blower, Pantograph, Air Horn)","SoundTraxx Sound Value electric decoder reproduces main transformer/traction motor cooling blowers, pantograph arc/raise, and PRR twin-tone air horn."],
["Forward speed calibration (81.0 mph SS126)","Forward SS126 measures 81.0 mph—right at the 80–85 scale mph Northeast Corridor passenger ceiling with no CV5 trim required."],
["2-C+C-2 articulated chassis curve clearance","Long 79 ft 6 in frame guides smoothly on 11-inch or broader N-scale curves; keep yard turnouts at 5–10 scale mph."]
],
"equipment": [
["Electric propulsion","11,000 V, 25 Hz AC overhead catenary electric (4,620 hp continuous; SoundTraxx TSU-Sound Value electric sound)."],
["Horn & bell","PRR twin-tone Wabco/Leslie air horn (CV120) and bronze locomotive bell (CV122)."],
["Train heating & pantographs","Oil-fired Vapor-Clarkson steam generator; dual Faiveley/diamond pantographs; directional headlights (F0)."]
],
"rec": [
["Address","CV17=211 / CV18=71","4935 · Long address (CV29=34 or 38)","Active 4-digit address (4935)"],
["Horn / Bell","CV120 / CV122","PRR GG1 Air Horn · Bronze Bell","Retain SoundTraxx factory PRR GG1 horn & bell defaults"],
["Top speed","CV5 = 255","Forward SS126 is already 81.0 mph","Ideal 80–85 mph Northeast Corridor passenger ceiling out of the box"],
["Momentum","CV3=12 / CV4=10","Smooth heavy electric train acceleration & braking","Simulates smooth 79 ft 6 in GG1 quill-drive acceleration"]
],
"forms": [
{"label":"1943–68 PRR Congressional / Broadway Limited — GG1 #4935 NEC Consist","direction":"left","units":[["#4935","Class GG1 · PRR","lead",90],["RPO / Bag","PRR Tuscan Red","box",null],["Coach","Budd / PRR P70","box",null],["Diner","PRR Twin-Unit","box",null],["Parlor","PRR Streamlined","box",null],["Observation","Congressional Tail","observation",null]],"groups":[[1,"4,620 hp PRR GG1 electric power"],[5,"Northeast Corridor express passenger consist"]],"note":"Iconic Pennsylvania Railroad Brunswick Green five-stripe GG1 passenger train."},
{"label":"July 1977 Final U.S. Railway Post Office (RPO) Special — Restored #4935","direction":"left","units":[["#4935","Class GG1 · PRR","lead",90],["RPO","Railway Post Office","box",null],["Storage Mail","PRR / PC Boxcar","box",null],["Coach","Amtrak / PC Heritage","box",null]],"groups":[[1,"Restored PRR GG1 #4935"],[3,"Historic July 1977 RPO consist"]],"note":"Commemorates #4935's famous final U.S. Railway Post Office run in July 1977."}
],
"design": "100 mph (22:79 GG1)", "top": "85–90 mph passenger", "cruise": "65–85 mph Northeast Corridor",
"anchors": [[15,13.8,15.4],[32,27.6,36],[63,50.7,66],[94,74.7,94.1],[126,81,105]],
"anchorNote": "STT snapshot, December 1, 2026. Forward SS126 (81.0 mph) aligns right with the 80–85 scale mph Northeast Corridor passenger ceiling.",
"calibrationNote": "Forward curve (13.8 to 81.0 mph) is ideal for NEC express passenger running; leave CV5 at 255.",
"photoCaption": "Bachmann N #65353 — Pennsylvania Railroad Class GG1 #4935",
"decoderNote": "SoundTraxx TSU-Sound Value (Bachmann OEM Electric Sound & DC/DCC; Manufacturer ID 141).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Short Horn"],["F4","Blower / Aux"],["F5","Pantograph"],["F6","Aux"],["F7","Dimmer"],["F8","Mute"],["F9","Grade Xing"],["F10","Coupler"],["F11","Ind Brake"],["F12","Brake Sel"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Short Horn","Traction Motor Blower","Pantograph Arc / Raise","Aux","Headlight Dimmer","Mute","Grade Crossing Horn","Coupler Clank","Independent Train Brake","Brake Select","Air Compressor","Steam Generator","Cab Chatter"],
"functionNotes": {"F0":"Directional warm-white headlights at both ends of the double-ended GG1.","F1":"Bronze locomotive bell.","F2":"PRR GG1 air horn.","F4":"Traction motor cooling blower sound.","F5":"Pantograph raise/arc sound effect.","F7":"Headlight dimmer.","F8":"Audio mute.","F11":"Independent train brake."},
"choice": [
{"cv":"CV120","title":"Air Horn Selection (SoundTraxx TSU-Sound Value GG1)","rows":[["0","PRR GG1 Twin-Tone Air Horn (Default / Recommended)","Authentic Pennsylvania Railroad GG1 passenger horn"],["1+","Alternate Horn Options","Additional horns built into Bachmann OEM Sound Value electric sound bank"]]},
{"cv":"CV122 / CV123","title":"Bell Selection & Ring Rate (TSU-Sound Value)","rows":[["CV122 = 0","Bronze Locomotive Bell (Default)","Recommended — authentic PRR GG1 bronze bell"],["CV123 = 12–16","Medium Mechanical Bell Rate","Realistic station arrival cadence"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth 13.8 / 15.4 mph start at SS15"],
["3","Acceleration momentum","12","Smooth heavy electric train acceleration"],
["4","Deceleration momentum","10","Gradual NEC platform braking"],
["5","Maximum speed (Vmax)","255","Forward SS126 is already 81.0 mph (ideal NEC passenger ceiling)"],
["6","Midpoint speed (Vmid)","128","Linear midpoint speed curve"],
["8","Manufacturer ID","141","Read-only 141 (SoundTraxx); write 8 only for intentional factory reset"],
["17 / 18","Extended address","211 / 71","Encodes long 4-digit address 4935"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 4935); Analog disabled"],
["120","Airhorn Select","0","Selects PRR GG1 air horn"],
["122","Bell Select","0","Selects bronze locomotive bell"],
["128","Master Volume","130","Range 0–255; recommended 120–140 for N-scale speaker clarity"]
],
"volume": [
["128","Master volume","130 (0–255)"],
["129","Airhorn","165 (0–255)"],
["130","Bell","85 (0–255)"],
["131","Electric traction blowers / hum","145 (0–255)"],
["132","Air compressor","75 (0–255)"],
["137","Coupler clank","120 (0–255)"],
["138","Train brake","115 (0–255)"],
["139","Brake squeal","95 (0–255)"]
],
"lights": [
["No. 1 End Headlight","F0 (Fwd)","Directional warm-white headlight on #1 end; dims with F7"],
["No. 2 End Headlight","F0 (Rev)","Directional warm-white headlight on #2 end; dims with F7"]
],
"bench": [
["1. Readback & address check","Verify long address 4935 (CV17=211, CV18=71, CV29=34) and Manufacturer ID 141 (CV8)."],
["2. Articulated frame & pantograph check","Confirm smooth tracking through curves with rear pantograph raised and forward top speed at 81.0 mph."],
["3. Electric sound & lighting check","Test F2 PRR horn, F1 bell, F4 traction blowers, F5 pantograph sound, and F0 directional headlights."]
],
"factoryScope": "SoundTraxx TSU-Sound Value (Bachmann PRR GG1 Electric) reference",
"volumeScope": "SoundTraxx Sound Value individual mixer CVs (CV128 master = 130)"
});
Object.assign(window.b2Profile['90'], { addressText: '4935 (Long address · CV17=211, CV18=71, CV29=34)' });
addTrain(91, {
"addr": 3115, "decType": "esu5",
"title": "SNCF TGV Sud-Est Set #84 ('Dieppe') — Motorized Power Car #23115 (Orange Livery)",
"intro": [
"Built by Alsthom-Atlantique and Francorail-MTE in France between 1978 and 1988 (109 TGV Sud-Est sets built total), Set #84 (named 'Dieppe', carrying power car number 23115 / 3115) was an iconic 25 kV AC / 1.5 kV DC dual-voltage high-speed electric trainset introduced on the Paris–Lyon LGV Sud-Est in SNCF's signature orange, white, and charcoal-gray livery. Designed for 270 km/h (168 mph) revenue service (later upgraded to 300 km/h / 186 mph on qualifying sets) with 6,450 kW (8,650 hp) output across 12 powered axles and articulated Jacobs bogies between intermediate trailers, the TGV Sud-Est revolutionized European high-speed rail.",
"This Kato N-scale model (#10-2083) represents the motorized power car of Set #84 ('Dieppe'), equipped with an ESU 59827 LokPilot 5 Micro DCC 6-pin Direct (NEM 651) motor and lighting decoder programmed to shared trainset address 3115 alongside the sound-equipped end power car (Index 92)."
],
"specs": {
"Identity & production": [["Builder","Alsthom-Atlantique & Francorail-MTE, France (1978–1988; 109 TGV Sud-Est trainsets built)"],["Model / class","SNCF TGV Sud-Est Trainset #84 'Dieppe' (Power Car #23115 · Original Orange Livery)"],["Power / gauge","Dual-voltage 25 kV 50 Hz AC & 1,500 V DC overhead catenary electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","Bo-Bo + 2-2-2-2-2-2-2-2-2 + Bo-Bo (articulated 10-car trainset; 12 powered axles on prototype)"]],
"Electrical & traction": [["Traction motors","12 × Alsthom TAB 676 DC traction motors (6,450 kW / 8,650 hp under 25 kV AC; 3,100 kW under 1.5 kV DC)"],["Design service speed","270 km/h (168 mph) as built; 300 km/h (186 mph) after qualifying high-speed rebuild"]],
"Dimensions & capacity": [["Trainset length & weight","200.2 m (656 ft 10 in) complete 10-car trainset; 385 metric tons working weight; 368–386 seats"]],
"Performance & braking": [["Braking & signaling","Rheostatic dynamic braking + electro-pneumatic disc brakes; TVM-300/430 cab signaling"]],
"Ownership, numbering & career": [["1981–1990s","SNCF TGV Sud-Est Set #84 'Dieppe' (#23115) — Paris Gare de Lyon–Lyon–Marseille–Geneva high-speed service"]]
},
"refs": [["IRICEN High-Speed Rail Technical Compendium — SNCF TGV Sud-Est Specifications","iricen.gov.in"],["Kato Japan — N-Scale SNCF TGV Sud-Est #10-2083 Product Reference","katomodels.com"]],
"decoderRefs": [["ESU 59827 LokPilot 5 Micro DCC 6-Pin Direct (NEM 651) Product Page","esu.eu"],["ESU LokPilot 5 Family Instruction Manual","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #10-2083 (Set #84 'Dieppe')"],["Model","TGV Sud-Est Motorized Power Car (#23115 / #84 · Original Orange Livery)"],["Decoder","ESU #59827 LokPilot 5 Micro DCC 6-Pin Direct NEM 651 (Motor & Lighting — Non-Sound)"],["DCC Address","3115 (Shared Trainset Address with Sound End Car Index 92 · CV17=204, CV18=43, CV29=34/38)"]],
"speeds": [["Design maximum","270 km/h (168 mph) as built / 300 km/h (186 mph) post-rebuild."],["Railroad-authorized max","LGV Sud-Est cab-signal limits govern (270–300 km/h on high-speed line; 160–220 km/h on classic lines)."],["Recommended model top","120–150 scale mph on wide-radius mainline curves (reduce to 60–80 mph on tight N-scale curves)."],["Mainline cruise","90–130 scale mph open mainline / 50–70 scale mph terminal approaches."],["Measured model speed","No STT anchors recorded in December 1, 2026 snapshot; verify directional polarity with end car #92."]],
"service": [["1981–1990s (SNCF)","Paris–Lyon–Marseille–Geneva LGV Sud-Est high-speed express passenger service"],["Layout role","Motorized lead/tail power car of complete articulated SNCF TGV Sud-Est Set #84"]],
"eraRuns": [
{ "role": "1981–1995 · SNCF LGV Sud-Est Original Orange High-Speed Express", "identity": "SNCF TGV Sud-Est Set #84 'Dieppe' (#23115) in original orange, white, and charcoal livery operating as a complete articulated trainset.", "cars": "8 articulated intermediate TGV Sud-Est trailers (1st class, bar-buffet car, 2nd class) + dummy sound-equipped end power car (Index 92).", "prototype": "270 km/h (168 mph) high-speed passenger service connecting Paris Gare de Lyon and Lyon in 2 hours.", "model": "Run as a complete coupled trainset on address 3115 (both ESU 59827 motor car and ESU 58823 sound car share address 3115).", "evidence": ["iricen.gov.in","katomodels.com"] }
],
"ops": [
["Shared DCC address 3115 with sound end car (Index 92)","Both the motorized power car (ESU 59827, Index 91) and the dummy sound power car (ESU 58823, Index 92) are programmed to address 3115 so motor drive, directional head/tail lights, and S0201 TGV sound respond together seamlessly."],
["Directional head/tail light synchronization","Verify that when traveling forward, the lead car displays white headlights and the rear sound car displays red marker lights—and both swap cleanly in reverse (adjust CV29 bit 0 if opposite)."],
["Articulated Jacobs bogie curve care","Couple the intermediate articulated cars carefully on a flat, straight rerailer track and avoid sharp S-curves at high speed."]
],
"equipment": [
["Electric propulsion","Dual-voltage 25 kV AC / 1.5 kV DC TGV Sud-Est trainset (motorized power car driven by ESU 59827 LokPilot 5 Micro)."],
["Pantographs & lighting","Dual single-arm Faiveley pantographs; directional white headlights and red tail lights (F0)."],
["Control","ESU #59827 LokPilot 5 Micro DCC 6-pin Direct NEM 651 motor & lighting decoder (Manufacturer ID 151)."]
],
"rec": [
["Address","CV17=204 / CV18=43","3115 · Shared trainset address with Index 92 (CV29=34)","Matches ESU 58823 sound end car on address 3115"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate LokPilot 5 motor PID parameters","Ensures smooth high-speed TGV acceleration and braking"],
["Momentum","CV3=16 / CV4=14","Smooth high-speed TGV acceleration & braking","Realistic inertia for 270 km/h express trainset"]
],
"forms": [
{"label":"1981–95 SNCF TGV Sud-Est Set #84 'Dieppe' — Complete Articulated Trainset","direction":"left","units":[["#23115","Motor Power Car · 3115","lead",91],["R1–R3","1st Class Trailers","box",null],["R4 Bar","TGV Bar-Buffet","dome",null],["R5–R8","2nd Class Trailers","box",null],["#23116","Sound End Car · 3115","lead",92]],"groups":[[1,"Motorized power car (Index 91)"],[3,"Articulated Jacobs-bogie passenger cars"],[1,"Sound-equipped end car (Index 92)"]],"note":"Both power cars share DCC address 3115 so drive, lighting, and S0201 TGV sound operate as one unified trainset."}
],
"design": "168–186 mph (270–300 km/h)", "top": "120–150 mph (curve-dependent)", "cruise": "90–130 mph mainline",
"anchors": [],
"anchorNote": "No STT speed anchors recorded in December 1, 2026 snapshot; verify directional lighting sync with end car Index 92.",
"calibrationNote": "Unmeasured in Dec 1, 2026 STT snapshot; run CV54=0 + F1 BEMF calibration and confirm white/red head/tail lights match end car Index 92.",
"photoCaption": "Kato N #10-2083 — SNCF TGV Sud-Est Set #84 'Dieppe' Motorized Power Car #23115",
"decoderNote": "ESU #59827 LokPilot 5 Micro DCC 6-Pin Direct NEM 651 (Manufacturer ID 151) · Motor & lighting decoder programmed to shared address 3115.",
"saved": [["F0","Light"],["F3","Switching"]],
"fnFactory": ["Directional White Headlight / Red Tail Light (F0F / F0R)","AUX1","AUX2","Switching Mode (Half Speed)","Momentum Off"],
"functionNotes": {"F0":"Directional white headlights and red tail lights synchronized with sound end car Index 92 on address 3115."},
"choice": [
{"cv":"CV29","title":"Shared Trainset Address 3115 & Directional Lighting Orientation","rows":[["34","Long Address 3115 · Normal Direction · Analog Off (Recommended)","Synchronizes motor car with sound end car Index 92 on address 3115"],["35","Long Address 3115 · Reversed Direction · Analog Off","Use ONLY if motor car direction/lights are opposite to end car Index 92"]]},
{"cv":"CV54 = 0 + F1","title":"ESU LokPilot 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place motorized power car on ~4 ft straight level track","Ensure clear track ahead before running auto-tune"],["Step 2","Program CV54 = 0 on main (POM)","Sets LokPilot 5 into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Motor car surges forward ~1 second to calibrate PID motor values (CV51–CV56)"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth slow departure from station platforms"],
["3","Acceleration momentum","16","ESU uses 0.25 s per unit (16 = 4.0 s smooth TGV acceleration)"],
["4","Deceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s smooth TGV braking)"],
["5","Maximum speed (Vhigh)","255","Adjust if desired to cap top speed for layout curve radius"],
["6","Midpoint speed (Vmid)","110","Linear midpoint speed curve"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional factory reset"],
["17 / 18","Extended address","204 / 43","Encodes shared long 4-digit address 3115"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 3115); Analog disabled"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"]
],
"volume": [
["Audio capability","None","Motor/light power car (sound is in end car Index 92)","Both cars share address 3115 so sound plays automatically from end car"]
],
"lights": [
["Power Car Headlight","F0 (Fwd · White)","Directional white headlights when leading"],
["Power Car Tail Light","F0 (Rev · Red)","Directional red marker lights when trailing"]
],
"bench": [
["1. Shared address & direction sync","Verify address 3115 (CV17=204, CV18=43, CV29=34) and confirm white/red lights match sound end car Index 92 in both directions."],
["2. BEMF calibration","Run CV54=0 + F1 on straight level track for smooth high-speed TGV throttle response."]
],
"factoryScope": "ESU 59827 LokPilot 5 Micro DCC 6-Pin Direct (NEM 651) reference",
"volumeScope": "Non-sound motor power car (paired on address 3115 with Index 92)"
});
Object.assign(window.b2Profile['91'], { addressText: '3115 (Shared with sound end car #92 · CV17=204, CV18=43, CV29=34)' });
addTrain(92, {
"addr": 3115, "decType": "esu5",
"title": "SNCF TGV Sud-Est Set #84 ('Dieppe') — Sound-Equipped End Power Car #23116 (Project S0201)",
"intro": [
"Serving as the companion end power car of SNCF TGV Sud-Est Trainset #84 ('Dieppe', power car pair #23115/#23116) built by Alsthom-Atlantique in France, this end unit completes the symmetric push-pull aerodynamic profile of the 270 km/h (168 mph) Paris–Lyon high-speed trainset.",
"In this Kato N-scale trainset (#10-2083), the non-motorized end power car houses an ESU 58823 LokSound 5 Micro DCC decoder loaded with ESU Sound Project S0201 (SNCF TGV Sud-Est electric traction, two-tone French airhorn, cooling blowers, and cab/station sounds), programmed to the exact same DCC address 3115 as the motorized power car (Index 91) so propulsion, directional head/tail lights, and authentic French TGV audio operate seamlessly as one train."
],
"specs": {
"Identity & production": [["Builder","Alsthom-Atlantique & Francorail-MTE, France (1978–1988; 109 TGV Sud-Est trainsets built)"],["Model / class","SNCF TGV Sud-Est Trainset #84 'Dieppe' (Sound-Equipped End Power Car · Orange Livery)"],["Power / gauge","Dual-voltage 25 kV 50 Hz AC & 1,500 V DC overhead catenary electric; 4 ft 8½ in standard gauge"],["Model configuration","Unpowered sound & lighting end car paired with motorized power car Index 91 on shared address 3115"]],
"Electrical & traction": [["Prototype power","6,450 kW (8,650 hp) total trainset rating under 25 kV AC; 3,100 kW under 1,500 V DC"],["Design service speed","270 km/h (168 mph) as built; 300 km/h (186 mph) after qualifying high-speed rebuild"]],
"Dimensions & capacity": [["Trainset length & weight","200.2 m (656 ft 10 in) complete 10-car trainset; 385 metric tons working weight; 368–386 seats"]],
"Performance & braking": [["Braking & signaling","Rheostatic dynamic braking + electro-pneumatic disc brakes; TVM-300/430 cab signaling"]],
"Ownership, numbering & career": [["1981–1990s","SNCF TGV Sud-Est Set #84 'Dieppe' — Paris Gare de Lyon–Lyon–Marseille–Geneva high-speed service"]]
},
"refs": [["IRICEN High-Speed Rail Technical Compendium — SNCF TGV Sud-Est Specifications","iricen.gov.in"],["Kato Japan — N-Scale SNCF TGV Sud-Est #10-2083 Product Reference","katomodels.com"]],
"decoderRefs": [["ESU LokSound 5 Micro DCC (58823) Instruction Manual","esu.eu"],["ESU Sound Project S0201 — SNCF TGV Sud-Est Bulletin Reference","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #10-2083 (Set #84 'Dieppe')"],["Model","TGV Sud-Est Sound End Power Car (#84 · Original Orange Livery)"],["Decoder","ESU #58823 LokSound 5 Micro DCC · Loaded Project S0201 (SNCF TGV Sud-Est)"],["DCC Address","3115 (Shared Trainset Address with Motor Car Index 91 · CV17=204, CV18=43, CV29=34/38)"]],
"speeds": [["Design maximum","270 km/h (168 mph) as built / 300 km/h (186 mph) post-rebuild."],["Model role","Unpowered sound & lighting end car; speed follows motorized power car Index 91 on address 3115."],["Measured model speed","Unpowered end car (no independent motor anchors)."]],
"service": [["1981–1990s (SNCF)","Rear/lead cab car of SNCF TGV Sud-Est Set #84 'Dieppe' on Paris–Lyon–Geneva high-speed services"],["Layout role","Dedicated ESU S0201 sound and directional lighting end car for TGV Set #84"]],
"eraRuns": [
{ "role": "1981–1995 · SNCF LGV Sud-Est Original Orange High-Speed Express", "identity": "Sound-equipped end power car of SNCF TGV Sud-Est Set #84 'Dieppe' broadcasting ESU S0201 TGV traction, blower, and two-tone French horn sounds.", "cars": "Coupled at opposite end of the 8 articulated TGV Sud-Est intermediate cars from motorized power car Index 91.", "prototype": "Push-pull symmetric TGV power cars eliminated terminal turning at Paris Gare de Lyon and Lyon Perrache.", "model": "Operate Set #84 on address 3115; press F8 for TGV pantograph/blower startup and F2 for the signature French two-tone horn.", "evidence": ["iricen.gov.in","katomodels.com"] }
],
"ops": [
["Shared address 3115 synchronization with motor car (Index 91)","Because ESU 58823 is unpowered and shares address 3115 with the motorized power car (Index 91), match CV3 (16) and CV4 (14) on both decoders so S0201 traction motor pitch ramps in exact sync with train movement."],
["French two-tone TGV airhorn & station departure whistle","Play F2 French high/low two-tone TGV horn and F13/F14 SNCF conductor departure whistle when leaving station platforms."],
["Directional head/tail light polarity","Ensure white headlights illuminate when this end car leads and red marker lights illuminate when trailing (adjust CV29 bit 0 if opposite to motor car Index 91)."]
],
"equipment": [
["Sound system","ESU #58823 LokSound 5 Micro DCC loaded with ESU Project S0201 (SNCF TGV Sud-Est electric traction & French horn)."],
["Pantographs & lighting","Dual single-arm Faiveley pantographs; directional white headlights and red tail lights (F0)."],
["Control","Unpowered sound & lighting decoder synchronized on address 3115 with Index 91."]
],
"rec": [
["Address","CV17=204 / CV18=43","3115 · Shared trainset address with Index 91 (CV29=34)","Matches ESU 59827 motor car on address 3115"],
["Momentum sync","CV3=16 / CV4=14","Match Index 91 acceleration & deceleration rates","Keeps S0201 electric traction pitch locked to physical train speed"],
["Master volume","CV63 = 128","Adjust S0201 speaker volume to layout room","Clear electric blower and French two-tone horn audio"]
],
"forms": [
{"label":"1981–95 SNCF TGV Sud-Est Set #84 'Dieppe' — Complete Articulated Trainset","direction":"left","units":[["#23115","Motor Power Car · 3115","lead",91],["R1–R3","1st Class Trailers","box",null],["R4 Bar","TGV Bar-Buffet","dome",null],["R5–R8","2nd Class Trailers","box",null],["#23116","Sound End Car · 3115","lead",92]],"groups":[[1,"Motorized power car (Index 91)"],[3,"Articulated Jacobs-bogie passenger cars"],[1,"Sound-equipped end car (Index 92)"]],"note":"End car Index 92 houses ESU S0201 sound and directional head/tail lighting on shared address 3115."}
],
"design": "168–186 mph (270–300 km/h)", "top": "Follows motor car #91", "cruise": "90–130 mph mainline",
"anchors": [],
"anchorNote": "Unpowered sound & lighting end car; speed follows motorized power car Index 91 on shared address 3115.",
"calibrationNote": "Match CV3=16 and CV4=14 to motorized power car Index 91 so S0201 sound pitch ramps in lockstep with train movement.",
"photoCaption": "Kato N #10-2083 — SNCF TGV Sud-Est Set #84 'Dieppe' Sound End Car",
"decoderNote": "ESU #58823 LokSound 5 Micro DCC (Manufacturer ID 151) · Loaded Project S0201 (SNCF TGV Sud-Est). Programmed to shared address 3115.",
"saved": [["F0","Light"],["F1","Warning"],["F2","TGV Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Aux"],["F6","High Beam"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional White Headlight / Red Tail Light","Acoustic Warning / Bell","French Two-Tone TGV Airhorn","Coupler Clank","Rheostatic Dynamic Brake","AUX1","High-Beam Headlight","Flange Squeal","TGV Pantograph & Blower Startup / Mute","Drive Hold","Independent Brake","Cooling Blower","Headlight Dimmer / Fader","SNCF Departure Whistle","Air Dryer / Spitter","Cab Radio","Short Horn","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode","Volume / Mute Step"],
"functionNotes": {"F0":"Directional white headlights and red tail lights synchronized with motor car Index 91.","F2":"Signature French two-tone TGV airhorn (S0201).","F4":"Rheostatic dynamic braking sound.","F8":"TGV pantograph raise, circuit breaker clunk, and cooling blower startup/shutdown."},
"choice": [
{"cv":"CV163 / CV164","title":"SNCF TGV Horn & Acoustic Warning Selection (ESU Project S0201 · CV31=16, CV32=0)","rows":[["0","SNCF Two-Tone High/Low TGV Airhorn (S0201 Default)","Recommended — authentic French TGV Sud-Est two-tone horn"],["1+","Alternate Horn / Warning Tone","Verify loaded S0201 SoundCV9/10 options in JMRI / LokProgrammer"]]},
{"cv":"CV29","title":"Shared Trainset Address 3115 & Head/Tail Light Orientation","rows":[["34","Long Address 3115 · Normal Direction · Analog Off (Recommended)","Synchronizes lights with motorized power car Index 91"],["35","Long Address 3115 · Reversed Light Direction · Analog Off","Use ONLY if head/tail lights are opposite to motor car Index 91"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["3","Acceleration momentum","16","Match motorized power car Index 91 (16 = 4.0 s ramp)"],
["4","Deceleration momentum","14","Match motorized power car Index 91 (14 = 3.5 s braking)"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to S0201 defaults"],
["17 / 18","Extended address","204 / 43","Encodes shared long 4-digit address 3115"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 3115); set 35 only to invert head/tail lights"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["63","Master volume","128","Range 0–192; adjust S0201 TGV sound volume to room acoustics"],
["163 / 164","SoundCV9 / SoundCV10","Project S0201","Selects French two-tone TGV horn and warning signal in S0201"]
],
"volume": [
["259","TGV electric traction & blowers","128 (0–128; CV31=16, CV32=1)"],
["275","French two-tone TGV horn","140 (0–128; CV31=16, CV32=1)"],
["283","Acoustic warning / signal","100 (0–128; CV31=16, CV32=1)"],
["299","Rheostatic dynamic brake","95 (0–128; CV31=16, CV32=1)"],
["307","Cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Electro-pneumatic brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["End Car Headlight","F0 (Fwd · White)","Directional white headlights when this end car leads"],
["End Car Tail Light","F0 (Rev · Red)","Directional red marker lights when trailing"]
],
"bench": [
["1. Shared address & light sync","Verify address 3115 (CV17=204, CV18=43, CV29=34) and confirm white/red lights oppose motor car Index 91 properly."],
["2. Momentum & S0201 sound check","Confirm CV3=16 and CV4=14 match motor car Index 91, and test F8 TGV startup, F2 French two-tone horn, and F4 dynamic brake."]
],
"factoryScope": "ESU 58823 LokSound 5 Micro DCC (Project S0201 SNCF TGV Sud-Est) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['92'], { addressText: '3115 (Shared with motor car #91 · CV17=204, CV18=43, CV29=34)' });
addTrain(93, {
"addr": 2601, "decType": "esu5",
"title": "Southern Railway #2601 — EMD GP30 high-short-hood museum preservation road-switcher",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in October 1963 (EMD construction number 27571, one of 120 GP30s built for the Southern Railway), #2601 was a 2,250 hp four-axle (B-B) turbocharged road-switcher featuring EMD's distinctive automotive-styled 'hump' roofline housing the central air intake plenum. Ordered by Southern with a high short hood for long-hood-forward operation and dynamic brakes, #2601 served across Southern Railway and Norfolk Southern (retaining #2601) until retirement in 1991, entering the North Carolina Transportation Museum collection in Spencer, NC in 1992 and receiving a full cosmetic restoration to its Southern Railway tuxedo black-and-white scheme in Chattanooga in 1995.",
"This ScaleTrains N-scale Rivet Counter Museum release is equipped with an ESU 58925 LokSound 5 Nano E24 decoder loaded with ScaleTrains OEM project 12970.6 (EMD 16-567D3), with STT anchors measuring 113.1 mph forward and 119.8 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (EMD serial 27571; built October 1963)"],["Model / class","EMD GP30 (B-B 2,250-hp high-short-hood turbocharged road-switcher; Southern #2525–#2644 series)"],["Lineage & preservation","Southern Railway #2601 (1963) → Norfolk Southern #2601 (retired 1991) → North Carolina Transportation Museum (1992; restored 1995)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg B outside-swing-hanger trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 16-567D3 turbocharged two-stroke 45-degree V16 (2,250 hp @ 835 rpm; idle 275 rpm)"],["Generator / motors","EMD D22 DC main generator with D14 alternator; 4 × EMD D57 DC traction motors"],["Gearing & max speed","62:15 (65 mph standard freight) or 61:16 (71 mph fast freight gearing)"]],
"Dimensions & capacity": [["Length / height / width","56 ft 2 in over couplers; 15 ft 3 in height; 10 ft 4 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg B truck wheelbase; 31 ft 6 in truck centers"],["Weight & adhesion","256,000–262,000 lb working order (100% adhesive weight on four powered axles)"],["Fuel, oil & sand","1,700–2,600 US gal diesel fuel · 200 US gal lube oil · 48 cu ft sand"]],
"Performance & braking": [["Tractive effort","64,000–65,500 lbf starting (25% adhesion); 50,000 lbf continuous @ 12 mph (62:15 gearing)"],["Braking","WABCO 26-L air brakes; extended-range dynamic brakes housed in GP30 roof blister"]],
"Ownership, numbering & career": [["1963–1991","Southern Railway #2601 → Norfolk Southern #2601 — Southeastern mainline manifest, coal & local service"],["1992–present","Preserved at North Carolina Transportation Museum, Spencer, NC (restored to Southern tuxedo livery 1995)"]]
},
"refs": [["HawkinsRails — Southern Railway GP30 #2601 Roster & NCTM Preservation History","hawkinsrails.net"],["American-Rails — EMD GP30 Specifications & Production History","american-rails.com"]],
"decoderRefs": [["ESU 58925 LokSound 5 Nano E24 DCC Product & Manual","esu.eu"],["ScaleTrains Rivet Counter N-Scale GP30 Technical Manual","scaletrains.com"]],
"owned": [["Scale / Maker","N (1:160) · ScaleTrains Rivet Counter (Museum Edition)"],["Model","EMD GP30 (#2601 · Southern Railway High-Short-Hood Tuxedo Black & White)"],["Decoder","ESU #58925 LokSound 5 Nano E24 · Loaded Project 12970.6 (ScaleTrains EMD 16-567D3)"],["DCC Address","2601 (Long Address · CV17=202, CV18=41, CV29=34/38)"]],
"speeds": [["Design maximum","65–71 mph depending on gearing (65 mph at 62:15 standard freight gearing)."],["Railroad-authorized max","Employee timetable & signal limits govern (Southern mainline freight 50–60 mph; museum excursion 25–35 mph)."],["Recommended model top","60 scale mph mainline freight / 35 scale mph museum excursion / 15 yard."],["Mainline cruise","40–55 scale mph Southern manifest freight / 25–35 mph NCTM museum excursion."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","113.1 mph forward / 119.8 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~60 mph)."]],
"service": [["1963–1982 (Southern)","Southern Railway 'Green Light to Innovations' mainline manifest, piggyback & Piedmont freight"],["1982–1991 (Norfolk Southern)","Continued in NS service retaining #2601 until 1991 retirement"],["1992–present (NCTM Museum)","Restored operating museum locomotive at North Carolina Transportation Museum (Spencer Shops)"]],
"eraRuns": [
{ "role": "1963–1982 · Southern Railway 'Serves the South' Fast Freight & Piggyback", "identity": "Southern Railway high-short-hood GP30 #2601 in tuxedo black and white with Dulux gold lettering leading Piedmont manifests.", "cars": "Southern 'Big John' covered hoppers, 50ft waffle-side 'Serves the South' boxcars, woodchip hoppers, TOFC flats & Southern bay-window caboose.", "prototype": "2,250 hp GP30s worked in 3- and 4-unit lashups across the Piedmont, Rathole, and Saluda divisions.", "model": "Trim CV5 (~155–165) so SS126 caps around ~60 scale mph instead of 113–120 mph, and cruise at 40–55 scale mph.", "evidence": ["hawkinsrails.net","american-rails.com"] },
{ "role": "1995–Present · North Carolina Transportation Museum Excursion & Heritage Special", "identity": "Restored Southern #2601 hauling museum passenger coaches and vintage freight cars on Spencer Shops demonstration runs.", "cars": "Southern Railway / NCTM heavyweight & streamlined coaches, open-air excursion car, vintage boxcar & bay-window caboose.", "prototype": "Cosmetically restored in Chattanooga in 1995 to its classic Southern Railway appearance at NCTM.", "model": "Run #2601 with a 4–6 car museum excursion train at 25–35 scale mph.", "evidence": ["hawkinsrails.net"] }
],
"ops": [
["Top-speed trim from 113–120 mph down to 60 scale mph","STT SS126 measures 113.1/119.8 mph; reduce CV5 (~155–165) so top speed aligns with a realistic 60 scale mph freight ceiling."],
["EMD 16-567D3 early turbocharged prime mover audio","Loaded ScaleTrains project 12970.6 reproduces the distinctive 16-567D3 turbocharger spool and exhaust bark; use F9 Drive Hold on grades."],
["Southern high-short-hood orientation & lighting","Prototype Southern GP30s operated long-hood-forward ('F' stenciled at the long hood end); F0 controls directional headlights and F5/F6 control ScaleTrains number boards/beacon."],
["Dynamic braking & yard speed discipline","Engage F4 dynamic brake grid blowers on downgrades; restrict yard and turnout moves to 5–10 scale mph and couple at 2–4 mph."]
],
"equipment": [
["Prime mover","EMD 16-567D3 turbocharged V16 (2,250 hp; loaded ScaleTrains ESU project 12970.6)."],
["Horn & bell","Southern Railway Nathan P5 / M3 air horn (SoundCV9 in project 12970.6) and EMD steel locomotive bell (SoundCV10)."],
["Lighting & braking","Directional long-hood and short-hood headlights, illuminated number boards, roof beacon/ground lights, and extended-range dynamic brakes."]
],
"rec": [
["Address","CV17=202 / CV18=41","2601 · Long address (CV29=34 or 38)","Active 4-digit address (2601)"],
["Top speed trim","CV5 = 160","Trim SS126 from 113.1/119.8 mph down to ~60 scale mph","Matches 65 mph freight gearing and improves low-speed throttle control"],
["Momentum","CV3=14 / CV4=12","3.5 s accel / 3.0 s decel freight ramp","Realistic inertia for Southern mainline and museum trains"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58925 PID motor parameters","Ensures silky-smooth ScaleTrains coreless/5-pole drive response"]
],
"forms": [
{"label":"1963–82 Southern Railway Mainline Manifest — GP30 #2601 Consist","direction":"left","units":[["#2601","GP30 High-Hood · SOU","lead",93],["GP30 / SD35","Second SOU Unit","box",null],["Covered Hopper","SOU 'Big John'","hopper",null],["Boxcar","SOU Waffle-Side","box",null],["Woodchip Hopper","Southern","hopper",null],["Caboose","SOU Bay-Window","caboose",null]],"groups":[[2,"4,500+ hp Southern second-gen power"],[4,"Southern Railway mainline freight"]],"note":"Iconic Southern Railway 'Serves the South' tuxedo black-and-white freight consist."},
{"label":"1995–Present NC Transportation Museum Excursion — Restored #2601","direction":"left","units":[["#2601","GP30 Museum · SOU","lead",93],["Coach","NCTM Heavyweight","box",null],["Open Car","NCTM Excursion","box",null],["Caboose","SOU Bay-Window","caboose",null]],"groups":[[1,"Restored Southern #2601"],[3,"NCTM Spencer Shops excursion consist"]],"note":"Compact 4-car museum excursion consist ideal for any N-scale layout."}
],
"design": "65–71 mph (GP30 freight)", "top": "60 mph freight / 35 museum", "cruise": "40–55 mph road / 25–35 museum",
"anchors": [[15,17.4,18.7],[32,36.1,38.5],[63,65.3,69.4],[94,90.2,95.8],[126,113.1,119.8]],
"anchorNote": "STT snapshot, December 1, 2026. Balanced forward/reverse curve (113.1 / 119.8 mph at SS126); trim CV5 (~160) toward 60 scale mph.",
"calibrationNote": "Forward and reverse curves track closely; reduce CV5 (~155–165) to cap SS126 around ~60 scale mph.",
"photoCaption": "ScaleTrains N Rivet Counter — Southern Railway EMD GP30 #2601 (Project 12970.6)",
"decoderNote": "ESU #58925 LokSound 5 Nano E24 DCC (Manufacturer ID 151) · Loaded ScaleTrains Project 12970.6 (EMD 16-567D3).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Beacon"],["F6","Number Bds"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1 (Roof Beacon)","AUX2 (Number Boards / Ground Lights)","Flange Squeal","EMD 16-567D3 Startup / Mute","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Isolation Switch","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional long-hood and short-hood headlights (dims with F12).","F4":"Dynamic brake grid blower sound.","F5":"AUX1 roof beacon if equipped.","F6":"AUX2 illuminated number boards / walkway lights.","F8":"EMD 16-567D3 turbocharged prime mover startup/shutdown.","F9":"Drive Hold.","F10":"Independent locomotive brake.","F12":"Rule 17 headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV163 (SoundCV9)","title":"Air Horn Selection (ScaleTrains ESU Project 12970.6 · CV31=16, CV32=0)","rows":[["0","Southern Railway Nathan P5 / M3 Air Horn (Project 12970.6 Default)","Recommended — factory-configured Southern Railway #2601 horn"],["1+","Alternate Horns in 12970.6","Verify loaded ScaleTrains 12970.6 SoundCV9 options in JMRI / LokProgrammer"]]},
{"cv":"CV164 (SoundCV10)","title":"Bell Selection & Stroke Rate (Project 12970.6 · CV31=16, CV32=0)","rows":[["0","EMD Steel Locomotive Bell (Project 12970.6 Default)","Recommended — authentic 1963 EMD GP30 steel bell"],["1+","Alternate Bell / Cadence","Verify loaded project 12970.6 SoundCV10 options on bench"]]},
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU Freight Service)","rows":[["CV21 = 0","Disable F1–F8 on trailing unit","Prevents trailing locomotive from blowing horn or ringing bell in MU consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing unit","Keeps directional headlights lit only on lead locomotive"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth slow crawl at SS1"],
["3","Acceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s freight ramp)"],
["4","Deceleration momentum","12","ESU uses 0.25 s per unit (12 = 3.0 s freight braking)"],
["5","Maximum speed (Vhigh)","160","Trim from 255 (113.1/119.8 mph) to cap SS126 around ~60 scale mph"],
["6","Midpoint speed (Vmid)","75","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to 12970.6 defaults"],
["17 / 18","Extended address","202 / 41","Encodes long 4-digit address 2601"],
["19","Consist address","0","Set 1–127 when consisted with another Southern road-switcher"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 2601); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 113.1 fwd / 119.8 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while 16-567D3 cranks"],
["163 / 164","SoundCV9 / SoundCV10","Project 12970.6","Selects Southern Railway horn and EMD steel bell in 12970.6"]
],
"volume": [
["259","Prime mover (EMD 16-567D3)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable airhorn","140 (0–128; CV31=16, CV32=1)"],
["283","EMD steel bell","100 (0–128; CV31=16, CV32=1)"],
["299","Dynamic brake grid blower","95 (0–128; CV31=16, CV32=1)"],
["307","Radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Independent brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["Long-Hood Front Light","F0 (Fwd · Aux0f)","Directional warm-white long-hood headlight; dims via F12 Rule 17"],
["Short-Hood Rear Light","F0 (Rev · Aux0r)","Directional warm-white short-hood headlight; dims via F12 Rule 17"],
["Beacon / Number Boards","F5 / F6 (AUX1 / AUX2)","Roof beacon and illuminated number boards on ScaleTrains E24 board"]
],
"bench": [
["1. Readback & project check","Verify long address 2601 (CV17=202, CV18=41, CV29=34) and Manufacturer ID 151 (CV8); confirm ScaleTrains project 12970.6 is active."],
["2. Top-speed trim check","Lower CV5 (~160) so SS126 scales down from 113.1/119.8 mph to ~60 scale mph."],
["3. Sound & lighting check","Test F8 16-567D3 turbo startup, F4 dynamic brake blower, F6 number boards, F2 Southern horn, and F1 steel bell."]
],
"factoryScope": "ESU 58925 LokSound 5 Nano E24 (ScaleTrains Project 12970.6 EMD 16-567D3) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['93'], { addressText: '2601 (Long address · CV17=202, CV18=41, CV29=34)' });

