// === BATCH_100_105.JS: INDICES 100-105 ===
addTrain(100, {
"addr": 1020, "decType": "paragon4",
"title": "Texas & Pacific Railway #1020 — EMD SW7 heavy end-cab yard switcher",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in July 1950 (one of four SW7 switchers, #1020–#1023, delivered to the Texas & Pacific Railway during EMD's October 1949–January 1951 493-unit SW7 production run), #1020 was a 1,200 hp four-axle (B-B) diesel-electric yard switcher powered by a naturally aspirated 12-cylinder 567A Roots-blown V12 prime mover riding on AAR Type A switcher trucks. Wearing T&P's classic swamp-holly orange and black switcher livery with silver lettering and diamond emblem, #1020 worked major Texas & Pacific terminals in Fort Worth, Dallas, Texarkana, El Paso, and New Orleans before being renumbered Missouri Pacific #1215.",
"This Broadway Limited Imports N-scale model (#7524) carries factory BLI Paragon4 Diesel sound and DC/DCC operation, with STT anchors measuring 105.1 mph forward and 115.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (built July 1950; 493 SW7s built 1949–1951)"],["Model / class","EMD SW7 (B-B 1,200-hp yard switcher; Texas & Pacific #1020–#1023 series)"],["Lineage & road numbers","Texas & Pacific Railway #1020 (July 1950) → Missouri Pacific #1215"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle AAR Type A switcher trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 12-567A Roots-blown two-stroke 45-degree V12 (1,200 hp @ 800 rpm; idle 275 rpm; non-turbo)"],["Generator / motors","EMD D15C DC main generator; 4 × EMD D37 DC traction motors"],["Gearing & max speed","62:15 standard switcher gearing (65 mph maximum design rating; 11 mph continuous minimum)"]],
"Dimensions & capacity": [["Length / height / width","44 ft 5 in over couplers; 14 ft 6 in height; 10 ft 0 in width"],["Wheels / wheelbase","40 in wheels; 8 ft 0 in AAR Type A truck wheelbase; 30 ft 0 in overall wheelbase"],["Weight & fuel","248,000 lb working order (100% adhesive weight on four powered axles); 600 US gal diesel fuel"]],
"Performance & braking": [["Tractive effort","62,000 lbf starting (25% adhesion); 36,000 lbf continuous @ 11 mph (62:15 gearing)"],["Braking & compressor","Westinghouse 24-EL air brakes; WXO mechanical air compressor; dynamic braking NOT equipped"]],
"Ownership, numbering & career": [["1950–1960s","Texas & Pacific Railway #1020 — Fort Worth, Dallas, Texarkana & Marshall yard/transfer duty"],["1960s–1980s","Renumbered Missouri Pacific #1215; continued in Texas & Louisiana terminal switching"]]
},
"refs": [["Texas & Pacific Railway Roster — EMD SW7 #1020 (later Missouri Pacific #1215)","texaspacificrailway.org"],["The Diesel Shop — EMD SW7 Technical Specifications & Roster","thedieselshop.us"],["American-Rails — Texas & Pacific Diesel Roster (#1020–#1023 SW7 group)","american-rails.com"]],
"decoderRefs": [["Broadway Limited Imports — Paragon4 Diesel Technical Reference Manual","manualslib.com"],["Broadway Limited Imports — FAQ & Function Reference","broadway-limited.com"]],
"owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #7524"],["Model","EMD SW7 (#1020 · Texas & Pacific Swamp-Holly Orange & Black)"],["Decoder","BLI Paragon4 Diesel · Factory EMD 12-567A Non-Turbo Sound & DC/DCC"],["DCC Address","1020 (Long Address · CV17=195, CV18=252, CV29=34/38)"]],
"speeds": [["Design maximum","65 mph (62:15 standard switcher gearing; 11 mph continuous minimum; not a yard speed limit)."],["Railroad-authorized max","Yard & terminal rules govern (typically 10–15 mph switching; 20–30 mph transfer runs)."],["Recommended model top","25 scale mph transfer / 15 scale mph yard switching."],["Mainline / yard cruise","5–15 scale mph yard classification / 15–25 scale mph industrial transfer."],["Coupling speed","2–4 scale mph coupling onto yard cuts and industrial spurs."],["STT measured SS126","105.1 mph forward / 115.0 mph reverse (December 1, 2026 snapshot; trim CV5 aggressively toward ~25–30 mph)."]],
"service": [["1950–1960s (Texas & Pacific)","Lancaster Yard (Fort Worth), Dallas, Texarkana & El Paso classification and industrial switching"],["1960s+ (MoPac #1215)","Continued in Missouri Pacific Texas terminal and transfer service"],["Layout role","Dedicated N-scale sound-equipped yard switcher and industrial drill engine"]],
"eraRuns": [
{ "role": "1950–1965 · Texas & Pacific Terminal Yard & Industrial Transfer", "identity": "Texas & Pacific #1020 EMD SW7 in swamp-holly orange and black switching cuts in Fort Worth and Dallas terminals.", "cars": "T&P 40ft & 50ft 'The Texas and Pacific Railway' boxcars, covered grain/cement hoppers, tank cars, gondolas & T&P steel caboose.", "prototype": "1,200 hp end-cab SW7s handled flat-yard classification, passenger-car switching at Fort Worth T&P Station, and industrial transfers.", "model": "Trim CV5 (~105–120) so SS126 caps around ~25–30 scale mph instead of 105–115 mph, expanding fine yard speed control.", "evidence": ["texaspacificrailway.org","thedieselshop.us"] },
{ "role": "1965–1980 · Missouri Pacific Merger Era (#1215) Local & Belt Transfer", "identity": "Post-consolidation T&P/MoPac terminal switcher hauling short transfer cuts between interchange yards.", "cars": "MoPac / T&P 50ft boxcars, covered hoppers, tank cars & MoPac short bay-window/cupola caboose.", "prototype": "AAR Type A switcher trucks lacked swing hangers for high-speed road running—transfers stayed under 25–30 mph.", "model": "Keep transfer movements at 15–25 scale mph and couple at 2–4 mph.", "evidence": ["texaspacificrailway.org"] }
],
"ops": [
["Aggressive yard switcher top-speed trim (105.1 mph -> 25–30 mph)","STT SS126 measures 105.1/115.0 mph; lower CV5 (~105–120) so all 126 throttle steps span 0–30 scale mph for ultra-fine yard switching control."],
["NO dynamic brakes on EMD SW7","Prototype T&P #1020 had no dynamic brakes—do NOT trigger F4 dynamic-brake grid blower sounds; use F12 independent locomotive brake."],
["EMD 12-567A Roots-blown switcher audio","Use F5/F6 manual RPM notching when kicking heavy yard cuts and F1 bell continuously during yard and grade-crossing moves."],
["AAR Type A switcher truck speed limit","Prototype Type A switcher trucks rode roughly above 30 mph—keep transfer moves at 15–25 scale mph and couple at 2–4 mph."]
],
"equipment": [
["Prime mover","EMD 12-567A Roots-blown V12 (1,200 hp non-turbo; factory BLI Paragon4 567 switcher recording)."],
["Horn & bell","Single-chime Wabco E-2 / Leslie A-200 switcher horn (CV224=0) and mechanical bronze bell (CV223=0)."],
["Lighting & brakes","Directional front hood headlight and rear cab headlight (F0); Westinghouse 24-EL air brakes (no dynamic brakes)."]
],
"rec": [
["Address","CV17=195 / CV18=252","1020 · Long address (CV29=34 or 38)","Active 4-digit address (1020)"],
["Horn / Bell","CV224=0 / CV223=0","Matched T&P Switcher Horn · Bronze Bell","Retain BLI factory single-chime switcher horn & bronze bell"],
["Switcher Vmax trim","CV5 = 115","Trim SS126 from 105.1/115.0 mph down to ~25–30 scale mph","Expands fine switching speed resolution across all 126 steps"],
["Momentum","CV3=2 / CV4=2","Crisp yard switcher acceleration & stopping","Immediate response for accurate car spotting"]
],
"forms": [
{"label":"1950–65 Texas & Pacific Terminal Yard & Industrial Cut — SW7 #1020","direction":"left","units":[["#1020","SW7 Switcher · T&P","lead",100],["Boxcar","Texas & Pacific 40ft","box",null],["Covered Hopper","Cement / Grain","hopper",null],["Tank Car","Texas Petroleum","tank",null],["Caboose","T&P Steel Caboose","caboose",null]],"groups":[[1,"1,200 hp T&P SW7 yard power"],[4,"Terminal switching & transfer cut"]],"note":"Compact 44 ft 5 in switcher handles tight yard turnouts and industrial spurs effortlessly."}
],
"design": "65 mph (62:15 SW7)", "top": "25 mph transfer / 15 yard", "cruise": "5–15 mph yard / 15–25 transfer",
"anchors": [[15,15.4,17.4],[32,29.5,33.7],[63,56.5,65.4],[94,82.1,93.1],[126,105.1,115]],
"anchorNote": "STT snapshot, December 1, 2026. SS126 reaches 105.1 / 115.0 mph; lower CV5 (~115) to cap top speed around 25–30 scale mph for dedicated yard switching.",
"calibrationNote": "Reduce CV5 (~115) so SS126 scales down from 105.1/115.0 mph to ~25–30 scale mph, giving fine throttle resolution for yard switching.",
"photoCaption": "Broadway Limited Imports N #7524 — Texas & Pacific EMD SW7 #1020",
"decoderNote": "BLI Paragon4 Diesel · Factory EMD 12-567A Sound & DC/DCC (Manufacturer ID 38). Factory default address is 3 unless already programmed.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Aux / Fan"],["F5","RPM Up"],["F6","RPM Down"],["F7","Dimmer"],["F8","Mute"],["F9","Startup"],["F10","Fan"],["F11","Air Rel"],["F12","Brake"]],
"fnFactory": ["Front / Rear Headlight","Bell","Horn","Coupler","Aux (Omit Dyn Brake on SW7)","Manual RPM Up","Manual RPM Down","Headlight Dimmer","Mute / Master Volume","EMD 12-567A Startup / Shutdown","Cooling Fan","Air Release","Brake Set / Release","Grade Crossing Horn","Sanding Valve","Cab Chatter","Short Horn","Long Horn","Compressor"],
"functionNotes": {"F0":"Directional front hood and rear cab headlights.","F1":"Mechanical bronze switcher bell.","F2":"Single-chime switcher air horn.","F4":"Omit dynamic-brake blower use on SW7 (not prototype-equipped).","F8":"Mute / volume step.","F9":"EMD 12-567A prime mover startup/shutdown sequence.","F12":"Independent locomotive brake."},
"choice": [
{"cv":"CV224","title":"Air Horn Selection (BLI Paragon4 EMD SW7)","rows":[["0","Factory Matched Single-Chime Switcher Horn (Default)","Recommended — authentic 1950s EMD SW7 single-chime horn"],["1","Alternate Horn #1","Alternate BLI EMD diesel horn option (verify on bench)"],["2","Alternate Horn #2","Alternate BLI EMD diesel horn option (verify on bench)"]]},
{"cv":"CV223","title":"Bell Selection & Cadence (BLI Paragon4 EMD SW7)","rows":[["0","Mechanical Bronze Bell #1 (Default)","Recommended — authentic 1950 EMD SW7 bronze bell"],["1","Mechanical Bell #2","Alternate bell stroke rate"]]},
{"cv":"CV5 / CV6","title":"25–30 Scale MPH Dedicated Yard Switcher Speed Calibration","rows":[["CV5 = 115 / CV6 = 55","Cap Top Speed at ~25–30 Scale MPH (Recommended)","Expands fine switching control across all 126 speed steps"],["CV5 = 255 (Default)","Unrestricted Factory Curve (105+ MPH)","Too fast for yard classification and industrial spotting"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","V Start","1","Smooth slow crawl at SS1"],
["3","Acceleration Rate","2","Crisp yard switcher throttle response"],
["4","Deceleration Rate","2","Immediate stopping control for car spotting"],
["5","V High","115","Trim from 255 (105.1/115.0 mph) down to ~25–30 scale mph yard/transfer ceiling"],
["6","V Mid","55","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["17 / 18","Extended address","195 / 252","Encodes long 4-digit address 1020"],
["19","Consist address","0","Set 1–127 if double-heading yard switchers"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 1020); Analog disabled"],
["133","Master Volume","128","Range 0–255; global Paragon4 sound output level"],
["134","Horn Volume","128","Range 0–255; switcher horn balance"],
["135","Bell Volume","128","Range 0–255; bronze bell balance"],
["136","Prime Mover Volume","128","Range 0–255; EMD 12-567A diesel exhaust level"],
["180","Bell Ring Interval","200","Adjusts mechanical bell clapper cadence"],
["185","DCC Brake Control","10","Brake squeal activation threshold"],
["203","Load Sensitivity","63","Adjusts prime-mover exhaust load response when kicking cuts"],
["223","Bell Selection","0","Selects mechanical bronze bell variant"],
["224","Horn Selection","0","Selects matched switcher horn variant"],
["227","Startup Signal","2","2 = manual horn/bell signals on startup"],
["230","Easy Consist","0","0 = standard NMRA CV19 consisting"]
],
"volume": [
["Master volume","CV133","0–255 (128 default)","Global Paragon4 sound output level"],
["Horn volume","CV134","0–255 (128 default)","Switcher air horn level"],
["Bell volume","CV135","0–255 (128 default)","Mechanical bronze bell level"],
["Prime mover","CV136","0–255 (128 default)","EMD 12-567A Roots-blown V12 chug"],
["Air compressor","CV138","0–255 (128 default)","WXO mechanical air compressor volume"],
["Radiator fan","CV149","0–255 (128 default)","Cooling fan airflow volume"],
["Brake squeal","CV151","0–255 (128 default)","Brake shoe squeal volume"]
],
"lights": [
["Front Hood Headlight","F0 (Fwd)","Directional warm-white front hood headlight"],
["Rear Cab Headlight","F0 (Rev)","Directional warm-white rear cab headlight"]
],
"bench": [
["1. Readback & address check","Verify long address 1020 (CV17=195, CV18=252, CV29=34) and Manufacturer ID 38 (CV8) on programming track."],
["2. Yard speed ceiling calibration","Lower CV5 (~115) and CV6 (~55) so SS126 scales down from 105.1/115.0 mph to ~25–30 scale mph."],
["3. Sound & directional light check","Test F9 EMD 12-567A startup, F2 switcher horn, F1 bronze bell, F12 brake, and F0 front/rear headlights."]
],
"factoryScope": "BLI Paragon4 Diesel (EMD SW7) reference",
"volumeScope": "BLI Paragon4 individual channel CVs (CV133–CV151)"
});
Object.assign(window.b2Profile['100'], { addressText: '1020 (Long address · CV17=195, CV18=252, CV29=34)' });
addTrain(101, {
"addr": 1100, "decType": "esu5",
"title": "Texas & Pacific Railway #1100 — ALCO RS-3 road-switcher (Atlas Gold, body swapped with NH #551)",
"intro": [
"Built by the American Locomotive Company (ALCO) and General Electric in Schenectady, New York in 1951–1952, Texas & Pacific #1100 was a 1,600 hp four-axle (B-B) road-switcher powered by ALCO's turbocharged 12-cylinder 244 four-stroke V12 prime mover riding on AAR Type B road trucks. Dressed in T&P's swamp-holly orange and black scheme with silver trim and diamond herald, T&P RS-3s worked local freights, oilfield/industrial turns, and branch lines across Texas and Louisiana.",
"Model provenance note: This Atlas N-scale Gold chassis (#40005500) swapped shells with your New Haven #551 RS-3 (Index 87) and is fitted with an ESU 58925 LokSound 5 Nano E24 decoder loaded with Atlas Gold project 91911 (ALCO 12-244), with STT anchors measuring 75.3 mph forward and 70.5 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","American Locomotive Company (ALCO) / General Electric, Schenectady, NY (RS-3 production 1950–1956)"],["Model / class","ALCO RS-3 (B-B 1,600-hp road-switcher; Texas & Pacific #1100)"],["Model provenance","Atlas #40005500 Gold chassis; shell swapped with New Haven #551 (Index 87)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle AAR Type B road trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","ALCO 12-244 turbocharged four-stroke 45-degree V12 (1,600 hp @ 1,000 rpm; idle ~350 rpm)"],["Generator / motors","GE GT581 DC main generator; 4 × GE 752 DC traction motors"],["Gearing & max speed","74:18 (65 mph standard freight gearing)"]],
"Dimensions & capacity": [["Length / height / width","56 ft 5¾ in over couplers; 14 ft 5¾ in height; 10 ft 0⅝ in width"],["Wheels / wheelbase","40 in wheels; 9 ft 4 in AAR Type B truck wheelbase; 31 ft 0 in truck centers"],["Weight & fuel","240,000–250,000 lb working order; 1,400 US gal diesel fuel tank"]],
"Performance & braking": [["Tractive effort","60,000 lbf starting (25% adhesion); 52,500 lbf continuous @ 8.5 mph (74:18 gearing)"],["Braking","Westinghouse 24RL air brakes; dynamic braking optional by railroad order"]],
"Ownership, numbering & career": [["1951–1960s","Texas & Pacific Railway #1100 — Texas & Louisiana local freight, branchline & industrial transfer service"]]
},
"refs": [["The Diesel Shop — ALCO RS-2 / RS-3 Technical Specifications","thedieselshop.us"],["Texas & Pacific Railway Historical Roster Reference","texaspacificrailway.org"]],
"decoderRefs": [["ESU 58925 LokSound 5 Nano E24 DCC Product & Manual","esu.eu"],["Atlas N-Scale Gold ALCO RS-3 Sound Manual (Project 91911)","atlasrr.com"]],
"owned": [["Scale / Maker","N (1:160) · Atlas #40005500 (Gold Chassis; Shell Swapped with NH #551)"],["Model","ALCO RS-3 (#1100 · Texas & Pacific Swamp-Holly Orange & Black)"],["Decoder","ESU #58925 LokSound 5 Nano E24 · Loaded Project 91911 Atlas Gold (ALCO 12-244)"],["DCC Address","1100 (Long Address · CV17=196, CV18=76, CV29=34/38)"]],
"speeds": [["Design maximum","65 mph (74:18 standard freight gearing; 8.5 mph continuous minimum)."],["Railroad-authorized max","Employee timetable & signal limits govern (T&P local/branch freight 35–50 mph)."],["Recommended model top","60 scale mph mainline freight / 15 scale mph switching."],["Mainline cruise","30–50 scale mph local wayfreight / 5–15 mph industrial & yard switching."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","75.3 mph forward / 70.5 mph reverse (December 1, 2026 snapshot; trim CV5 slightly toward ~60–65 mph)."]],
"service": [["1951–1960s (Texas & Pacific)","East Texas & Louisiana local wayfreights, petroleum/chemical spurs & yard transfers"],["Consist pairing","Operated solo or paired with T&P GP9 #1132 (Index 102) and T&P F7s (#1535/#1536)"],["Layout role","Classic 1,600 hp ALCO RS-3 road-switcher for local freight and branchline turns"]],
"eraRuns": [
{ "role": "1951–1965 · Texas & Pacific Local Wayfreight & Oilfield Spur Turn", "identity": "Texas & Pacific #1100 ALCO RS-3 in swamp-holly orange and black switching East Texas oilfield and agricultural spurs.", "cars": "T&P 40ft & 50ft boxcars, Texas petroleum tank cars, covered grain/cement hoppers, gondolas & T&P steel caboose.", "prototype": "52,500 lbf continuous tractive effort at 8.5 mph made ALCO RS-3s potent luggers on heavy local freights.", "model": "Lower CV5 (~215) so SS126 drops from 75.3/70.5 mph to ~60–65 scale mph, and cruise at 30–50 scale mph.", "evidence": ["thedieselshop.us","texaspacificrailway.org"] }
],
"ops": [
["Well-balanced speed curve (75.3 / 70.5 mph at SS126)","Forward and reverse STT curves track closely across all steps; reduce CV5 (~215) slightly so SS126 caps around ~60–65 scale mph."],
["ALCO 12-244 turbocharged V12 sound (Project 91911)","Atlas Gold project 91911 reproduces the signature ALCO 244 burble and turbocharger spool-up; use F9 Drive Hold when switching or climbing grades."],
["Atlas Gold Function Map","F0 directional headlights, F1 bell, F2 airhorn, F3 coupler, F4 dynamic brake, F8 startup/mute, F9 Drive Hold, F10 independent brake, F12 dimmer, F21 switching mode."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing."]
],
"equipment": [
["Prime mover","ALCO 12-244 turbocharged V12 (1,600 hp; loaded Atlas Gold ESU project 91911)."],
["Horn & bell","Texas & Pacific single-chime / 3-chime air horn (per loaded 91911 project) and mechanical bronze bell."],
["Lighting","Directional long-hood and short-hood warm-white LEDs on Atlas Gold E24 board (F0; dims via F12)."]
],
"rec": [
["Address","CV17=196 / CV18=76","1100 · Long address (CV29=34 or 38)","Active 4-digit address (1100)"],
["Top speed trim","CV5 = 215","Trim SS126 slightly from 75.3/70.5 mph down to ~60–65 scale mph","Matches 65 mph prototype freight gearing"],
["Momentum","CV3=12 / CV4=10","3.0 s accel / 2.5 s decel local road-switcher ramp","Smooth starts and predictable car-spotting stops"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58925 PID motor parameters","Ensures smooth low-speed crawl through turnouts"]
],
"forms": [
{"label":"1951–65 Texas & Pacific Local Wayfreight & Oilfield Turn — RS-3 #1100 Consist","direction":"left","units":[["#1100","ALCO RS-3 · T&P","lead",101],["Tank Car","Texas Petroleum","tank",null],["Boxcar","Texas & Pacific 40ft","box",null],["Covered Hopper","Grain / Cement","hopper",null],["Caboose","T&P Steel Caboose","caboose",null]],"groups":[[1,"1,600 hp T&P ALCO RS-3 power"],[4,"East Texas local wayfreight consist"]],"note":"Compact 5-car formation suited to any N-scale layout."}
],
"design": "65 mph (74:18 RS-3)", "top": "60 mph freight / 15 yard", "cruise": "30–50 mph road / 5–15 yard",
"anchors": [[15,18,16.5],[32,37.5,34.3],[63,71.8,66.3],[94,74.7,69.6],[126,75.3,70.5]],
"anchorNote": "STT snapshot, December 1, 2026. Balanced forward/reverse curve (75.3 / 70.5 mph at SS126); trim CV5 (~215) toward 60–65 scale mph.",
"calibrationNote": "Forward and reverse curves already sit close to the 65 mph prototype ceiling; reduce CV5 (~215) slightly to cap SS126 at ~60–65 scale mph.",
"photoCaption": "Atlas N #40005500 (Gold) — Texas & Pacific ALCO RS-3 #1100 (Project 91911)",
"decoderNote": "ESU #58925 LokSound 5 Nano E24 DCC (Manufacturer ID 151) · Loaded Atlas Gold Project 91911 (ALCO 12-244).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Aux"],["F6","Aux"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1","AUX2","Flange Squeal","ALCO 12-244 Startup / Mute (91911)","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Isolation Switch","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional front and rear headlights (dims with F12).","F4":"Dynamic brake grid blower sound.","F8":"ALCO 12-244 turbocharged prime mover startup/shutdown (Project 91911).","F9":"Drive Hold.","F10":"Independent brake.","F12":"Headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV124","title":"Prime Mover Startup Delay & Logic (ESU LokSound 5)","rows":[["4","Startup Delay Enabled (Default)","Holds loco stationary while ALCO 12-244 cranks on F8 startup"],["0","Immediate Move (Bypass Startup Delay)","Allows immediate throttle response without waiting for cranking sequence"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with T&P #1132)","rows":[["CV21 = 0","Disable F1–F8 on trailing unit","Prevents trailing unit from blowing horn or ringing bell in MU consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing unit","Keeps directional headlights lit only on lead unit"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth slow crawl at SS1"],
["3","Acceleration momentum","12","ESU uses 0.25 s per unit (12 = 3.0 s local road-switcher ramp)"],
["4","Deceleration momentum","10","ESU uses 0.25 s per unit (10 = 2.5 s switching stop)"],
["5","Maximum speed (Vhigh)","215","Trim slightly from 255 (75.3/70.5 mph) toward ~60–65 scale mph ceiling"],
["6","Midpoint speed (Vmid)","95","Linear midpoint speed curve"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to 91911 defaults"],
["17 / 18","Extended address","196 / 76","Encodes long 4-digit address 1100"],
["19","Consist address","0","Set 1–127 when consisted with T&P GP9 #1132 (Index 102)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 1100); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 75.3 fwd / 70.5 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while ALCO 244 prime mover cranks"]
],
"volume": [
["259","Prime mover (ALCO 12-244 · 91911)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable airhorn","140 (0–128; CV31=16, CV32=1)"],
["283","Mechanical bronze bell","100 (0–128; CV31=16, CV32=1)"],
["299","Dynamic brake grid blower","95 (0–128; CV31=16, CV32=1)"],
["307","Radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Independent brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["Long-Hood Front Light","F0 (Fwd · Aux0f)","Directional warm-white long-hood headlight; dims via F12"],
["Short-Hood Rear Light","F0 (Rev · Aux0r)","Directional warm-white short-hood headlight; dims via F12"]
],
"bench": [
["1. Readback & project 91911 check","Verify long address 1100 (CV17=196, CV18=76, CV29=34) and Manufacturer ID 151 (CV8); confirm Atlas Gold project 91911 is active."],
["2. Top-speed trim check","Lower CV5 (~215) so SS126 caps around ~60–65 scale mph."],
["3. ALCO 244 sound & switching check","Test F8 ALCO 12-244 startup, F9 Drive Hold, F21 Switching Mode, F2 horn, and F1 bell."]
],
"factoryScope": "ESU 58925 LokSound 5 Nano E24 (Atlas Gold Project 91911 ALCO 12-244) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['101'], { addressText: '1100 (Long address · CV17=196, CV18=76, CV29=34)' });
addTrain(102, {
"addr": 1132, "decType": "esu5",
"title": "Texas & Pacific Railway #1132 — EMD GP9 road-switcher (Atlas Gold, ex-NH #1221 chassis)",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in March 1957 (part of EMD order 5493 covering Texas & Pacific #1131–#1136), #1132 was a 1,750 hp four-axle (B-B) GP9 road-switcher powered by EMD's naturally aspirated 16-cylinder 567C Roots-blown V16 prime mover riding on Blomberg B trucks. Wearing T&P's swamp-holly orange and black livery with silver stripes and diamond emblem, #1132 worked Texas & Pacific mainline manifests, local wayfreights, and branch lines across Texas and Louisiana before passing to Missouri Pacific as #387.",
"This Atlas N-scale Gold model (#40005371, carrying a T&P #1132 shell on a former New Haven #1221 chassis) is equipped with an ESU 58925 LokSound 5 Nano E24 decoder loaded with Atlas Gold project 91908.4 (EMD 16-567C), with STT anchors measuring 62.5 mph forward and 62.5 mph reverse at SS126—dead-on for 65 mph prototype freight gearing right out of the box."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (built March 1957; EMD order 5493, #1131–#1136)"],["Model / class","EMD GP9 (B-B 1,750-hp road-switcher; Texas & Pacific #1131–#1136 series)"],["Lineage & road numbers","Texas & Pacific Railway #1132 (Mar 1957) → Missouri Pacific #387"],["Model provenance","Atlas #40005371 Gold; T&P #1132 body on former New Haven #1221 chassis"],["Wheel arrangement","B-B (two 2-axle Blomberg B outside-swing-hanger trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 16-567C Roots-blown two-stroke 45-degree V16 (1,750 hp @ 835 rpm; idle 275 rpm; non-turbo)"],["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D37 / D47 DC traction motors"],["Gearing & max speed","62:15 (65 mph standard freight gearing; optional 65:12 55 mph to 58:19 90 mph passenger gearing)"]],
"Dimensions & capacity": [["Length / height / width","56 ft 2 in over couplers; 15 ft 0 in height; 10 ft 3 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg B truck wheelbase; 31 ft 0 in truck centers"],["Weight & fuel","246,000–258,000 lb working order; 1,700 US gal diesel fuel tank"]],
"Performance & braking": [["Tractive effort","61,500–64,500 lbf starting (25% adhesion); 44,600 lbf continuous @ 12 mph (62:15 gearing)"],["Braking","WABCO 24RL / 26-L air brakes; dynamic braking optional by railroad order"]],
"Ownership, numbering & career": [["1957–1960s","Texas & Pacific Railway #1132 — Fort Worth–Texarkana–El Paso–New Orleans manifest & local freight"],["1960s–1980s","Renumbered Missouri Pacific #387; continued in Texas/Louisiana local and switching duty"]]
},
"refs": [["Texas & Pacific Railway Roster — EMD GP9 #1132 (later Missouri Pacific #387)","texaspacificrailway.org"],["American-Rails — Texas & Pacific Diesel Roster (March 1957 EMD order 5493)","american-rails.com"],["American-Rails — EMD GP9 Technical Specifications & Gearing","american-rails.com"]],
"decoderRefs": [["ESU 58925 LokSound 5 Nano E24 DCC Product & Manual","esu.eu"],["Atlas N-Scale Gold EMD GP9 Sound Manual (Project 91908.4)","atlasrr.com"]],
"owned": [["Scale / Maker","N (1:160) · Atlas #40005371 (Gold; ex-NH #1221 Chassis)"],["Model","EMD GP9 (#1132 · Texas & Pacific Swamp-Holly Orange & Black)"],["Decoder","ESU #58925 LokSound 5 Nano E24 · Loaded Project 91908.4 Atlas Gold (EMD 16-567C)"],["DCC Address","1132 (Long Address · CV17=196, CV18=108, CV29=34/38)"]],
"speeds": [["Design maximum","65 mph (62:15 standard freight gearing; class range 55–90 mph by gear ratio)."],["Railroad-authorized max","Employee timetable & signal limits govern (T&P mainline freight 50–60 mph)."],["Recommended model top","60–62.5 scale mph mainline freight / 15 scale mph switching."],["Mainline cruise","35–55 scale mph mainline manifest & local freight / 5–15 mph yard switching."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","62.5 mph forward / 62.5 mph reverse (December 1, 2026 snapshot — ideal out of the box!)."]],
"service": [["1957–1960s (Texas & Pacific)","Mainline manifest freights, local wayfreights & branchline turns across Texas and Louisiana"],["Consist pairing","Routinely paired with T&P ALCO RS-3 #1100 (Index 101), GP7s, or F7s (#1535/#1536)"],["Layout role","Ideally speed-calibrated 1,750 hp GP9 road-switcher for mainline freight and switching"]],
"eraRuns": [
{ "role": "1957–1965 · Texas & Pacific Mainline Manifest & Local Wayfreight", "identity": "Texas & Pacific #1132 EMD GP9 in swamp-holly orange and black hauling merchandise, petroleum, and agricultural trains.", "cars": "T&P 40ft & 50ft 'The Texas and Pacific Railway' boxcars, covered grain/cement hoppers, tank cars, gondolas & T&P steel caboose.", "prototype": "1,750 hp GP9s served as T&P's versatile road-switchers on both mainline manifests and local turns.", "model": "STT SS126 (62.5 mph fwd / 62.5 mph rev) is already dead-on for 65 mph freight gearing—cruise at 35–55 scale mph.", "evidence": ["texaspacificrailway.org","american-rails.com"] },
{ "role": "1965–1980 · Missouri Pacific Merger Era (#387) Local & Industrial Turn", "identity": "Post-consolidation T&P/MoPac GP9 working local industrial spurs and branchline turns.", "cars": "MoPac / T&P 50ft boxcars, covered hoppers, tank cars & MoPac bay-window/cupola caboose.", "prototype": "Served into the 1980s on local freights and yard assignments.", "model": "Use F9 Drive Hold and F21 Switching Mode for crisp turnout spotting at 5–15 scale mph.", "evidence": ["texaspacificrailway.org"] }
],
"ops": [
["Dead-on factory speed curve (62.5 / 62.5 mph at SS126)","Forward and reverse STT curves match within 0.6 mph at every step and cap at exactly 62.5 mph—leave CV5 at 255 for optimal 126-step throttle resolution."],
["EMD 16-567C Roots-blown V16 audio (Project 91908.4)","Atlas Gold project 91908.4 reproduces the crisp, naturally aspirated 16-cylinder 567C exhaust bark; use F9 Drive Hold on grades and switching."],
["Multi-unit consisting with T&P #1100 (Index 101)","Pairs naturally with T&P RS-3 #1100 (75.3/70.5 mph); disable F1 bell and F2 horn on trailing unit via CV21/CV22."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing."]
],
"equipment": [
["Prime mover","EMD 16-567C Roots-blown V16 (1,750 hp non-turbo; loaded Atlas Gold ESU project 91908.4)."],
["Horn & bell","Texas & Pacific multi-chime / single-chime air horn (per loaded 91908.4 project) and mechanical bronze bell."],
["Lighting","Directional long-hood and short-hood warm-white LEDs on Atlas Gold E24 board (F0; dims via F12)."]
],
"rec": [
["Address","CV17=196 / CV18=108","1132 · Long address (CV29=34 or 38)","Active 4-digit address (1132)"],
["Top speed","CV5 = 255","Already calibrated at 62.5 mph fwd / 62.5 mph rev at SS126","Matches 65 mph freight gearing right out of the box"],
["Momentum","CV3=12 / CV4=10","3.0 s accel / 2.5 s decel local road-switcher ramp","Smooth starts and predictable car-spotting stops"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58925 PID motor parameters","Preserves silky-smooth 10.2 mph SS15 crawl"]
],
"forms": [
{"label":"1957–65 Texas & Pacific Mainline Manifest — GP9 #1132 + RS-3 #1100","direction":"left","units":[["#1132","Lead GP9 · T&P","lead",102],["#1100","Paired RS-3 · T&P","box",101],["Boxcar","Texas & Pacific 50ft","box",null],["Covered Hopper","Grain / Cement","hopper",null],["Tank Car","Texas Petroleum","tank",null],["Caboose","T&P Steel Caboose","caboose",null]],"groups":[[2,"3,350 hp T&P GP9 + RS-3 road-switcher power"],[4,"Texas & Pacific mainline manifest consist"]],"note":"Pairs your T&P #1132 (Index 102) directly with T&P RS-3 #1100 (Index 101)."}
],
"design": "65 mph (62:15 GP9)", "top": "62.5 mph freight / 15 yard", "cruise": "35–55 mph road / 5–15 yard",
"anchors": [[15,10.2,10],[32,24.8,24.5],[63,49.4,55.5],[94,58.5,61],[126,62.5,62.5]],
"anchorNote": "STT snapshot, December 1, 2026. Virtually identical forward/reverse curve capping at 62.5 / 62.5 mph at SS126—ideal out of the box.",
"calibrationNote": "Forward and reverse curves are dead-even (62.5 / 62.5 mph at SS126); leave CV5 at 255.",
"photoCaption": "Atlas N #40005371 (Gold) — Texas & Pacific EMD GP9 #1132 (Project 91908.4)",
"decoderNote": "ESU #58925 LokSound 5 Nano E24 DCC (Manufacturer ID 151) · Loaded Atlas Gold Project 91908.4 (EMD 16-567C).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Aux"],["F6","Aux"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1","AUX2","Flange Squeal","EMD 16-567C Startup / Mute (91908.4)","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Isolation Switch","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional front and rear headlights (dims with F12).","F4":"Dynamic brake grid blower sound.","F8":"EMD 16-567C Roots-blown prime mover startup/shutdown (Project 91908.4).","F9":"Drive Hold.","F10":"Independent brake.","F12":"Headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV124","title":"Prime Mover Startup Delay & Logic (ESU LokSound 5)","rows":[["4","Startup Delay Enabled (Default)","Holds loco stationary while 16-567C cranks on F8 startup"],["0","Immediate Move (Bypass Startup Delay)","Allows immediate throttle response without waiting for cranking sequence"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with T&P #1100)","rows":[["CV21 = 0","Disable F1–F8 on trailing unit","Prevents trailing unit from blowing horn or ringing bell in MU consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing unit","Keeps directional headlights lit only on lead unit"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth 10.2 / 10.0 mph crawl at SS15"],
["3","Acceleration momentum","12","ESU uses 0.25 s per unit (12 = 3.0 s road-switcher ramp)"],
["4","Deceleration momentum","10","ESU uses 0.25 s per unit (10 = 2.5 s switching stop)"],
["5","Maximum speed (Vhigh)","255","Already calibrated at 62.5 mph fwd / 62.5 mph rev at SS126"],
["6","Midpoint speed (Vmid)","110","Linear midpoint speed curve"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to 91908.4 defaults"],
["17 / 18","Extended address","196 / 108","Encodes long 4-digit address 1132"],
["19","Consist address","0","Set 1–127 when consisted with T&P RS-3 #1100 (Index 101)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 1132); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 62.5 fwd / 62.5 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while 16-567C prime mover cranks"]
],
"volume": [
["259","Prime mover (EMD 16-567C · 91908.4)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable airhorn","140 (0–128; CV31=16, CV32=1)"],
["283","Mechanical bronze bell","100 (0–128; CV31=16, CV32=1)"],
["299","Dynamic brake grid blower","95 (0–128; CV31=16, CV32=1)"],
["307","Radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Independent brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["Long-Hood Front Light","F0 (Fwd · Aux0f)","Directional warm-white long-hood headlight; dims via F12"],
["Short-Hood Rear Light","F0 (Rev · Aux0r)","Directional warm-white short-hood headlight; dims via F12"]
],
"bench": [
["1. Readback & project 91908.4 check","Verify long address 1132 (CV17=196, CV18=108, CV29=34) and Manufacturer ID 151 (CV8); confirm Atlas Gold project 91908.4 is active."],
["2. Speed curve verification","Confirm smooth 62.5 mph top speed at SS126 in both directions (no CV5 trim needed)."],
["3. 16-567C sound & switching check","Test F8 EMD 16-567C startup, F9 Drive Hold, F21 Switching Mode, F2 horn, and F1 bell."]
],
"factoryScope": "ESU 58925 LokSound 5 Nano E24 (Atlas Gold Project 91908.4 EMD 16-567C) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['102'], { addressText: '1132 (Long address · CV17=196, CV18=108, CV29=34)' });
addTrain(103, {
"addr": 1535, "decType": "paragon4",
"title": "Texas & Pacific Railway #1535 — EMD F7A swamp-holly orange & black freight cab unit",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in July 1950 (part of EMD builder lot 6103 covering Texas & Pacific #1520–#1536), #1535 was a 1,500 hp four-axle (B-B) F7A freight cab unit powered by EMD's naturally aspirated 16-cylinder 567B Roots-blown V16 prime mover riding on Blomberg B trucks. Dressed in T&P's striking swamp-holly orange and black livery with silver pinstripes and diamond nose herald, #1535 worked in 4,500–6,000 hp A-B-A and A-B-B-A sets across the Fort Worth–El Paso, Texarkana, and New Orleans mainlines before being renumbered Missouri Pacific #885.",
"This Broadway Limited Imports N-scale model (#7782) carries factory BLI Paragon4 Diesel sound and DC/DCC operation, with STT anchors measuring 98.4 mph forward and 102.7 mph reverse at SS126—paired directly with your companion T&P F7A #1536 (Index 104)."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (built July 1950; EMD lot 6103, #1520–#1536)"],["Model / class","EMD F7A (B-B 1,500-hp streamlined freight cab unit; Texas & Pacific #1520–#1536 series)"],["Lineage & road numbers","Texas & Pacific Railway #1535 (July 1950) → Missouri Pacific #885"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm; non-turbo)"],["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 standard freight gearing (65 mph maximum design rating)"]],
"Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"],["Weight & fuel","230,000–248,000 lb working order (100% adhesive weight on four powered axles); 1,200 US gal fuel"]],
"Performance & braking": [["Tractive effort","56,500–62,000 lbf starting (25% adhesion); 40,000 lbf continuous @ 11 mph (62:15 gearing)"],["Braking","Westinghouse 24RL air brakes; dynamic brakes"]],
"Ownership, numbering & career": [["1950–1960s","Texas & Pacific Railway #1535 — Fort Worth–El Paso–Texarkana–New Orleans A-B-B-A mainline freight"],["1960s–1970s","Renumbered Missouri Pacific #885; continued in Southwestern mainline freight service"]]
},
"refs": [["Texas & Pacific Railway Roster — EMD F7A #1535 (later Missouri Pacific #885)","texaspacificrailway.org"],["American-Rails — Texas & Pacific Diesel Roster (July 1950 EMD lot 6103)","american-rails.com"],["The Diesel Shop — EMD F7 Technical Specifications","thedieselshop.us"]],
"decoderRefs": [["Broadway Limited Imports — Paragon4 Diesel Technical Reference Manual","manualslib.com"],["Broadway Limited Imports — FAQ & Function Reference","broadway-limited.com"]],
"owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #7782"],["Model","EMD F7A (#1535 · Texas & Pacific Swamp-Holly Orange & Black)"],["Decoder","BLI Paragon4 Diesel · Factory EMD 16-567B Non-Turbo Sound & DC/DCC"],["DCC Address","1535 (Long Address · CV17=197, CV18=255, CV29=34/38)"]],
"speeds": [["Design maximum","65 mph (62:15 standard freight gearing; 11 mph continuous minimum)."],["Railroad-authorized max","Employee timetable & signal limits govern (T&P mainline freight 50–60 mph)."],["Recommended model top","60 scale mph mainline freight / 15 scale mph yard."],["Mainline cruise","35–55 scale mph T&P fast freight / 25–35 mph West Texas grades."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","98.4 mph forward / 102.7 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~60–65 mph)."]],
"service": [["1950–1960s (Texas & Pacific)","Transcontinental & Southwestern manifests, petroleum blocks, perishables & auto parts"],["Consist pairing","Operated back-to-back with sister T&P F7A #1536 (Index 104) and F7B boosters"],["Layout role","Lead swamp-holly orange & black F7A cab unit paired back-to-back with #1536 (Index 104)"]],
"eraRuns": [
{ "role": "1950–1965 · Texas & Pacific Swamp-Holly Orange Mainline Fast Freight", "identity": "Texas & Pacific #1535 F7A paired back-to-back with sister T&P F7A #1536 (Index 104) on Fort Worth–El Paso manifests.", "cars": "T&P 40ft & 50ft 'The Texas and Pacific Railway' boxcars, PFE/ART reefers, petroleum tank cars, covered hoppers & T&P steel caboose.", "prototype": "3,000–6,000 hp F7 sets worked T&P's long mainlines between New Orleans, Texarkana, Fort Worth, and El Paso.", "model": "Consist #1535 (leading) with #1536 (trailing in reverse, Index 104) via CV19, trim CV5 (~175) toward ~60–65 mph, and cruise at 35–55 mph.", "evidence": ["texaspacificrailway.org","american-rails.com"] }
],
"ops": [
["Back-to-back A-A consisting with T&P #1536 (Index 104)","Both BLI Paragon4 F7As share closely matched speed curves (#1535 is 98.4/102.7 mph vs. #1536's 94.5/104.0 mph); trim CV5 (~175) on both units and consist #1536 in reverse via CV19 (add 128 to consist address) with CV21=0 / CV22=0."],
["EMD 16-567B non-turbo sound & dynamic braking","Naturally aspirated Roots-blown V16 delivers classic first-generation EMD chug; engage F4 dynamic brake grid blowers on descending grades."],
["Upper nose Mars / warning light discipline","F0 controls main lower headlight; toggle F7 upper nose warning light on mainline runs and extinguish in yards."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing."]
],
"equipment": [
["Prime mover","EMD 16-567B Roots-blown V16 (1,500 hp non-turbo; factory BLI Paragon4 567B recording)."],
["Horn & bell","Matched Texas & Pacific single-chime / 3-chime air horn (CV224=0) and mechanical bronze bell (CV223=0)."],
["Lighting & braking","Directional lower headlight, upper nose warning light (F7), and dynamic brakes."]
],
"rec": [
["Address","CV17=197 / CV18=255","1535 · Long address (CV29=34 or 38)","Active 4-digit address (1535)"],
["Horn / Bell","CV224=0 / CV223=0","Matched T&P F7 Horn · Bronze Bell","Retain BLI factory F7 horn & bronze bell defaults"],
["Top speed trim","CV5 = 175","Trim SS126 from 98.4/102.7 mph down to ~60–65 scale mph","Matches 65 mph freight gearing and speed-matches T&P #1536 (Index 104)"],
["Momentum","CV3=5 / CV4=5","Smooth mainline freight acceleration & braking","Matches T&P #1536 momentum for slack-free A-A running"]
],
"forms": [
{"label":"1950–65 Texas & Pacific Mainline Fast Freight — Back-to-Back F7A #1535 + #1536","direction":"left","units":[["#1535","Lead F7A · T&P","lead",103],["#1536","Trailing F7A (Rev) · T&P","lead",104],["Boxcar","Texas & Pacific 50ft","box",null],["Reefer","ART / PFE Perishable","box",null],["Tank Car","Texas Petroleum","tank",null],["Caboose","T&P Steel Caboose","caboose",null]],"groups":[[2,"3,000 hp back-to-back T&P F7A power"],[4,"Texas & Pacific mainline freight consist"]],"note":"Pairs your T&P #1535 (Index 103) back-to-back with sister T&P #1536 (Index 104)."}
],
"design": "65 mph (62:15 F7 freight)", "top": "60 mph freight / 15 yard", "cruise": "35–55 mph mainline freight",
"anchors": [[15,20.3,21.5],[32,32.1,33.9],[63,52.4,55.8],[94,78.4,82.7],[126,98.4,102.7]],
"anchorNote": "STT snapshot, December 1, 2026. Balanced forward/reverse curve (98.4 / 102.7 mph at SS126); trim CV5 (~175) toward ~60–65 scale mph.",
"calibrationNote": "Lower CV5 (~175) so SS126 caps around ~60–65 scale mph and pairs cleanly with sister T&P F7A #1536 (Index 104).",
"photoCaption": "Broadway Limited Imports N #7782 — Texas & Pacific EMD F7A #1535",
"decoderNote": "BLI Paragon4 Diesel · Factory EMD 16-567B Sound & DC/DCC (Manufacturer ID 38). Factory default address is 3 unless already programmed.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","RPM Up"],["F6","RPM Down"],["F7","Mars Light"],["F8","Mute"],["F9","Startup"],["F10","Fan"],["F11","Air Rel"],["F12","Brake"]],
"fnFactory": ["Lower Headlight","Bell","Horn","Coupler","Dynamic Brake / Grid Blower","Manual RPM Up","Manual RPM Down","Upper Warning Light","Mute / Master Volume","EMD 16-567B Startup / Shutdown","Cooling Fan","Air Release","Brake Set / Release","Grade Crossing Horn","Sanding Valve","Cab Chatter","Short Horn","Long Horn","Compressor"],
"functionNotes": {"F0":"Lower nose headlight (directional).","F4":"Dynamic brake grid blower sound.","F5":"Manual prime mover notch up.","F6":"Manual prime mover notch down.","F7":"Upper nose warning light.","F8":"Mute / volume step.","F9":"EMD 16-567B startup/shutdown sequence.","F12":"Independent brake set/release."},
"choice": [
{"cv":"CV224","title":"Air Horn Selection (BLI Paragon4 EMD F7)","rows":[["0","Factory Matched T&P F7 Horn (Default)","Recommended — matched 1950s EMD F7 freight horn"],["1","Alternate Horn #1","Alternate BLI EMD diesel horn option (verify on bench)"],["2","Alternate Horn #2","Alternate BLI EMD diesel horn option (verify on bench)"]]},
{"cv":"CV223","title":"Bell Selection & Cadence (BLI Paragon4 EMD F7)","rows":[["0","Mechanical Bronze Bell #1 (Default)","Recommended — authentic 1950 EMD F7 bronze bell"],["1","Mechanical Bell #2","Alternate bell stroke rate"]]},
{"cv":"CV19 / CV21 / CV22","title":"Back-to-Back Consist Setup with T&P #1536 (Index 104)","rows":[["CV19 = 1–127","Assign shared DCC consist address on lead #1535","Set CV19 = (consist address + 128) on trailing #1536 when coupled rear-to-rear"],["CV21 / CV22 = 0","Disable horn, bell & headlights on trailing #1536","Keeps horn, bell, and nose lights active only on lead #1535"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","V Start","2","Smooth slow crawl at SS1"],
["3","Acceleration Rate","5","Smooth freight start momentum"],
["4","Deceleration Rate","5","Smooth freight stopping momentum"],
["5","V High","175","Trim from 255 (98.4/102.7 mph) toward ~60–65 scale mph ceiling"],
["6","V Mid","85","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["17 / 18","Extended address","197 / 255","Encodes long 4-digit address 1535"],
["19","Consist address","0","Set 1–127 when consisted with T&P #1536 (Index 104)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 1535); Analog disabled"],
["133","Master Volume","128","Range 0–255; global Paragon4 sound output level"],
["134","Horn Volume","128","Range 0–255; horn balance"],
["135","Bell Volume","128","Range 0–255; mechanical bronze bell balance"],
["136","Prime Mover Volume","128","Range 0–255; EMD 16-567B diesel exhaust level"],
["180","Bell Ring Interval","200","Adjusts mechanical bell clapper cadence"],
["185","DCC Brake Control","10","Brake squeal activation threshold"],
["203","Load Sensitivity","63","Adjusts prime-mover exhaust load response on grades"],
["223","Bell Selection","0","Selects mechanical bronze bell variant"],
["224","Horn Selection","0","Selects matched F7 horn variant"],
["227","Startup Signal","2","2 = manual horn/bell signals on startup"],
["230","Easy Consist","0","0 = standard NMRA CV19 consisting"]
],
"volume": [
["Master volume","CV133","0–255 (128 default)","Global Paragon4 sound output level"],
["Horn volume","CV134","0–255 (128 default)","T&P F7 horn level"],
["Bell volume","CV135","0–255 (128 default)","Mechanical bronze bell level"],
["Prime mover","CV136","0–255 (128 default)","EMD 16-567B Roots-blown V16 chug"],
["Dynamic brake","CV137","0–255 (128 default)","Dynamic brake grid blower volume"],
["Air compressor","CV138","0–255 (128 default)","Mechanical air compressor volume"],
["Radiator fan","CV149","0–255 (128 default)","Roof cooling fan airflow volume"],
["Brake squeal","CV151","0–255 (128 default)","Brake shoe squeal volume"]
],
"lights": [
["Lower Nose Headlight","F0 (Fwd)","Directional warm-white lower nose headlight"],
["Upper Nose Light","F7","Upper nose warning light for mainline runs"]
],
"bench": [
["1. Readback & address check","Verify long address 1535 (CV17=197, CV18=255, CV29=34) and Manufacturer ID 38 (CV8) on programming track."],
["2. Top-speed trim & #1536 match","Lower CV5 (~175) so SS126 scales down from 98.4/102.7 mph to ~60–65 scale mph and matches #1536 (Index 104)."],
["3. Sound & dynamic brake check","Test F9 EMD 16-567B startup, F4 dynamic brake blower, F2 horn, and F1 bronze bell."]
],
"factoryScope": "BLI Paragon4 Diesel (EMD F7A) reference",
"volumeScope": "BLI Paragon4 individual channel CVs (CV133–CV151)"
});
Object.assign(window.b2Profile['103'], { addressText: '1535 (Long address · CV17=197, CV18=255, CV29=34)' });
addTrain(104, {
"addr": 1536, "decType": "paragon4",
"title": "Texas & Pacific Railway #1536 — EMD F7A swamp-holly orange & black cab unit (renumbered from #1535)",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in July 1950 (the final unit of EMD builder lot 6103 covering Texas & Pacific #1520–#1536), #1536 was a 1,500 hp four-axle (B-B) F7A freight cab unit powered by EMD's naturally aspirated 16-cylinder 567B Roots-blown V16 prime mover riding on Blomberg B trucks. Wearing T&P's swamp-holly orange and black livery with silver stripes and diamond nose emblem, #1536 operated alongside sister #1535 across Texas & Pacific's Fort Worth–El Paso, Texarkana, and New Orleans mainlines before being renumbered Missouri Pacific #886.",
"Model provenance note: This Broadway Limited Imports N-scale model (#7782, equipped with factory BLI Paragon4 Diesel sound) was originally decorated with road number #1535 and renumbered to #1536 so it can run back-to-back with your #1535 F7A (Index 103), with STT anchors measuring 94.5 mph forward and 104.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (built July 1950; final unit of EMD lot 6103, #1520–#1536)"],["Model / class","EMD F7A (B-B 1,500-hp streamlined freight cab unit; Texas & Pacific #1520–#1536 series)"],["Lineage & road numbers","Texas & Pacific Railway #1536 (July 1950) → Missouri Pacific #886"],["Model provenance","BLI #7782 originally numbered #1535; renumbered #1536 for back-to-back A-A operation with Index 103"],["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm; non-turbo)"],["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D27 DC traction motors"],["Gearing & max speed","62:15 standard freight gearing (65 mph maximum design rating)"]],
"Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"],["Weight & fuel","230,000–248,000 lb working order (100% adhesive weight on four powered axles); 1,200 US gal fuel"]],
"Performance & braking": [["Tractive effort","56,500–62,000 lbf starting (25% adhesion); 40,000 lbf continuous @ 11 mph (62:15 gearing)"],["Braking","Westinghouse 24RL air brakes; dynamic brakes"]],
"Ownership, numbering & career": [["1950–1960s","Texas & Pacific Railway #1536 — Fort Worth–El Paso–Texarkana–New Orleans A-B-B-A mainline freight"],["1960s–1970s","Renumbered Missouri Pacific #886; continued in Southwestern mainline freight service"]]
},
"refs": [["Texas & Pacific Railway Roster — EMD F7A #1536 (later Missouri Pacific #886)","texaspacificrailway.org"],["American-Rails — Texas & Pacific Diesel Roster (July 1950 EMD lot 6103)","american-rails.com"],["The Diesel Shop — EMD F7 Technical Specifications","thedieselshop.us"]],
"decoderRefs": [["Broadway Limited Imports — Paragon4 Diesel Technical Reference Manual","manualslib.com"],["Broadway Limited Imports — FAQ & Function Reference","broadway-limited.com"]],
"owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #7782 (Renumbered from #1535)"],["Model","EMD F7A (#1536 · Texas & Pacific Swamp-Holly Orange & Black)"],["Decoder","BLI Paragon4 Diesel · Factory EMD 16-567B Non-Turbo Sound & DC/DCC"],["DCC Address","1536 (Long Address · CV17=198, CV18=0, CV29=34/38)"]],
"speeds": [["Design maximum","65 mph (62:15 standard freight gearing; 11 mph continuous minimum)."],["Railroad-authorized max","Employee timetable & signal limits govern (T&P mainline freight 50–60 mph)."],["Recommended model top","60 scale mph mainline freight / 15 scale mph yard (speed-matched to T&P #1535)."],["Mainline cruise","35–55 scale mph T&P fast freight / 25–35 mph West Texas grades."],["STT measured SS126","94.5 mph forward / 104.0 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~60–65 mph)."]],
"service": [["1950–1960s (Texas & Pacific)","Transcontinental & Southwestern manifests, petroleum blocks, perishables & auto parts"],["Consist pairing","Coupled back-to-back behind sister T&P F7A #1535 (Index 103) for bi-directional mainline operation"],["Layout role","Companion swamp-holly orange & black F7A cab unit paired back-to-back with #1535 (Index 103)"]],
"eraRuns": [
{ "role": "1950–1965 · Texas & Pacific Swamp-Holly Orange Mainline Fast Freight (A-A Consist)", "identity": "Texas & Pacific #1536 F7A coupled rear-to-rear behind sister T&P F7A #1535 (Index 103) on Fort Worth–El Paso manifests.", "cars": "T&P 40ft & 50ft 'The Texas and Pacific Railway' boxcars, PFE/ART reefers, petroleum tank cars, covered hoppers & T&P steel caboose.", "prototype": "Running two F7As back-to-back eliminated terminal turning at branch and division endpoints.", "model": "Program CV19 = (consist address + 128) on #1536 when coupled rear-to-rear with #1535, set CV21=0 / CV22=0, and cruise at 35–55 mph.", "evidence": ["texaspacificrailway.org","american-rails.com"] }
],
"ops": [
["Back-to-back A-A consist setup with T&P #1535 (Index 103)","When coupled rear-to-rear behind #1535, set CV19 = (consist address + 128) so #1536 runs in reverse relative to its own nose while moving forward with #1535, and set CV21=0 / CV22=0 so only lead #1535 sounds horn/bell and lights its nose headlight."],
["Speed matching to T&P #1535 (Index 103)","STT SS126 measures 94.5/104.0 mph vs. #1535's 98.4/102.7 mph; set CV5=175 on both units so both cap cleanly at ~60–65 scale mph."],
["Dual-unit EMD 16-567B harmonic balance","Slightly lower master volume CV133 (~120) on trailing #1536 so the twin 16-567B prime movers blend without overpowering the room."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing."]
],
"equipment": [
["Prime mover","EMD 16-567B Roots-blown V16 (1,500 hp non-turbo; factory BLI Paragon4 567B recording)."],
["Horn & bell","Matched Texas & Pacific single-chime / 3-chime air horn (CV224=0) and mechanical bronze bell (CV223=0)."],
["Lighting & braking","Directional lower headlight, upper nose warning light (F7), and dynamic brakes."]
],
"rec": [
["Address","CV17=198 / CV18=0","1536 · Long address (CV29=34 or 38)","Active 4-digit address (1536; distinct from #1535)"],
["Back-to-back consist","CV19 = (Addr + 128) / CV21=0 / CV22=0","Reversed consist direction + trailing sound/light mask","Allows #1536 to run rear-to-rear behind #1535 without duplicate horn/lights"],
["Top speed trim","CV5 = 175","Trim SS126 from 94.5/104.0 mph down to ~60–65 scale mph","Matches T&P #1535 (Index 103) across the entire speed curve"],
["Momentum","CV3=5 / CV4=5","Match #1535 acceleration & braking","Prevents coupler slack surging in back-to-back A-A consist"]
],
"forms": [
{"label":"1950–65 Texas & Pacific Mainline Fast Freight — Back-to-Back F7A #1535 + #1536","direction":"left","units":[["#1535","Lead F7A · T&P","lead",103],["#1536","Trailing F7A (Rev) · T&P","lead",104],["Boxcar","Texas & Pacific 50ft","box",null],["Reefer","ART / PFE Perishable","box",null],["Tank Car","Texas Petroleum","tank",null],["Caboose","T&P Steel Caboose","caboose",null]],"groups":[[2,"3,000 hp back-to-back T&P F7A power"],[4,"Texas & Pacific mainline freight consist"]],"note":"Pairs your renumbered T&P #1536 (Index 104) back-to-back behind #1535 (Index 103)."}
],
"design": "65 mph (62:15 F7 freight)", "top": "60 mph (matched to #1535)", "cruise": "35–55 mph mainline freight",
"anchors": [[15,17.3,19],[32,28.9,29.1],[63,46.6,50],[94,74.7,79.1],[126,94.5,104]],
"anchorNote": "STT snapshot, December 1, 2026. SS126 measures 94.5 / 104.0 mph; trim CV5 (~175) to match T&P #1535 around ~60–65 scale mph.",
"calibrationNote": "Lower CV5 (~175) so SS126 caps around ~60–65 scale mph and speed-matches sister T&P F7A #1535 (Index 103).",
"photoCaption": "Broadway Limited Imports N #7782 — Texas & Pacific EMD F7A #1536 (Renumbered from #1535)",
"decoderNote": "BLI Paragon4 Diesel · Factory EMD 16-567B Sound & DC/DCC (Manufacturer ID 38). Factory default address is 3 unless already programmed.",
"saved": [["F0","Light"],["F1","Bell (Mask)"],["F2","Horn (Mask)"],["F3","Coupler"],["F4","Dyn Brake"],["F5","RPM Up"],["F6","RPM Down"],["F7","Mars Light"],["F8","Mute"],["F9","Startup"],["F10","Fan"],["F11","Air Rel"],["F12","Brake"]],
"fnFactory": ["Lower Headlight (Disable in consist via CV22=0)","Bell (Disable in consist via CV21=0)","Horn (Disable in consist via CV21=0)","Coupler","Dynamic Brake / Grid Blower","Manual RPM Up","Manual RPM Down","Upper Warning Light","Mute / Master Volume","EMD 16-567B Startup / Shutdown","Cooling Fan","Air Release","Brake Set / Release","Grade Crossing Horn","Sanding Valve","Cab Chatter","Short Horn","Long Horn","Compressor"],
"functionNotes": {"F0":"Set CV22=0 so trailing #1536 headlight stays off when coupled back-to-back with #1535.","F1":"Set CV21=0 so trailing #1536 does not ring bell in consist.","F2":"Set CV21=0 so trailing #1536 does not blow horn in consist.","F4":"Dynamic brake grid blower sound.","F8":"Mute / volume step.","F9":"EMD 16-567B startup/shutdown sequence."},
"choice": [
{"cv":"CV19 / CV21 / CV22","title":"Back-to-Back Trailing Unit Consist Setup (Critical for #1536)","rows":[["CV19 = Addr + 128","Set Reversed Consist Direction on #1536","Example: for consist address 15, write CV19 = 143 (15 + 128) so #1536 runs nose-rearward behind #1535"],["CV21 = 0","Mute F1 Bell & F2 Horn on Trailing #1536","Keeps 16-567B prime mover active while only lead #1535 sounds horn and bell"],["CV22 = 0","Turn Off Headlights on Trailing #1536","Prevents trailing nose headlight from shining into freight cars"]]},
{"cv":"CV224 / CV223","title":"Air Horn & Bell Selection (When Running #1536 Solo)","rows":[["CV224 = 0 / CV223 = 0","Factory Matched T&P F7 Horn & Bronze Bell (Default)","Active when operating #1536 independently on address 1536"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","V Start","2","Smooth slow crawl at SS1"],
["3","Acceleration Rate","5","Match #1535 acceleration rate"],
["4","Deceleration Rate","5","Match #1535 deceleration rate"],
["5","V High","175","Trim from 255 (94.5/104.0 mph) toward ~60–65 scale mph ceiling"],
["6","V Mid","85","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["17 / 18","Extended address","198 / 0","Encodes long 4-digit address 1536"],
["19","Consist address","0","Set (consist addr + 128) when coupled rear-to-rear behind #1535"],
["21 / 22","Consist function active","0 / 0","Set 0 so horn, bell, and headlights respond only on lead #1535"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 1536); Analog disabled"],
["133","Master Volume","120","Range 0–255; slightly lower to balance twin A-A prime mover volume"],
["134","Horn Volume","128","Range 0–255; muted via CV21=0 in consist"],
["135","Bell Volume","128","Range 0–255; muted via CV21=0 in consist"],
["136","Prime Mover Volume","128","Range 0–255; EMD 16-567B diesel exhaust level"],
["203","Load Sensitivity","63","Adjusts prime-mover exhaust load response on grades"],
["223","Bell Selection","0","Selects mechanical bronze bell variant"],
["224","Horn Selection","0","Selects matched F7 horn variant"],
["227","Startup Signal","0","0 = silent startup on trailing consist unit"],
["230","Easy Consist","0","0 = standard NMRA CV19 consisting"]
],
"volume": [
["Master volume","CV133","0–255 (120 recommended)","Global Paragon4 output level"],
["Horn volume","CV134","0–255 (128 default)","T&P F7 horn level (solo runs)"],
["Bell volume","CV135","0–255 (128 default)","Mechanical bronze bell level (solo runs)"],
["Prime mover","CV136","0–255 (128 default)","EMD 16-567B Roots-blown V16 chug"],
["Dynamic brake","CV137","0–255 (128 default)","Dynamic brake grid blower volume"],
["Air compressor","CV138","0–255 (128 default)","Mechanical air compressor volume"],
["Radiator fan","CV149","0–255 (128 default)","Roof cooling fan airflow volume"],
["Brake squeal","CV151","0–255 (128 default)","Brake shoe squeal volume"]
],
"lights": [
["Lower Nose Headlight","F0 (Fwd · Solo)","Directional warm-white lower headlight (disabled in consist via CV22=0)"],
["Upper Nose Light","F7 (Solo)","Upper nose warning light when running solo"]
],
"bench": [
["1. Readback & address check","Verify long address 1536 (CV17=198, CV18=0, CV29=34) and Manufacturer ID 38 (CV8) on programming track."],
["2. Top-speed trim & #1535 match","Lower CV5 (~175) so SS126 scales down from 94.5/104.0 mph to ~60–65 scale mph and matches #1535 (Index 103)."],
["3. Back-to-back consist verification","Test CV19 = (consist addr + 128) with CV21=0 / CV22=0 behind #1535 to confirm synced direction and muted trailing horn/lights."]
],
"factoryScope": "BLI Paragon4 Diesel (EMD F7A) reference",
"volumeScope": "BLI Paragon4 individual channel CVs (CV133–CV151)"
});
Object.assign(window.b2Profile['104'], { addressText: '1536 (Long address · CV17=198, CV18=0, CV29=34)' });
addTrain(105, {
"addr": 1616, "decType": "esu5",
"title": "Union Pacific #1616 — EMD SD70M 'Abraham Lincoln Commemorative' wide-nose locomotive (Project S0720)",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) between 1992 and 2004 (1,646 SD70M units built total—including Union Pacific's massive 1,000-unit order), #1616 is a 4,000 hp six-axle (C-C) road locomotive powered by EMD's turbocharged 16-cylinder 710G3B prime mover riding on radial HTCR steerable trucks with an isolated North American wide-nose safety cab. Commemorating President Abraham Lincoln's signing of the 1862 Pacific Railway Act that created the Union Pacific Railroad, UP #1616 wears special heritage/commemorative Union Pacific Armour Yellow, Harbor Mist Gray, and red-striped livery with Abraham Lincoln portrait and 1862–2012 sesquicentennial graphics.",
"This Kato N-scale model (#176-1616) is equipped with an ESU 58741 LokSound 5 Micro DCC Direct Kato USA decoder loaded with ESU Sound Project S0720 (EMD 16-710G3B), with STT anchors measuring 173.2 mph forward and 160.9 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD) / Bombardier (SD70M production 1992–2004; 1,646 built)"],["Model / class","EMD SD70M (C-C 4,000-hp isolated wide-nose road locomotive; UP #1616 Abraham Lincoln Commemorative)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","C-C (two 3-axle EMD HTCR radial steerable trucks, all six axles powered)"]],
"Engine & electrical": [["Prime mover","EMD 16-710G3B turbocharged two-stroke 45-degree V16 (4,000 hp @ 900 rpm; idle 200 rpm low-idle)"],["Generator / motors","EMD AR11 AC traction alternator with CA6 companion alternator; 6 × EMD D90 / D100 DC traction motors"],["Gearing & max speed","70:17 (70 mph mainline freight gearing)"]],
"Dimensions & capacity": [["Length / height / width","72 ft 4 in over couplers; 15 ft 7 in height; 10 ft 8 in wide-nose safety cab width"],["Wheels / wheelbase","42 in wheels; 13 ft 7 in HTCR radial truck wheelbase; 46 ft 6 in truck centers"],["Weight & fuel","396,000–415,000 lb working order (100% adhesive weight on six powered axles); 4,900 US gal fuel"]],
"Performance & braking": [["Tractive effort","137,000 lbf starting; 109,000 lbf continuous @ 10.6 mph (70:17 gearing)"],["Braking","WABCO EPIC electronic air brakes; extended-range dynamic brakes with flared radiators"]],
"Ownership, numbering & career": [["2000s–present","Union Pacific #1616 — Commemorative Abraham Lincoln / Pacific Railway Act mainline freight & special service"]]
},
"refs": [["American-Rails — EMD SD70M Technical Specifications & Union Pacific Fleet","american-rails.com"],["Union Pacific — Abraham Lincoln & Pacific Railway Act Commemorative Heritage","up.com"]],
"decoderRefs": [["ESU 58741 LokSound 5 Micro DCC Direct Kato USA Product & Manual","esu.eu"],["ESU Sound Project S0720 — EMD 16-710G3B Bulletin Reference","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #176-1616"],["Model","EMD SD70M (#1616 · Union Pacific 'Abraham Lincoln Commemorative' Scheme)"],["Decoder","ESU #58741 LokSound 5 Micro DCC Direct Kato USA · Loaded Project S0720 (EMD 16-710G3B)"],["DCC Address","1616 (Long Address · CV17=198, CV18=80, CV29=34/38)"]],
"speeds": [["Design maximum","70 mph (70:17 mainline freight gearing; 10.6 mph continuous minimum)."],["Railroad-authorized max","Employee timetable & signal limits govern (UP Overland Route intermodal 65–70 mph; manifest 50–60 mph)."],["Recommended model top","65 scale mph intermodal / 55 scale mph manifest / 15 yard."],["Mainline cruise","45–65 scale mph Overland Route double-stack & manifest / 25–35 mph Sherman Hill & Donner grades."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","173.2 mph forward / 160.9 mph reverse (December 1, 2026 snapshot; trim CV5 aggressively toward ~65 mph)."]],
"service": [["2000s–present (Union Pacific)","Overland Route double-stack intermodal, heavy manifests, coal/grain unit trains & commemorative specials"],["Consist pairing","Routinely lashed up with UP SD70M #4015 (Index 108) and UP AC4400CW #6730 (Index 109)"],["Layout role","Commemorative 4,000 hp Union Pacific wide-nose mainline road locomotive"]],
"eraRuns": [
{ "role": "2012–Present · Union Pacific Overland Route Double-Stack Intermodal & Commemorative Special", "identity": "Union Pacific #1616 Abraham Lincoln Commemorative SD70M leading UP wide-cab power (#4015 Index 108 / #6730 Index 109) on stack trains.", "cars": "53ft domestic & 40ft international double-stack container well cars (APL, Pacer, EMP, UMAX, Hub Group) & FRED telemetry.", "prototype": "70 mph gearing and 4,000 hp 16-710G3B output made SD70Ms primary leaders on UP's Chicago–Omaha–Cheyenne–California Overland Route.", "model": "Trim CV5 (~120–130) so SS126 drops from 173.2/160.9 mph down to ~65 scale mph, and cruise at 45–65 scale mph.", "evidence": ["american-rails.com","up.com"] },
{ "role": "2012–Present · UP Heavy Manifest, Grain & Sherman Hill Coal DPU Service", "identity": "UP #1616 paired with UP #4015 (Index 108) and UP #6730 (Index 109) on heavy Western manifest and unit grain/coal trains.", "cars": "UP / CMO / CNW 5,150 cu ft covered grain hoppers, 60ft auto-parts boxcars, ARMN refrigerated boxcars, tank cars & FRED.", "prototype": "109,000 lbf continuous tractive effort per SD70M allows heavy trains to climb Sherman Hill and Cajon Pass.", "model": "Consist #1616 with UP #4015 (Index 108) and engage F4 dynamic brakes on descending grades.", "evidence": ["american-rails.com"] }
],
"ops": [
["Aggressive top-speed trim (173.2 / 160.9 mph -> 65 scale mph)","Kato #176-1616 runs 2.5x prototype speed at CV5=255 (STT SS63 is already 84.8/87.6 mph and SS126 reaches 173.2/160.9 mph); reduce CV5 (~120–130) and CV6 (~60) so SS126 caps around ~65 scale mph."],
["EMD 16-710G3B low-idle & turbocharger audio (Project S0720)","Loaded project S0720 reproduces the distinctive 200 rpm low-idle chug and 16-710G3B turbo whine; use F9 Drive Hold on grades."],
["Alternating ditch lights & Nathan K3HA horn","Toggle F6 ditch lights on mainline runs and play F2 Union Pacific Nathan K3HA 3-chime horn at grade crossings."],
["Multi-unit consisting with UP #4015 (Index 108) & #6730 (Index 109)","Disable F1 bell and F2 horn on trailing units via CV21/CV22 so only the lead unit sounds signals."]
],
"equipment": [
["Prime mover","EMD 16-710G3B turbocharged V16 (4,000 hp; loaded ESU Sound Project S0720)."],
["Horn & bell","Union Pacific Nathan K3HA 3-chime air horn (per loaded S0720 project) and EMD steel/electronic bell."],
["Lighting & braking","Directional headlights, illuminated number boards, alternating front ditch lights (F6), and extended-range dynamic brakes."]
],
"rec": [
["Address","CV17=198 / CV18=80","1616 · Long address (CV29=34 or 38)","Active 4-digit address (1616)"],
["Aggressive Vmax trim","CV5 = 125 / CV6 = 60","Trim SS126 from 173.2/160.9 mph down to ~65 scale mph","Matches 70 mph freight gearing and restores full 126-step throttle control"],
["Momentum","CV3=16 / CV4=14","4.0 s accel / 3.5 s decel heavy mainline ramp","Realistic inertia for 4,000 hp double-stack and manifest trains"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58741 PID motor parameters","Stabilizes bidirectional motor torque across all 126 steps"]
],
"forms": [
{"label":"2012–Present Union Pacific Overland Route Stack Train — SD70M #1616 + #4015","direction":"left","units":[["#1616","Lead SD70M · Lincoln","lead",105],["#4015","Second SD70M · UP","box",108],["#6730","AC4400CW · UP","box",109],["Well Car","53ft Double-Stack","box",null],["Well Car","53ft Double-Stack","box",null],["Well Car","53ft Double-Stack","box",null]],"groups":[[3,"12,400 hp UP wide-cab mainline power"],[3,"Caboose-less double-stack intermodal consist"]],"note":"Pairs your UP #1616 (Index 105) directly with UP #4015 (Index 108) and UP #6730 (Index 109)."}
],
"design": "70 mph (70:17 SD70M)", "top": "65 mph intermodal / 55 freight", "cruise": "45–65 mph stack / 25–35 grade",
"anchors": [[15,11.5,11.9],[32,29.9,30.6],[63,84.8,87.6],[94,159.1,155.6],[126,173.2,160.9]],
"anchorNote": "STT snapshot, December 1, 2026. SS126 reaches 173.2 / 160.9 mph; trim CV5 (~125) and CV6 (~60) toward ~65 scale mph.",
"calibrationNote": "Reduce CV5 (~125) and CV6 (~60) so SS126 scales down from 173.2/160.9 mph to ~65 scale mph.",
"photoCaption": "Kato N #176-1616 — Union Pacific EMD SD70M #1616 (Abraham Lincoln Commemorative, Project S0720)",
"decoderNote": "ESU #58741 LokSound 5 Micro DCC Direct Kato USA (Manufacturer ID 151) · Loaded Project S0720 (EMD 16-710G3B).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Aux"],["F6","Ditch Lts"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1","AUX2 (Ditch Lights)","Flange Squeal","EMD 16-710G3B Startup / Mute (S0720)","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Isolation Switch","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional front and rear headlights (dims with F12).","F4":"Dynamic brake grid blower sound.","F6":"AUX2 alternating front ditch lights.","F8":"EMD 16-710G3B turbocharged prime mover startup/shutdown (Project S0720).","F9":"Drive Hold.","F10":"Independent brake.","F12":"Rule 17 headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV124","title":"Prime Mover Startup Delay & Logic (ESU LokSound 5)","rows":[["4","Startup Delay Enabled (Default)","Holds loco stationary while 16-710G3B cranks on F8 startup"],["0","Immediate Move (Bypass Startup Delay)","Allows immediate throttle response without waiting for cranking sequence"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with UP #4015 & #6730)","rows":[["CV21 = 0","Disable F1–F8 on trailing units","Prevents trailing UP locomotives from blowing horn or ringing bell in MU consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing units","Keeps directional headlights and ditch lights lit only on lead #1616"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Smooth 11.5 / 11.9 mph start at SS15"],
["3","Acceleration momentum","16","ESU uses 0.25 s per unit (16 = 4.0 s heavy mainline ramp)"],
["4","Deceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s freight braking)"],
["5","Maximum speed (Vhigh)","125","Trim from 255 (173.2/160.9 mph) down to ~65 scale mph ceiling"],
["6","Midpoint speed (Vmid)","60","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to S0720 defaults"],
["17 / 18","Extended address","198 / 80","Encodes long 4-digit address 1616"],
["19","Consist address","0","Set 1–127 when consisted with UP #4015 (Index 108) & #6730 (Index 109)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 1616); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 173.2 fwd / 160.9 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while 16-710G3B prime mover cranks"]
],
"volume": [
["259","Prime mover (EMD 16-710G3B · S0720)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable airhorn (Nathan K3HA)","140 (0–128; CV31=16, CV32=1)"],
["283","Bell","100 (0–128; CV31=16, CV32=1)"],
["299","Dynamic brake grid blower","95 (0–128; CV31=16, CV32=1)"],
["307","Radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Independent brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["Front Headlight","F0 (Fwd · Aux0f)","Directional warm-white wide-nose headlight on Kato 58741 board; dims via F12"],
["Rear Headlight","F0 (Rev · Aux0r)","Directional warm-white rear headlight; dims via F12"],
["Ditch Lights","F6 (AUX2)","Alternating front safety ditch lights on Kato board"]
],
"bench": [
["1. Readback & S0720 check","Verify long address 1616 (CV17=198, CV18=80, CV29=34) and Manufacturer ID 151 (CV8); confirm Project S0720 is loaded."],
["2. Top-speed trim check","Lower CV5 (~125) and CV6 (~60) so SS126 scales down from 173.2/160.9 mph to ~65 scale mph."],
["3. Sound & ditch light check","Test F8 16-710G3B low-idle startup, F6 ditch lights, F4 dynamic brake blower, F2 Nathan K3HA horn, and F1 bell."]
],
"factoryScope": "ESU 58741 LokSound 5 Micro DCC Direct Kato USA (Project S0720 EMD 16-710G3B) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['105'], { addressText: '1616 (Long address · CV17=198, CV18=80, CV29=34)' });

