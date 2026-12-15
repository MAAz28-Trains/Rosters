// === BATCH_106_111.JS: INDICES 106-111 ===
addTrain(106, {
"addr": 3985, "decType": "paragon4",
"title": "Union Pacific #3985 — Challenger 4-6-6-4 articulated excursion steam locomotive",
"intro": [
"Built by the American Locomotive Company (ALCO) in Schenectady, New York in July 1943 (part of Union Pacific's heavy 4664-4 Challenger series designed by Otto Jabelmann), #3985 is a massive simple-articulated 4-6-6-4 steam locomotive featuring two sets of 21 × 32 in cylinders driving 69-inch Boxpok drivers, 280 psi boiler pressure, and Walschaerts valve gear producing 97,350 lbf of starting tractive effort. Designed for fast freight and occasional passenger service across Sherman Hill and the Wasatch Mountains, #3985 completed its last regular revenue run in 1957 and was officially retired in 1962.",
"Restored to operation by Union Pacific volunteers in 1981 (and converted from coal to No. 5 fuel oil in 1990), #3985 served for nearly three decades as the world's largest operating steam locomotive until UP Big Boy #4014 returned in 2019, and was donated in 2022 to Railroading Heritage of Midwest America (RRHMA) in Silvis, Illinois for restoration. This Broadway Limited Imports N-scale model (#6986) features factory BLI Paragon4 Steam sound, synchronized smoke, and DC/DCC operation, with STT anchors measuring 102.1 mph forward and 102.1 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","American Locomotive Company (ALCO), Schenectady, New York (built July 1943; UP Class 4664-4)"],["Model / class","Union Pacific Challenger 4-6-6-4 (#3985 · Articulated Dual-Service & Excursion Steam)"],["Lineage & preservation","UP revenue service 1943–1957 (retired 1962) → UP Heritage Steam 1981–2010 → Donated to RRHMA (2022)"],["Power / gauge","Originally coal-fired; converted to No. 5 fuel oil in 1990; 4 ft 8½ in standard gauge"],["Wheel arrangement","4-6-6-4 simple articulated (4-wheel leading truck, two 6-coupled 69-inch engine units, 4-wheel trailing truck)"]],
"Boiler & cylinders": [["Cylinders & valve gear","Four cylinders: 21 in bore × 32 in stroke (two per engine unit); Walschaerts valve gear; piston valves"],["Boiler & firebox","280 psi working pressure; Type E superheater; Elesco exhaust steam injector; oil burner (1990+)"]],
"Dimensions & capacity": [["Drivers / engine weight","69 in Boxpok driving wheels; 627,900 lb engine weight (UP listed specification)"],["Tender capacity","25,000 US gal water · 6,000 US gal No. 5 fuel oil (originally 28 tons coal; 14-wheel pedestal tender)"]],
"Performance & braking": [["Tractive effort & speed","97,350 lbf starting tractive effort; ~70 mph top service speed (UP heritage reference)"],["Braking & warning","Westinghouse 8-ET air brakes; steam train-heating line; smokebox-mounted Mars/gyralite warning beam"]],
"Ownership, numbering & career": [["1943–1962","Union Pacific #3985 — Sherman Hill, Laramie–Ogden fast freight & wartime/postwar passenger service"],["1981–present","UP Steam Excursion ambassador (1981–2010); donated to RRHMA in Silvis, IL in 2022"]]
},
"refs": [["Union Pacific Heritage Steam — Challenger #3985 Official Specifications & History","up.com"]],
"decoderRefs": [["Broadway Limited Imports — Paragon4 Steam Technical Reference Manual","manualslib.com"]],
"owned": [["Scale / Maker","N (1:160) · Broadway Limited Imports #6986"],["Model","Challenger 4-6-6-4 (#3985 · Union Pacific Excursion Steam with Synchronized Smoke)"],["Decoder","BLI Paragon4 Steam · Factory Articulated Steam Chuff, Whistle & Smoke Control"],["DCC Address","3985 (Long Address · CV17=207, CV18=145, CV29=34/38)"]],
"speeds": [["Design maximum","~70 mph (69-inch Boxpok driving wheels; UP heritage description)."],["Railroad-authorized max","Employee timetable & excursion rules govern (UP mainline steam excursions typically 50–60 mph)."],["Recommended model top","65–70 scale mph mainline / 50 scale mph excursion."],["Mainline cruise","40–60 scale mph fast freight & excursion / 25–35 mph Sherman Hill grades."],["Station / yard / coupling","10–15 scale mph platform approach; 5–10 mph yard/turntable; 2–4 mph coupling."],["STT measured SS126","102.1 mph forward / 102.1 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~65–70 mph)."]],
"service": [["1943–1957 (UP Revenue)","Sherman Hill & Wyoming Division fast manifests, PFE perishable blocks & troop/passenger trains"],["1981–2010 & RRHMA (Excursion)","Union Pacific Heritage Steam excursions (Denver, Cheyenne Frontier Days, Clinchfield #676)"],["Layout role","Articulated 4-6-6-4 heavy fast-freight and excursion steam locomotive paired with UP #4014 (Index 107)"]],
"eraRuns": [
{ "role": "1981–2010 · Union Pacific Heritage Steam Excursion (Two-Tone Gray / Black)", "identity": "Union Pacific #3985 Challenger 4-6-6-4 hauling Armour Yellow UP Heritage Fleet passenger cars and auxiliary water canteens.", "cars": "UP twin auxiliary water tenders ('Jim Adams' & 'Joe Jordan'), UP Heritage tool/power cars, Armour Yellow coaches, dome lounge & 'Fox River' observation.", "prototype": "50–60 mph mainline steam excursions across the entire Union Pacific system.", "model": "Trim CV5 (~175–185) so SS126 caps around ~65–70 scale mph instead of 102.1 mph, and cruise at 40–60 scale mph.", "evidence": ["up.com"] },
{ "role": "1943–1957 · UP Sherman Hill Fast Manifest & PFE Perishable Freight", "identity": "Coal-burning revenue-era UP #3985 hauling Pacific Fruit Express reefers and Overland Route merchandise across Wyoming.", "cars": "PFE 40ft & 50ft ice-bunker reefers, UP 'Be Specific—Ship Union Pacific' boxcars, stock cars & UP CA-3/CA-4 steel caboose.", "prototype": "97,350 lbf tractive effort and 69-inch drivers allowed Challengers to move fast freights at 50–65 mph.", "model": "Run #3985 on a fast perishable/manifest consist at 40–55 scale mph.", "evidence": ["up.com"] }
],
"ops": [
["Symmetrical speed curve trim (102.1 / 102.1 mph -> 65–70 mph)","Forward and reverse STT anchors are 100% identical across every step (14.2, 24.4, 40.5, 71.6, 102.1 mph); reduce CV5 (~180) so SS126 caps at a realistic 65–70 scale mph Challenger ceiling."],
["Articulated 4-6-6-4 dual-engine chuff drift","Paragon4 Steam reproduces two independent sets of cylinders subtly drifting in and out of phase—creating the signature articulated 8-beat/4-beat syncopated chuff."],
["Smoke unit fluid discipline","Never run the synchronized smoke generator dry—toggle smoke unit off via F7/CV when smoke fluid is depleted to protect the heating element."],
["Broad-radius curve & turnout care","Articulated 4-6-6-4 frame tracks smoothly on 11-inch or broader N-scale curves; keep yard turnouts and turntables at 5–10 scale mph."]
],
"equipment": [
["Steam propulsion","Oil-fired (1990+) / coal-fired (1943–1957) simple-articulated 4-6-6-4 Challenger (four 21 × 32 in cylinders, 69 in drivers; BLI Paragon4 Steam)."],
["Whistle & bell","Union Pacific Hancock 3-chime / 5-chime steam whistle (CV224=0) and bronze locomotive steam bell (CV223=0)."],
["Smoke & lighting","Synchronized puffing smoke generator, directional headlight, smokebox warning light, and tender backup light."]
],
"rec": [
["Address","CV17=207 / CV18=145","3985 · Long address (CV29=34 or 38)","Active 4-digit address (3985)"],
["Whistle / Bell","CV224=0 / CV223=0","Matched UP Challenger Whistle · Bronze Bell","Retain BLI Paragon4 factory UP steam whistle & bell"],
["Top speed trim","CV5 = 180","Trim SS126 from 102.1 mph down to ~65–70 scale mph","Symmetrical fwd/rev anchors (102.1/102.1) scale cleanly to 70 mph rating"],
["Momentum","CV3=10 / CV4=10","Heavy articulated steam train inertia","Smooths cylinder chuff build-up and station stops"]
],
"forms": [
{"label":"1981–2010 Union Pacific Heritage Steam Excursion — Challenger #3985 Special","direction":"left","units":[["#3985","Challenger 4-6-6-4 · UP","lead",106],["Tender","UP 14-Wheel Tender","tender",null],["Canteens","Twin Water Tenders","tank",null],["Tool Car","UP Heritage Support","box",null],["Coach","UP Armour Yellow","box",null],["Dome","UP Dome Lounge","dome",null],["Observation","UP Tail Car","observation",null]],"groups":[[3,"UP #3985 + pedestal tender + water canteens"],[4,"Armour Yellow UP Heritage excursion consist"]],"note":"Iconic Union Pacific Heritage Steam excursion formation."},
{"label":"1943–57 UP Overland Route PFE Perishable Freight — Challenger #3985","direction":"left","units":[["#3985","Challenger 4-6-6-4 · UP","lead",106],["Tender","UP 14-Wheel Tender","tender",null],["Reefer","PFE 40ft Ice Reefer","box",null],["Reefer","PFE 40ft Ice Reefer","box",null],["Boxcar","Union Pacific 50ft","box",null],["Caboose","UP CA-4 Steel Caboose","caboose",null]],"groups":[[2,"UP Challenger 4-6-6-4 power"],[4,"Overland Route fast perishable consist"]],"note":"Represents #3985's original wartime and postwar revenue freight career."}
],
"design": "70 mph (69-in drivers)", "top": "65–70 mph", "cruise": "40–60 mph mainline / excursion",
"anchors": JSON.parse("[[15,14.2,14.2],[32,24.4,24.4],[63,40.5,40.5],[94,71.6,71.6],[126,102.1,102.1]]"),
"anchorNote": "STT snapshot, December 1, 2026. Perfectly symmetrical forward/reverse curve (102.1 / 102.1 mph at SS126); trim CV5 (~180) toward 65–70 scale mph.",
"calibrationNote": "Forward and reverse curves are identical across every anchor step; reduce CV5 (~180) to cap SS126 around ~65–70 scale mph.",
"photoCaption": "Broadway Limited Imports N #6986 — Union Pacific Challenger 4-6-6-4 #3985",
"decoderNote": "BLI Paragon4 Steam · Factory Articulated Steam Chuff, Whistle, Smoke & DC/DCC (Manufacturer ID 38).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Whistle"],["F3","Coupler"],["F4","Cyl Cocks"],["F5","Chuff+"],["F6","Chuff-"],["F7","Smoke"],["F8","Mute"],["F9","Startup"],["F10","Injector"],["F11","Blower"],["F12","Brake"]],
"fnFactory": ["Headlight / Backup Light","Bell","Playable Steam Whistle","Coupler Clank","Cylinder Cocks / Steam Blowdown","Manual Chuff / Load Up","Manual Chuff / Load Down","Smoke Unit On/Off","Mute / Master Volume","Steam Startup / Shutdown","Water Injector","Blower","Brake Set / Release","Oil Burner / Stoker","Grade Crossing Whistle","Safety Valve","Dynamo","Cab Chatter","Short Whistle"],
"functionNotes": {"F0":"Directional locomotive headlight and tender backup light.","F2":"Playable Union Pacific steam whistle.","F4":"Cylinder cocks steam blowdown on departure.","F7":"Toggles synchronized puffing smoke generator on/off (turn off when fluid is empty).","F8":"Mute / volume step.","F10":"Water injector sound.","F11":"Firebox blower sound.","F12":"Independent brake set/release."},
"choice": [
{"cv":"CV224","title":"Steam Whistle Selection (BLI Paragon4 UP Challenger)","rows":[["0","Factory Matched UP Challenger Steam Whistle (Default)","Recommended — authentic Union Pacific #3985 whistle"],["1","Alternate Steam Whistle #1","Alternate BLI steam whistle option (verify on bench)"],["2","Alternate Steam Whistle #2","Alternate BLI steam whistle option (verify on bench)"]]},
{"cv":"CV223","title":"Steam Bell Selection & Cadence (BLI Paragon4 Steam)","rows":[["0","Bronze Steam Locomotive Bell #1 (Default)","Recommended — authentic 1943 ALCO bronze bell"],["1","Bronze Steam Locomotive Bell #2","Alternate bell swing cadence"]]},
{"cv":"F7 / CV182","title":"Synchronized Smoke Generator Protection","rows":[["F7 Off","Turn Smoke Unit Off When Fluid Is Empty (Critical)","Prevents overheating the smoke heater element during dry runs"],["F7 On","Synchronized Puffing Smoke (With Fluid Installed)","Puffs in sync with 69-inch driver exhaust chuffs"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","V Start","2","Smooth slow articulated driver rotation at SS1"],
["3","Acceleration Rate","10","Smooth heavy articulated steam acceleration"],
["4","Deceleration Rate","10","Gradual passenger/freight braking"],
["5","V High","180","Trim from 255 (102.1 mph) toward ~65–70 scale mph ceiling"],
["6","V Mid","90","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["17 / 18","Extended address","207 / 145","Encodes long 4-digit address 3985"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 3985); Analog disabled"],
["133","Master Volume","128","Range 0–255; global Paragon4 steam audio output level"],
["134","Whistle Volume","128","Range 0–255; steam whistle balance"],
["135","Bell Volume","128","Range 0–255; bronze bell balance"],
["136","Steam Chuff Volume","128","Range 0–255; articulated dual-engine exhaust chuff level"],
["137","Air Pump Volume","128","Range 0–255; cross-compound air pump"],
["138","Injector / Blower","128","Range 0–255; boiler auxiliary sound balance"],
["223","Bell Selection","0","Selects bronze steam bell variant"],
["224","Whistle Selection","0","Selects matched UP Challenger whistle variant"]
],
"volume": [
["Master volume","CV133","0–255 (128 default)","Global Paragon4 sound output level"],
["Whistle volume","CV134","0–255 (128 default)","UP Challenger steam whistle level"],
["Bell volume","CV135","0–255 (128 default)","Bronze locomotive bell level"],
["Steam chuff","CV136","0–255 (128 default)","Articulated 4-6-6-4 exhaust chuff bark"],
["Air pump","CV137","0–255 (128 default)","Cross-compound air compressor pump"],
["Injector / Blower","CV138","0–255 (128 default)","Water injector and firebox blower"]
],
"lights": [
["Front Headlight","F0 (Fwd)","Directional warm-white smokebox headlight"],
["Tender Backup Light","F0 (Rev)","Directional warm-white rear tender backup light"]
],
"bench": [
["1. Readback & address check","Verify long address 3985 (CV17=207, CV18=145, CV29=34) and Manufacturer ID 38 (CV8) on programming track."],
["2. Speed ceiling calibration","Lower CV5 (~180) so SS126 scales down from 102.1 mph to ~65–70 scale mph."],
["3. Articulated chuff & smoke check","Verify F7 smoke unit is OFF unless smoke fluid is added, and test F2 whistle, F1 bell, and F4 cylinder cocks."]
],
"factoryScope": "BLI Paragon4 Steam (UP Challenger 4-6-6-4) reference",
"volumeScope": "BLI Paragon4 individual steam sound channel CVs (CV133–CV138)"
});
Object.assign(window.b2Profile['106'], { addressText: '3985 (Long address · CV17=207, CV18=145, CV29=34)' });
addTrain(107, {
"addr": 4014, "decType": "tsu2",
"title": "Union Pacific #4014 — 'Big Boy' 4-8-8-4 articulated heavy freight & heritage steam locomotive",
"intro": [
"Built by the American Locomotive Company (ALCO) in Schenectady, New York in November 1941 (part of Union Pacific's 25-locomotive 4000-class 'Big Boy' fleet designed specifically to conquer the steep 1.14% Wasatch Mountain grades between Ogden, Utah and Green River, Wyoming without helper locomotives), #4014 is a monumental simple-articulated 4-8-8-4 steam locomotive with four 23¾ × 32 in cylinders, sixteen 68-inch Boxpok driving wheels, 300 psi boiler pressure, and 135,375 lbf of starting tractive effort. Retired in December 1961 after logging 1,031,205 miles in revenue service and preserved for decades at the RailGiants Museum in Pomona, California, #4014 was reacquired by Union Pacific in 2013, converted to No. 5 fuel oil, and returned to mainline steam operation in May 2019 for the Transcontinental Railroad sesquicentennial.",
"This Kato N-scale model (#126-4014-S) is factory-equipped with a SoundTraxx TSU-1100 Tsunami2 Steam-2 sound decoder, with STT anchors measuring 95.8 mph forward and 100.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","American Locomotive Company (ALCO), Schenectady, New York (built November 1941; UP Class 4884-1)"],["Model / class","Union Pacific 'Big Boy' 4-8-8-4 (#4014 · Simple-Articulated Heavy Freight & Heritage Steam)"],["Lineage & preservation","UP revenue service 1941–1961 (1,031,205 mi) → RailGiants Museum (1962–2013) → Restored May 2019 (UP Heritage)"],["Power / gauge","Coal-fired in revenue service (1941–1961); converted to No. 5 fuel oil in 2019; 4 ft 8½ in standard gauge"],["Wheel arrangement","4-8-8-4 simple articulated (4-wheel leading truck, two 8-coupled 68-inch engine units, 4-wheel trailing truck)"]],
"Boiler & cylinders": [["Cylinders & valve gear","Four cylinders: 23.75 in bore × 32 in stroke (two per engine unit); Walschaerts valve gear; 12-inch piston valves"],["Boiler & firebox","300 psi working pressure; Type E superheater; Elesco exhaust steam injector; oil burner (2019+)"]],
"Dimensions & capacity": [["Length / engine weight","132 ft 9¼ in over couplers (engine & tender); 762,000 lb engine weight (~540,000 lb on drivers)"],["Drivers / tender capacity","68 in Boxpok driving wheels; 25,000 US gal water · 6,000 US gal No. 5 oil (originally 28 tons coal; 14-wheel tender)"]],
"Performance & braking": [["Tractive effort & speed","135,375 lbf starting tractive effort; 80 mph design rating (35–45 mph intended Wasatch freight speed)"],["Braking & train heat","Westinghouse 8-ET air brakes; steam train-heating line for UP Heritage passenger excursion consists"]],
"Ownership, numbering & career": [["1941–1961","Union Pacific #4014 — Ogden–Green River Wasatch Mountain & Sherman Hill heavy freight (1,031,205 mi)"],["May 2019 – present","Restored Union Pacific Heritage Steam flagship — nationwide mainline steam excursions"]]
},
"refs": [["Union Pacific — Big Boy #4014 Official Technical Specifications & Restoration History","up.com"],["Forney Museum of Transportation — UP Big Boy 4-8-8-4 Design Specifications","forneymuseum.org"]],
"decoderRefs": [["SoundTraxx TSU-1100 Tsunami2 Steam-2 User's Guide & Technical Reference","soundtraxx.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #126-4014-S"],["Model","4-8-8-4 Big Boy (#4014 · Union Pacific Heritage Excursion & Revenue Steam)"],["Decoder","SoundTraxx TSU-1100 Tsunami2 Steam-2 (Factory Articulated Steam Sound & Hyperdrive2 BEMF)"],["DCC Address","4014 (Long Address · CV17=207, CV18=174, CV29=34/38)"]],
"speeds": [["Design maximum","80 mph original design rating (35–45 mph intended Wasatch heavy freight range)."],["Railroad-authorized max","Employee timetable & excursion rules govern (modern UP #4014 excursions typically 40–50 mph)."],["Recommended model top","60–65 scale mph mainline / 45–50 scale mph modern excursion."],["Mainline cruise","35–50 scale mph Wasatch freight & heritage excursion / 25–35 mph mountain grades."],["Station / yard / coupling","10–15 scale mph platform approach; 5–10 mph yard/turntable; 2–4 mph coupling."],["STT measured SS126","95.8 mph forward / 100.0 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~60–65 mph)."]],
"service": [["1941–1961 (UP Revenue)","Wasatch Mountain (Ogden–Green River) & Sherman Hill heavy fast freight & PFE perishable blocks"],["2019–present (UP Heritage)","Nationwide Union Pacific Heritage Steam excursions (often accompanied by diesel helper/PTC locomotive)"],["Layout role","Flagship 4-8-8-4 Big Boy articulated steam locomotive paired with UP Challenger #3985 (Index 106)"]],
"eraRuns": [
{ "role": "2019–Present · Union Pacific Heritage Steam Excursion (With Water Canteens & Diesel Helper)", "identity": "Restored oil-burning UP #4014 Big Boy hauling twin auxiliary water canteens, Armour Yellow UP Heritage coaches & PTC/dynamic-brake diesel.", "cars": "UP twin auxiliary water tenders ('Jim Adams' & 'Joe Jordan'), UP #209 tool car, Armour Yellow Heritage coaches, dome lounge, 'Fox River' observation & UP SD70M.", "prototype": "Modern UP excursions run at 40–50 mph with a trailing UP diesel for dynamic braking and Positive Train Control (PTC).", "model": "Trim CV5 (~155–165) so SS126 caps around ~60 scale mph instead of 95.8 mph, and cruise at 35–50 scale mph.", "evidence": ["up.com"] },
{ "role": "1941–1961 · UP Wasatch Mountain & Sherman Hill Heavy Freight", "identity": "Coal-burning revenue-era UP #4014 lifting 3,600-ton manifest and PFE perishable trains unassisted over the Wasatch grade.", "cars": "PFE 40ft & 50ft reefers, UP 40ft/50ft boxcars, stock cars, coal hoppers & UP CA-3/CA-4 caboose.", "prototype": "Designed to maintain 35–45 mph with heavy freights across Wyoming and Utah.", "model": "Run #4014 on a long Overland Route freight consist at 35–45 scale mph.", "evidence": ["forneymuseum.org","up.com"] }
],
"ops": [
["Top-speed trim from 95.8 / 100.0 mph down to 60 scale mph","Kato's articulated coreless drive reaches 55.0 mph at SS32 and 95.8/100.0 mph at SS126; reduce CV5 (~155–165) and CV6 (~75) so throttle steps 1–126 span a realistic 0–60 scale mph Big Boy range."],
["Tsunami2 Steam-2 articulated dual-chuff phase drift","TSU-1100 Steam-2 models two independent cylinder exhaust sets that drift in and out of sync—use F5/F6 manual cutoff/load notching on grades."],
["Iconic UP Hancock 3-chime steam whistle & F11 train brake","Play F2 Hancock 3-chime whistle at crossings and use F11 independent train brake for smooth platform stops."],
["Articulated 4-8-8-4 curve & turnout discipline","Kato's articulated mechanism navigates standard N-scale curves smoothly, but keep yard turnouts at 5–10 scale mph and couple gently at 2–4 mph."]
],
"equipment": [
["Steam propulsion","Oil-fired (2019+) / coal-fired (1941–1961) simple-articulated 4-8-8-4 Big Boy (four 23.75 × 32 in cylinders, 68 in drivers; SoundTraxx TSU-1100 Steam-2)."],
["Whistle & bell","Union Pacific Hancock 3-chime steam whistle (CV120) and bronze locomotive steam bell (CV122)."],
["Lighting","Directional warm-white smokebox headlight and tender backup light (F0; dims via F7)."]
],
"rec": [
["Address","CV17=207 / CV18=174","4014 · Long address (CV29=34 or 38)","Active 4-digit address (4014)"],
["Whistle / Bell","CV120 / CV122","UP Hancock 3-Chime Whistle · Bronze Bell","Retain SoundTraxx factory UP Big Boy whistle & bell"],
["Top speed trim","CV5 = 160 / CV6 = 75","Trim SS126 from 95.8/100.0 mph down to ~60 scale mph","Tames fast Kato articulated gearing for realistic 35–50 mph cruising"],
["Momentum","CV3=12 / CV4=10","Heavy articulated steam train inertia","Smooths cylinder chuff build-up and station stops"]
],
"forms": [
{"label":"2019–Present Union Pacific Heritage Steam Excursion — Big Boy #4014 Special","direction":"left","units":[["#4014","Big Boy 4-8-8-4 · UP","lead",107],["Tender","UP 14-Wheel Tender","tender",null],["Canteens","Twin Water Tenders","tank",null],["#4015","PTC Diesel Helper · UP","box",108],["Coach","UP Armour Yellow","box",null],["Dome","UP Dome Lounge","dome",null],["Observation","UP Tail Car","observation",null]],"groups":[[4,"UP #4014 + water canteens + PTC diesel #4015"],[3,"Armour Yellow UP Heritage excursion consist"]],"note":"Pairs your UP Big Boy #4014 (Index 107) with UP SD70M #4015 (Index 108) just like modern UP excursions!"},
{"label":"1941–61 UP Wasatch Mountain Heavy Freight — Big Boy #4014 Consist","direction":"left","units":[["#4014","Big Boy 4-8-8-4 · UP","lead",107],["Tender","UP 14-Wheel Tender","tender",null],["Reefer","PFE 40ft Ice Reefer","box",null],["Boxcar","Union Pacific 50ft","box",null],["Hopper","UP Coal Hopper","hopper",null],["Caboose","UP CA-4 Steel Caboose","caboose",null]],"groups":[[2,"UP Big Boy 4-8-8-4 power"],[4,"Overland Route heavy freight consist"]],"note":"Represents #4014's original 1941–1961 Wasatch Mountain freight career."}
],
"design": "80 mph (35–45 Wasatch frt)", "top": "60 mph mainline / 45 excursion", "cruise": "35–50 mph",
"anchors": JSON.parse("[[15,29.5,33.7],[32,55,60.9],[63,89.1,90],[94,94.3,99.1],[126,95.8,100]]"),
"anchorNote": "STT snapshot, December 1, 2026. SS15 (29.5 / 33.7 mph) and SS32 (55.0 / 60.9 mph) jump quickly; reduce CV5 (~160) and CV6 (~75) to cap SS126 near 60 scale mph.",
"calibrationNote": "Lower CV5 (~160), CV6 (~75), and CV2 (0–1) so SS15 slows to a smooth crawl and SS126 caps around ~60 scale mph.",
"photoCaption": "Kato N #126-4014-S — Union Pacific 4-8-8-4 Big Boy #4014",
"decoderNote": "SoundTraxx TSU-1100 Tsunami2 Steam-2 (Factory Articulated Steam Sound & Hyperdrive2 BEMF; Manufacturer ID 141).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Whistle"],["F3","Short Whis"],["F4","Cyl Cocks"],["F5","Cutoff+"],["F6","Cutoff-"],["F7","Dimmer"],["F8","Mute"],["F9","Grade Xing"],["F10","Coupler"],["F11","Ind Brake"],["F12","Brake Sel"]],
"fnFactory": ["Headlight / Backup Light","Bell","Playable Steam Whistle","Short Whistle","Cylinder Cocks / Steam Release","Manual Cutoff / Load Up","Manual Cutoff / Load Down","Headlight Dimmer","Mute","Grade Crossing Whistle","Coupler Clank","Independent Train Brake","Brake Select","Water Injector","Firebox Blower","Air Pump","Safety Valve","Dynamo","Cab Chatter"],
"functionNotes": {"F0":"Directional smokebox headlight and tender backup light.","F2":"Iconic UP #4014 Hancock 3-chime steam whistle.","F4":"Cylinder cocks steam release on departure.","F7":"Headlight dimmer.","F8":"Audio mute.","F11":"Independent train brake."},
"choice": [
{"cv":"CV120","title":"Steam Whistle Selection (SoundTraxx TSU-1100 Steam-2)","rows":[["0","Union Pacific Hancock 3-Chime Whistle (Default / Recommended)","Authentic whistle of Union Pacific Big Boy #4014"],["1+","Alternate Steam Whistles","Additional whistles in Tsunami2 Steam-2 sound bank"]]},
{"cv":"CV122 / CV123","title":"Steam Bell Selection & Swing Rate (TSU-1100 Steam-2)","rows":[["CV122 = 0","Bronze Locomotive Steam Bell (Default)","Recommended — authentic 1941 ALCO bronze bell"],["CV123 = 12–16","Slow-to-Medium Bell Swing Rate","Realistic mechanical steam bell cadence"]]},
{"cv":"CV5 / CV6 / CV2","title":"60 Scale MPH Articulated Freight & Excursion Speed Curve","rows":[["CV5 = 160 / CV6 = 75","Tame Fast Kato Articulated Gearing (Recommended)","Slows SS15–SS32 for smooth station starts and caps SS126 at ~60 scale mph"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Keep minimal (0–1) to tame fast SS15 start (29.5/33.7 mph at default)"],
["3","Acceleration momentum","12","Smooth heavy articulated steam acceleration"],
["4","Deceleration momentum","10","Gradual passenger/freight braking"],
["5","Maximum speed (Vmax)","160","Trim from 255 (95.8/100.0 mph) toward ~60 scale mph ceiling"],
["6","Midpoint speed (Vmid)","75","Shapes lower throttle steps for smooth switching and starts"],
["8","Manufacturer ID","141","Read-only 141 (SoundTraxx); write 8 only for intentional factory reset"],
["17 / 18","Extended address","207 / 174","Encodes long 4-digit address 4014"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 4014); Analog disabled"],
["120","Whistle Select","0","Selects UP Hancock 3-chime whistle"],
["122","Bell Select","0","Selects bronze locomotive steam bell"],
["128","Master Volume","130","Range 0–255; recommended 120–140 for N-scale speaker clarity"]
],
"volume": [
["128","Master volume","130 (0–255)"],
["129","Steam whistle (Hancock 3-chime)","165 (0–255)"],
["130","Bronze bell","85 (0–255)"],
["131","Articulated steam exhaust chuff","155 (0–255)"],
["132","Cross-compound air pump","75 (0–255)"],
["137","Coupler clank","120 (0–255)"],
["138","Train brake","115 (0–255)"],
["139","Brake squeal","95 (0–255)"]
],
"lights": [
["Smokebox Headlight","F0 (Fwd)","Directional warm-white smokebox headlight; dims with F7"],
["Tender Backup Light","F0 (Rev)","Directional warm-white rear tender backup light"]
],
"bench": [
["1. Readback & address check","Verify long address 4014 (CV17=207, CV18=174, CV29=34) and Manufacturer ID 141 (CV8)."],
["2. Speed curve trim","Lower CV2 (1), CV6 (75), and CV5 (160) so SS15 crawls smoothly and SS126 caps around ~60 scale mph."],
["3. Articulated chuff & whistle check","Test F2 Hancock 3-chime whistle, F1 bronze bell, F4 cylinder cocks, and F11 train brake."]
],
"factoryScope": "SoundTraxx TSU-1100 Tsunami2 Steam-2 (UP Big Boy 4-8-8-4) reference",
"volumeScope": "SoundTraxx Tsunami2 individual mixer CVs (CV128 master = 130)"
});
Object.assign(window.b2Profile['107'], { addressText: '4014 (Long address · CV17=207, CV18=174, CV29=34)' });
addTrain(108, {
"addr": 4015, "decType": "esu5",
"title": "Union Pacific #4015 — EMD SD70M wide-nose road & Big Boy excursion PTC helper (Project S0525)",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) between 1992 and 2004 (1,646 SD70M units built total—including Union Pacific's 1,000-unit order, the largest single diesel locomotive order in North American history), UP #4015 is a 4,000 hp six-axle (C-C) road locomotive powered by EMD's turbocharged 16-cylinder 710G3B prime mover riding on radial HTCR steerable trucks. Notably, UP #4015 was selected by Union Pacific's Heritage Steam team—renumbered from #4884 to #4015—to serve as the dedicated Positive Train Control (PTC) and dynamic-braking diesel helper locomotive behind Big Boy #4014 on mainline steam excursions!",
"This Kato N-scale model (#176-4015) is equipped with an ESU 58741 LokSound 5 Micro DCC Direct Kato USA decoder loaded with ESU Sound Project S0525 (EMD 16-710G3B), with STT anchors measuring 99.1 mph forward and 110.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Motors Electro-Motive Division (EMD) / Bombardier (SD70M production 1992–2004; 1,646 built)"],["Model / class","EMD SD70M (C-C 4,000-hp isolated wide-nose road locomotive; UP #4015 ex-#4884 PTC Excursion Helper)"],["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"],["Wheel arrangement","C-C (two 3-axle EMD HTCR radial steerable trucks, all six axles powered)"]],
"Engine & electrical": [["Prime mover","EMD 16-710G3B turbocharged two-stroke 45-degree V16 (4,000 hp @ 900 rpm; idle 200 rpm low-idle)"],["Generator / motors","EMD AR11 AC traction alternator with CA6 companion alternator; 6 × EMD D90 / D100 DC traction motors"],["Gearing & max speed","70:17 (70 mph mainline freight gearing)"]],
"Dimensions & capacity": [["Length / height / width","72 ft 4 in over couplers; 15 ft 7 in height; 10 ft 8 in wide-nose safety cab width"],["Wheels / wheelbase","42 in wheels; 13 ft 7 in HTCR radial truck wheelbase; 46 ft 6 in truck centers"],["Weight & fuel","396,000–415,000 lb working order (100% adhesive weight on six powered axles); 4,900 US gal fuel"]],
"Performance & braking": [["Tractive effort","137,000 lbf starting; 109,000 lbf continuous @ 10.6 mph (70:17 gearing)"],["Braking & PTC","WABCO EPIC electronic air brakes; extended-range dynamic brakes; Positive Train Control (PTC) cab equipment"]],
"Ownership, numbering & career": [["2000s–present","Union Pacific #4015 (renumbered from #4884) — Overland Route freight & dedicated PTC helper behind Big Boy #4014"]]
},
"refs": [["American-Rails — EMD SD70M Technical Specifications & Union Pacific Fleet","american-rails.com"],["Union Pacific — Big Boy #4014 & PTC Helper SD70M #4015 Heritage Operations","up.com"]],
"decoderRefs": [["ESU 58741 LokSound 5 Micro DCC Direct Kato USA Product & Manual","esu.eu"],["ESU Sound Project S0525 — EMD 16-710G3B Bulletin Reference","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #176-4015"],["Model","EMD SD70M (#4015 · Union Pacific Armour Yellow & Harbor Mist Gray)"],["Decoder","ESU #58741 LokSound 5 Micro DCC Direct Kato USA · Loaded Project S0525 (EMD 16-710G3B)"],["DCC Address","4015 (Long Address · CV17=207, CV18=175, CV29=34/38)"]],
"speeds": [["Design maximum","70 mph (70:17 mainline freight gearing; 10.6 mph continuous minimum)."],["Railroad-authorized max","Employee timetable & signal limits govern (intermodal 65–70 mph; #4014 steam excursion 40–50 mph)."],["Recommended model top","65 scale mph intermodal / 55 scale mph manifest / 50 mph excursion helper."],["Mainline cruise","45–65 scale mph stack & manifest / 35–50 mph Big Boy #4014 PTC helper duty."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","99.1 mph forward / 110.0 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~60–65 mph)."]],
"service": [["2000s–present (Union Pacific)","Overland Route double-stack intermodal, heavy manifests & dedicated PTC/dynamic-brake helper behind Big Boy #4014"],["Consist pairing","Pairs directly behind UP Big Boy #4014 (Index 107) or with UP SD70M #1616 (Index 105) & AC4400CW #6730 (Index 109)"],["Layout role","Dual-purpose UP mainline freight locomotive and Big Boy #4014 excursion PTC helper"]],
"eraRuns": [
{ "role": "2019–Present · Dedicated PTC & Dynamic-Brake Helper Behind UP Big Boy #4014", "identity": "Union Pacific #4015 (renumbered from #4884) coupled directly behind Big Boy #4014's water canteens on mainline steam excursions.", "cars": "Coupled between UP Big Boy #4014's twin water tenders (Index 107) and Armour Yellow UP Heritage passenger coaches.", "prototype": "Provides Positive Train Control (PTC) cab signaling and heavy dynamic braking to protect #4014's brake shoes on long mountain downgrades.", "model": "Speed-match CV5 (~160) to Big Boy #4014 (Index 107) around ~60 scale mph and engage F4 dynamic brakes on downgrades.", "evidence": ["up.com"] },
{ "role": "2000s–Present · Union Pacific Overland Route Stack & Heavy Manifest Freight", "identity": "UP #4015 paired with UP SD70M #1616 (Index 105) and UP AC4400CW #6730 (Index 109) on mainline double-stack and grain trains.", "cars": "53ft domestic double-stack container well cars, 5,150 cu ft covered grain hoppers, ARMN reefers & FRED telemetry.", "prototype": "109,000 lbf continuous tractive effort per SD70M powers heavy Overland Route trains across Nebraska, Wyoming, and California.", "model": "Consist #4015 with UP #1616 (Index 105) and #6730 (Index 109) at 45–65 scale mph.", "evidence": ["american-rails.com"] }
],
"ops": [
["Exact speed-match pairing with UP Big Boy #4014 (Index 107)","Look at the STT anchors: #4015 (27.8, 52.4, 81.2, 94.5, 99.1 mph) and Big Boy #4014 (29.5, 55.0, 89.1, 94.3, 95.8 mph) already have nearly identical speed curves! Setting CV5=160 on both locks them together around ~60 scale mph."],
["Trailing PTC helper consist rules behind #4014","When running behind Big Boy #4014, mute #4015's horn and bell via CV21=0 and turn off its nose headlights/ditch lights via CV22=0 while keeping F4 dynamic brakes and 16-710G3B idle/notch audio active."],
["EMD 16-710G3B low-idle & turbocharger audio (Project S0525)","Loaded project S0525 reproduces the 200 rpm low-idle chug and 16-710G3B turbo whine; use F9 Drive Hold on grades."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing."]
],
"equipment": [
["Prime mover","EMD 16-710G3B turbocharged V16 (4,000 hp; loaded ESU Sound Project S0525)."],
["Horn & bell","Union Pacific Nathan K3HA 3-chime air horn (per loaded S0525 project) and EMD steel/electronic bell."],
["Lighting & braking","Directional headlights, illuminated number boards, alternating front ditch lights (F6), and extended-range dynamic brakes."]
],
"rec": [
["Address","CV17=207 / CV18=175","4015 · Long address (CV29=34 or 38)","Active 4-digit address (4015)"],
["Top speed trim","CV5 = 160 / CV6 = 75","Trim SS126 from 99.1/110.0 mph down to ~60–65 scale mph","Matches Big Boy #4014 (Index 107) and UP #1616 (Index 105) across all steps"],
["Momentum","CV3=14 / CV4=12","3.5 s accel / 3.0 s decel mainline ramp","Smooth acceleration and braking for freight and excursion duty"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58741 PID motor parameters","Stabilizes low-speed tracking behind Big Boy #4014"]
],
"forms": [
{"label":"2019–Present UP Big Boy #4014 Excursion — PTC Diesel Helper #4015 Consist","direction":"left","units":[["#4014","Big Boy 4-8-8-4 · UP","lead",107],["Tender","UP 14-Wheel Tender","tender",null],["Canteens","Twin Water Tenders","tank",null],["#4015","PTC Helper SD70M · UP","box",108],["Coach","UP Armour Yellow","box",null],["Dome","UP Dome Lounge","dome",null],["Observation","UP Tail Car","observation",null]],"groups":[[4,"UP #4014 + canteens + PTC helper #4015"],[3,"Armour Yellow UP Heritage excursion consist"]],"note":"Prototypical #4014 + #4015 consist—both models share nearly identical STT speed curves!"},
{"label":"2000s–Present Union Pacific Overland Route Stack Train — #4015 + #1616 + #6730","direction":"left","units":[["#4015","Lead SD70M · UP","lead",108],["#1616","SD70M Lincoln · UP","box",105],["#6730","AC4400CW · UP","box",109],["Well Car","53ft Double-Stack","box",null],["Well Car","53ft Double-Stack","box",null]],"groups":[[3,"12,400 hp UP wide-cab mainline power"],[2,"Caboose-less double-stack intermodal consist"]],"note":"Pairs UP #4015 (Index 108) with UP #1616 (Index 105) and UP #6730 (Index 109)."}
],
"design": "70 mph (70:17 SD70M)", "top": "65 mph freight / 50 excursion", "cruise": "45–65 mph stack / 35–50 excursion",
"anchors": JSON.parse("[[15,27.8,29.1],[32,52.4,54.3],[63,81.2,84.5],[94,94.5,98],[126,99.1,110]]"),
"anchorNote": "STT snapshot, December 1, 2026. Speed curve closely matches Big Boy #4014 (Index 107); trim CV5 (~160) to cap SS126 near ~60–65 scale mph.",
"calibrationNote": "Lower CV5 (~160) and CV6 (~75) so SS126 scales down from 99.1/110.0 mph to ~60–65 scale mph, matching Big Boy #4014 and UP #1616.",
"photoCaption": "Kato N #176-4015 — Union Pacific EMD SD70M #4015 (Project S0525)",
"decoderNote": "ESU #58741 LokSound 5 Micro DCC Direct Kato USA (Manufacturer ID 151) · Loaded Project S0525 (EMD 16-710G3B).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Aux"],["F6","Ditch Lts"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1","AUX2 (Ditch Lights)","Flange Squeal","EMD 16-710G3B Startup / Mute (S0525)","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Isolation Switch","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional front and rear headlights (dims with F12).","F4":"Dynamic brake grid blower sound (active when assisting Big Boy #4014 on downgrades).","F6":"AUX2 alternating front ditch lights.","F8":"EMD 16-710G3B turbocharged prime mover startup/shutdown (Project S0525).","F9":"Drive Hold.","F10":"Independent brake.","F12":"Rule 17 headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV124","title":"Prime Mover Startup Delay & Logic (ESU LokSound 5)","rows":[["4","Startup Delay Enabled (Default)","Holds loco stationary while 16-710G3B cranks on F8 startup"],["0","Immediate Move (Bypass Startup Delay)","Allows immediate throttle response without waiting for cranking sequence"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (PTC Helper Behind #4014 or MU Freight)","rows":[["CV21 = 0","Disable F1–F8 on trailing unit","Prevents trailing #4015 from blowing horn or ringing bell behind Big Boy #4014"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing unit","Turns off nose headlights and ditch lights when coupled behind #4014's tender"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Keep minimal (0–1) for smooth low-speed start"],
["3","Acceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s mainline ramp)"],
["4","Deceleration momentum","12","ESU uses 0.25 s per unit (12 = 3.0 s freight braking)"],
["5","Maximum speed (Vhigh)","160","Trim from 255 (99.1/110.0 mph) down to ~60–65 scale mph ceiling"],
["6","Midpoint speed (Vmid)","75","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to S0525 defaults"],
["17 / 18","Extended address","207 / 175","Encodes long 4-digit address 4015"],
["19","Consist address","0","Set 1–127 when consisted with Big Boy #4014 or UP #1616/#6730"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 4015); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 99.1 fwd / 110.0 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while 16-710G3B prime mover cranks"]
],
"volume": [
["259","Prime mover (EMD 16-710G3B · S0525)","128 (0–128; CV31=16, CV32=1)"],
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
["1. Readback & S0525 check","Verify long address 4015 (CV17=207, CV18=175, CV29=34) and Manufacturer ID 151 (CV8); confirm Project S0525 is loaded."],
["2. Top-speed trim check","Lower CV5 (~160) and CV6 (~75) so SS126 scales down from 99.1/110.0 mph to ~60–65 scale mph."],
["3. Sound & ditch light check","Test F8 16-710G3B low-idle startup, F6 ditch lights, F4 dynamic brake blower, F2 Nathan K3HA horn, and F1 bell."]
],
"factoryScope": "ESU 58741 LokSound 5 Micro DCC Direct Kato USA (Project S0525 EMD 16-710G3B) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['108'], { addressText: '4015 (Long address · CV17=207, CV18=175, CV29=34)' });
addTrain(109, {
"addr": 6730, "decType": "esu5",
"title": "Union Pacific #6730 — GE AC4400CW high-adhesion AC-traction road locomotive (Project S0540)",
"intro": [
"Built by General Electric Transportation Systems in Erie, Pennsylvania between 1993 and 2004 (2,834 AC4400CW units built total—including Union Pacific's massive 1,300+ unit fleet), #6730 is a 4,400 hp six-axle (C-C) AC-traction heavy freight locomotive powered by GE's 16-cylinder 7FDL16 turbocharged four-stroke V16 prime mover driving six GEB13 AC traction motors via individual IGBT inverters. Dressed in Union Pacific's Armour Yellow and Harbor Mist Gray with red frame striping and 'Building America' flag graphics, UP #6730 excels in heavy Powder River Basin coal drags, Sherman Hill manifests, and Distributed Power (DPU) service.",
"This Kato N-scale model (#176-7040) is equipped with an ESU 58741 LokSound 5 Micro DCC Direct Kato USA decoder loaded with ESU Sound Project S0540 (GE 7FDL16), with STT anchors measuring 166.2 mph forward and 174.6 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","General Electric Transportation Systems, Erie, Pennsylvania (AC4400CW production 1993–2004; 2,834 built)"],["Model / class","GE AC4400CW (C-C 4,400-hp AC-traction wide-cab road locomotive; Union Pacific #6730)"],["Power / gauge","Diesel-electric AC traction; 4 ft 8½ in standard gauge"],["Wheel arrangement","C-C (two 3-axle GE Hi-Ad high-adhesion trucks, all six axles powered)"]],
"Engine & electrical": [["Prime mover","GE 7FDL16 turbocharged four-stroke 45-degree V16 (4,400 hp @ 1,050 rpm; idle 315–450 rpm)"],["Generator / motors","GE GMG197 AC main alternator; 6 × GEB13 three-phase AC induction traction motors"],["Gearing & max speed","83:20 standard AC freight gearing (75 mph maximum design rating)"]],
"Dimensions & capacity": [["Length / height / width","73 ft 2 in over couplers; 15 ft 5 in height; 10 ft 3 in width"],["Wheels / wheelbase","42 in wheels; 13 ft 7 in Hi-Ad truck wheelbase; 46 ft 6 in truck centers"],["Weight & fuel","415,000–432,000 lb working order (100% adhesive weight on six powered axles); 5,000 US gal fuel"]],
"Performance & braking": [["Tractive effort","180,000 lbf starting; 145,000 lbf continuous @ 13.7 mph (83:20 gearing)"],["Braking","WABCO 26-L / EPIC air brakes; high-capacity radial-grid dynamic brakes"]],
"Ownership, numbering & career": [["1990s–present","Union Pacific #6730 — Powder River Basin coal unit trains, Overland Route manifests & DPU service"]]
},
"refs": [["American-Rails — GE AC4400CW Technical Specifications & Production History","american-rails.com"]],
"decoderRefs": [["ESU 58741 LokSound 5 Micro DCC Direct Kato USA Product & Manual","esu.eu"],["ESU Sound Project S0540 — GE 7FDL16 Bulletin Reference","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #176-7040"],["Model","GE AC4400CW (#6730 · Union Pacific Armour Yellow & Harbor Mist Gray)"],["Decoder","ESU #58741 LokSound 5 Micro DCC Direct Kato USA · Loaded Project S0540 (GE 7FDL16)"],["DCC Address","6730 (Long Address · CV17=218, CV18=74, CV29=34/38)"]],
"speeds": [["Design maximum","75 mph (83:20 AC freight gearing; 13.7 mph continuous minimum @ 145,000 lbf)."],["Railroad-authorized max","Employee timetable & signal limits govern (UP intermodal 65–70 mph; coal/manifest 45–55 mph)."],["Recommended model top","65 scale mph intermodal / 55 scale mph coal & manifest / 15 yard."],["Mainline cruise","45–65 scale mph stack & manifest / 20–35 mph Powder River & Sherman Hill coal drags."],["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."],["STT measured SS126","166.2 mph forward / 174.6 mph reverse (December 1, 2026 snapshot; trim CV5 aggressively toward ~65 mph)."]],
"service": [["1990s–present (Union Pacific)","Powder River Basin 135-car coal unit trains, Overland Route double-stack & heavy manifests"],["Consist pairing","Routinely paired with UP SD70M #1616 (Index 105) and UP SD70M #4015 (Index 108)"],["Layout role","High-adhesion 4,400 hp GE AC4400CW heavy coal & mainline freight locomotive"]],
"eraRuns": [
{ "role": "2000s–Present · Union Pacific Powder River Basin Unit Coal Train (2+1 DPU)", "identity": "Union Pacific #6730 GE AC4400CW leading heavy aluminum rotary-dump coal gondolas across Wyoming and Nebraska.", "cars": "UP / CMO / CTRN / BNSF 120-ton aluminum rotary-dump coal gondolas & mid-train/rear DPU locomotive.", "prototype": "145,000 lbf continuous tractive effort per AC4400CW allows two head-end units plus one rear DPU to haul 17,000-ton coal trains.", "model": "Trim CV5 (~125) and CV6 (~60) so SS126 drops from 166.2/174.6 mph down to ~65 scale mph, and cruise at 25–45 scale mph.", "evidence": ["american-rails.com"] },
{ "role": "2000s–Present · UP Overland Route Double-Stack & Manifest Consist (#6730 + #1616 + #4015)", "identity": "UP #6730 lashed up with UP SD70M #1616 (Index 105) and #4015 (Index 108) on Overland Route freight.", "cars": "53ft domestic double-stack container well cars, 5,150 cu ft covered grain hoppers, ARMN reefers & FRED telemetry.", "prototype": "Mixed GE AC4400CW + EMD SD70M consists were standard power across UP's Chicago–California mainlines.", "model": "Consist #6730 with UP #1616 (Index 105) and #4015 (Index 108) at 45–65 scale mph.", "evidence": ["american-rails.com"] }
],
"ops": [
["Aggressive top-speed trim & UP fleet speed match (166.2 mph -> 65 mph)","Kato #176-7040 runs 2.5x scale speed at CV5=255 (STT SS63 is 84.3/85.5 mph and SS126 reaches 166.2/174.6 mph—nearly identical to UP SD70M #1616!); set CV5=125 and CV6=60 on both #6730 and #1616 so they speed-match cleanly around ~65 scale mph."],
["GE 7FDL16 four-stroke chug & AC inverter whine (Project S0540)","Loaded project S0540 reproduces the unmistakable slow, heavy four-stroke GE 7FDL16 chug and GEB13 AC traction inverter hum; use F9 Drive Hold on grades."],
["Alternating ditch lights & dynamic braking","Toggle F6 ditch lights on mainline runs and engage F4 high-capacity dynamic brake grid blowers when descending Sherman Hill."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing."]
],
"equipment": [
["Prime mover","GE 7FDL16 turbocharged four-stroke V16 (4,400 hp; loaded ESU Sound Project S0540)."],
["Horn & bell","Union Pacific Nathan K3HA 3-chime air horn (per loaded S0540 project) and GE steel/electronic bell."],
["Lighting & braking","Directional headlights, illuminated number boards, alternating front ditch lights (F6), and high-capacity dynamic brakes."]
],
"rec": [
["Address","CV17=218 / CV18=74","6730 · Long address (CV29=34 or 38)","Active 4-digit address (6730)"],
["Aggressive Vmax trim","CV5 = 125 / CV6 = 60","Trim SS126 from 166.2/174.6 mph down to ~65 scale mph","Speed-matches UP #1616 (Index 105) and restores full 126-step throttle control"],
["Momentum","CV3=16 / CV4=14","4.0 s accel / 3.5 s decel heavy coal/stack ramp","Realistic inertia for 4,400 hp heavy AC freight trains"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58741 PID motor parameters","Stabilizes bidirectional motor torque across all 126 steps"]
],
"forms": [
{"label":"2000s–Present Union Pacific Powder River Coal Drag — AC4400CW #6730 Consist","direction":"left","units":[["#6730","Lead AC4400CW · UP","lead",109],["#1616","Second SD70M · UP","box",105],["Coal Gondola","UP Aluminum 120T","hopper",null],["Coal Gondola","UP Aluminum 120T","hopper",null],["Coal Gondola","UP Aluminum 120T","hopper",null],["#4015","Rear DPU SD70M · UP","box",108]],"groups":[[2,"8,400 hp head-end UP power"],[3,"Powder River Basin rotary coal gondolas"],[1,"4,000 hp rear DPU #4015"]],"note":"Reproduces a classic 2+1 Union Pacific DPU coal train using your #6730, #1616, and #4015!"}
],
"design": "75 mph (83:20 AC4400CW)", "top": "65 mph intermodal / 55 coal", "cruise": "45–65 mph stack / 20–35 coal",
"anchors": JSON.parse("[[15,12,12.2],[32,30,29.9],[63,84.3,85.5],[94,157.4,168.4],[126,166.2,174.6]]"),
"anchorNote": "STT snapshot, December 1, 2026. SS126 reaches 166.2 / 174.6 mph; trim CV5 (~125) and CV6 (~60) toward ~65 scale mph.",
"calibrationNote": "Reduce CV5 (~125) and CV6 (~60) so SS126 scales down from 166.2/174.6 mph to ~65 scale mph and matches UP #1616 (Index 105).",
"photoCaption": "Kato N #176-7040 — Union Pacific GE AC4400CW #6730 (Project S0540)",
"decoderNote": "ESU #58741 LokSound 5 Micro DCC Direct Kato USA (Manufacturer ID 151) · Loaded Project S0540 (GE 7FDL16).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Aux"],["F6","Ditch Lts"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1","AUX2 (Ditch Lights)","Flange Squeal","GE 7FDL16 Startup / Mute (S0540)","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Isolation Switch","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional front and rear headlights (dims with F12).","F4":"Dynamic brake grid blower sound.","F6":"AUX2 alternating front ditch lights.","F8":"GE 7FDL16 four-stroke prime mover startup/shutdown (Project S0540).","F9":"Drive Hold.","F10":"Independent brake.","F12":"Rule 17 headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","Loco surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV124","title":"Prime Mover Startup Delay & Logic (ESU LokSound 5)","rows":[["4","Startup Delay Enabled (Default)","Holds loco stationary while GE 7FDL16 cranks on F8 startup"],["0","Immediate Move (Bypass Startup Delay)","Allows immediate throttle response without waiting for cranking sequence"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with UP #1616 & #4015)","rows":[["CV21 = 0","Disable F1–F8 on trailing units","Prevents trailing UP locomotives from blowing horn or ringing bell in MU/DPU consist"],["CV22 = 0","Disable F0/F9–F12 lighting on trailing units","Keeps directional headlights and ditch lights lit only on lead #6730"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Smooth 12.0 / 12.2 mph start at SS15"],
["3","Acceleration momentum","16","ESU uses 0.25 s per unit (16 = 4.0 s heavy mainline ramp)"],
["4","Deceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s freight braking)"],
["5","Maximum speed (Vhigh)","125","Trim from 255 (166.2/174.6 mph) down to ~65 scale mph ceiling"],
["6","Midpoint speed (Vmid)","60","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to S0540 defaults"],
["17 / 18","Extended address","218 / 74","Encodes long 4-digit address 6730"],
["19","Consist address","0","Set 1–127 when consisted with UP #1616 (Index 105) & #4015 (Index 108)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 6730); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 166.2 fwd / 174.6 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while GE 7FDL16 prime mover cranks"]
],
"volume": [
["259","Prime mover (GE 7FDL16 · S0540)","128 (0–128; CV31=16, CV32=1)"],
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
["1. Readback & S0540 check","Verify long address 6730 (CV17=218, CV18=74, CV29=34) and Manufacturer ID 151 (CV8); confirm Project S0540 is loaded."],
["2. Top-speed trim check","Lower CV5 (~125) and CV6 (~60) so SS126 scales down from 166.2/174.6 mph to ~65 scale mph."],
["3. Sound & ditch light check","Test F8 GE 7FDL16 four-stroke startup, F6 ditch lights, F4 dynamic brake blower, F2 Nathan K3HA horn, and F1 bell."]
],
"factoryScope": "ESU 58741 LokSound 5 Micro DCC Direct Kato USA (Project S0540 GE 7FDL16) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['109'], { addressText: '6730 (Long address · CV17=218, CV18=74, CV29=34)' });
addTrain(110, {
"addr": 375, "decType": "esu5",
"title": "Western Pacific #375 — Budd RDC-2 'Zephyrette' stainless-steel rail diesel car (Project S0584)",
"intro": [
"Built by the Budd Company in Philadelphia, Pennsylvania in 1950 (one of two Budd RDC-2 baggage-coach Rail Diesel Cars, #375 and #376, purchased by Western Pacific to inaugurate the tri-weekly 'Zephyrette' secondary passenger service on September 15, 1950 following discontinuance of the Royal Gorge), #375 was an 85-foot fluted stainless-steel self-propelled railcar powered by two underfloor 275 hp Detroit Diesel 6-110 inline six-cylinder engines (550 hp combined) driving through Allison torque-converter transmissions with Budd disc brakes.",
"Operating the 924-mile Oakland Pier–Feather River Canyon–Salt Lake City route three times weekly until service ended in 1960–1961 (one source dates final operation to 1960, while Western Pacific museum photo archives record formal train discontinuance on April 30, 1961), #375 is modeled in Kato's N-scale Set F (#106-3014) and equipped with an ESU 58923 LokSound 5 Nano wired decoder loaded with ESU Sound Project S0584 (Budd RDC Detroit Diesel 6-110), with STT anchors measuring 168.0 mph forward and 176.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [["Builder","The Budd Company, Red Lion Plant, Philadelphia, Pennsylvania (built 1950)"],["Model / class","Budd RDC-2 (#375 · 70-seat coach + 17-ft baggage compartment; Western Pacific 'Zephyrette')"],["Lineage & career","Western Pacific #375 (Sept 15, 1950 – 1960/Apr 30, 1961 Oakland–Salt Lake City 'Zephyrette')"],["Power / gauge","Diesel-hydraulic self-propelled railcar; 4 ft 8½ in standard gauge"],["Wheel arrangement","1A-A1 (two 2-axle Budd outside-swing-hanger trucks; inner axle of each truck powered)"]],
"Engine & transmission": [["Prime movers","Two underfloor Detroit Diesel 6-110 inline 6-cylinder two-stroke diesels (275 hp each; 550 hp total)"],["Transmission & top speed","Allison hydraulic torque converters with direct lockup; 85 mph design top speed"]],
"Dimensions & capacity": [["Length / height / width","85 ft 0 in over couplers; 14 ft 7 in height (over roof radiator blister); 10 ft 0 in width"],["Accommodation & weight","Nominal 70 reclining coach seats + 17 ft baggage section; ~112,800 lb light weight"]],
"Performance & braking": [["Braking & cooling","Budd AP101/disc brakes on all axles; roof-mounted engine cooling radiator pod; bi-directional cabs"]],
"Ownership, numbering & career": [["1950–1960/61","Western Pacific #375 — Tri-weekly Oakland–Oroville–Portola–Salt Lake City 'Zephyrette' (paired with #376)"]]
},
"refs": [["Western Pacific Railroad Museum (WPLives) — WP Budd RDC 'Zephyrette' #375/#376 Archive","wplives.org"],["Budd RDC Reference — The Five Types of Budd RDC (RDC-2 Specifications)","budd-rdc.org"],["Trains and Railroads — Western Pacific 'Zephyrette' Service History","trains-and-railroads.com"]],
"decoderRefs": [["ESU 58923 LokSound 5 Nano DCC Wired Product & Manual","esu.eu"],["ESU Sound Project S0584 — Budd RDC Detroit Diesel 6-110 Bulletin Reference","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #106-3014 (Rail Diesel Car Set F)"],["Model","Budd RDC-2 (#375 · Western Pacific Fluted Stainless Steel 'Zephyrette')"],["Decoder","ESU #58923 LokSound 5 Nano DCC (Wired) · Loaded Project S0584 (Budd RDC Detroit 6-110)"],["DCC Address","375 (Long Address · CV17=193, CV18=119, CV29=34/38)"]],
"speeds": [["Design maximum","85 mph (Detroit Diesel 6-110 twin-engine torque-converter rating)."],["Railroad-authorized max","WP timetable limits govern (Feather River Canyon 30–45 mph; Nevada desert 65–79 mph)."],["Recommended model top","75 scale mph open mainline / 40 scale mph Feather River Canyon curves."],["Mainline cruise","55–70 scale mph Nevada mainline / 30–40 mph Feather River Canyon."],["Station / yard / coupling","10–20 scale mph platform approach; 5–10 mph yard/turnouts; 2–4 mph coupling."],["STT measured SS126","168.0 mph forward / 176.0 mph reverse (December 1, 2026 snapshot; trim CV5 aggressively toward ~75 mph)."]],
"service": [["1950–1960/61 (Western Pacific)","Oakland–Feather River Canyon–Winnemucca–Salt Lake City tri-weekly 'Zephyrette' local/express"],["Consist pairing","Operated solo or MU-coupled with sister WP Budd RDC-2 #376 (Index 111)"],["Layout role","Bi-directional self-propelled stainless-steel Budd RDC-2 railcar (pairs with #376, Index 111)"]],
"eraRuns": [
{ "role": "1950–1961 · Western Pacific 'Zephyrette' Feather River Canyon & Nevada Local", "identity": "Western Pacific Budd RDC-2 #375 (solo or MU-coupled with sister #376, Index 111) serving canyon flag stops and desert towns.", "cars": "Self-propelled single car #375 or two-car MU consist (#375 + #376, Index 111) with no locomotive or separate coaches.", "prototype": "924-mile Oakland–Salt Lake City tri-weekly secondary passenger service from Sept 15, 1950 until 1960/April 30, 1961.", "model": "Trim CV5 (~135–145) and CV6 (~65) on both #375 and #376 so SS126 caps near 75 scale mph, and cruise at 55–70 mph.", "evidence": ["wplives.org","trains-and-railroads.com"] }
],
"ops": [
["Aggressive top-speed trim & #376 speed match (168.0 mph -> 75 mph)","Kato RDCs run over 2x prototype speed at CV5=255 (#375 hits 168.0/176.0 mph and #376 hits 160.3/162.7 mph); set CV5=140 and CV6=65 on both cars so they cap cleanly at ~75 scale mph and MU smoothly together."],
["Bi-directional double-ended RDC operation","RDC-2s have full operating cabs at both ends—no turning required at branch or terminal endpoints; F0 swaps white headlights and red marker lights automatically by direction."],
["Detroit Diesel 6-110 & Allison torque-converter audio (Project S0584)","Loaded project S0584 reproduces the twin inline-6 Detroit Diesel 6-110 rev-up and torque-converter lockup shift—use F9 Drive Hold to hold speed while revving engines on canyon grades."],
["MU consisting with sister WP RDC-2 #376 (Index 111)","When coupled with #376, disable F1 bell, F2 airhorn, and trailing end lights on #376 via CV21=0 / CV22=0."]
],
"equipment": [
["Prime movers","Twin underfloor Detroit Diesel 6-110 inline 6-cylinder diesels (550 hp combined; loaded ESU Sound Project S0584)."],
["Horn & bell","Budd RDC Wabco E-2 / Leslie airhorn (per loaded S0584 project) and RDC locomotive bell."],
["Lighting & interior","Directional white headlights and red marker lights at both ends (F0) plus illuminated passenger interior (AUX1)."]
],
"rec": [
["Address","CV17=193 / CV18=119","375 · Long address (CV29=34 or 38)","Active 4-digit address (375)"],
["Aggressive Vmax trim","CV5 = 140 / CV6 = 65","Trim SS126 from 168.0/176.0 mph down to ~75 scale mph","Matches 85 mph Budd RDC rating and speed-matches WP #376 (Index 111)"],
["Momentum","CV3=12 / CV4=10","3.0 s accel / 2.5 s decel railcar ramp","Smooth torque-converter starts and Budd disc-brake stops"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58923 PID motor parameters","Stabilizes low-speed platform creep across all 126 steps"]
],
"forms": [
{"label":"1950–61 Western Pacific 'Zephyrette' — Two-Car Budd RDC-2 MU Consist (#375 + #376)","direction":"left","units":[["#375","Lead Budd RDC-2 · WP","lead",110],["#376","Trailing Budd RDC-2 · WP","lead",111]],"groups":[[2,"1,100 hp self-propelled stainless Budd RDC-2 MU pair"]],"note":"Pairs your WP #375 (Index 110) directly with sister WP #376 (Index 111) from Kato Set #106-3014."},
{"label":"1950–61 Western Pacific 'Zephyrette' — Single Budd RDC-2 #375","direction":"left","units":[["#375","Budd RDC-2 · WP 'Zephyrette'","lead",110]],"groups":[[1,"550 hp self-propelled baggage-coach railcar"]],"note":"Single self-propelled RDC-2 car ideal for compact N-scale layouts and canyon flag stops."}
],
"design": "85 mph (Budd RDC-2)", "top": "75 mph mainline / 40 canyon", "cruise": "55–70 mph desert / 30–40 canyon",
"anchors": JSON.parse("[[15,11.2,10.9],[32,28.2,27.5],[63,71.6,69.5],[94,127.5,123.9],[126,168,176]]"),
"anchorNote": "STT snapshot, December 1, 2026. SS126 reaches 168.0 / 176.0 mph; trim CV5 (~140) and CV6 (~65) toward ~75 scale mph.",
"calibrationNote": "Reduce CV5 (~140) and CV6 (~65) so SS126 scales down from 168.0/176.0 mph to ~75 scale mph and matches sister WP #376 (Index 111).",
"photoCaption": "Kato N #106-3014 — Western Pacific Budd RDC-2 #375 'Zephyrette' (Project S0584)",
"decoderNote": "ESU #58923 LokSound 5 Nano DCC Wired (Manufacturer ID 151) · Loaded Project S0584 (Budd RDC Detroit Diesel 6-110).",
"saved": [["F0","Light"],["F1","Bell"],["F2","Horn"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Interior"],["F6","Mars / Aux"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights / Red Markers","Bell","Playable RDC Airhorn","Coupler Clank","Dynamic / Hydrodynamic Brake","AUX1 (Passenger Interior Lights)","AUX2","Flange Squeal","Twin Detroit 6-110 Startup / Mute (S0584)","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Conductor Signal","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional white headlights and red tail lights at both ends.","F5":"AUX1 passenger cabin interior lighting if wired.","F8":"Twin Detroit Diesel 6-110 engine startup/shutdown (Project S0584).","F9":"Drive Hold.","F10":"Independent Budd disc brake.","F12":"Headlight dimmer."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place uncoupled #375 on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","RDC surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV124","title":"Prime Mover Startup Delay & Logic (ESU LokSound 5)","rows":[["4","Startup Delay Enabled (Default)","Holds RDC stationary while Detroit 6-110 diesels crank on F8 startup"],["0","Immediate Move (Bypass Startup Delay)","Allows immediate throttle response without waiting for cranking sequence"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with WP RDC-2 #376)","rows":[["CV21 = 0","Disable F1–F8 on trailing #376","Prevents trailing RDC from blowing horn or ringing bell in two-car MU consist"],["CV22 = 0","Disable F0/F9–F12 end lights on trailing #376","Keeps active white/red end lights only on outer ends of coupled pair"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Smooth 11.2 / 10.9 mph crawl at SS15"],
["3","Acceleration momentum","12","ESU uses 0.25 s per unit (12 = 3.0 s railcar acceleration)"],
["4","Deceleration momentum","10","ESU uses 0.25 s per unit (10 = 2.5 s Budd disc-brake stop)"],
["5","Maximum speed (Vhigh)","140","Trim from 255 (168.0/176.0 mph) down to ~75 scale mph ceiling"],
["6","Midpoint speed (Vmid)","65","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to S0584 defaults"],
["17 / 18","Extended address","193 / 119","Encodes long 4-digit address 375"],
["19","Consist address","0","Set 1–127 when consisted with sister WP RDC-2 #376 (Index 111)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 375); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 168.0 fwd / 176.0 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while Detroit 6-110 engines crank"]
],
"volume": [
["259","Prime movers (Detroit 6-110 · S0584)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable RDC airhorn","140 (0–128; CV31=16, CV32=1)"],
["283","RDC bell","100 (0–128; CV31=16, CV32=1)"],
["299","Hydrodynamic / dynamic brake","95 (0–128; CV31=16, CV32=1)"],
["307","Roof radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Budd disc brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["No. 1 End Headlight / Markers","F0 (Fwd · Aux0f)","Directional white headlight & opposite-end red markers"],
["No. 2 End Headlight / Markers","F0 (Rev · Aux0r)","Directional white headlight & opposite-end red markers"],
["Passenger Cabin Interior","F5 (AUX1)","Interior coach lighting if wired on Kato RDC board"]
],
"bench": [
["1. Readback & S0584 check","Verify long address 375 (CV17=193, CV18=119, CV29=34) and Manufacturer ID 151 (CV8); confirm Project S0584 is loaded."],
["2. Top-speed trim & #376 match","Lower CV5 (~140) and CV6 (~65) so SS126 scales down from 168.0/176.0 mph to ~75 scale mph and matches #376 (Index 111)."],
["3. Sound & bi-directional light check","Test F8 Detroit 6-110 startup, F2 RDC horn, F1 bell, and F0 directional white/red end lighting."]
],
"factoryScope": "ESU 58923 LokSound 5 Nano DCC Wired (Project S0584 Budd RDC Detroit 6-110) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['110'], { addressText: '375 (Long address · CV17=193, CV18=119, CV29=34)' });
addTrain(111, {
"addr": 376, "decType": "esu5",
"title": "Western Pacific #376 — Budd RDC-2 'Zephyrette' stainless-steel rail diesel car (Project S0584)",
"intro": [
"Built by the Budd Company in Philadelphia, Pennsylvania in 1950 as the companion unit to WP #375 (Index 110), Western Pacific #376 was an 85-foot fluted stainless-steel Budd RDC-2 baggage-coach Rail Diesel Car powered by two underfloor 275 hp Detroit Diesel 6-110 inline six-cylinder engines (550 hp combined) with Allison torque converters and Budd disc brakes. Assigned to Western Pacific's tri-weekly 924-mile 'Zephyrette' service between Oakland Pier and Salt Lake City via the Feather River Canyon from September 15, 1950 until discontinuance in 1960–1961, #376 operated both as a single car and MU-coupled with sister #375.",
"This Kato N-scale model (second car of Set F #106-3014) is equipped with an ESU 58923 LokSound 5 Nano wired decoder loaded with ESU Sound Project S0584 (Budd RDC Detroit Diesel 6-110), with STT anchors measuring 160.3 mph forward and 162.7 mph reverse at SS126—closely matched to sister #375 (Index 110)."
],
"specs": {
"Identity & production": [["Builder","The Budd Company, Red Lion Plant, Philadelphia, Pennsylvania (built 1950)"],["Model / class","Budd RDC-2 (#376 · 70-seat coach + 17-ft baggage compartment; Western Pacific 'Zephyrette')"],["Lineage & career","Western Pacific #376 (Sept 15, 1950 – 1960/Apr 30, 1961 Oakland–Salt Lake City 'Zephyrette')"],["Power / gauge","Diesel-hydraulic self-propelled railcar; 4 ft 8½ in standard gauge"],["Wheel arrangement","1A-A1 (two 2-axle Budd outside-swing-hanger trucks; inner axle of each truck powered)"]],
"Engine & transmission": [["Prime movers","Two underfloor Detroit Diesel 6-110 inline 6-cylinder two-stroke diesels (275 hp each; 550 hp total)"],["Transmission & top speed","Allison hydraulic torque converters with direct lockup; 85 mph design top speed"]],
"Dimensions & capacity": [["Length / height / width","85 ft 0 in over couplers; 14 ft 7 in height (over roof radiator blister); 10 ft 0 in width"],["Accommodation & weight","Nominal 70 reclining coach seats + 17 ft baggage section; ~112,800 lb light weight"]],
"Performance & braking": [["Braking & cooling","Budd AP101/disc brakes on all axles; roof-mounted engine cooling radiator pod; bi-directional cabs"]],
"Ownership, numbering & career": [["1950–1960/61","Western Pacific #376 — Tri-weekly Oakland–Oroville–Portola–Salt Lake City 'Zephyrette' (paired with #375)"]]
},
"refs": [["Western Pacific Railroad Museum (WPLives) — WP Budd RDC 'Zephyrette' #375/#376 Archive","wplives.org"],["Budd RDC Reference — The Five Types of Budd RDC (RDC-2 Specifications)","budd-rdc.org"],["Trains and Railroads — Western Pacific 'Zephyrette' Service History","trains-and-railroads.com"]],
"decoderRefs": [["ESU 58923 LokSound 5 Nano DCC Wired Product & Manual","esu.eu"],["ESU Sound Project S0584 — Budd RDC Detroit Diesel 6-110 Bulletin Reference","esu.eu"]],
"owned": [["Scale / Maker","N (1:160) · Kato #106-3014 (Rail Diesel Car Set F)"],["Model","Budd RDC-2 (#376 · Western Pacific Fluted Stainless Steel 'Zephyrette')"],["Decoder","ESU #58923 LokSound 5 Nano DCC (Wired) · Loaded Project S0584 (Budd RDC Detroit 6-110)"],["DCC Address","376 (Long Address · CV17=193, CV18=120, CV29=34/38)"]],
"speeds": [["Design maximum","85 mph (Detroit Diesel 6-110 twin-engine torque-converter rating)."],["Railroad-authorized max","WP timetable limits govern (Feather River Canyon 30–45 mph; Nevada desert 65–79 mph)."],["Recommended model top","75 scale mph open mainline / 40 scale mph Feather River Canyon curves (speed-matched to #375)."],["Mainline cruise","55–70 scale mph Nevada mainline / 30–40 mph Feather River Canyon."],["STT measured SS126","160.3 mph forward / 162.7 mph reverse (December 1, 2026 snapshot; trim CV5 aggressively toward ~75 mph)."]],
"service": [["1950–1960/61 (Western Pacific)","Oakland–Feather River Canyon–Winnemucca–Salt Lake City tri-weekly 'Zephyrette' local/express"],["Consist pairing","MU-coupled with sister WP Budd RDC-2 #375 (Index 110) or operated solo"],["Layout role","Companion self-propelled stainless-steel Budd RDC-2 railcar paired with #375 (Index 110)"]],
"eraRuns": [
{ "role": "1950–1961 · Western Pacific 'Zephyrette' Two-Car Budd RDC-2 MU Consist (#375 + #376)", "identity": "Western Pacific Budd RDC-2 #376 coupled behind sister #375 (Index 110) on holiday/peak-travel 'Zephyrette' schedules.", "cars": "Two-car stainless-steel Budd RDC-2 MU consist (#375 + #376, Index 110) with 1,100 hp combined output.", "prototype": "Budd RDCs featured full MU cab controls so one engineer operated both cars seamlessly.", "model": "Consist #376 with #375 via CV19, mute trailing horn/bell/end lights via CV21=0 / CV22=0, and cruise at 55–70 mph.", "evidence": ["wplives.org","trains-and-railroads.com"] }
],
"ops": [
["Exact speed-match pairing with sister WP #375 (Index 110)","STT anchors across SS15–SS126 are nearly identical (#376 is 11.6–160.3 mph vs. #375's 11.2–168.0 mph); set CV5=140 and CV6=65 on both cars so they cap at ~75 scale mph and run smoothly in MU."],
["Two-car MU lighting & sound discipline","When coupled behind #375 (Index 110), set CV21=0 and CV22=0 on #376 so its inner end headlight doesn't shine into #375's vestibule and only lead #375 sounds the horn and bell while all four Detroit 6-110 engines rumble."],
["Detroit Diesel 6-110 & Allison torque-converter audio (Project S0584)","Use F9 Drive Hold to hold speed while revving the twin inline-6 diesels on canyon grades."],
["Station, yard & coupling speed discipline","Approach platforms at 10–20 scale mph, restrict yard turnouts to 5–10 mph, and couple at 2–4 mph."]
],
"equipment": [
["Prime movers","Twin underfloor Detroit Diesel 6-110 inline 6-cylinder diesels (550 hp combined; loaded ESU Sound Project S0584)."],
["Horn & bell","Budd RDC Wabco E-2 / Leslie airhorn (per loaded S0584 project) and RDC locomotive bell."],
["Lighting & interior","Directional white headlights and red tail lights at both ends (F0) plus illuminated passenger interior (AUX1)."]
],
"rec": [
["Address","CV17=193 / CV18=120","376 · Long address (CV29=34 or 38)","Active 4-digit address (376)"],
["Aggressive Vmax trim","CV5 = 140 / CV6 = 65","Trim SS126 from 160.3/162.7 mph down to ~75 scale mph","Speed-matches sister WP #375 (Index 110) across all 126 steps"],
["MU Consist Mask","CV21 = 0 / CV22 = 0","Mute horn, bell & inner end lights when coupled with #375","Keeps all four Detroit 6-110 engines audible without duplicate horns/lights"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate ESU 58923 PID motor parameters","Stabilizes low-speed platform creep across all 126 steps"]
],
"forms": [
{"label":"1950–61 Western Pacific 'Zephyrette' — Two-Car Budd RDC-2 MU Consist (#375 + #376)","direction":"left","units":[["#375","Lead Budd RDC-2 · WP","lead",110],["#376","Trailing Budd RDC-2 · WP","lead",111]],"groups":[[2,"1,100 hp self-propelled stainless Budd RDC-2 MU pair"]],"note":"Pairs your WP #376 (Index 111) directly with sister WP #375 (Index 110) from Kato Set #106-3014."}
],
"design": "85 mph (Budd RDC-2)", "top": "75 mph (matched to #375)", "cruise": "55–70 mph desert / 30–40 canyon",
"anchors": JSON.parse("[[15,11.6,11.2],[32,29.1,28.3],[63,74.2,72.2],[94,130.6,130.2],[126,160.3,162.7]]"),
"anchorNote": "STT snapshot, December 1, 2026. SS126 reaches 160.3 / 162.7 mph; trim CV5 (~140) and CV6 (~65) to match sister WP #375 around ~75 scale mph.",
"calibrationNote": "Reduce CV5 (~140) and CV6 (~65) so SS126 scales down from 160.3/162.7 mph to ~75 scale mph and matches sister WP #375 (Index 110).",
"photoCaption": "Kato N #106-3014 — Western Pacific Budd RDC-2 #376 'Zephyrette' (Project S0584)",
"decoderNote": "ESU #58923 LokSound 5 Nano DCC Wired (Manufacturer ID 151) · Loaded Project S0584 (Budd RDC Detroit Diesel 6-110).",
"saved": [["F0","Light"],["F1","Bell (Mask)"],["F2","Horn (Mask)"],["F3","Coupler"],["F4","Dyn Brake"],["F5","Interior"],["F6","Mars / Aux"],["F7","Flange"],["F8","Startup"],["F9","Drive Hold"],["F10","Ind Brake"],["F11","Fan"],["F12","Fader"]],
"fnFactory": ["Directional Headlights / Red Markers","Bell (Mute via CV21=0 in MU)","Playable RDC Airhorn (Mute via CV21=0 in MU)","Coupler Clank","Dynamic / Hydrodynamic Brake","AUX1 (Passenger Interior Lights)","AUX2","Flange Squeal","Twin Detroit 6-110 Startup / Mute (S0584)","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Conductor Signal","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional white headlights and red tail lights (disable via CV22=0 when coupled behind #375).","F5":"AUX1 passenger cabin interior lighting if wired.","F8":"Twin Detroit Diesel 6-110 engine startup/shutdown (Project S0584).","F9":"Drive Hold.","F10":"Independent Budd disc brake.","F12":"Headlight dimmer."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[["Step 1","Place uncoupled #376 on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"],["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"],["Step 3","Press F1","RDC surges forward ~1 second to calibrate motor PID values (CV51–CV56)"]]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU Behind WP RDC-2 #375)","rows":[["CV21 = 0","Disable F1–F8 on trailing #376 (Recommended)","Prevents trailing RDC from blowing horn or ringing bell while keeping Detroit 6-110 engines active"],["CV22 = 0","Disable F0/F9–F12 end lights on trailing #376","Prevents inner end headlight from shining into #375's vestibule"]]},
{"cv":"CV124","title":"Prime Mover Startup Delay & Logic (ESU LokSound 5)","rows":[["4","Startup Delay Enabled (Default)","Holds RDC stationary while Detroit 6-110 diesels crank on F8 startup"],["0","Immediate Move (Bypass Startup Delay)","Allows immediate throttle response without waiting for cranking sequence"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Smooth 11.6 / 11.2 mph crawl at SS15"],
["3","Acceleration momentum","12","Match #375 (12 = 3.0 s railcar acceleration)"],
["4","Deceleration momentum","10","Match #375 (10 = 2.5 s Budd disc-brake stop)"],
["5","Maximum speed (Vhigh)","140","Trim from 255 (160.3/162.7 mph) down to ~75 scale mph to match #375"],
["6","Midpoint speed (Vmid)","65","Linear midpoint between CV2 and CV5"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to S0584 defaults"],
["17 / 18","Extended address","193 / 120","Encodes long 4-digit address 376"],
["19","Consist address","0","Set 1–127 when consisted with sister WP RDC-2 #375 (Index 110)"],
["21 / 22","Consist function active","0 / 0","Set 0 so horn, bell, and end lights respond only on lead #375"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 376); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["63","Master volume","120","Range 0–192; slightly lower to balance twin-RDC engine volume"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 160.3 fwd / 162.7 rev"],
["124","Extended configuration","4","Bit 2 enables startup delay while Detroit 6-110 engines crank"]
],
"volume": [
["259","Prime movers (Detroit 6-110 · S0584)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable RDC airhorn","140 (0–128; CV31=16, CV32=1)"],
["283","RDC bell","100 (0–128; CV31=16, CV32=1)"],
["299","Hydrodynamic / dynamic brake","95 (0–128; CV31=16, CV32=1)"],
["307","Roof radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Budd disc brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["No. 1 End Headlight / Markers","F0 (Fwd · Solo)","Directional white headlight & opposite-end red markers (disable via CV22=0 in MU)"],
["No. 2 End Headlight / Markers","F0 (Rev · Solo)","Directional white headlight & opposite-end red markers (disable via CV22=0 in MU)"],
["Passenger Cabin Interior","F5 (AUX1)","Interior coach lighting if wired on Kato RDC board"]
],
"bench": [
["1. Readback & S0584 check","Verify long address 376 (CV17=193, CV18=120, CV29=34) and Manufacturer ID 151 (CV8); confirm Project S0584 is loaded."],
["2. Top-speed trim & #375 match","Lower CV5 (~140) and CV6 (~65) so SS126 scales down from 160.3/162.7 mph to ~75 scale mph and matches #375 (Index 110)."],
["3. MU consist verification","Verify CV21=0 and CV22=0 when coupled behind #375 so all four Detroit 6-110 engines rumble without duplicate horns/lights."]
],
"factoryScope": "ESU 58923 LokSound 5 Nano DCC Wired (Project S0584 Budd RDC Detroit 6-110) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['111'], { addressText: '376 (Long address · CV17=193, CV18=120, CV29=34)' });