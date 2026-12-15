// === BATCH_070_075.JS: INDICES 70-75 ===
addTrain(70, {
"addr": 9211, "decType": "dz",
"title": "Chicago, Burlington & Quincy #9211 — EMD NW2 'Blackbird' yard switcher",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) between 1939 and 1949 (1,145 NW2 units built total), the NW2 was a 1,000 hp four-axle (B-B) diesel-electric yard switcher powered by a naturally aspirated 12-cylinder 567A Roots-blown V12 prime mover riding on AAR Type A switcher trucks. Burlington Route Historical Society records place #9211 within CB&Q's #9203–#9248 NW2 fleet (built 1946–1949), wearing the railroad's classic 'Blackbird' black livery with white striping and the red-and-white 'Everywhere West' Burlington Route herald.",
"Assigned to major CB&Q classification yards, freight houses, and industrial switching districts across Illinois, Iowa, Nebraska, and Colorado before passing to Burlington Northern (#503) at the March 1970 merger, #9211 exemplifies rugged first-generation EMD switching power. This Kato N-scale model (#176-4368) is equipped with a Digitrax DN123K3 1.25 A drop-in mobile board (motor and directional LED lighting only, no sound), with STT anchors measuring 67.2 mph forward and 80.7 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (NW2 production 1939–1949; 1,145 built)"],["Model / class","EMD NW2 (B-B 1,000-hp yard switcher; CB&Q #9203–#9248 roster series)"],["Lineage & road numbers","Chicago, Burlington & Quincy #9211 (1946) → Burlington Northern #503 (March 1970 merger)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle AAR Type A switcher trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 12-567A Roots-blown two-stroke 45-degree V12 (non-turbocharged; 567 cu in/cyl)"],["Rated power","1,000 hp at 800 rpm (idle 275 rpm)"],["Generator / motors","EMD D4 DC main generator; 4 × EMD D7 DC traction motors"],["Gearing & max speed","62:15 standard switcher gearing (60 mph maximum design rating)"]],
"Dimensions & capacity": [["Length / height / width","44 ft 5 in over couplers; 14 ft 6 in height; 10 ft 0 in width"],["Wheels / wheelbase","40 in wheels; 8 ft 0 in AAR Type A truck wheelbase; 22 ft 0 in truck centers"],["Weight & adhesion","248,000 lb working order (100% adhesive weight on four powered axles)"],["Fuel, oil & sand","600 US gal diesel fuel · 165 US gal lube oil · 28 cu ft sand"]],
"Performance & braking": [["Tractive effort","62,000 lbf starting (25% adhesion); 31,200 lbf continuous @ 10.2 mph (62:15 gearing)"],["Braking","Westinghouse 14-EL / 6-BL straight & automatic air brakes; dynamic braking NOT equipped (yard switcher)"]],
"Ownership, numbering & career": [["1946–1970","Chicago, Burlington & Quincy (#9211) — yard classification, industrial spurs & local transfers"],["1970–1980s","Renumbered Burlington Northern #503 at merger; continued in yard and industrial drill service"]]
},
"refs": [["American-Rails — EMD NW2 specifications & history","american-rails.com"],["Burlington Route Historical Society — CB&Q Diesel Roster (#9203–#9248 NW2 group)","burlingtonroute.org"]],
"decoderRefs": [["Digitrax DN123K3 1.25 A Kato N NW2 Drop-In Decoder Manual","digitrax.com"],["Digitrax Support Manuals Index (Active & Retired)","digitrax.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #176-4368"],["Model","EMD NW2 (#9211 · CB&Q 'Blackbird' Black & White)"],["Decoder","Digitrax DN123K3 (1.25 A Drop-In Kato NW2 Mobile Board — Motor & Lighting Only)"],["DCC Address","9211 (Long Address · CV17=227, CV18=251, CV29=34/38)"]],
"speeds": [["Design maximum","60 mph (62:15 standard switcher gearing; not a yard operating speed)."],["Railroad-authorized max","Yard rules govern (typically 10–20 mph in yards; 30–35 mph on transfer runs)."],["Recommended model top","35 scale mph transfer / 15 scale mph yard switching."],["Mainline / yard cruise","5–15 scale mph yard classification / 20–30 scale mph industrial transfer."],["Coupling speed","2–4 scale mph coupling onto yard cuts and freight house doors."],["STT measured SS126","67.2 mph forward / 80.7 mph reverse (December 1, 2026 snapshot)."]],
"service": [["1946–1970 (CB&Q)","Classification yard switching, freight-house spotting, and short industrial transfer runs"],["1970+ (BN #503)","Continued post-merger yard and industrial drill assignments"],["Layout role","Dedicated N-scale yard switcher and local industry drill engine"]],
"eraRuns": [
{ "role": "1946–1970 · CB&Q 'Blackbird' Yard Classification & Freight-House Drill", "identity": "Chicago, Burlington & Quincy #9211 EMD NW2 (black with white stripes and red/white Burlington Route herald) classifying cuts in yards.", "cars": "CB&Q 40ft 'Way of the Zephyrs' boxcars, BREX/WFEX refrigerator cars, 50-ton coal hoppers & CB&Q red/silver steel waycar.", "prototype": "1,000 hp end-cab switchers provided clear cab visibility and high starting tractive effort for flat-yard switching.", "model": "Keep yard switching at 5–15 scale mph (SS15 is 10.8/14.3 mph) and couple at 2–4 mph.", "evidence": ["burlingtonroute.org","american-rails.com"] },
{ "role": "1955–1970 · Short Industrial Transfer & Belt-Line Drag", "identity": "Single #9211 (or paired CB&Q NW2s) hauling short interchange and industrial transfer cuts between yards.", "cars": "Mixed 40ft & 50ft boxcars, covered grain/cement hoppers, tank cars & CB&Q caboose.", "prototype": "AAR Type A switcher trucks lacked swing hangers for high-speed road running—transfers stayed under 35 mph.", "model": "Limit transfer runs to 20–35 scale mph; optionally trim CV5 (~150) to cap SS126 near 35–40 mph.", "evidence": ["american-rails.com"] }
],
"ops": [
["Precision yard switching control","SS15 (10.8/14.3 mph) and SS32 (24.6/30.3 mph) give smooth low-speed control; use SS1–SS20 for gentle 2–4 mph coupling."],
["AAR Type A switcher truck speed limit","Prototype Type A switcher trucks rode roughly above 35 mph—keep transfer runs at or below 35 scale mph."],
["Drop-in DN123K3 mobile board","DN123K3 is a motor-and-light-only decoder (no sound); directional LEDs illuminate forward/reverse per direction."],
["Short-wheelbase track cleanliness","44 ft 5 in rigid wheelbase benefits from clean wheel treads and powered turnout frogs for stall-free slow-speed switching."]
],
"equipment": [
["Prime mover","EMD 12-567A Roots-blown V12 (1,000 hp class reference; model is silent DCC without sound)."],
["Lighting","Directional front hood headlight and rear cab headlight driven by DN123K3 drop-in LED board."],
["Control","Digitrax DN123K3 1.25 A N-scale drop-in mobile board with Scaleable Speed Stabilization (BEMF) and FX3 lighting."]
],
"rec": [
["Address","CV17=227 / CV18=251","9211 · Long address (CV29=34 or 38)","Active 4-digit address (9211)"],
["Switcher top speed","CV5 = 155","Optionally cap SS126 around ~35–40 scale mph","Expands fine yard throttle resolution across all 126 speed steps"],
["Momentum","CV3=1 / CV4=1","Crisp yard switcher acceleration & stopping","Immediate response for accurate car spotting"],
["BEMF Stabilization","CV57 = 6","Digitrax Scaleable Speed Stabilization","Maintains steady crawl through yard turnouts"]
],
"forms": [
{"label":"1946–70 CB&Q 'Blackbird' Yard & Freight-House Switching Cut","direction":"left","units":[["#9211","NW2 Switcher · CB&Q","lead",70],["40ft Boxcar","Burlington Route","box",null],["Reefer","BREX / WFEX","box",null],["Hopper","50-Ton Coal","hopper",null],["Waycar","CB&Q Red/Silver","caboose",null]],"groups":[[1,"1,000 hp CB&Q NW2 yard power"],[4,"Yard & freight-house switching cut"]],"note":"Compact 44 ft 5 in end-cab switcher handles tight yard turnouts effortlessly."},
{"label":"CB&Q Industrial Interchange Transfer — Short Belt-Line Drag","direction":"left","units":[["#9211","NW2 Switcher · CB&Q","lead",70],["Covered Hopper","Grain / Cement","hopper",null],["Tank Car","Industrial Fuel","tank",null],["Boxcar","Merchandise","box",null],["Waycar","CB&Q Waycar","caboose",null]],"groups":[[1,"Transfer locomotive"],[4,"Industrial interchange cut"]],"note":"Keep transfer movements at or below 35 scale mph."}
],
"design": "60 mph (62:15 NW2)", "top": "35 mph transfer / 15 yard", "cruise": "5–15 mph yard / 20–30 transfer",
"anchors": [[15,10.8,14.3],[32,24.6,30.3],[63,50.6,67.1],[94,67.2,80.7],[126,67.2,80.7]],
"anchorNote": "STT snapshot, December 1, 2026. SS15 (10.8 / 14.3 mph) provides smooth low-speed yard switching.",
"calibrationNote": "Optionally reduce CV5 (~150–160) to cap SS126 around 35–40 scale mph for dedicated yard switching resolution.",
"photoCaption": "Kato N #176-4368 — Chicago, Burlington & Quincy EMD NW2 #9211",
"decoderNote": "Digitrax DN123K3 1.25 A N-scale drop-in mobile board for Kato NW2 (motor & lighting only; Manufacturer ID 129).",
"saved": [["F0","Light"],["F6","Switching"]],
"fnFactory": ["Directional Headlights (F0F / F0R)","—","—","—","—","—","Switching Speed (CV54)"],
"functionNotes": {"F0":"Directional front hood and rear cab LED headlights.","F6":"Halves throttle speed when Switching Speed is enabled in CV54."},
"choice": [
{"cv":"CV29","title":"Address Mode & Analog Conversion (Digitrax DN123K3)","rows":[["34","Long Address 9211 · 28/128 Steps · Analog Off (Recommended)","Prevents DC runaway on DCC layout while enabling 4-digit address 9211"],["38","Long Address 9211 · 28/128 Steps · Analog On","Allows DC power-pack operation if needed"]]},
{"cv":"CV54 / CV57","title":"Digitrax Switching Speed & BEMF Stabilization","rows":[["CV54 = 1","Enable F6 Switching Speed (Recommended)","Halves throttle speed on F6 for precision yard coupling and turnout spotting"],["CV57 = 6","Digitrax Scaleable Speed Stabilization (Default)","Smooths motor speed across yard switches and grades"]]},
{"cv":"CV49 / CV50","title":"FX3 Directional Headlight Mode","rows":[["0","Normal Directional On/Off (Default)","Standard forward/reverse switcher headlights"],["104","Rule 17 Dimmable Switcher Lights","Dims opposite-end headlight automatically per yard operating rules"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","0","Smooth 10.8 / 14.3 mph crawl at SS15"],
["3","Acceleration rate","1","Crisp yard switcher throttle response"],
["4","Deceleration rate","1","Immediate stopping control for car spotting"],
["5","Max voltage (Vhigh)","155","Measured 67.2/80.7 mph at default; lower (~155) to cap at ~35–40 mph yard/transfer ceiling"],
["6","Mid voltage (Vmid)","75","Linear midpoint speed curve"],
["8","Manufacturer ID","129","Read-only 129 (Digitrax); write 8 only for intentional factory reset"],
["17 / 18","Extended address","227 / 251","Encodes long 4-digit address 9211"],
["19","Consist address","0","Set 1–127 if double-heading switchers"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 9211); Analog disabled"],
["49 / 50","FX3 Light Effects","0 / 0","Normal directional front/rear LED headlights"],
["54","Switching speed","1","Enables F6 half-speed switching mode"],
["57","BEMF Stabilization","6","Digitrax Scaleable Speed Stabilization (0–15)"]
],
"volume": [
["Audio capability","None","Silent motor/light decoder","Digitrax DN123K3 has no onboard sound or speaker"]
],
"lights": [
["Front Hood Headlight","F0 (Fwd · LED)","Directional warm-white LED headlight on DN123K3 board"],
["Rear Cab Headlight","F0 (Rev · LED)","Directional warm-white rear cab LED headlight on DN123K3 board"]
],
"bench": [
["1. Readback & address check","Verify long address 9211 (CV17=227, CV18=251, CV29=34) and Manufacturer ID 129 (CV8)."],
["2. Yard speed range check","Confirm smooth crawl at SS1–SS15; optionally lower CV5 (~155) to cap SS126 at 35–40 scale mph."],
["3. Directional LED check","Verify front and rear switcher LEDs switch cleanly on direction change."]
],
"factoryScope": "Digitrax DN123K3 N-scale Kato NW2 drop-in board reference",
"volumeScope": "Non-sound mobile decoder"
});
Object.assign(window.b2Profile['70'], { addressText: '9211 (Long address · CV17=227, CV18=251, CV29=34)' });
addTrain(71, {
"addr": 9909, "decType": "tsu2",
"title": "Chicago, Burlington & Quincy #9909 ('Silver Bullet') — EMD E5A stainless-steel Zephyr cab unit",
"intro": [
"Built by General Motors Electro-Motive Corporation (EMC) in La Grange, Illinois in March 1940 (serial 970, one of only 16 E5 units—11 E5As and 5 E5Bs—built exclusively for the Burlington Route), CB&Q #9909 carried the individual name 'Silver Bullet' and featured fluted stainless-steel carbody sheathing, a slanted shovel-nose cab, twin 1,000 hp 12-567 V12 prime movers (2,000 hp total), and A1A-A1A high-speed passenger trucks to match Budd Zephyr streamlined trainsets.",
"Assigned to premier Burlington Zephyr trains including the Denver Zephyr, Silver Streak Zephyr, Ak-Sar-Ben Zephyr, and Nebraska Zephyr, #9909 was transferred to subsidiary Colorado & Southern Railway as #9953 in November 1955 for Texas Zephyr service before being traded back to EMD in March 1968. This Kato N-scale model (from set #106-090) carries a SoundTraxx TSU-KN1 Tsunami2 drop-in sound decoder, with STT anchors measuring 138.2 mph forward and reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Corporation (EMC), La Grange, Illinois (serial 970; built March 1940)"],["Model / class","EMD E5A (A1A-A1A stainless-steel streamlined passenger cab; named 'Silver Bullet')"],["Lineage & road numbers","CB&Q #9909 'Silver Bullet' (Mar 1940) → Colorado & Southern #9953 (Nov 1955) → traded to EMD (Mar 1968)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","A1A-A1A (two 3-axle outside-swing-hanger passenger trucks; outer axles powered, center axle idler)"]],
"Engine & electrical": [["Prime movers","Two EMD 12-567 Roots-blown two-stroke 45-degree V12 diesels (1,000 hp each @ 800 rpm; 2,000 hp total)"],["Generators / motors","Two EMD D4 DC main generators; 4 × EMD D7 DC traction motors"],["Gearing & max speed","52:25 high-speed passenger gearing (115–117 mph design speed; confirmed 115 mph on sister E5A #9911A)"]],
"Dimensions & capacity": [["Length / height / width","71 ft 1¼ in over couplers; 14 ft 1 in height; 10 ft 8 in width"],["Wheels / wheelbase","36 in wheels; 14 ft 1 in passenger truck wheelbase; 43 ft 0 in truck centers"],["Weight & adhesion","315,700 lb working order (~210,500 lb adhesive weight on four powered axles)"],["Fuel & boiler water","1,200 US gal diesel fuel · 1,200 US gal steam-generator water"]],
"Performance & braking": [["Tractive effort","52,600 lbf starting (25% adhesion); 23,500 lbf continuous @ 28 mph (52:25 passenger gearing)"],["Braking & train heat","Westinghouse 24RL / HSC high-speed air brakes; dual Vapor-Clarkson steam generators; Mars/gyralite nose light"]],
"Ownership, numbering & career": [["1940–1955","Chicago, Burlington & Quincy #9909 ('Silver Bullet') — Denver Zephyr, Silver Streak Zephyr & Nebraska Zephyr"],["1955–1968","Transferred to Colorado & Southern #9953 (Nov 1955) for Texas Zephyr service; traded to EMD March 1968"]]
},
"refs": [["American-Rails — CB&Q Diesel Roster & E5A #9909 / C&S #9953 history","american-rails.com"],["Burlington Route Historical Society — CB&Q Diesel Roster ('Silver Bullet' #9909)","burlingtonroute.org"],["Illinois Railway Museum — Sister CB&Q E5A #9911A ('Silver Pilot') & Nebraska Zephyr","irm.org"]],
"decoderRefs": [["SoundTraxx TSU-KN1 N-Scale Kato Drop-In Tsunami2 Product Page","soundtraxx.com"],["SoundTraxx Tsunami2 Diesel User's Guide & Technical Reference","soundtraxx.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #106-090 (Silver Streak Zephyr Set)"],["Model","EMD E5A (#9909 'Silver Bullet' · Fluted Stainless Steel)"],["Decoder","SoundTraxx TSU-KN1 Tsunami2 Diesel (4-Output Drop-In Sound Board)"],["DCC Address","9909 (Long Address · CV17=230, CV18=181, CV29=34/38)"]],
"speeds": [["Design maximum","115–117 mph (52:25 high-speed passenger gearing; 115 mph documented on sister E5A #9911A)."],["Railroad-authorized max","Employee timetable & signal limits govern; class design speed is not track authority."],["Recommended model top","85–90 scale mph on open mainline Zephyr passenger runs."],["Mainline cruise","65–85 scale mph clear track; 45–55 mph on grades."],["Station / yard / coupling","10–20 scale mph platform approach; 5–10 mph yard/turnouts; 2–4 mph passenger coupling."],["STT measured SS126","138.2 mph forward / 138.2 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~85–90 mph)."]],
"service": [["1940–1955 (CB&Q)","Flagship stainless-steel Zephyr service (Denver Zephyr, Silver Streak Zephyr, Ak-Sar-Ben & Nebraska Zephyr)"],["1955–1968 (C&S #9953)","Colorado & Southern Texas Zephyr (Denver–Fort Worth–Dallas) until March 1968 retirement"],["Layout role","Signature stainless-steel Zephyr passenger locomotive"]],
"eraRuns": [
{ "role": "1940–1955 · CB&Q 'Silver Bullet' Fluted Stainless-Steel Zephyr Service", "identity": "CB&Q #9909 E5A ('Silver Bullet') hauling matching Budd corrugated stainless-steel Zephyr cars (Silver Streak / Nebraska / Denver Zephyr).", "cars": "Budd stainless-steel baggage-RPO ('Silver Mail'), 52-seat coaches ('Silver Lining' / 'Silver Bar'), dinette-parlor & boat-tail parlor-observation ('Silver Spirit').", "prototype": "70–95 mph high-speed streamlined passenger running across Illinois, Iowa, Nebraska, and Colorado.", "model": "Trim CV5 (~165–175) so SS126 caps near 85–90 scale mph and cruise at 65–85 mph on open mainline.", "evidence": ["irm.org","burlingtonroute.org"] },
{ "role": "1955–1968 · Colorado & Southern #9953 Texas Zephyr Era", "identity": "Transferred to CB&Q subsidiary Colorado & Southern as #9953 in November 1955, hauling mixed stainless-steel and heavyweight/streamlined cars.", "cars": "Stainless-steel & painted CB&Q/C&S baggage, RPO, streamlined chair cars, diner-lounge & 10-6 Pullman sleepers.", "prototype": "55–80 mph Front Range and Texas Plains passenger schedules between Denver, Pueblo, Trinidad, Amarillo, and Dallas.", "model": "Run #9909 with a 5–7 car Zephyr or mixed passenger consist at 55–75 scale mph.", "evidence": ["american-rails.com"] }
],
"ops": [
["High-speed Zephyr speed ceiling trim","STT SS126 measures 138.2 mph (identical fwd/rev); reduce CV5 (~165–175) so top speed aligns with an 85–90 scale mph passenger ceiling."],
["Twin EMD 12-567 V12 prime mover audio","Use Tsunami2 F5/F6 manual RPM notching and F11 independent train brake for realistic Zephyr station stops."],
["Upper nose Mars / Gyralite warning beam","F0 controls main lower headlight; configure FX3/FX4 output (F5/F6) for oscillating nose warning light if wired."],
["Steam generator & non-HEP authenticity","E5As carried dual Vapor-Clarkson steam generators for pre-Amtrak Zephyr cars—keep steam-boiler sound active and omit modern HEP."],
["Station, yard & coupling speed control","Approach platforms at 10–20 scale mph, restrict yard turnouts to 5–10 mph, and couple onto Zephyr diaphragms at 2–4 mph."]
],
"equipment": [
["Prime movers","Twin EMD 12-567 Roots-blown V12 diesels (2,000 hp combined; SoundTraxx Tsunami2 EMD 567 dual-engine sound)."],
["Horn & bell","Classic CB&Q Leslie A-200 single-chime or Leslie S-3L / Nathan M3 air horn (CV120) and mechanical bronze locomotive bell (CV122)."],
["Train heating & lighting","Dual Vapor-Clarkson steam generators; directional lower headlight and upper nose warning light on TSU-KN1 4-output LED board."]
],
"rec": [
["Address","CV17=230 / CV18=181","9909 · Long address (CV29=34 or 38)","Active 4-digit address (9909)"],
["Horn / Bell","CV120 / CV122","Leslie A-200 / S-3L · Mechanical Bronze Bell","Era-accurate 1940s/50s CB&Q Zephyr horn & bell"],
["Top speed","CV5 = 170","Trim SS126 from 138.2 mph down to ~85–90 scale mph","Symmetrical fwd/rev anchors (138.2/138.2) scale cleanly with CV5"],
["Momentum","CV3=16 / CV4=14","Smooth Zephyr acceleration & platform braking","Prototypical streamlined passenger train inertia"]
],
"forms": [
{"label":"1940–55 CB&Q Silver Streak / Nebraska Zephyr — Kato #106-090 Stainless Set","direction":"left","units":[["#9909","E5A 'Silver Bullet'","lead",71],["Silver Mail","RPO / Baggage","box",null],["Silver Lining","Budd Coach","box",null],["Silver Bar","Dinette-Coach","box",null],["Silver Spirit","Parlor Observation","observation",null]],"groups":[[1,"2,000 hp stainless E5A"],[4,"Budd corrugated stainless Zephyr consist"]],"note":"Matches your Kato #106-090 Silver Streak Zephyr trainset out of the box."},
{"label":"1940s–50s Denver Zephyr / Ak-Sar-Ben Zephyr — Extended A-B Stainless Consist","direction":"left","units":[["#9909","Lead E5A · CB&Q","lead",71],["E5B","Stainless Booster","box",null],["Baggage","Budd Stainless","box",null],["Coach","Budd Chair Car","box",null],["Diner","Budd Stainless","box",null],["Sleeper","Budd 10-6","box",null],["Observation","Tail Car","observation",null]],"groups":[[2,"4,000 hp E5A + E5B power"],[5,"Long-distance Zephyr consist"]],"note":"Add an E5B booster and extra Budd stainless cars for overnight Zephyr runs."}
],
"design": "115–117 mph (52:25 E5A)", "top": "85–90 mph passenger", "cruise": "65–85 mph mainline",
"anchors": [[15,19.9,21],[32,43.3,44.5],[63,85.5,87.4],[94,119.4,122.1],[126,138.2,138.2]],
"anchorNote": "STT snapshot, December 1, 2026. Perfectly matched forward/reverse curve (138.2 / 138.2 mph at SS126); trim CV5 (~170) to cap near 85–90 mph.",
"calibrationNote": "Forward and reverse speeds are identical across every anchor step; set CV5 ~170 to scale SS126 down from 138.2 mph to ~85–90 scale mph.",
"photoCaption": "Kato N #106-090 — CB&Q EMD E5A #9909 'Silver Bullet'",
"decoderNote": "SoundTraxx TSU-KN1 Tsunami2 Diesel (4-output N-scale Kato drop-in sound decoder; Manufacturer ID 141).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Short Horn"],["F4","Dyn Brake"],["F5","RPM+ / Mars"],["F6","RPM-"],["F7","Dimmer"],["F8","Mute"],["F9","Grade Xing"],["F10","Coupler"],["F11","Ind Brake"],["F12","Brake Sel"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Short Horn","Dynamic Brake","RPM+ / FX3 Light","RPM- / FX4 Light","Headlight Dimmer","Mute","Grade Crossing Horn","Coupler Clank","Independent Train Brake","Brake Select","Startup / Shutdown","Sanding Valve","Air Compressor","Steam Generator","Cab Chatter","All Aboard / Doors"],
"functionNotes": {"F0":"Lower nose headlight (directional).","F1":"Mechanical bronze bell.","F2":"Playable Zephyr airhorn.","F5":"Manual prime mover notch up / FX3 upper Mars light if mapped.","F6":"Manual prime mover notch down / FX4 output.","F7":"Rule 17 headlight dimmer.","F8":"Audio mute.","F11":"Independent train brake application."},
"choice": [
{"cv":"CV120","title":"Air Horn Selection (SoundTraxx Tsunami2 EMD 567 Pack)","rows":[["0","Leslie A-200 Single-Chime (Recommended)","Authentic 1940s as-built CB&Q E5A 'Silver Bullet' horn"],["1","Leslie S-3L 3-Chime","Recommended Alt — 1950s CB&Q Zephyr 3-chime horn"],["2","Nathan M3 3-Chime","Alternate North American 3-chime passenger horn"],["3","Wabco E-2 Single-Chime","Alternate early streamlined passenger single-chime horn"]]},
{"cv":"CV122 / CV123","title":"Bell Selection & Ring Rate (SoundTraxx Tsunami2)","rows":[["CV122 = 0","Mechanical Bronze Bell (Default)","Recommended — authentic 1940s EMC/EMD passenger bronze bell"],["CV123 = 12–16","Slow-to-Medium Bronze Clapper Rate","Realistic mechanical bell cadence for station arrivals"]]},
{"cv":"CV217 / CV218","title":"Tsunami2 Hyperdrive2 BEMF Motor Control","rows":[["CV217 = 20","Motor Control Proportional Gain (Default)","Maintains smooth low-speed crawl and steady grade speed"],["CV218 = 15","Motor Control Integral Gain (Default)","Eliminates cogging on Kato coreless/5-pole drive"]]},
{"cv":"CV19 / CV21 / CV22","title":"Advanced Consist Function Mapping (E5A + E5B Set)","rows":[["CV19 = 1–127","Assign shared DCC consist address","Pairs #9909 cleanly with an E5B booster"],["CV21 / CV22 = 0","Disable horn/bell/headlight on trailing E5B","Keeps horn, bell, and nose headlights active only on lead #9909"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth 19.9 / 21.0 mph start at SS15 (lower to 0–1 for slower crawl)"],
["3","Acceleration momentum","16","Tsunami2 uses 0.896 s per unit; 16 gives smooth Zephyr departure"],
["4","Deceleration momentum","14","Smooth Zephyr platform braking"],
["5","Maximum speed (Vmax)","170","Reduce from 255 (138.2 mph) to ~170 to cap SS126 at ~85–90 scale mph"],
["6","Midpoint speed (Vmid)","85","Linear midpoint speed curve"],
["8","Manufacturer ID","141","Read-only 141 (SoundTraxx); write 8 only for intentional factory reset"],
["17 / 18","Extended address","230 / 181","Encodes long 4-digit address 9909"],
["19","Consist address","0","Set 1–127 when consisted with E5B booster"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 9909); Analog disabled"],
["120","Airhorn Select","0","Selects Leslie A-200 / S-3L Zephyr horn"],
["122","Bell Select","0","Selects mechanical bronze bell"],
["128","Master Volume","130","Range 0–255; recommended 120–140 for N-scale speaker clarity"]
],
"volume": [
["128","Master volume","130 (0–255)"],
["129","Airhorn","165 (0–255)"],
["130","Bell","85 (0–255)"],
["131","Prime mover (Twin 12-567)","150 (0–255)"],
["132","Air compressor","75 (0–255)"],
["137","Coupler clank","120 (0–255)"],
["138","Train brake","115 (0–255)"],
["139","Brake squeal","95 (0–255)"],
["144","Steam generator","110 (0–255)"]
],
"lights": [
["Lower Nose Headlight","F0 (Fwd · FX1)","Directional warm-white LED headlight; dims with F7"],
["Upper Mars / Gyralite","F5 / F6 (FX3 / FX4)","Oscillating nose warning light if wired to FX3/FX4 pad on TSU-KN1"]
],
"bench": [
["1. Readback & address check","Verify long address 9909 (CV17=230, CV18=181, CV29=34) and Manufacturer ID 141 (CV8)."],
["2. Passenger top-speed trim","Fwd/rev curves are identical (138.2 mph at SS126); lower CV5 (~170) to cap SS126 at 85–90 scale mph."],
["3. Zephyr sound & lighting check","Test F2 Leslie A-200/S-3L horn, F1 bronze bell, F11 train brake, and F7 headlight dimmer."]
],
"factoryScope": "SoundTraxx TSU-KN1 Tsunami2 Diesel (EMD 567) reference",
"volumeScope": "SoundTraxx Tsunami2 individual mixer CVs (CV128 master = 130)"
});
Object.assign(window.b2Profile['71'], { addressText: '9909 (Long address · CV17=230, CV18=181, CV29=34)' });
addTrain(72, {
"addr": 9960, "decType": "esu5",
"title": "Chicago, Burlington & Quincy #9960C — EMD F3A silver California Zephyr & grayback cab unit",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in October 1947 (EMD serial 4425), CB&Q #9960C was the lead A-unit of the Burlington Route's #9960A-B-C three-unit stainless-silver F3 A-B-A set purchased specifically for the inaugural California Zephyr (Chicago–Denver leg, averaging 58.0 mph including stops across 1,034 miles in 17 h 50 min per June 1950 timetables). Unlike standard freight F3s, the #9960–#9962 passenger sets were built WITHOUT dynamic brakes and equipped with Vapor-Clarkson steam-heating boilers in both cab and booster units.",
"Following displacement from California Zephyr service in 1955, #9960C was regeared for freight service, had its steam generator removed, and was later repainted into CB&Q's Chinese Red and gray 'grayback' freight scheme while retaining its #9960C passenger road number until being sold for scrap to PECO in November 1965. This Kato N-scale model (#176-1301) carries an ESU 58941 LokSound 5 Micro DCC Direct Kato USA Widebody decoder, with STT anchors measuring 153.0 mph forward and 140.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (EMD serial 4425; built October 1947)"],["Model / class","EMD F3A Phase II (B-B 1,500-hp streamlined cab unit; CB&Q #9960–#9962 California Zephyr group)"],["Lineage & disposition","CB&Q #9960C (Oct 1947 passenger → 1955 freight conversion → Nov 1965 sold for scrap to PECO)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 16-567BC Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm; non-turbo)"],["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D17 / D27 DC traction motors"],["Gearing & max speed","58:19 / 57:20 (83–95 mph as-built passenger gearing); regeared to 62:15 (65 mph freight) in 1955"]],
"Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"],["Weight & adhesion","230,000–248,000 lb working order (100% adhesive weight on four powered axles)"],["Fuel & boiler water","1,200 US gal diesel fuel · Vapor-Clarkson steam boiler water tank (1947–1955 passenger era only)"]],
"Performance & braking": [["Continuous speed by gearing","65:12 12 mph; 62:15 15.5 mph (40,000 lbf); 58:19 21 mph; 57:20 22.5 mph; 56:21 24.5 mph"],["Braking & train heat","Westinghouse 24RL air brakes; NO dynamic brakes installed; steam generator 1947–1955 (removed 1955)"]],
"Ownership, numbering & career": [["1947–1955","CB&Q #9960C (Silver paint) — California Zephyr A-B-A power (#9960A-B-C) Chicago–Denver"],["1955–1965","Converted to freight gearing, steam boiler removed, repainted grayback; sold to PECO Nov 1965"]]
},
"refs": [["Burlington Route Historical Society — F3 Diesel Roster (#9960C serial 4425 & 1955 conversion)","burlingtonroute.org"],["Streamliner Schedules — June 1950 California Zephyr Timetable (Chicago–Denver)","streamlinerschedules.com"],["EMD F3 Operating Manual (OM-1) — Gearing & Continuous Speed Reference","chartertoconductor.com"]],
"decoderRefs": [["ESU 58941 LokSound 5 Micro DCC Direct Kato USA Widebody Product Page","tonystrains.com"],["ESU Bulletin S0711 — EMD 16-567BC 2EXH Non-Turbo Sound Project","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #176-1301"],["Model","EMD F3A (#9960C · CB&Q Silver California Zephyr Scheme)"],["Decoder","ESU #58941 LokSound 5 Micro DCC Direct Kato USA Widebody · EMD 16-567BC (S0711)"],["DCC Address","9960 (Long Address · CV17=230, CV18=232, CV29=34/38)"]],
"speeds": [["Design maximum","83–95 mph passenger gearing (1947–1955) / 65 mph at 62:15 freight gearing (1955–1965)."],["Schedule comparator","June 1950 California Zephyr Chicago–Denver: 58.0 mph scheduled average incl. stops (1,034 mi in 17 h 50 min)."],["Recommended model top","80 scale mph passenger ceiling / 60 scale mph post-1955 freight ceiling."],["Mainline cruise","60–75 scale mph California Zephyr passenger / 40–55 scale mph freight."],["Station / yard / coupling","10–20 scale mph platform approach; 5–10 mph yard/turnouts; 2–4 mph coupling."],["STT measured SS126","153.0 mph forward / 140.0 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~80 mph)."]],
"service": [["1947–1955 (Passenger)","A-B-A silver set (#9960A-B-C) leading the California Zephyr between Chicago and Denver"],["1955–1965 (Freight)","Regeared freight power (boilers removed, later grayback paint) on CB&Q mainline manifests"],["Layout role","Lead silver F3A cab unit paired with #9960B F3B booster (Index 73)"]],
"eraRuns": [
{ "role": "1949–1955 · Silver California Zephyr Flagship Service (A-B-A Set)", "identity": "CB&Q #9960C F3A (Silver paint with steam generator, NO dynamic brakes) leading #9960A-B-C on the Chicago–Denver California Zephyr.", "cars": "Budd stainless-steel Vista-Dome chair cars ('Silver Dollar' / 'Silver Bridle'), Vista-Dome buffet-lounge, diner, 10-6 sleepers & Vista-Dome observation.", "prototype": "4,500 hp A-B-A silver F3 sets averaged 58.0 mph incl. stops across Illinois, Iowa, and Nebraska (1,034 miles in 17 h 50 min).", "model": "Pair #9960C with #9960B F3B (Index 73), trim CV5 (~145–155) to cap near 80 scale mph, and cruise at 60–75 mph.", "evidence": ["burlingtonroute.org","streamlinerschedules.com"] },
{ "role": "1955–1965 · Post-Conversion CB&Q Mainline Freight Service", "identity": "Regeared to 62:15 (65 mph) in 1955 with steam generator removed and later repainted grayback while keeping #9960C number.", "cars": "CB&Q 40ft & 50ft boxcars, BREX/WFEX reefers, covered grain hoppers, open-top hoppers & CB&Q red/silver steel waycar.", "prototype": "4,500–6,000 hp F3/F7 sets hauling mainline manifests after E8s/E9s took over the California Zephyr.", "model": "Run #9960C + #9960B on a mainline freight consist at 40–55 scale mph.", "evidence": ["burlingtonroute.org"] }
],
"ops": [
["NO dynamic brakes on CB&Q #9960–#9962","Burlington Route Historical Society confirms #9960–#9962 were built without dynamic brakes—set CV167=1 and do NOT map dynamic-brake grid blower sounds."],
["Steam generator vs. freight conversion","Reproduce Vapor-Clarkson steam-generator heating for 1947–1955 California Zephyr runs (never modern HEP); boilers were removed in 1955."],
["Top-speed trim & A-B speed matching","STT SS126 reaches 153.0/140.0 mph; lower CV5 (~145–155) to cap near 80 scale mph and speed-match #9960B (Index 73)."],
["EMD 16-567BC non-turbo sound","Naturally aspirated Roots-blown V16 delivers classic first-generation EMD chug; use F9 Drive Hold on grades."],
["Station, yard & coupling speed control","Approach platforms at 10–20 scale mph, restrict yard turnouts to 5–10 mph, and couple at 2–4 mph."]
],
"equipment": [
["Prime mover","EMD 16-567BC Roots-blown V16 (1,500 hp non-turbo; ESU Sound Project S0711)."],
["Horn & bell","Classic CB&Q Leslie A-200 single-chime (1947 as-built) or Leslie S-3L 3-chime (1950s) via CV163; mechanical bronze bell via CV164=0."],
["Train heating & braking","Vapor-Clarkson steam generator (1947–1955 passenger era); Westinghouse 24RL air brakes (no dynamic brakes)."]
],
"rec": [
["Address","CV17=230 / CV18=232","9960 · Long address (CV29=34 or 38)","Active 4-digit address (9960)"],
["Horn / Bell","CV163=0/1 / CV164=0","Leslie A-200 (1947) or Leslie S-3L (1950s) · Bronze Bell","Era-accurate CB&Q California Zephyr horn & bell"],
["No Dynamic Brake","CV167 = 1","Steam Generator Only (No Dynamic Brakes)","Matches documented CB&Q #9960–#9962 equipment"],
["Top speed","CV5 = 150","Trim SS126 from 153.0/140.0 mph down to ~80 scale mph","Matches 80 scale mph passenger ceiling and pairs with #9960B"]
],
"forms": [
{"label":"1949–55 CB&Q California Zephyr — Silver A-B-A F3 Set (#9960C + #9960B)","direction":"left","units":[["#9960C","Lead F3A · Silver","lead",72],["#9960B","F3B Booster · Silver","box",73],["F3A","Trailing F3A · Silver","lead",null],["Baggage","Budd Stainless","box",null],["Dome Coach","Vista-Dome Chair","dome",null],["Diner","Budd Stainless","box",null],["Sleeper","Budd 10-6","box",null],["Observation","Vista-Dome Tail","observation",null]],"groups":[[3,"4,500 hp silver F3 A-B-A power"],[5,"Budd stainless-steel California Zephyr consist"]],"note":"Pairs your CB&Q #9960C (Index 72) directly with #9960B F3B (Index 73)."},
{"label":"1955–65 Post-Conversion CB&Q Mainline Manifest — Freight Consist","direction":"left","units":[["#9960C","Lead F3A · CB&Q","lead",72],["#9960B","F3B Booster","box",73],["Boxcar","Burlington Route","box",null],["Reefer","BREX / WFEX","box",null],["Covered Hopper","CB&Q Grain","hopper",null],["Waycar","CB&Q Steel Caboose","caboose",null]],"groups":[[2,"3,000 hp F3A + F3B power"],[4,"Post-1955 freight consist"]],"note":"Represents #9960C/#9960B after 1955 freight regearing and steam-boiler removal."}
],
"design": "83–95 mph pass / 65 frt", "top": "80 mph pass / 60 frt", "cruise": "60–75 mph Zephyr",
"anchors": [[15,24.7,23.5],[32,48.6,46.4],[63,109.7,105.7],[94,151.3,137.7],[126,153,140]],
"anchorNote": "STT snapshot, December 1, 2026. SS126 reaches 153.0 / 140.0 mph; lower CV5 (~145–155) to cap near 80 scale mph.",
"calibrationNote": "Reduce CV5 (~145–155) so SS126 caps around 80 scale mph and speed-matches #9960B F3B (Index 73).",
"photoCaption": "Kato N #176-1301 — CB&Q EMD F3A #9960C (Silver California Zephyr)",
"decoderNote": "ESU #58941 LokSound 5 Micro DCC Direct Kato USA Widebody (Manufacturer ID 151) · Hardware ships blank; verify ESU S0711 (EMD 16-567BC) is loaded.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Steam Gen"],["F5","Mars Light"],["F6","Number Bds"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Lower Headlight","Bell","Playable Airhorn","Coupler Clank","Steam Generator / Aux (No Dyn Brake)","AUX1 (Upper Mars Light)","AUX2 (Number Boards)","Flange Squeal","EMD 16-567BC Startup / Mute","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Sanding Valve","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional lower nose headlight (dims with F12).","F4":"Mapped to steam generator / auxiliary (do NOT map dynamic brake—CB&Q #9960–#9962 had no dynamic brakes).","F5":"AUX1 upper nose Mars warning light if wired.","F8":"EMD 16-567BC Roots-blown prime mover startup/shutdown.","F9":"Drive Hold.","F10":"Independent locomotive brake.","F12":"Rule 17 headlight dimmer."},
"choice": [
{"cv":"CV163 (SoundCV9)","title":"Air Horn Selection (ESU S0711 EMD 16-567BC Pack · CV31=16, CV32=0)","rows":[["0","Leslie A-200 Single-Chime (Default)","Recommended — authentic 1947 as-built CB&Q California Zephyr F3A horn"],["1","Leslie S-3L 3-Chime","Recommended Alt — 1950s CB&Q 3-chime passenger/freight horn"],["2","Nathan M3 3-Chime","Alternate North American 3-chime horn"],["3","Wabco E-2 Single-Chime","Alternate early streamlined passenger horn"]]},
{"cv":"CV164 (SoundCV10)","title":"Bell Selection & Stroke Rate (ESU S0711 · CV31=16, CV32=0)","rows":[["0","Mechanical Bronze Bell — Standard Cadence (Default)","Recommended — authentic 1947 EMD F3 passenger bronze bell"],["1","EMD Steel Bell","Alternate post-1955 freight replacement bell"]]},
{"cv":"CV165 (SoundCV11)","title":"Brake Shoe Squeal & 24RL Air Brake Release Type (CV31=16, CV32=0)","rows":[["0","Cast-Iron Brake Shoes · Westinghouse 24RL Brake Valve (Default)","Recommended — era-exact 1947 EMD F3 24RL brake equipment"],["1","Heavy Passenger Brake Squeal Threshold","Triggers squeal earlier on Zephyr platform stops"]]},
{"cv":"CV166 (SoundCV12)","title":"Air Compressor Type & Governor Cycle (CV31=16, CV32=0)","rows":[["0","EMD Mechanical Shaft-Driven Gardner-Denver WXO Compressor (Default)","Recommended — authentic EMD F3 compressor tied to 16-567BC RPM"],["1","High-Cycle Compressor","Alternate rapid-recovery governor cycle"]]},
{"cv":"CV167 (SoundCV13)","title":"Train Heating (Steam Generator vs. HEP) & Dynamic Brake Mode (CV31=16, CV32=0)","rows":[["1","Vapor-Clarkson Steam Generator Only · NO Dynamic Brakes (Recommended)","Matches documented CB&Q #9960–#9962 hardware (steam boilers installed 1947–1955; NO dynamic brakes)"],["0","Steam Generator + Dynamic Brakes","Not prototypical for CB&Q #9960–#9962"],["2","Modern HEP Mode","Not prototypical for 1947–1965 CB&Q F3A"]]},
{"cv":"CV168 (SoundCV14)","title":"Air Dryer / Spitter Valve & Random Boiler Blowdown Sounds (CV31=16, CV32=0)","rows":[["0","Automatic Steam-Generator Blowdown & Air Spitter (Default)","Recommended for 1947–1955 Zephyr passenger era"],["2","Disabled (Post-1955 Freight Conversion)","Use if modeling post-1955 freight era after steam boilers were removed"]]},
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to measure motor back-EMF and auto-populate CV51–CV56"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with #9960B)","rows":[["CV21 = 0","Disable F1–F8 on trailing units","Prevents trailing A/B units from blowing horn or ringing bell in A-B-A consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing units","Keeps directional headlights lit only on lead #9960C"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Lower slightly if desired (SS15 is 24.7/23.5 mph at default)"],
["3","Acceleration momentum","16","ESU uses 0.25 s per unit (16 = 4.0 s smooth Zephyr start)"],
["4","Deceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s smooth platform stop)"],
["5","Maximum speed (Vhigh)","150","Lower from 255 (153.0/140.0 mph) to cap SS126 around ~80 scale mph"],
["6","Midpoint speed (Vmid)","70","Linear midpoint speed curve"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to sound project defaults"],
["17 / 18","Extended address","230 / 232","Encodes long 4-digit address 9960"],
["19","Consist address","0","Set 1–127 when consisted with #9960B F3B (Index 73)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 9960); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 153.0 fwd / 140.0 rev"],
["163 / 164","SoundCV9 / SoundCV10","0 / 0","Selects Leslie A-200 / S-3L horn and bronze bell"],
["167 / 168","SoundCV13 / SoundCV14","1 / 0","CV167=1 sets Steam Generator Only (NO dynamic brakes) for CB&Q #9960C"]
],
"volume": [
["259","Prime mover (EMD 16-567BC)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable airhorn","140 (0–128; CV31=16, CV32=1)"],
["283","Mechanical bronze bell","100 (0–128; CV31=16, CV32=1)"],
["299","Steam generator / Aux (No dyn brake)","90 (0–128; CV31=16, CV32=1)"],
["307","Radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Independent brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["Lower Nose Headlight","F0 (Fwd · Aux0f)","Directional warm-white nose headlight on Kato Widebody board; dims via F12"],
["Upper Mars Light","F5 (AUX1)","Oscillating nose Mars warning beam if wired to AUX1 on ESU 58941"]
],
"bench": [
["1. Readback & sound project check","Verify long address 9960 (CV17=230, CV18=232, CV29=34) and Manufacturer ID 151 (CV8); confirm ESU S0711 (EMD 16-567BC) is loaded."],
["2. Top-speed trim & #9960B match","Lower CV5 (~150) so SS126 drops from 153.0/140.0 mph to ~80 scale mph and matches #9960B (Index 73)."],
["3. Verify NO dynamic brake mapping","Confirm CV167=1 and F4 is mapped to steam generator/aux rather than dynamic brake grid blowers."]
],
"factoryScope": "ESU 58941 LokSound 5 Micro DCC Direct Kato USA Widebody (EMD 16-567BC) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['72'], { addressText: '9960 (Long address · CV17=230, CV18=232, CV29=34)' });
addTrain(73, {
"addr": 9960, "decType": "esu5",
"title": "Chicago, Burlington & Quincy #9960B — EMD F3B silver California Zephyr & grayback booster",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in October 1947 (EMD serial 4430), CB&Q #9960B was the cabless B-unit booster of the Burlington Route's #9960A-B-C three-unit stainless-silver F3 A-B-A set ordered for the inaugural California Zephyr (Chicago–Denver leg). Like its companion A-units, #9960B was built WITHOUT dynamic brakes and carried a Vapor-Clarkson steam-heating boiler inside its Phase II silver carbody.",
"Converted for freight service in 1955 (steam generator removed and regeared from passenger gearing to 62:15 freight gearing) and later repainted grayback while retaining its #9960B passenger road number, #9960B served on CB&Q mainline freights until January 1967 when it was traded back to EMD toward new GP40 locomotives. This Kato N-scale model (#176-080, decorated in Phase II silver paint from an undecorated shell) carries an ESU 59820 LokPilot 5 Micro 8-pin NEM652 non-sound motor/function decoder, with STT anchors measuring 130.2 mph forward and 125.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (EMD serial 4430; built October 1947)"],["Model / class","EMD F3B Phase II (B-B 1,500-hp cabless booster; CB&Q #9960–#9962 California Zephyr group)"],["Lineage & disposition","CB&Q #9960B (Oct 1947 passenger → 1955 freight conversion → Jan 1967 traded toward GP40s)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 16-567BC Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm; non-turbo)"],["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D17 / D27 DC traction motors"],["Gearing & max speed","58:19 / 57:20 (83–95 mph passenger gearing 1947–1955); regeared to 62:15 (65 mph freight) in 1955"]],
"Dimensions & capacity": [["Length / height / width","50 ft 0 in over couplers (cabless B-unit); 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"],["Weight & adhesion","225,000–242,000 lb working order (100% adhesive weight on four powered axles)"],["Fuel & boiler water","1,200 US gal diesel fuel · Vapor-Clarkson steam boiler water tank (1947–1955 passenger era only)"]],
"Performance & braking": [["Continuous speed by gearing","65:12 12 mph; 62:15 15.5 mph (40,000 lbf); 58:19 21 mph; 57:20 22.5 mph; 56:21 24.5 mph"],["Braking & train heat","Westinghouse 24RL air brakes; NO dynamic brakes installed; steam generator 1947–1955 (removed 1955)"]],
"Ownership, numbering & career": [["1947–1955","CB&Q #9960B (Silver Phase II paint) — California Zephyr middle booster (#9960A-B-C)"],["1955–1967","Converted to freight gearing, boiler removed, repainted grayback; traded to EMD Jan 1967 toward GP40s"]]
},
"refs": [["Burlington Route Historical Society — F3 Diesel Roster (#9960B serial 4430 & 1967 GP40 trade)","burlingtonroute.org"],["Streamliner Schedules — June 1950 California Zephyr Timetable (Chicago–Denver)","streamlinerschedules.com"],["EMD F3 Operating Manual (OM-1) — Gearing & Continuous Speed Reference","chartertoconductor.com"]],
"decoderRefs": [["ESU 59820 LokPilot 5 Micro DCC 8-Pin NEM652 Product Page","esu.eu"],["ESU LokPilot 5 Family Instruction Manual","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #176-080 (Phase II Silver Paint Window; ex-Undecorated)"],["Model","EMD F3B (#9960B · CB&Q Silver California Zephyr Booster)"],["Decoder","ESU #59820 LokPilot 5 Micro DCC 8-Pin NEM652 (Motor & Function Only — Non-Sound)"],["DCC Address","9960 (Consisted / Paired with Lead #9960C; CV17=230, CV18=232, CV29=34/38)"]],
"speeds": [["Design maximum","83–95 mph passenger gearing (1947–1955) / 65 mph at 62:15 freight gearing (1955–1967)."],["Schedule comparator","June 1950 California Zephyr Chicago–Denver: 58.0 mph scheduled average incl. stops."],["Recommended model top","80 scale mph passenger ceiling / 60 scale mph freight ceiling (speed-matched to #9960C)."],["Mainline cruise","60–75 scale mph California Zephyr passenger / 40–55 scale mph freight."],["STT measured SS126","130.2 mph forward / 125.0 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~80 mph)."]],
"service": [["1947–1955 (Passenger)","Middle booster in #9960A-B-C silver A-B-A set on the California Zephyr"],["1955–1967 (Freight)","Regeared freight booster on CB&Q mainline manifests until Jan 1967 trade-in"],["Layout role","Non-sound motorized F3B booster paired behind #9960C F3A (Index 72)"]],
"eraRuns": [
{ "role": "1949–1955 · Silver California Zephyr Booster (#9960A-B-C Set)", "identity": "CB&Q #9960B Phase II silver F3B booster coupled directly behind lead #9960C F3A on the Chicago–Denver California Zephyr.", "cars": "Budd stainless-steel Vista-Dome chair cars, Vista-Dome buffet-lounge, diner, 10-6 sleepers & Vista-Dome observation.", "prototype": "Supplied 1,500 hp traction plus extra Vapor-Clarkson steam-heating boiler capacity for long 11-car Zephyr consists.", "model": "Speed-match CV5 (~160–170) to #9960C F3A (Index 72) around 80 scale mph so the A-B pair runs smoothly without bucking.", "evidence": ["burlingtonroute.org"] },
{ "role": "1955–1967 · Post-Conversion CB&Q Mainline Freight Booster", "identity": "Regeared freight F3B booster running in multi-unit F3/F7 freight lashups across the Burlington system.", "cars": "CB&Q 40ft & 50ft boxcars, BREX/WFEX reefers, covered grain hoppers, open-top hoppers & CB&Q steel waycar.", "prototype": "Operated in 3- and 4-unit freight sets until traded to EMD in January 1967 toward GP40s.", "model": "Run coupled behind #9960C F3A on mainline freight consists at 40–55 scale mph.", "evidence": ["burlingtonroute.org"] }
],
"ops": [
["Non-sound LokPilot 5 booster setup","ESU 59820 is a motor/function-only LokPilot 5 Micro (no sound)—do NOT write LokSound sound-project CVs (such as CV63 or CV163–168)."],
["BEMF speed-matching to lead #9960C","Run ESU's automatic BEMF calibration (CV54=0 then press F1) on both #9960C and #9960B, then trim CV5 (~160–170) so SS126 matches ~80 scale mph."],
["Momentum matching for smooth MU coupling","Set CV3 and CV4 identical to lead #9960C (CV3=16, CV4=14) so booster accelerates and decelerates in lockstep."],
["Cabless B-unit directional orientation","Verify forward motor polarity matches lead #9960C when coupled; invert CV29 bit 0 only if #9960B runs backwards relative to #9960C."]
],
"equipment": [
["Prime mover","EMD 16-567BC Roots-blown V16 (1,500 hp prototype; model is silent LokPilot 5 DCC booster without speaker)."],
["Train heating & braking","Prototype carried Vapor-Clarkson steam generator (removed 1955) and Westinghouse 24RL air brakes (no dynamic brakes)."],
["Control","ESU #59820 LokPilot 5 Micro DCC 8-pin NEM652 motor & function decoder (Manufacturer ID 151)."]
],
"rec": [
["Address / Consist","CV17=230 / CV18=232 (or CV19)","9960 · Paired with #9960C (or CV19 consist)","Matches #9960C address or uses CV19 advanced consist"],
["Top speed match","CV5 = 165","Trim SS126 from 130.2/125.0 mph down to ~80 scale mph","Speed-matches #9960B directly to lead #9960C (Index 72)"],
["Momentum match","CV3=16 / CV4=14","Match #9960C acceleration & braking rates","Prevents coupler slack surging during MU starts and stops"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate LokPilot 5 PID motor parameters","Ensures silky-smooth low-speed MU tracking with #9960C"]
],
"forms": [
{"label":"1949–55 CB&Q California Zephyr — Silver A-B-A F3 Set (#9960C + #9960B)","direction":"left","units":[["#9960C","Lead F3A · Silver","lead",72],["#9960B","F3B Booster · Silver","box",73],["F3A","Trailing F3A · Silver","lead",null],["Baggage","Budd Stainless","box",null],["Dome Coach","Vista-Dome Chair","dome",null],["Diner","Budd Stainless","box",null],["Sleeper","Budd 10-6","box",null],["Observation","Vista-Dome Tail","observation",null]],"groups":[[3,"4,500 hp silver F3 A-B-A power"],[5,"Budd stainless-steel California Zephyr consist"]],"note":"Motorized #9960B booster couples directly behind #9960C F3A (Index 72)."},
{"label":"1955–67 Post-Conversion CB&Q Freight Lashup — #9960C + #9960B","direction":"left","units":[["#9960C","Lead F3A · CB&Q","lead",72],["#9960B","F3B Booster","box",73],["Boxcar","Burlington Route","box",null],["Covered Hopper","CB&Q Grain","hopper",null],["Waycar","CB&Q Steel Caboose","caboose",null]],"groups":[[2,"3,000 hp F3A + F3B freight power"],[3,"Mainline freight consist"]],"note":"Represents post-1955 freight service prior to Jan 1967 GP40 trade-in."}
],
"design": "83–95 mph pass / 65 frt", "top": "80 mph (matched to #9960C)", "cruise": "60–75 mph Zephyr",
"anchors": [[15,19.3,19.9],[32,46.1,47.9],[63,111.7,112.3],[94,129,124.2],[126,130.2,125]],
"anchorNote": "STT snapshot, December 1, 2026. SS126 measures 130.2 / 125.0 mph; trim CV5 (~165) to match #9960C around 80 scale mph.",
"calibrationNote": "Run CV54=0 + F1 BEMF calibration and lower CV5 (~165) so #9960B speed-matches #9960C (Index 72) across all steps.",
"photoCaption": "Kato N #176-080 — CB&Q EMD F3B #9960B (Phase II Silver Booster)",
"decoderNote": "ESU #59820 LokPilot 5 Micro DCC 8-Pin NEM652 (Manufacturer ID 151) · Motor & function decoder only (non-sound).",
"saved": [["F0","Light"],["F3","Switching"]],
"fnFactory": ["AUX0f / AUX0r (No lamps in B-unit)","AUX1","AUX2","Switching Mode (Half Speed)","Momentum Off"],
"functionNotes": {"F3":"Switching mode (50% speed reduction) if mapped in LokPilot 5.","F4":"Momentum bypass if mapped."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokPilot 5 Automatic BEMF Motor Calibration (Critical for A-B Consist)","rows":[["Step 1","Place uncoupled #9960B on ~4 ft straight level track","Ensure clear track ahead before running auto-tune"],["Step 2","Program CV54 = 0 on main (POM)","Sets LokPilot 5 into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Booster surges forward ~1 second to calibrate motor PID values (CV51–CV56) for smooth MU tracking with #9960C"]]},
{"cv":"CV29","title":"Address Mode, Direction & Analog Conversion (LokPilot 5 Micro)","rows":[["34","Long Address 9960 · Normal Direction · Analog Off (Recommended)","Runs on shared address 9960 with #9960C without DC runaway"],["35","Long Address 9960 · Reversed Motor Direction · Analog Off","Use ONLY if #9960B chassis runs backwards relative to #9960C"]]},
{"cv":"CV3 / CV4 / CV5","title":"MU Speed & Momentum Matching to Lead #9960C","rows":[["CV5 = 165","Match 80 mph Top Speed with #9960C","Prevents booster from pushing or dragging lead F3A at cruising speed"],["CV3=16 / CV4=14","Match #9960C Acceleration & Braking","Ensures identical throttle ramp during starts and station stops"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Lower slightly if needed to match #9960C crawl at SS1"],
["3","Acceleration momentum","16","Match #9960C (16 = 4.0 s ramp)"],
["4","Deceleration momentum","14","Match #9960C (14 = 3.5 s stop)"],
["5","Maximum speed (Vhigh)","165","Lower from 255 (130.2/125.0 mph) to match #9960C around ~80 scale mph"],
["6","Midpoint speed (Vmid)","75","Linear midpoint speed curve"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional factory reset"],
["17 / 18","Extended address","230 / 232","Encodes long 4-digit address 9960"],
["19","Consist address","0","Optional NMRA consist address (1–127) if not sharing address 9960"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 9960); set 35 only to reverse motor polarity"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 130.2 fwd / 125.0 rev"]
],
"volume": [
["Audio capability","None","Non-sound LokPilot 5 Micro motor/function decoder","Do not apply LokSound sound-slot CVs to ESU 59820"]
],
"lights": [
["Cabless F3B Booster","None","No headlight lamps installed on prototype or Kato F3B booster shell"]
],
"bench": [
["1. Readback & direction check","Verify address 9960 (CV17=230, CV18=232, CV29=34) and confirm #9960B moves in the exact same direction as #9960C."],
["2. BEMF & speed-match calibration","Run CV54=0 + F1 uncoupled, then trim CV5 (~165) until #9960B matches #9960C (~80 scale mph at SS126)."],
["3. Coupled A-B trial run","Couple #9960C + #9960B and verify smooth, slack-free starts and stops across SS15–SS94."]
],
"factoryScope": "ESU 59820 LokPilot 5 Micro DCC 8-Pin NEM652 (Non-Sound) reference",
"volumeScope": "Non-sound motor & function decoder"
});
Object.assign(window.b2Profile['73'], { addressText: '9960 (Paired with #9960C · CV17=230, CV18=232, CV29=34)' });
addTrain(74, {
"addr": 9960, "decType": "paragon4",
"title": "Chicago, Burlington & Quincy #9960C — EMD F3A Broadway Limited Paragon4 California Zephyr cab unit",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in October 1947 (EMD serial 4425), prototype CB&Q #9960C was the lead A-unit of the Burlington Route's #9960A-B-C three-unit stainless-silver F3 A-B-A set purchased specifically for the Chicago–Denver segment of the inaugural California Zephyr (averaging 58.0 mph including stops across 1,034 miles in 17 h 50 min per June 1950 timetables). Built without dynamic brakes and equipped with Vapor-Clarkson steam generators, #9960C was converted to freight service in 1955 (boilers removed, regeared to 62:15, and later repainted grayback) before being sold for scrap to PECO in November 1965.",
"This Broadway Limited Imports N-scale model (#6840) represents #9960C with factory BLI Paragon4 Diesel sound and DC/DCC operation, with STT speed anchors measuring 120.0 mph forward and 129.0 mph reverse at SS126—distinct from your Kato #176-1301 ESU-equipped #9960C (Index 72)."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (EMD serial 4425; built October 1947)"],["Model / class","EMD F3A Phase II (B-B 1,500-hp streamlined cab unit; CB&Q #9960–#9962 California Zephyr group)"],["Lineage & disposition","CB&Q #9960C (Oct 1947 passenger → 1955 freight conversion → Nov 1965 sold for scrap to PECO)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 16-567BC Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm; non-turbo)"],["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D17 / D27 DC traction motors"],["Gearing & max speed","58:19 / 57:20 (83–95 mph as-built passenger gearing); regeared to 62:15 (65 mph freight) in 1955"]],
"Dimensions & capacity": [["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"],["Weight & adhesion","230,000–248,000 lb working order (100% adhesive weight on four powered axles)"],["Fuel & boiler water","1,200 US gal diesel fuel · Vapor-Clarkson steam boiler water tank (1947–1955 passenger era only)"]],
"Performance & braking": [["Continuous speed by gearing","65:12 12 mph; 62:15 15.5 mph (40,000 lbf); 58:19 21 mph; 57:20 22.5 mph; 56:21 24.5 mph"],["Braking & train heat","Westinghouse 24RL air brakes; NO dynamic brakes installed; steam generator 1947–1955 (removed 1955)"]],
"Ownership, numbering & career": [["1947–1955","CB&Q #9960C (Silver paint) — California Zephyr A-B-A power (#9960A-B-C) Chicago–Denver"],["1955–1965","Converted to freight gearing, steam boiler removed, repainted grayback; sold to PECO Nov 1965"]]
},
"refs": [["Burlington Route Historical Society — F3 Diesel Roster (#9960C serial 4425 & 1955 conversion)","burlingtonroute.org"],["Streamliner Schedules — June 1950 California Zephyr Timetable (Chicago–Denver)","streamlinerschedules.com"],["EMD F3 Operating Manual (OM-1) — Gearing & Continuous Speed Reference","chartertoconductor.com"]],
"decoderRefs": [["Broadway Limited Imports — Paragon4 Diesel Technical Reference Manual","broadway-limited2.com"],["Broadway Limited Imports — FAQ & Function Reference","broadway-limited.com"]],
"owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #6840"],["Model","EMD F3A (#9960C · CB&Q Silver California Zephyr — BLI Paragon4 Edition)"],["Decoder","BLI Paragon4 Diesel · Factory EMD 16-567BC Non-Turbo Sound & DC/DCC"],["DCC Address","9960 (Long Address · CV17=230, CV18=232, CV29=34/38)"]],
"speeds": [["Design maximum","83–95 mph passenger gearing (1947–1955) / 65 mph at 62:15 freight gearing (1955–1965)."],["Schedule comparator","June 1950 California Zephyr Chicago–Denver: 58.0 mph scheduled average incl. stops."],["Recommended model top","80 scale mph passenger ceiling / 60 scale mph freight ceiling."],["Mainline cruise","60–75 scale mph California Zephyr passenger / 40–55 scale mph freight."],["Station / yard / coupling","10–20 scale mph platform approach; 5–10 mph yard/turnouts; 2–4 mph coupling."],["STT measured SS126","120.0 mph forward / 129.0 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~80 mph)."]],
"service": [["1947–1955 (Passenger)","A-B-A silver set leading the California Zephyr between Chicago and Denver"],["1955–1965 (Freight)","Regeared freight power on CB&Q mainline manifests"],["Layout role","BLI Paragon4 sound-equipped silver F3A paired with BLI #9961B F3B booster (Index 75)"]],
"eraRuns": [
{ "role": "1949–1955 · Silver California Zephyr Flagship Service (BLI A-B-A Consist)", "identity": "BLI Paragon4 CB&Q #9960C F3A paired with BLI #9961B F3B booster (Index 75) on the Chicago–Denver California Zephyr.", "cars": "Budd stainless-steel Vista-Dome chair cars, Vista-Dome buffet-lounge, diner, 10-6 sleepers & Vista-Dome observation.", "prototype": "4,500 hp A-B-A silver F3 sets averaged 58.0 mph incl. stops across Illinois, Iowa, and Nebraska.", "model": "Pair BLI #9960C with BLI #9961B (Index 75), trim CV5 (~185–195) toward 80 scale mph, and cruise at 60–75 mph.", "evidence": ["burlingtonroute.org","streamlinerschedules.com"] },
{ "role": "1955–1965 · Post-Conversion CB&Q Mainline Freight Service", "identity": "Regeared freight F3A (boilers removed, later grayback paint) hauling mainline CB&Q manifest freights.", "cars": "CB&Q 40ft & 50ft boxcars, BREX/WFEX reefers, covered grain hoppers, open-top hoppers & CB&Q steel waycar.", "prototype": "Operated in multi-unit freight sets until November 1965 scrap sale to PECO.", "model": "Run BLI #9960C + BLI #9961B on a mainline freight consist at 40–55 scale mph.", "evidence": ["burlingtonroute.org"] }
],
"ops": [
["NO dynamic brakes on CB&Q #9960–#9962","Burlington Route Historical Society confirms #9960–#9962 lacked dynamic brakes—do NOT trigger F4 dynamic-brake blower sounds as installed prototype equipment."],
["Pairing BLI #9960C with BLI #9961B (Index 75)","Both BLI Paragon4 units share nearly identical low/mid speed curves (SS63 is 47.5 vs 48.2 mph); trim CV5 (~185–195) so SS126 matches ~80 scale mph."],
["Distinct roster ID from Kato #9960C (Index 72)","If running both #9960C models on the same layout, assign a distinct consist or alternate address (e.g., 9960 vs. 9964) to prevent address collisions."],
["Steam-generator era authenticity","Reproduce Vapor-Clarkson steam-generator heating for 1947–1955 Zephyr runs (never modern HEP)."],
["Station, yard & coupling speed control","Approach platforms at 10–20 scale mph, restrict yard turnouts to 5–10 mph, and couple at 2–4 mph."]
],
"equipment": [
["Prime mover","EMD 16-567BC Roots-blown V16 (1,500 hp non-turbo; factory BLI Paragon4 567BC recording)."],
["Horn & bell","Matched CB&Q Leslie A-200 / S-3L passenger air horn (CV224=0) and mechanical bronze bell (CV223=0)."],
["Train heating & lighting","Vapor-Clarkson steam generator (1947–1955 passenger era); directional lower headlight and upper nose Mars light (F7)."]
],
"rec": [
["Address","CV17=230 / CV18=232","9960 · Long address (CV29=34 or 38)","Active 4-digit address (9960; use distinct address if running alongside Kato #72)"],
["Horn / Bell","CV224=0 / CV223=0","Matched CB&Q F3 Horn · Bronze Bell","Retain BLI factory Santa Fe/CB&Q F3 horn & bell defaults"],
["Top speed","CV5 = 190","Trim SS126 from 120.0/129.0 mph down to ~80 scale mph","Matches 80 scale mph passenger ceiling and pairs with BLI #9961B"],
["Momentum","CV3=5 / CV4=5","Smooth Zephyr acceleration & braking","Balanced inertia for passenger and freight consists"]
],
"forms": [
{"label":"1949–55 CB&Q California Zephyr — BLI Paragon4 Silver A-B-A Set","direction":"left","units":[["#9960C","Lead F3A · BLI","lead",74],["#9961B","F3B Booster · BLI","box",75],["F3A","Trailing F3A","lead",null],["Baggage","Budd Stainless","box",null],["Dome Coach","Vista-Dome Chair","dome",null],["Diner","Budd Stainless","box",null],["Sleeper","Budd 10-6","box",null],["Observation","Vista-Dome Tail","observation",null]],"groups":[[3,"4,500 hp BLI Paragon4 F3 power"],[5,"Budd stainless-steel California Zephyr consist"]],"note":"Pairs your BLI #9960C (Index 74) directly with BLI #9961B F3B (Index 75)."},
{"label":"1955–65 Post-Conversion CB&Q Freight Lashup — BLI #9960C + #9961B","direction":"left","units":[["#9960C","Lead F3A · BLI","lead",74],["#9961B","F3B Booster · BLI","box",75],["Boxcar","Burlington Route","box",null],["Covered Hopper","CB&Q Grain","hopper",null],["Waycar","CB&Q Steel Caboose","caboose",null]],"groups":[[2,"3,000 hp BLI F3A + F3B power"],[3,"Mainline freight consist"]],"note":"Represents post-1955 freight service."}
],
"design": "83–95 mph pass / 65 frt", "top": "80 mph pass / 60 frt", "cruise": "60–75 mph Zephyr",
"anchors": [[15,18.5,19.3],[32,29.2,30.6],[63,47.5,49.3],[94,98,103.1],[126,120,129]],
"anchorNote": "STT snapshot, December 1, 2026. SS63 (47.5 / 49.3 mph) and SS94 (98.0 / 103.1 mph) bracket cruising speed; trim CV5 (~190) to cap SS126 near 80 mph.",
"calibrationNote": "Lower CV5 (~185–195) so SS126 scales down from 120.0/129.0 mph to ~80 scale mph and speed-matches BLI #9961B (Index 75).",
"photoCaption": "Broadway Limited Imports N #6840 — CB&Q EMD F3A #9960C (Silver)",
"decoderNote": "BLI Paragon4 Diesel · Factory EMD 16-567BC Sound & DC/DCC (Manufacturer ID 38). Factory default address is 3 unless already programmed.",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Aux / Fan"],["F5","RPM Up"],["F6","RPM Down"],["F7","Mars Light"],["F8","Mute"],["F9","Startup"],["F10","Fan"],["F11","Air Rel"],["F12","Brake"]],
"fnFactory": ["Lower Headlight","Bell","Horn","Coupler","Aux / Grid Blower (Omit Dyn Brake on CB&Q)","Manual RPM Up","Manual RPM Down","Upper Mars Light","Mute / Master Volume","EMD 16-567BC Startup / Shutdown","Cooling Fan","Air Release","Brake Set / Release","Grade Crossing Horn","Sanding Valve","Cab Chatter","Short Horn","Long Horn","Compressor"],
"functionNotes": {"F0":"Lower nose headlight (directional).","F4":"Omit dynamic-brake blower use on CB&Q #9960–#9962 (not prototype-equipped).","F5":"Manual prime mover notch up.","F6":"Manual prime mover notch down.","F7":"Upper nose oscillating Mars warning light.","F8":"Mute / volume step.","F9":"EMD 16-567BC startup/shutdown sequence.","F12":"Independent brake set/release."},
"choice": [
{"cv":"CV224","title":"Whistle / Air Horn Selection (BLI Paragon4 EMD F3)","rows":[["0","Factory Matched CB&Q F3 Horn (Default)","Recommended — matched Leslie A-200 / S-3L Zephyr horn"],["1","Alternate Horn #1","Alternate BLI EMD diesel horn option (verify on bench)"],["2","Alternate Horn #2","Alternate BLI EMD diesel horn option (verify on bench)"]]},
{"cv":"CV223","title":"Bell Selection & Cadence (BLI Paragon4 EMD F3)","rows":[["0","Mechanical Bronze Bell #1 (Default)","Recommended — authentic 1947 EMD F3 passenger bronze bell"],["1","Mechanical Bell #2","Alternate bell stroke rate"]]},
{"cv":"CV190 / CV191","title":"Upper Mars Light & Lighting Effect Configuration","rows":[["Default","F7 Oscillating Mars Warning Beam","Recommended — upper nose warning beam for California Zephyr service"],["Adjust","CV190 / CV191","Configure oscillation rate and brightness per BLI Paragon4 lighting table"]]},
{"cv":"CV19 / CV21 / CV22 / CV230","title":"Advanced Consist & BLI Easy Consist (With BLI #9961B)","rows":[["CV19 = 1–127","Assign shared DCC consist address","Pairs BLI #9960C cleanly with BLI #9961B F3B booster (Index 75)"],["CV21 / CV22 = 0","Disable horn/bell/headlight on trailing #9961B","Keeps horn, bell, and nose lights active only on lead #9960C"],["CV230 = 0","BLI Easy Consist Mode (0 = Standard DCC)","Use standard NMRA CV19 consisting"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","V Start","2","Smooth slow crawl at SS1"],
["3","Acceleration Rate","5","Smooth Zephyr start momentum"],
["4","Deceleration Rate","5","Smooth platform stopping momentum"],
["5","V High","190","Trim from 255 (120.0/129.0 mph) toward ~80 scale mph ceiling"],
["6","V Mid","95","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["17 / 18","Extended address","230 / 232","Encodes long 4-digit address 9960"],
["19","Consist address","0","Set 1–127 when consisted with BLI #9961B (Index 75)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 9960); Analog disabled"],
["133","Master Volume","128","Range 0–255; global Paragon4 sound output level"],
["134","Horn Volume","128","Range 0–255; horn balance"],
["135","Bell Volume","128","Range 0–255; mechanical bronze bell balance"],
["136","Prime Mover Volume","128","Range 0–255; EMD 16-567BC diesel exhaust level"],
["180","Bell Ring Interval","200","Adjusts mechanical bell clapper cadence"],
["185","DCC Brake Control","10","Brake squeal activation threshold"],
["203","Load Sensitivity","63","Adjusts prime-mover exhaust load response on grades"],
["223","Bell Selection","0","Selects mechanical bronze bell variant"],
["224","Horn Selection","0","Selects matched CB&Q F3 horn variant"],
["227","Startup Signal","2","2 = manual horn/bell signals on startup"],
["230","Easy Consist","0","0 = standard NMRA CV19 consisting"]
],
"volume": [
["Master volume","CV133","0–255 (128 default)","Global Paragon4 sound output level"],
["Horn volume","CV134","0–255 (128 default)","CB&Q F3 horn level"],
["Bell volume","CV135","0–255 (128 default)","Mechanical bronze bell level"],
["Prime mover","CV136","0–255 (128 default)","EMD 16-567BC Roots-blown V16 chug"],
["Air compressor","CV138","0–255 (128 default)","Mechanical air compressor volume"],
["Radiator fan","CV149","0–255 (128 default)","Roof cooling fan airflow volume"],
["Brake squeal","CV151","0–255 (128 default)","Brake shoe squeal volume"]
],
"lights": [
["Lower Nose Headlight","F0 (Fwd)","Directional warm-white lower nose headlight"],
["Upper Mars Light","F7","Oscillating nose Mars warning beam for California Zephyr runs"]
],
"bench": [
["1. Readback & address check","Verify long address 9960 (or distinct address if running with Kato #72) and Manufacturer ID 38 (CV8)."],
["2. Top-speed trim & #9961B match","Lower CV5 (~185–195) so SS126 caps around ~80 scale mph and matches BLI #9961B (Index 75)."],
["3. Sound & Mars light check","Test F9 EMD 16-567BC startup, F7 upper oscillating Mars light, F2 horn, and F1 bronze bell (omit F4 dynamic brake)."]
],
"factoryScope": "BLI Paragon4 Diesel (EMD F3A) reference",
"volumeScope": "BLI Paragon4 individual channel CVs (CV133–CV151)"
});
Object.assign(window.b2Profile['74'], { addressText: '9960 (Long address · CV17=230, CV18=232, CV29=34)' });
addTrain(75, {
"addr": 9961, "decType": "paragon4",
"title": "Chicago, Burlington & Quincy #9961B — EMD F3B BLI Paragon4 booster (repainted from UP #1408C)",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in October 1947 (EMD serial 4431), prototype CB&Q #9961B was the cabless B-unit booster of the Burlington Route's second three-unit stainless-silver F3 A-B-A set (#9961A-B-C) purchased for the Chicago–Denver segment of the California Zephyr. Built without dynamic brakes and fitted with a Vapor-Clarkson steam-heating boiler, prototype #9961B was converted to freight service in 1955 (boilers removed, regeared to 62:15, and later repainted grayback) before being traded to EMD in October 1963 toward GP35 locomotives.",
"Model provenance note: This Broadway Limited Imports N-scale model (#6852, equipped with factory BLI Paragon4 Diesel sound) was originally factory-decorated as Union Pacific #1408C and custom-repainted into CB&Q silver as #9961B. STT anchors measure 113.4 mph forward and 112.6 mph reverse at SS126—closely matched to your BLI #9960C F3A (Index 74)."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (EMD serial 4431; built October 1947)"],["Model / class","EMD F3B Phase II (B-B 1,500-hp cabless booster; CB&Q #9960–#9962 California Zephyr group)"],["Lineage & disposition","CB&Q #9961B (Oct 1947 passenger → 1955 freight conversion → Oct 1963 traded toward GP35s)"],["Model provenance","BLI #6852 originally Union Pacific #1408C, custom-repainted into CB&Q #9961B silver"],["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"]],
"Engine & electrical": [["Prime mover","EMD 16-567BC Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm; non-turbo)"],["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D17 / D27 DC traction motors"],["Gearing & max speed","58:19 / 57:20 (83–95 mph passenger gearing 1947–1955); regeared to 62:15 (65 mph freight) in 1955"]],
"Dimensions & capacity": [["Length / height / width","50 ft 0 in over couplers (cabless B-unit); 15 ft 0 in height; 10 ft 8 in width"],["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"],["Weight & adhesion","225,000–242,000 lb working order (100% adhesive weight on four powered axles)"],["Fuel & boiler water","1,200 US gal diesel fuel · Vapor-Clarkson steam boiler water tank (1947–1955 passenger era only)"]],
"Performance & braking": [["Continuous speed by gearing","65:12 12 mph; 62:15 15.5 mph (40,000 lbf); 58:19 21 mph; 57:20 22.5 mph; 56:21 24.5 mph"],["Braking & train heat","Westinghouse 24RL air brakes; NO dynamic brakes installed; steam generator 1947–1955 (removed 1955)"]],
"Ownership, numbering & career": [["1947–1955","CB&Q #9961B (Silver paint) — California Zephyr middle booster (#9961A-B-C)"],["1955–1963","Converted to freight gearing, boiler removed, repainted grayback; traded to EMD Oct 1963 toward GP35s"]]
},
"refs": [["Burlington Route Historical Society — F3 Diesel Roster (#9961B serial 4431 & 1963 GP35 trade)","burlingtonroute.org"],["Streamliner Schedules — June 1950 California Zephyr Timetable (Chicago–Denver)","streamlinerschedules.com"],["EMD F3 Operating Manual (OM-1) — Gearing & Continuous Speed Reference","chartertoconductor.com"]],
"decoderRefs": [["Broadway Limited Imports — Paragon4 Diesel Technical Reference Manual","broadway-limited2.com"],["Broadway Limited Imports — FAQ & Function Reference","broadway-limited.com"]],
"owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #6852 (Repainted from UP #1408C)"],["Model","EMD F3B (#9961B · CB&Q Silver California Zephyr Booster — BLI Paragon4)"],["Decoder","BLI Paragon4 Diesel · Factory EMD 16-567BC Non-Turbo Sound & DC/DCC"],["DCC Address","9961 (Long Address · CV17=230, CV18=233, CV29=34/38)"]],
"speeds": [["Design maximum","83–95 mph passenger gearing (1947–1955) / 65 mph at 62:15 freight gearing (1955–1963)."],["Schedule comparator","June 1950 California Zephyr Chicago–Denver: 58.0 mph scheduled average incl. stops."],["Recommended model top","80 scale mph passenger ceiling / 60 scale mph freight ceiling (speed-matched to BLI #9960C)."],["Mainline cruise","60–75 scale mph California Zephyr passenger / 40–55 scale mph freight."],["STT measured SS126","113.4 mph forward / 112.6 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~80 mph)."]],
"service": [["1947–1955 (Passenger)","Middle booster in #9961A-B-C silver A-B-A set on the California Zephyr"],["1955–1963 (Freight)","Regeared freight booster on CB&Q mainline manifests until Oct 1963 GP35 trade-in"],["Layout role","BLI Paragon4 sound-equipped F3B booster paired behind BLI #9960C F3A (Index 74)"]],
"eraRuns": [
{ "role": "1949–1955 · Silver California Zephyr Booster (BLI A-B-A Consist)", "identity": "BLI Paragon4 CB&Q #9961B F3B booster coupled directly behind BLI #9960C F3A (Index 74) on the Chicago–Denver California Zephyr.", "cars": "Budd stainless-steel Vista-Dome chair cars, Vista-Dome buffet-lounge, diner, 10-6 sleepers & Vista-Dome observation.", "prototype": "Supplied 1,500 hp traction plus extra Vapor-Clarkson steam-heating boiler capacity for 11-car Zephyr consists.", "model": "Consist BLI #9961B with BLI #9960C via CV19, disable trailing horn/bell via CV21=0, and cruise at 60–75 scale mph.", "evidence": ["burlingtonroute.org"] },
{ "role": "1955–1963 · Post-Conversion CB&Q Mainline Freight Booster", "identity": "Regeared freight F3B booster running in multi-unit F3/F7 freight lashups across the Burlington system.", "cars": "CB&Q 40ft & 50ft boxcars, BREX/WFEX reefers, covered grain hoppers, open-top hoppers & CB&Q steel waycar.", "prototype": "Operated in multi-unit freight sets until October 1963 trade-in toward GP35s.", "model": "Run coupled behind BLI #9960C F3A on mainline freight consists at 40–55 scale mph.", "evidence": ["burlingtonroute.org"] }
],
"ops": [
["Sound-equipped B-unit consist discipline","Because BLI #9961B carries full Paragon4 sound, set CV21=0 when consisted with lead BLI #9960C so only the lead A-unit blows the horn and rings the bell while both units rumble in prime-mover harmony."],
["NO dynamic brakes on CB&Q #9960–#9962","Prototype CB&Q #9961B lacked dynamic brakes—do NOT trigger F4 dynamic-brake blower sounds."],
["Speed matching to BLI #9960C (Index 74)","STT anchors are virtually identical across SS15–SS63 (48.2 vs 47.5 mph); lower CV5 (~195) so SS126 caps near 80 scale mph."],
["Cabless B-unit orientation check","Verify forward direction matches lead #9960C when coupled; invert CV29 bit 0 only if running backwards relative to lead unit."]
],
"equipment": [
["Prime mover","EMD 16-567BC Roots-blown V16 (1,500 hp non-turbo; factory BLI Paragon4 567BC recording)."],
["Train heating & braking","Prototype carried Vapor-Clarkson steam generator (removed 1955) and Westinghouse 24RL air brakes (no dynamic brakes)."],
["Control","BLI Paragon4 Diesel sound & DC/DCC decoder (Manufacturer ID 38)."]
],
"rec": [
["Address","CV17=230 / CV18=233","9961 · Long address (CV29=34 or 38)","Active 4-digit address (9961; use CV19 when consisted with #9960C)"],
["Consist sound mask","CV21 = 0 / CV22 = 0","Mute horn, bell & lights on B-unit in consist","Keeps prime-mover chug active on #9961B while lead A-unit controls horn/bell"],
["Top speed","CV5 = 195","Trim SS126 from 113.4/112.6 mph down to ~80 scale mph","Matches BLI #9960C (Index 74) across the full speed curve"],
["Momentum","CV3=5 / CV4=5","Match #9960C acceleration & braking","Prevents coupler slack surging in A-B-A consist"]
],
"forms": [
{"label":"1949–55 CB&Q California Zephyr — BLI Paragon4 Silver A-B-A Set","direction":"left","units":[["#9960C","Lead F3A · BLI","lead",74],["#9961B","F3B Booster · BLI","box",75],["F3A","Trailing F3A","lead",null],["Baggage","Budd Stainless","box",null],["Dome Coach","Vista-Dome Chair","dome",null],["Diner","Budd Stainless","box",null],["Sleeper","Budd 10-6","box",null],["Observation","Vista-Dome Tail","observation",null]],"groups":[[3,"4,500 hp BLI Paragon4 F3 power"],[5,"Budd stainless-steel California Zephyr consist"]],"note":"Twin Paragon4 567BC prime movers in #9960C + #9961B create an authentic multi-unit EMD roar."},
{"label":"1955–63 Post-Conversion CB&Q Freight Lashup — BLI #9960C + #9961B","direction":"left","units":[["#9960C","Lead F3A · BLI","lead",74],["#9961B","F3B Booster · BLI","box",75],["Boxcar","Burlington Route","box",null],["Covered Hopper","CB&Q Grain","hopper",null],["Waycar","CB&Q Steel Caboose","caboose",null]],"groups":[[2,"3,000 hp BLI F3A + F3B power"],[3,"Mainline freight consist"]],"note":"Represents post-1955 freight service prior to Oct 1963 GP35 trade-in."}
],
"design": "83–95 mph pass / 65 frt", "top": "80 mph (matched to #9960C)", "cruise": "60–75 mph Zephyr",
"anchors": [[15,18.8,18.8],[32,29.8,29.7],[63,48.2,48.2],[94,88.5,88.9],[126,113.4,112.6]],
"anchorNote": "STT snapshot, December 1, 2026. Balanced forward/reverse curve (113.4 / 112.6 mph at SS126); trim CV5 (~195) to match BLI #9960C around 80 scale mph.",
"calibrationNote": "Lower CV5 (~195) so SS126 caps around ~80 scale mph and pairs seamlessly with BLI #9960C (Index 74).",
"photoCaption": "Broadway Limited Imports N #6852 — CB&Q EMD F3B #9961B (Repainted from UP #1408C)",
"decoderNote": "BLI Paragon4 Diesel · Factory EMD 16-567BC Sound & DC/DCC (Manufacturer ID 38). Factory default address is 3 unless already programmed.",
"saved": [["F0","Aux"],["F1","Bell (Mask)"],["F2","Horn (Mask)"],["F3","Coupler"],["F4","Aux / Fan"],["F5","RPM Up"],["F6","RPM Down"],["F7","Aux"],["F8","Mute"],["F9","Startup"],["F10","Fan"],["F11","Air Rel"],["F12","Brake"]],
"fnFactory": ["Aux / Headlight Output (No nose lamp on B-unit)","Bell (Disable in consist via CV21=0)","Horn (Disable in consist via CV21=0)","Coupler","Aux / Grid Blower (Omit Dyn Brake on CB&Q)","Manual RPM Up","Manual RPM Down","Aux Output","Mute / Master Volume","EMD 16-567BC Startup / Shutdown","Cooling Fan","Air Release","Brake Set / Release","Grade Crossing Horn","Sanding Valve","Cab Chatter","Short Horn","Long Horn","Compressor"],
"functionNotes": {"F1":"Set CV21=0 so trailing #9961B does not ring bell when consisted with #9960C.","F2":"Set CV21=0 so trailing #9961B does not blow horn when consisted with #9960C.","F4":"Omit dynamic-brake blower use on CB&Q #9960–#9962.","F8":"Mute / volume step.","F9":"EMD 16-567BC prime mover startup/shutdown sequence."},
"choice": [
{"cv":"CV19 / CV21 / CV22","title":"B-Unit Consist Sound & Function Masking (Critical for #9961B)","rows":[["CV19 = 1–127","Assign shared DCC consist address","Pairs BLI #9961B cleanly behind BLI #9960C F3A (Index 74)"],["CV21 = 0","Mute F1 Bell & F2 Horn on B-Unit (Recommended)","Prevents cabless B-unit from sounding horn/bell while keeping 16-567BC prime mover active"],["CV22 = 0","Disable F0/F9–F12 lighting functions on B-Unit","Cabless F3B booster has no prototype headlights"]]},
{"cv":"CV29","title":"Address Mode, Orientation & Analog Conversion","rows":[["34","Long Address 9961 · Normal Direction · Analog Off (Recommended)","Standard orientation with 4-digit address 9961"],["35","Long Address 9961 · Reversed Motor Direction · Analog Off","Use ONLY if #9961B chassis runs backwards relative to lead #9960C"]]},
{"cv":"CV136 / CV133","title":"Booster Prime Mover Harmony Balance","rows":[["CV136 = 115–128","Balance Second 16-567BC Exhaust","Creates rich dual-locomotive EMD 567 harmonic beat behind #9960C"],["CV133 = 110–128","Master Volume Trim","Prevents combined A+B sound volume from overpowering the room"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","V Start","2","Smooth slow crawl at SS1"],
["3","Acceleration Rate","5","Match #9960C acceleration rate"],
["4","Deceleration Rate","5","Match #9960C deceleration rate"],
["5","V High","195","Trim from 255 (113.4/112.6 mph) toward ~80 scale mph ceiling"],
["6","V Mid","95","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["17 / 18","Extended address","230 / 233","Encodes long 4-digit address 9961"],
["19","Consist address","0","Set 1–127 when consisted with BLI #9960C (Index 74)"],
["21 / 22","Consist function active","0 / 0","Set 0 so horn, bell, and lights respond only on lead #9960C"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 9961); set 35 only to reverse direction"],
["133","Master Volume","120","Range 0–255; slightly lower on B-unit to balance A+B volume"],
["134","Horn Volume","0","Optionally lower or mute via CV21=0 in consist"],
["135","Bell Volume","0","Optionally lower or mute via CV21=0 in consist"],
["136","Prime Mover Volume","128","Range 0–255; EMD 16-567BC diesel exhaust level"],
["203","Load Sensitivity","63","Adjusts prime-mover exhaust load response on grades"],
["227","Startup Signal","0","0 = silent startup on cabless B-unit (no horn/bell on startup)"],
["230","Easy Consist","0","0 = standard NMRA CV19 consisting"]
],
"volume": [
["Master volume","CV133","0–255 (120 recommended)","Global Paragon4 output level for B-unit"],
["Prime mover","CV136","0–255 (128 default)","EMD 16-567BC Roots-blown V16 chug"],
["Air compressor","CV138","0–255 (128 default)","Mechanical air compressor volume"],
["Radiator fan","CV149","0–255 (128 default)","Roof cooling fan airflow volume"],
["Brake squeal","CV151","0–255 (128 default)","Brake shoe squeal volume"]
],
"lights": [
["Cabless F3B Booster","None","No prototype or model headlights on cabless F3B booster"]
],
"bench": [
["1. Readback & direction check","Verify long address 9961 (CV17=230, CV18=233, CV29=34) and confirm #9961B moves in the same direction as #9960C."],
["2. Speed match with BLI #9960C","Lower CV5 (~195) so SS126 caps near 80 scale mph and matches BLI #9960C (Index 74)."],
["3. Consist sound mask check","Verify CV21=0 and CV227=0 so #9961B provides full 16-567BC engine sound without duplicating horn/bell."]
],
"factoryScope": "BLI Paragon4 Diesel (EMD F3B Booster) reference",
"volumeScope": "BLI Paragon4 individual channel CVs (CV133–CV151)"
});
Object.assign(window.b2Profile['75'], { addressText: '9961 (Long address · CV17=230, CV18=233, CV29=34)' });


