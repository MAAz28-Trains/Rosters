// === BATCH_076_081.JS: INDICES 76-81 ===
addTrain(76, {
"addr": 9961, "decType": "esu5",
"title": "Chicago, Burlington & Quincy #9961B — EMD F3B Kato silver booster (ESU LokPilot 5 Widebody)",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in October 1947 (EMD serial 4431), CB&Q #9961B was the cabless B-unit booster of the Burlington Route's #9961A-B-C three-unit stainless-silver F3 A-B-A set purchased for the Chicago–Denver segment of the inaugural California Zephyr. Built without dynamic brakes and equipped with a Vapor-Clarkson steam-heating boiler, #9961B was converted to freight service in 1955 (boilers removed, regeared from passenger gearing to 62:15 freight gearing, and later repainted grayback while retaining its #9961B road number) before being traded to EMD in October 1963 toward GP35 locomotives.",
"Hardware identity note: This Kato N-scale model (#176-1307) carries ESU catalog #59941 (LokPilot 5 Micro DCC Direct Kato USA Widebody, non-sound motor/function board). Although an earlier inventory note labeled this board as LokSound, ESU catalog #59941 is strictly the non-sound LokPilot 5 Widebody board—pair it behind your sound-equipped Kato #9960C (Index 72) or #9962C (Index 77). STT anchors measure 148.0 mph forward and 164.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [ ["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (EMD serial 4431; built October 1947)"], ["Model / class","EMD F3B Phase II (B-B 1,500-hp cabless booster; CB&Q #9960–#9962 California Zephyr group)"], ["Lineage & disposition","CB&Q #9961B (Oct 1947 passenger → 1955 freight conversion → Oct 1963 traded toward GP35s)"], ["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"], ["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"] ],
"Engine & electrical": [ ["Prime mover","EMD 16-567BC Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm; non-turbo)"], ["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D17 / D27 DC traction motors"], ["Gearing & max speed","58:19 / 57:20 (83–95 mph passenger gearing 1947–1955); regeared to 62:15 (65 mph freight) in 1955"] ],
"Dimensions & capacity": [ ["Length / height / width","50 ft 0 in over couplers (cabless B-unit); 15 ft 0 in height; 10 ft 8 in width"], ["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"], ["Weight & adhesion","225,000–242,000 lb working order (100% adhesive weight on four powered axles)"], ["Fuel & boiler water","1,200 US gal diesel fuel · Vapor-Clarkson steam boiler water tank (1947–1955 passenger era only)"] ],
"Performance & braking": [ ["Continuous speed by gearing","65:12 12 mph; 62:15 15.5 mph (40,000 lbf); 58:19 21 mph; 57:20 22.5 mph; 56:21 24.5 mph"], ["Braking & train heat","Westinghouse 24RL air brakes; NO dynamic brakes installed; steam generator 1947–1955 (removed 1955)"] ],
"Ownership, numbering & career": [ ["1947–1955","CB&Q #9961B (Silver paint) — California Zephyr middle booster (#9961A-B-C)"], ["1955–1963","Converted to freight gearing, boiler removed, repainted grayback; traded to EMD Oct 1963 toward GP35s"] ]
},
"refs": [ ["Burlington Route Historical Society — F3 Diesel Roster (#9961B serial 4431 & 1963 GP35 trade)","burlingtonroute.org"], ["Streamliner Schedules — June 1950 California Zephyr Timetable (Chicago–Denver)","streamlinerschedules.com"], ["EMD F3 Operating Manual (OM-1) — Gearing & Continuous Speed Reference","chartertoconductor.com"] ],
"decoderRefs": [ ["ESU 59941 LokPilot 5 Micro DCC Direct Kato USA Widebody Product Page","esu.eu"], ["ESU LokPilot 5 Family Instruction Manual","esu.eu"] ],
"owned": [ ["Scale / Maker","N (1:160) · Kato #176-1307"], ["Model","EMD F3B (#9961B · CB&Q Silver California Zephyr Booster — Kato Edition)"], ["Decoder","ESU #59941 LokPilot 5 Micro DCC Direct Kato USA Widebody (Non-Sound Motor & Function)"], ["DCC Address","9961 (Long Address · CV17=230, CV18=233, CV29=34/38)"] ],
"speeds": [ ["Design maximum","83–95 mph passenger gearing (1947–1955) / 65 mph at 62:15 freight gearing (1955–1963)."], ["Schedule comparator","June 1950 California Zephyr Chicago–Denver: 58.0 mph scheduled average incl. stops."], ["Recommended model top","80 scale mph passenger ceiling / 60 scale mph freight ceiling (speed-matched to Kato A-unit)."], ["Mainline cruise","60–75 scale mph California Zephyr passenger / 40–55 scale mph freight."], ["STT measured SS126","148.0 mph forward / 164.0 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~80 mph)."] ],
"service": [ ["1947–1955 (Passenger)","Middle booster in #9961A-B-C silver A-B-A set on the California Zephyr"], ["1955–1963 (Freight)","Regeared freight booster on CB&Q mainline manifests until Oct 1963 GP35 trade-in"], ["Layout role","Non-sound motorized Kato Widebody F3B booster paired behind Kato #9960C (72) or #9962C (77)"] ],
"eraRuns": [
{ "role": "1949–1955 · Silver California Zephyr Booster (Kato A-B-A Set)", "identity": "Kato #9961B silver F3B booster coupled behind sound-equipped Kato #9960C (Index 72) or #9962C (Index 77) on the California Zephyr.", "cars": "Budd stainless-steel Vista-Dome chair cars, Vista-Dome buffet-lounge, diner, 10-6 sleepers & Vista-Dome observation.", "prototype": "Supplied 1,500 hp traction plus extra Vapor-Clarkson steam-heating boiler capacity for 11-car Zephyr consists.", "model": "Run CV54=0 + F1 BEMF calibration, trim CV5 (~145–155) to cap SS126 near 80 scale mph, and consist via CV19.", "evidence": ["burlingtonroute.org"] },
{ "role": "1955–1963 · Post-Conversion CB&Q Mainline Freight Booster", "identity": "Regeared freight F3B booster running in multi-unit F3/F7 freight lashups across the Burlington system.", "cars": "CB&Q 40ft & 50ft boxcars, BREX/WFEX reefers, covered grain hoppers, open-top hoppers & CB&Q steel waycar.", "prototype": "Operated in multi-unit freight sets until October 1963 trade-in toward GP35s.", "model": "Run coupled behind a Kato F3A on mainline freight consists at 40–55 scale mph.", "evidence": ["burlingtonroute.org"] }
],
"ops": [
["Non-sound LokPilot 5 Widebody setup","ESU #59941 is a motor/function-only LokPilot 5 board (no sound)—do NOT write LokSound sound-slot CVs (CV63 or CV163–168)."],
["BEMF auto-tune & speed-matching to Kato A-units","STT SS126 reaches 148.0/164.0 mph; run CV54=0 + F1 uncoupled and trim CV5 (~145–155) to match your Kato F3A around 80 scale mph."],
["Momentum matching for smooth MU coupling","Set CV3=16 and CV4=14 to match your lead Kato F3A acceleration and braking curves."],
["Cabless B-unit orientation check","Verify motor direction matches lead F3A when coupled; invert CV29 bit 0 only if running backwards relative to lead unit."]
],
"equipment": [
["Prime mover","EMD 16-567BC Roots-blown V16 (1,500 hp prototype; model is silent LokPilot 5 DCC booster without speaker)."],
["Train heating & braking","Prototype carried Vapor-Clarkson steam generator (removed 1955) and Westinghouse 24RL air brakes (no dynamic brakes)."],
["Control","ESU #59941 LokPilot 5 Micro DCC Direct Kato USA Widebody motor/function board (Manufacturer ID 151)."]
],
"rec": [
["Address / Consist","CV17=230 / CV18=233 (or CV19)","9961 · Long address (use CV19 when consisted)","Active 4-digit address 9961; pair with #9960C or #9962C via CV19"],
["Top speed match","CV5 = 150","Trim SS126 from 148.0/164.0 mph down to ~80 scale mph","Speed-matches #9961B directly to Kato F3A lead units"],
["Momentum match","CV3=16 / CV4=14","Match Kato F3A acceleration & braking rates","Prevents coupler slack surging during MU starts and stops"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate LokPilot 5 PID motor parameters","Ensures smooth low-speed MU tracking with lead F3A"]
],
"forms": [
{"label":"1949–55 CB&Q California Zephyr — Kato Silver A-B-A F3 Set","direction":"left","units":[ ["#9960C","Lead F3A · Kato","lead",72], ["#9961B","F3B Booster · Kato","box",76], ["#9962C","Trailing F3A · Kato","lead",77], ["Baggage","Budd Stainless","box",null], ["Dome Coach","Vista-Dome Chair","dome",null], ["Diner","Budd Stainless","box",null], ["Sleeper","Budd 10-6","box",null], ["Observation","Vista-Dome Tail","observation",null] ],"groups":[ [3,"4,500 hp Kato silver F3 A-B-A power"], [5,"Budd stainless-steel California Zephyr consist"] ],"note":"Forms a complete 3-unit Kato silver California Zephyr A-B-A set (#9960C + #9961B + #9962C)."},
{"label":"1955–63 Post-Conversion CB&Q Freight Lashup — Kato A-B Consist","direction":"left","units":[ ["#9960C","Lead F3A · CB&Q","lead",72], ["#9961B","F3B Booster","box",76], ["Boxcar","Burlington Route","box",null], ["Covered Hopper","CB&Q Grain","hopper",null], ["Waycar","CB&Q Steel Caboose","caboose",null] ],"groups":[ [2,"3,000 hp Kato F3A + F3B power"], [3,"Mainline freight consist"] ],"note":"Represents post-1955 freight service prior to Oct 1963 GP35 trade-in."}
],
"design": "83–95 mph pass / 65 frt", "top": "80 mph (matched to Kato F3A)", "cruise": "60–75 mph Zephyr",
"anchors": [ [15,20.2,19.7], [32,46.7,45.3], [63,109.7,107.5], [94,143.2,157.4], [126,148,164] ],
"anchorNote": "STT snapshot, December 1, 2026. SS126 reaches 148.0 / 164.0 mph; lower CV5 (~145–155) to match Kato F3A units around 80 scale mph.",
"calibrationNote": "Run CV54=0 + F1 uncoupled and trim CV5 (~145–155) so SS126 caps around ~80 scale mph and matches #9960C / #9962C.",
"photoCaption": "Kato N #176-1307 — CB&Q EMD F3B #9961B (Silver Booster)",
"decoderNote": "ESU #59941 LokPilot 5 Micro DCC Direct Kato USA Widebody (Manufacturer ID 151) · Non-sound motor & function decoder.",
"saved": [ ["F0","Light"], ["F3","Switching"] ],
"fnFactory": ["AUX0f / AUX0r (No lamps in B-unit)","AUX1","AUX2","Switching Mode (Half Speed)","Momentum Off"],
"functionNotes": {"F3":"Switching mode (50% speed reduction) if mapped in LokPilot 5.","F4":"Momentum bypass if mapped."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokPilot 5 Automatic BEMF Motor Calibration","rows":[ ["Step 1","Place uncoupled #9961B on ~4 ft straight level track","Ensure clear track ahead before running auto-tune"], ["Step 2","Program CV54 = 0 on main (POM)","Sets LokPilot 5 into one-shot BEMF auto-calibration mode"], ["Step 3","Press F1","Booster surges forward ~1 second to calibrate motor PID values (CV51–CV56)"] ]},
{"cv":"CV29","title":"Address Mode, Orientation & Analog Conversion (LokPilot 5 Widebody)","rows":[ ["34","Long Address 9961 · Normal Direction · Analog Off (Recommended)","Standard orientation with 4-digit address 9961"], ["35","Long Address 9961 · Reversed Motor Direction · Analog Off","Use ONLY if #9961B chassis runs backwards relative to lead F3A"] ]},
{"cv":"CV3 / CV4 / CV5","title":"MU Speed & Momentum Matching to Kato F3A Lead Units","rows":[ ["CV5 = 150","Match 80 mph Top Speed with Kato F3A","Prevents booster from pushing or dragging lead A-unit at cruising speed"], ["CV3=16 / CV4=14","Match Lead F3A Acceleration & Braking","Ensures identical throttle ramp during starts and station stops"] ]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Lower slightly if needed to match lead F3A crawl at SS1"],
["3","Acceleration momentum","16","Match lead F3A (16 = 4.0 s ramp)"],
["4","Deceleration momentum","14","Match lead F3A (14 = 3.5 s stop)"],
["5","Maximum speed (Vhigh)","150","Lower from 255 (148.0/164.0 mph) to match Kato F3A around ~80 scale mph"],
["6","Midpoint speed (Vmid)","70","Linear midpoint speed curve"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional factory reset"],
["17 / 18","Extended address","230 / 233","Encodes long 4-digit address 9961"],
["19","Consist address","0","Set 1–127 when consisted with Kato #9960C or #9962C"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 9961); set 35 only to reverse motor polarity"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 148.0 fwd / 164.0 rev"]
],
"volume": [
["Audio capability","None","Non-sound LokPilot 5 Widebody motor/function board","Do not apply LokSound sound-slot CVs to ESU 59941"]
],
"lights": [
["Cabless F3B Booster","None","No headlight lamps installed on prototype or Kato F3B booster shell"]
],
"bench": [
["1. Readback & direction check","Verify address 9961 (CV17=230, CV18=233, CV29=34) and confirm #9961B moves in the exact same direction as lead F3A."],
["2. BEMF & speed-match calibration","Run CV54=0 + F1 uncoupled, then trim CV5 (~150) until #9961B matches Kato F3A (~80 scale mph at SS126)."],
["3. Coupled A-B-A trial run","Couple #9960C + #9961B + #9962C and verify smooth, slack-free starts and stops."]
],
"factoryScope": "ESU 59941 LokPilot 5 Micro DCC Direct Kato USA Widebody (Non-Sound) reference",
"volumeScope": "Non-sound motor & function decoder"
});
Object.assign(window.b2Profile['76'], { addressText: '9961 (Long address · CV17=230, CV18=233, CV29=34)' });
addTrain(77, {
"addr": 9962, "decType": "esu5",
"title": "Chicago, Burlington & Quincy #9962C — EMD F3A silver California Zephyr & grayback cab unit",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in October 1947 (EMD serial 4429), CB&Q #9962C was the cab unit of the Burlington Route's third three-unit stainless-silver F3 A-B-A set (#9962A-B-C) purchased specifically for the Chicago–Denver segment of the California Zephyr (averaging 58.0 mph including stops across 1,034 miles in 17 h 50 min per June 1950 timetables). Built without dynamic brakes and equipped with Vapor-Clarkson steam-heating boilers, #9962C was converted to freight service in 1955 (boilers removed, regeared to 62:15 freight gearing, and later repainted grayback while retaining its #9962C road number) until being traded to EMD in August 1964 toward GP35 locomotives.",
"This Kato N-scale model (#176-1312) carries an ESU 58941 LokSound 5 Micro DCC Direct Kato USA Widebody sound decoder, with STT anchors measuring 180.0 mph forward and 145.0 mph reverse at SS126—ready to pair with #9962B F3B (Index 78) or run as the trailing A-unit in a full California Zephyr A-B-A lashup."
],
"specs": {
"Identity & production": [ ["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (EMD serial 4429; built October 1947)"], ["Model / class","EMD F3A Phase II (B-B 1,500-hp streamlined cab unit; CB&Q #9960–#9962 California Zephyr group)"], ["Lineage & disposition","CB&Q #9962C (Oct 1947 passenger → 1955 freight conversion → Aug 1964 traded toward GP35s)"], ["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"], ["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"] ],
"Engine & electrical": [ ["Prime mover","EMD 16-567BC Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm; non-turbo)"], ["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D17 / D27 DC traction motors"], ["Gearing & max speed","58:19 / 57:20 (83–95 mph as-built passenger gearing); regeared to 62:15 (65 mph freight) in 1955"] ],
"Dimensions & capacity": [ ["Length / height / width","50 ft 8 in over couplers; 15 ft 0 in height; 10 ft 8 in width"], ["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"], ["Weight & adhesion","230,000–248,000 lb working order (100% adhesive weight on four powered axles)"], ["Fuel & boiler water","1,200 US gal diesel fuel · Vapor-Clarkson steam boiler water tank (1947–1955 passenger era only)"] ],
"Performance & braking": [ ["Continuous speed by gearing","65:12 12 mph; 62:15 15.5 mph (40,000 lbf); 58:19 21 mph; 57:20 22.5 mph; 56:21 24.5 mph"], ["Braking & train heat","Westinghouse 24RL air brakes; NO dynamic brakes installed; steam generator 1947–1955 (removed 1955)"] ],
"Ownership, numbering & career": [ ["1947–1955","CB&Q #9962C (Silver paint) — California Zephyr A-B-A power (#9962A-B-C) Chicago–Denver"], ["1955–1964","Converted to freight gearing, steam boiler removed, repainted grayback; traded to EMD Aug 1964 toward GP35s"] ]
},
"refs": [ ["Burlington Route Historical Society — F3 Diesel Roster (#9962C serial 4429 & 1964 GP35 trade)","burlingtonroute.org"], ["Streamliner Schedules — June 1950 California Zephyr Timetable (Chicago–Denver)","streamlinerschedules.com"], ["EMD F3 Operating Manual (OM-1) — Gearing & Continuous Speed Reference","chartertoconductor.com"] ],
"decoderRefs": [ ["ESU 58941 LokSound 5 Micro DCC Direct Kato USA Widebody Product Page","tonystrains.com"], ["ESU Bulletin S0711 — EMD 16-567BC 2EXH Non-Turbo Sound Project","esu.eu"] ],
"owned": [ ["Scale / Maker","N (1:160) · Kato #176-1312"], ["Model","EMD F3A (#9962C · CB&Q Silver California Zephyr Scheme)"], ["Decoder","ESU #58941 LokSound 5 Micro DCC Direct Kato USA Widebody · EMD 16-567BC (S0711)"], ["DCC Address","9962 (Long Address · CV17=230, CV18=234, CV29=34/38)"] ],
"speeds": [ ["Design maximum","83–95 mph passenger gearing (1947–1955) / 65 mph at 62:15 freight gearing (1955–1964)."], ["Schedule comparator","June 1950 California Zephyr Chicago–Denver: 58.0 mph scheduled average incl. stops."], ["Recommended model top","80 scale mph passenger ceiling / 60 scale mph post-1955 freight ceiling."], ["Mainline cruise","60–75 scale mph California Zephyr passenger / 40–55 scale mph freight."], ["Station / yard / coupling","10–20 scale mph platform approach; 5–10 mph yard/turnouts; 2–4 mph coupling."], ["STT measured SS126","180.0 mph forward / 145.0 mph reverse (December 1, 2026 snapshot; trim CV5 & fwd/rev trim)."] ],
"service": [ ["1947–1955 (Passenger)","A-B-A silver set (#9962A-B-C) leading the California Zephyr between Chicago and Denver"], ["1955–1964 (Freight)","Regeared freight power (boilers removed, later grayback paint) on CB&Q mainline manifests"], ["Layout role","Lead or trailing silver F3A cab unit paired with #9962B F3B booster (Index 78)"] ],
"eraRuns": [
{ "role": "1949–1955 · Silver California Zephyr Flagship Service (A-B-A Set)", "identity": "CB&Q #9962C F3A (Silver paint with steam generator, NO dynamic brakes) leading #9962A-B-C on the Chicago–Denver California Zephyr.", "cars": "Budd stainless-steel Vista-Dome chair cars, Vista-Dome buffet-lounge, diner, 10-6 sleepers & Vista-Dome observation.", "prototype": "4,500 hp A-B-A silver F3 sets averaged 58.0 mph incl. stops across Illinois, Iowa, and Nebraska.", "model": "Pair #9962C with #9962B F3B (Index 78), trim CV5 (~135–145) and forward trim CV66 (~105) to balance fwd/rev near 80 scale mph.", "evidence": ["burlingtonroute.org","streamlinerschedules.com"] },
{ "role": "1955–1964 · Post-Conversion CB&Q Mainline Freight Service", "identity": "Regeared to 62:15 (65 mph) in 1955 with steam generator removed and later repainted grayback while keeping #9962C number.", "cars": "CB&Q 40ft & 50ft boxcars, BREX/WFEX reefers, covered grain hoppers, open-top hoppers & CB&Q red/silver steel waycar.", "prototype": "Operated in multi-unit F3/F7 freight sets until August 1964 trade-in toward GP35s.", "model": "Run #9962C + #9962B on a mainline freight consist at 40–55 scale mph.", "evidence": ["burlingtonroute.org"] }
],
"ops": [
["Forward vs. reverse speed trim calibration","STT SS94–SS126 runs faster forward (176.0/180.0 mph) than reverse (142.8/145.0 mph); trim CV5 (~140) and set forward trim CV66 (~105) so both directions cap cleanly near 80 scale mph."],
["NO dynamic brakes on CB&Q #9960–#9962","Burlington Route Historical Society confirms #9960–#9962 lacked dynamic brakes—set CV167=1 and omit dynamic-brake grid blower sounds."],
["Steam generator vs. freight conversion","Reproduce Vapor-Clarkson steam-generator heating for 1947–1955 California Zephyr runs (never modern HEP); boilers were removed in 1955."],
["A-B-A consist lighting & horn masking","When running #9962C as the trailing A-unit behind #9960C + #9961B, mute #9962C's horn, bell, and nose headlights via CV21=0 and CV22=0."],
["Station, yard & coupling speed control","Approach platforms at 10–20 scale mph, restrict yard turnouts to 5–10 mph, and couple at 2–4 mph."]
],
"equipment": [
["Prime mover","EMD 16-567BC Roots-blown V16 (1,500 hp non-turbo; ESU Sound Project S0711)."],
["Horn & bell","Classic CB&Q Leslie A-200 single-chime (1947 as-built) or Leslie S-3L 3-chime (1950s) via CV163; mechanical bronze bell via CV164=0."],
["Train heating & braking","Vapor-Clarkson steam generator (1947–1955 passenger era); Westinghouse 24RL air brakes (no dynamic brakes)."]
],
"rec": [
["Address","CV17=230 / CV18=234","9962 · Long address (CV29=34 or 38)","Active 4-digit address (9962)"],
["Horn / Bell","CV163=0/1 / CV164=0","Leslie A-200 (1947) or Leslie S-3L (1950s) · Bronze Bell","Era-accurate CB&Q California Zephyr horn & bell"],
["No Dynamic Brake","CV167 = 1","Steam Generator Only (No Dynamic Brakes)","Matches documented CB&Q #9960–#9962 equipment"],
["Top speed & Fwd Trim","CV5 = 140 / CV66 = 105","Trim SS126 (180.0/145.0 mph) down to ~80 mph both ways","Balances forward/reverse top speed and pairs with #9962B (Index 78)"]
],
"forms": [
{"label":"1949–55 CB&Q California Zephyr — Silver A-B-A F3 Set (#9962C + #9962B)","direction":"left","units":[ ["#9962C","Lead F3A · Silver","lead",77], ["#9962B","F3B Booster · Silver","box",78], ["F3A","Trailing F3A · Silver","lead",null], ["Baggage","Budd Stainless","box",null], ["Dome Coach","Vista-Dome Chair","dome",null], ["Diner","Budd Stainless","box",null], ["Sleeper","Budd 10-6","box",null], ["Observation","Vista-Dome Tail","observation",null] ],"groups":[ [3,"4,500 hp silver F3 A-B-A power"], [5,"Budd stainless-steel California Zephyr consist"] ],"note":"Pairs your CB&Q #9962C (Index 77) directly with #9962B F3B (Index 78)."},
{"label":"1955–64 Post-Conversion CB&Q Mainline Manifest — Freight Consist","direction":"left","units":[ ["#9962C","Lead F3A · CB&Q","lead",77], ["#9962B","F3B Booster","box",78], ["Boxcar","Burlington Route","box",null], ["Reefer","BREX / WFEX","box",null], ["Covered Hopper","CB&Q Grain","hopper",null], ["Waycar","CB&Q Steel Caboose","caboose",null] ],"groups":[ [2,"3,000 hp F3A + F3B power"], [4,"Post-1955 freight consist"] ],"note":"Represents #9962C/#9962B after 1955 freight regearing and steam-boiler removal."}
],
"design": "83–95 mph pass / 65 frt", "top": "80 mph pass / 60 frt", "cruise": "60–75 mph Zephyr",
"anchors": [ [15,20.5,19.7], [32,49,46.9], [63,110.5,108.9], [94,176,142.8], [126,180,145] ],
"anchorNote": "STT snapshot, December 1, 2026. SS126 measures 180.0 fwd / 145.0 rev; lower CV5 (~140) and forward trim CV66 (~105) toward 80 scale mph.",
"calibrationNote": "Reduce CV5 (~140) and set forward trim CV66 (~105) so both directions cap near 80 scale mph and match #9962B (Index 78).",
"photoCaption": "Kato N #176-1312 — CB&Q EMD F3A #9962C (Silver California Zephyr)",
"decoderNote": "ESU #58941 LokSound 5 Micro DCC Direct Kato USA Widebody (Manufacturer ID 151) · Hardware ships blank; verify ESU S0711 (EMD 16-567BC) is loaded.",
"saved": [ ["F0","Light"], ["F1","Bell"], ["F2","Horn"], ["F3","Coupler"], ["F4","Steam Gen"], ["F5","Mars Light"], ["F6","Number Bds"], ["F7","Flange"], ["F8","Startup"], ["F9","Drive Hold"], ["F10","Ind Brake"], ["F11","Fan"], ["F12","Fader"] ],
"fnFactory": ["Lower Headlight","Bell","Playable Airhorn","Coupler Clank","Steam Generator / Aux (No Dyn Brake)","AUX1 (Upper Mars Light)","AUX2 (Number Boards)","Flange Squeal","EMD 16-567BC Startup / Mute","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Sanding Valve","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional lower nose headlight (dims with F12).","F4":"Mapped to steam generator / auxiliary (do NOT map dynamic brake—CB&Q #9960–#9962 had no dynamic brakes).","F5":"AUX1 upper nose Mars warning light if wired.","F8":"EMD 16-567BC Roots-blown prime mover startup/shutdown.","F9":"Drive Hold.","F10":"Independent locomotive brake.","F12":"Rule 17 headlight dimmer."},
"choice": [
{"cv":"CV163 (SoundCV9)","title":"Air Horn Selection (ESU S0711 EMD 16-567BC Pack · CV31=16, CV32=0)","rows":[ ["0","Leslie A-200 Single-Chime (Default)","Recommended — authentic 1947 as-built CB&Q California Zephyr F3A horn"], ["1","Leslie S-3L 3-Chime","Recommended Alt — 1950s CB&Q 3-chime passenger/freight horn"], ["2","Nathan M3 3-Chime","Alternate North American 3-chime horn"], ["3","Wabco E-2 Single-Chime","Alternate early streamlined passenger horn"] ]},
{"cv":"CV164 (SoundCV10)","title":"Bell Selection & Stroke Rate (ESU S0711 · CV31=16, CV32=0)","rows":[ ["0","Mechanical Bronze Bell — Standard Cadence (Default)","Recommended — authentic 1947 EMD F3 passenger bronze bell"], ["1","EMD Steel Bell","Alternate post-1955 freight replacement bell"] ]},
{"cv":"CV165 (SoundCV11)","title":"Brake Shoe Squeal & 24RL Air Brake Release Type (CV31=16, CV32=0)","rows":[ ["0","Cast-Iron Brake Shoes · Westinghouse 24RL Brake Valve (Default)","Recommended — era-exact 1947 EMD F3 24RL brake equipment"], ["1","Heavy Passenger Brake Squeal Threshold","Triggers squeal earlier on Zephyr platform stops"] ]},
{"cv":"CV166 (SoundCV12)","title":"Air Compressor Type & Governor Cycle (CV31=16, CV32=0)","rows":[ ["0","EMD Mechanical Shaft-Driven Gardner-Denver WXO Compressor (Default)","Recommended — authentic EMD F3 compressor tied to 16-567BC RPM"], ["1","High-Cycle Compressor","Alternate rapid-recovery governor cycle"] ]},
{"cv":"CV167 (SoundCV13)","title":"Train Heating (Steam Generator vs. HEP) & Dynamic Brake Mode (CV31=16, CV32=0)","rows":[ ["1","Vapor-Clarkson Steam Generator Only · NO Dynamic Brakes (Recommended)","Matches documented CB&Q #9960–#9962 hardware (steam boilers installed 1947–1955; NO dynamic brakes)"], ["0","Steam Generator + Dynamic Brakes","Not prototypical for CB&Q #9960–#9962"], ["2","Modern HEP Mode","Not prototypical for 1947–1964 CB&Q F3A"] ]},
{"cv":"CV168 (SoundCV14)","title":"Air Dryer / Spitter Valve & Random Boiler Blowdown Sounds (CV31=16, CV32=0)","rows":[ ["0","Automatic Steam-Generator Blowdown & Air Spitter (Default)","Recommended for 1947–1955 Zephyr passenger era"], ["2","Disabled (Post-1955 Freight Conversion)","Use if modeling post-1955 freight era after steam boilers were removed"] ]},
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[ ["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"], ["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"], ["Step 3","Press F1","Loco surges forward ~1 second to measure motor back-EMF and auto-populate CV51–CV56"] ]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with #9962B)","rows":[ ["CV21 = 0","Disable F1–F8 on trailing units","Prevents trailing A/B units from blowing horn or ringing bell in A-B-A consist"], ["CV22 = 0","Disable F0/F9–F12 lighting on trailing units","Keeps directional headlights lit only on lead unit"] ]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Smooth 20.5 / 19.7 mph start at SS15"],
["3","Acceleration momentum","16","ESU uses 0.25 s per unit (16 = 4.0 s smooth Zephyr start)"],
["4","Deceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s smooth platform stop)"],
["5","Maximum speed (Vhigh)","140","Lower from 255 (180.0/145.0 mph) to cap SS126 around ~80 scale mph"],
["6","Midpoint speed (Vmid)","70","Linear midpoint speed curve"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to sound project defaults"],
["17 / 18","Extended address","230 / 234","Encodes long 4-digit address 9962"],
["19","Consist address","0","Set 1–127 when consisted with #9962B F3B (Index 78)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 9962); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","105 / 128","Trim forward speed (180.0 vs 145.0 mph at SS126) to match reverse"],
["163 / 164","SoundCV9 / SoundCV10","0 / 0","Selects Leslie A-200 / S-3L horn and bronze bell"],
["167 / 168","SoundCV13 / SoundCV14","1 / 0","CV167=1 sets Steam Generator Only (NO dynamic brakes) for CB&Q #9962C"]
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
["1. Readback & sound project check","Verify long address 9962 (CV17=230, CV18=234, CV29=34) and Manufacturer ID 151 (CV8); confirm ESU S0711 (EMD 16-567BC) is loaded."],
["2. Bidirectional top-speed trim","Lower CV5 (~140) and set forward trim CV66 (~105) so both directions cap around ~80 scale mph and match #9962B (Index 78)."],
["3. Verify NO dynamic brake mapping","Confirm CV167=1 and F4 is mapped to steam generator/aux rather than dynamic brake grid blowers."]
],
"factoryScope": "ESU 58941 LokSound 5 Micro DCC Direct Kato USA Widebody (EMD 16-567BC) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['77'], { addressText: '9962 (Long address · CV17=230, CV18=234, CV29=34)' });
addTrain(78, {
"addr": 9962, "decType": "esu5",
"title": "Chicago, Burlington & Quincy #9962B — EMD F3B silver California Zephyr booster (LokPilot 5 NEM652)",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in October 1947 (EMD serial 4432), CB&Q #9962B was the cabless B-unit booster of the Burlington Route's third three-unit stainless-silver F3 A-B-A set (#9962A-B-C) purchased for the Chicago–Denver segment of the California Zephyr. Built without dynamic brakes and equipped with a Vapor-Clarkson steam-heating boiler inside its Phase II silver carbody, #9962B was converted for freight service in 1955 (steam boiler removed, regeared to 62:15 freight gearing, and later repainted grayback while retaining its #9962B road number) before being traded to EMD in August 1964 toward GP35 locomotives.",
"This Kato N-scale model (#176-080, decorated in Phase II silver paint with blackout windows from an undecorated shell) carries an ESU 59820 LokPilot 5 Micro DCC 8-pin NEM652 non-sound motor/function decoder, with STT anchors measuring 151.3 mph forward and 159.1 mph reverse at SS126—paired directly behind your sound-equipped Kato #9962C F3A (Index 77)."
],
"specs": {
"Identity & production": [ ["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (EMD serial 4432; built October 1947)"], ["Model / class","EMD F3B Phase II (B-B 1,500-hp cabless booster; CB&Q #9960–#9962 California Zephyr group)"], ["Lineage & disposition","CB&Q #9962B (Oct 1947 passenger → 1955 freight conversion → Aug 1964 traded toward GP35s)"], ["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"], ["Wheel arrangement","B-B (two 2-axle Blomberg outside-swing-hanger trucks, four powered axles)"] ],
"Engine & electrical": [ ["Prime mover","EMD 16-567BC Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm; non-turbo)"], ["Generator / motors","EMD D12 DC main generator with D14 alternator; 4 × EMD D17 / D27 DC traction motors"], ["Gearing & max speed","58:19 / 57:20 (83–95 mph passenger gearing 1947–1955); regeared to 62:15 (65 mph freight) in 1955"] ],
"Dimensions & capacity": [ ["Length / height / width","50 ft 0 in over couplers (cabless B-unit); 15 ft 0 in height; 10 ft 8 in width"], ["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg truck wheelbase; 30 ft 0 in truck centers"], ["Weight & adhesion","225,000–242,000 lb working order (100% adhesive weight on four powered axles)"], ["Fuel & boiler water","1,200 US gal diesel fuel · Vapor-Clarkson steam boiler water tank (1947–1955 passenger era only)"] ],
"Performance & braking": [ ["Continuous speed by gearing","65:12 12 mph; 62:15 15.5 mph (40,000 lbf); 58:19 21 mph; 57:20 22.5 mph; 56:21 24.5 mph"], ["Braking & train heat","Westinghouse 24RL air brakes; NO dynamic brakes installed; steam generator 1947–1955 (removed 1955)"] ],
"Ownership, numbering & career": [ ["1947–1955","CB&Q #9962B (Silver Phase II paint) — California Zephyr middle booster (#9962A-B-C)"], ["1955–1964","Converted to freight gearing, boiler removed, repainted grayback; traded to EMD Aug 1964 toward GP35s"] ]
},
"refs": [ ["Burlington Route Historical Society — F3 Diesel Roster (#9962B serial 4432 & 1964 GP35 trade)","burlingtonroute.org"], ["Streamliner Schedules — June 1950 California Zephyr Timetable (Chicago–Denver)","streamlinerschedules.com"], ["EMD F3 Operating Manual (OM-1) — Gearing & Continuous Speed Reference","chartertoconductor.com"] ],
"decoderRefs": [ ["ESU 59820 LokPilot 5 Micro DCC 8-Pin NEM652 Product Page","esu.eu"], ["ESU LokPilot 5 Family Instruction Manual","esu.eu"] ],
"owned": [ ["Scale / Maker","N (1:160) · Kato #176-080 (Phase II Blackout Windows; ex-Undecorated)"], ["Model","EMD F3B (#9962B · CB&Q Silver California Zephyr Booster)"], ["Decoder","ESU #59820 LokPilot 5 Micro DCC 8-Pin NEM652 (Motor & Function Only — Non-Sound)"], ["DCC Address","9962 (Paired with Lead #9962C · CV17=230, CV18=234, CV29=34/38)"] ],
"speeds": [ ["Design maximum","83–95 mph passenger gearing (1947–1955) / 65 mph at 62:15 freight gearing (1955–1964)."], ["Schedule comparator","June 1950 California Zephyr Chicago–Denver: 58.0 mph scheduled average incl. stops."], ["Recommended model top","80 scale mph passenger ceiling / 60 scale mph freight ceiling (speed-matched to #9962C)."], ["Mainline cruise","60–75 scale mph California Zephyr passenger / 40–55 scale mph freight."], ["STT measured SS126","151.3 mph forward / 159.1 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~80 mph)."] ],
"service": [ ["1947–1955 (Passenger)","Middle booster in #9962A-B-C silver A-B-A set on the California Zephyr"], ["1955–1964 (Freight)","Regeared freight booster on CB&Q mainline manifests until Aug 1964 trade-in"], ["Layout role","Non-sound motorized F3B booster paired behind #9962C F3A (Index 77)"] ],
"eraRuns": [
{ "role": "1949–1955 · Silver California Zephyr Booster (#9962A-B-C Set)", "identity": "CB&Q #9962B Phase II silver F3B booster coupled directly behind lead #9962C F3A (Index 77) on the California Zephyr.", "cars": "Budd stainless-steel Vista-Dome chair cars, Vista-Dome buffet-lounge, diner, 10-6 sleepers & Vista-Dome observation.", "prototype": "Supplied 1,500 hp traction plus extra Vapor-Clarkson steam-heating boiler capacity for long 11-car Zephyr consists.", "model": "Run CV54=0 + F1 BEMF calibration and trim CV5 (~145–155) to speed-match #9962C F3A around 80 scale mph.", "evidence": ["burlingtonroute.org"] },
{ "role": "1955–1964 · Post-Conversion CB&Q Mainline Freight Booster", "identity": "Regeared freight F3B booster running in multi-unit F3/F7 freight lashups across the Burlington system.", "cars": "CB&Q 40ft & 50ft boxcars, BREX/WFEX reefers, covered grain hoppers, open-top hoppers & CB&Q steel waycar.", "prototype": "Operated in multi-unit freight sets until August 1964 trade-in toward GP35s.", "model": "Run coupled behind #9962C F3A on mainline freight consists at 40–55 scale mph.", "evidence": ["burlingtonroute.org"] }
],
"ops": [
["Non-sound LokPilot 5 booster setup","ESU 59820 is a motor/function-only LokPilot 5 Micro (no sound)—do NOT write LokSound sound-project CVs (CV63 or CV163–168)."],
["BEMF speed-matching to lead #9962C","Run CV54=0 + F1 uncoupled and trim CV5 (~145–155) so SS126 caps around ~80 scale mph to match #9962C (Index 77)."],
["Momentum matching for smooth MU coupling","Set CV3=16 and CV4=14 to match lead #9962C acceleration and braking ramps."],
["Cabless B-unit directional orientation","Verify motor polarity matches lead #9962C when coupled; invert CV29 bit 0 only if running backwards relative to #9962C."]
],
"equipment": [
["Prime mover","EMD 16-567BC Roots-blown V16 (1,500 hp prototype; model is silent LokPilot 5 DCC booster without speaker)."],
["Train heating & braking","Prototype carried Vapor-Clarkson steam generator (removed 1955) and Westinghouse 24RL air brakes (no dynamic brakes)."],
["Control","ESU #59820 LokPilot 5 Micro DCC 8-pin NEM652 motor & function decoder (Manufacturer ID 151)."]
],
"rec": [
["Address / Consist","CV17=230 / CV18=234 (or CV19)","9962 · Paired with #9962C (or CV19 consist)","Matches #9962C address or uses CV19 advanced consist"],
["Top speed match","CV5 = 150","Trim SS126 from 151.3/159.1 mph down to ~80 scale mph","Speed-matches #9962B directly to lead #9962C (Index 77)"],
["Momentum match","CV3=16 / CV4=14","Match #9962C acceleration & braking rates","Prevents coupler slack surging during MU starts and stops"],
["BEMF Auto-Tune","CV54 = 0 + F1","Calibrate LokPilot 5 PID motor parameters","Ensures smooth low-speed MU tracking with #9962C"]
],
"forms": [
{"label":"1949–55 CB&Q California Zephyr — Silver A-B-A F3 Set (#9962C + #9962B)","direction":"left","units":[ ["#9962C","Lead F3A · Silver","lead",77], ["#9962B","F3B Booster · Silver","box",78], ["F3A","Trailing F3A · Silver","lead",null], ["Baggage","Budd Stainless","box",null], ["Dome Coach","Vista-Dome Chair","dome",null], ["Diner","Budd Stainless","box",null], ["Sleeper","Budd 10-6","box",null], ["Observation","Vista-Dome Tail","observation",null] ],"groups":[ [3,"4,500 hp silver F3 A-B-A power"], [5,"Budd stainless-steel California Zephyr consist"] ],"note":"Motorized #9962B booster couples directly behind #9962C F3A (Index 77)."},
{"label":"1955–64 Post-Conversion CB&Q Freight Lashup — #9962C + #9962B","direction":"left","units":[ ["#9962C","Lead F3A · CB&Q","lead",77], ["#9962B","F3B Booster","box",78], ["Boxcar","Burlington Route","box",null], ["Covered Hopper","CB&Q Grain","hopper",null], ["Waycar","CB&Q Steel Caboose","caboose",null] ],"groups":[ [2,"3,000 hp F3A + F3B freight power"], [3,"Mainline freight consist"] ],"note":"Represents post-1955 freight service prior to Aug 1964 GP35 trade-in."}
],
"design": "83–95 mph pass / 65 frt", "top": "80 mph (matched to #9962C)", "cruise": "60–75 mph Zephyr",
"anchors": [ [15,19.8,20], [32,49.1,49.9], [63,114.7,118.1], [94,150.2,156.2], [126,151.3,159.1] ],
"anchorNote": "STT snapshot, December 1, 2026. SS126 reaches 151.3 / 159.1 mph; trim CV5 (~150) to match #9962C around 80 scale mph.",
"calibrationNote": "Run CV54=0 + F1 uncoupled and lower CV5 (~150) so #9962B speed-matches #9962C (Index 77) across all steps.",
"photoCaption": "Kato N #176-080 — CB&Q EMD F3B #9962B (Phase II Silver Booster)",
"decoderNote": "ESU #59820 LokPilot 5 Micro DCC 8-Pin NEM652 (Manufacturer ID 151) · Motor & function decoder only (non-sound).",
"saved": [ ["F0","Light"], ["F3","Switching"] ],
"fnFactory": ["AUX0f / AUX0r (No lamps in B-unit)","AUX1","AUX2","Switching Mode (Half Speed)","Momentum Off"],
"functionNotes": {"F3":"Switching mode (50% speed reduction) if mapped in LokPilot 5.","F4":"Momentum bypass if mapped."},
"choice": [
{"cv":"CV54 = 0 + F1","title":"ESU LokPilot 5 Automatic BEMF Motor Calibration","rows":[ ["Step 1","Place uncoupled #9962B on ~4 ft straight level track","Ensure clear track ahead before running auto-tune"], ["Step 2","Program CV54 = 0 on main (POM)","Sets LokPilot 5 into one-shot BEMF auto-calibration mode"], ["Step 3","Press F1","Booster surges forward ~1 second to calibrate motor PID values (CV51–CV56)"] ]},
{"cv":"CV29","title":"Address Mode, Orientation & Analog Conversion (LokPilot 5 Micro)","rows":[ ["34","Long Address 9962 · Normal Direction · Analog Off (Recommended)","Runs on shared address 9962 with #9962C without DC runaway"], ["35","Long Address 9962 · Reversed Motor Direction · Analog Off","Use ONLY if #9962B chassis runs backwards relative to lead #9962C"] ]},
{"cv":"CV3 / CV4 / CV5","title":"MU Speed & Momentum Matching to Lead #9962C","rows":[ ["CV5 = 150","Match 80 mph Top Speed with #9962C","Prevents booster from pushing or dragging lead F3A at cruising speed"], ["CV3=16 / CV4=14","Match #9962C Acceleration & Braking","Ensures identical throttle ramp during starts and station stops"] ]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","1","Lower slightly if needed to match #9962C crawl at SS1"],
["3","Acceleration momentum","16","Match #9962C (16 = 4.0 s ramp)"],
["4","Deceleration momentum","14","Match #9962C (14 = 3.5 s stop)"],
["5","Maximum speed (Vhigh)","150","Lower from 255 (151.3/159.1 mph) to match #9962C around ~80 scale mph"],
["6","Midpoint speed (Vmid)","70","Linear midpoint speed curve"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional factory reset"],
["17 / 18","Extended address","230 / 234","Encodes long 4-digit address 9962"],
["19","Consist address","0","Optional NMRA consist address (1–127) if not sharing address 9962"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 9962); set 35 only to reverse motor polarity"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 calibration routine"],
["66 / 95","Forward / reverse trim","128 / 128","Neutral trim (128 = 100%); SS126 is 151.3 fwd / 159.1 rev"]
],
"volume": [
["Audio capability","None","Non-sound LokPilot 5 Micro motor/function decoder","Do not apply LokSound sound-slot CVs to ESU 59820"]
],
"lights": [
["Cabless F3B Booster","None","No headlight lamps installed on prototype or Kato F3B booster shell"]
],
"bench": [
["1. Readback & direction check","Verify address 9962 (CV17=230, CV18=234, CV29=34) and confirm #9962B moves in the same direction as #9962C."],
["2. BEMF & speed-match calibration","Run CV54=0 + F1 uncoupled, then trim CV5 (~150) until #9962B matches #9962C (~80 scale mph at SS126)."],
["3. Coupled A-B-A trial run","Couple #9962C + #9962B and verify smooth, slack-free starts and stops."]
],
"factoryScope": "ESU 59820 LokPilot 5 Micro DCC 8-Pin NEM652 (Non-Sound) reference",
"volumeScope": "Non-sound motor & function decoder"
});
Object.assign(window.b2Profile['78'], { addressText: '9962 (Paired with #9962C · CV17=230, CV18=234, CV29=34)' });
addTrain(79, {
"addr": 100, "decType": "dz",
"title": "California Northern (CFNR) #100 — EMD GP15-1 Genesee & Wyoming shortline road-switcher",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois between 1976 and 1982 (310 units built total), the GP15-1 was a 1,500 hp four-axle (B-B) light road-switcher powered by a naturally aspirated 12-cylinder 645E Roots-blown V12 prime mover, engineered to replace aging first-generation GP7/GP9 locomotives using reconditioned Blomberg B trucks, D77 traction motors, and electrical gear. California Northern Railroad (CFNR, a Genesee & Wyoming shortline subsidiary operating former Southern Pacific branches across northern California's Napa, Sonoma, Sacramento, and San Joaquin valleys) rostered a dedicated fleet of GP15-1 locomotives (#100–#111) in distinctive green, cream, and red/yellow shortline livery.",
"Assigned to wine-country agricultural turns, tomato/cannery boxcar locals, lumber spurs, and interchange transfers with Union Pacific and BNSF at Suisun-Fairfield, Tracy, and Davis, #100 exemplifies modern regional shortline power. This Atlas N-scale model (#40004980) carries a Digitrax SDXN147A0 Series 7 SoundFX drop-in decoder, with STT anchors measuring 86.4 mph forward and reverse at SS126."
],
"specs": {
"Identity & production": [ ["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (GP15-1 class production 1976–1982; 310 built)"], ["Model / class","EMD GP15-1 (B-B 1,500-hp light road-switcher; California Northern #100–#111 shortline fleet)"], ["Operator & parent","California Northern Railroad (CFNR) · Genesee & Wyoming Inc. (GWRR)"], ["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"], ["Wheel arrangement","B-B (two 2-axle Blomberg B outside-swing-hanger trucks, four powered axles)"] ],
"Engine & electrical": [ ["Prime mover","EMD 12-645E Roots-blown two-stroke 45-degree V12 (non-turbocharged; 645 cu in/cyl)"], ["Rated power","1,500 hp at 900 rpm (idle 315 rpm)"], ["Generator / motors","EMD D32 DC main generator with D14 companion alternator; 4 × EMD D77 DC traction motors"], ["Gearing & max speed","62:15 standard freight gearing (65 mph maximum design speed)"] ],
"Dimensions & capacity": [ ["Length / height / width","54 ft 11 in over couplers; 15 ft 2 in height; 10 ft 3⅝ in width"], ["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg B truck wheelbase; 30 ft 0 in truck centers"], ["Weight & adhesion","240,000–258,000 lb working order (100% adhesive weight on four powered axles)"], ["Fuel, sand & water","1,700 US gal diesel fuel · 56 cu ft sand · 180 US gal engine cooling water"] ],
"Performance & braking": [ ["Tractive effort","60,000–64,500 lbf starting (25% adhesion); 47,000 lbf continuous @ 9.2 mph (62:15 gearing)"], ["Braking & cooling","WABCO 26-L air brakes; rear radiator air-intake tunnel (non-dynamic-brake configuration)"] ],
"Ownership, numbering & career": [ ["1993–2000s","California Northern Railroad (#100) — initial green/cream livery on Napa, West Valley & Los Banos subdivisions"], ["2000s–present","Genesee & Wyoming corporate orange/black/yellow family branding in northern California shortline service"] ]
},
"refs": [ ["The Diesel Shop — EMD GP15-1 specifications & CFNR shortline roster","thedieselshop.us"], ["Wikipedia — EMD GP15-1 production & technical overview","wikipedia.org"] ],
"decoderRefs": [ ["Digitrax SDXN147A0 Series 7 SoundFX N-Scale Drop-In Decoder Product Page","digitrax.com"], ["Digitrax Series 7 SoundFX Decoder Manual & Firmware Resources","digitrax.com"] ],
"owned": [ ["Scale / Maker","N (1:160) · Atlas #40004980"], ["Model","EMD GP15-1 (#100 · California Northern / GWRR)"], ["Decoder","Digitrax SDXN147A0 (Series 7 SoundFX N-Scale Drop-In Sound Decoder)"], ["DCC Address","100 (Short Address · CV1=100, CV29=2/6)"] ],
"speeds": [ ["Design maximum","65 mph (62:15 standard freight gearing)."], ["Railroad-authorized max","Shortline branch FRA Class 2/3 track limits govern (typically 25–40 mph)."], ["Recommended model top","55 scale mph shortline road freight / 15 scale mph switching."], ["Mainline / branch cruise","25–45 scale mph shortline turn / 5–15 scale mph industrial spur switching."], ["Yard / coupling speed","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."], ["STT measured SS126","86.4 mph forward / 86.4 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~55–65 mph)."] ],
"service": [ ["1993–present (CFNR)","Agricultural valley turns, winery/cannery boxcar switching, grain spurs & UP/BNSF interchange transfers"], ["Consist pairing","Often paired in 2- or 3-unit GP15-1 shortline sets on heavier valley turns"], ["Layout role","Modern regional shortline road-switcher and industrial spur engine"] ],
"eraRuns": [
{ "role": "1993–2005 · California Northern Green & Cream Agricultural Valley Turn", "identity": "CFNR #100 GP15-1 in signature California Northern green, cream, and red/yellow stripes hauling Northern California agricultural locals.", "cars": "50ft & 60ft insulated food-grade boxcars (wine/cannery loads), covered grain/rice hoppers, tank cars & end-of-train FRED device.", "prototype": "1,500 hp non-turbo GP15-1s worked former SP branch lines at 25–40 mph between Napa, Schellville, Suisun, Davis, and Tracy.", "model": "Trim CV5 (~175–185) so SS126 caps near 55–65 scale mph and run local turns at 25–45 mph.", "evidence": ["thedieselshop.us"] },
{ "role": "2005–Present · Genesee & Wyoming Regional Shortline Switching & Interchange", "identity": "Single or paired CFNR/GWRR GP15-1s switching industrial parks and delivering interchange cuts to Class I UP/BNSF yards.", "cars": "Centerbeam lumber flats, plastic pellet covered hoppers, tank cars & 50ft high-cube boxcars.", "prototype": "10–25 mph shortline yard classification and Class I interchange transfer duty.", "model": "Enable F6 Switching Speed (CV54=1) for crisp low-speed industrial spur spotting at 5–15 mph.", "evidence": ["wikipedia.org"] }
],
"ops": [
["Symmetrical forward/reverse speed curve","STT anchors are identical forward and reverse (86.4 / 86.4 mph at SS126); lower CV5 (~175–185) to cap top speed around 55–65 scale mph."],
["Digitrax Series 7 SoundFX EMD 12-645E audio","Naturally aspirated Roots-blown 12-645E project delivers crisp non-turbo exhaust bark; use F5/F6 manual notching if configured in loaded sound scheme."],
["Shortline switching & F6 half-speed mode","Enable CV54=1 so F6 halves throttle speed for precise turnout and industry door spotting at 5–15 scale mph."],
["Caboose-less modern shortline operation","1990s–present CFNR locals operate without cabooses—equip the last car with an end-of-train FRED marker."],
["Yard & coupling speed discipline","Restrict yard and turnout moves to 5–10 scale mph, couple at 2–4 mph, and pause completely before reversing."]
],
"equipment": [
["Prime mover","EMD 12-645E Roots-blown V12 (1,500 hp non-turbocharged; Digitrax SDXN147A0 SoundFX project)."],
["Horn & bell","Nathan K3LA / Leslie S-3L 3-chime air horn (CV150) and EMD steel locomotive bell (CV151)."],
["Lighting","Directional short-hood and long-hood LED headlights and ditch lights (if wired on Atlas drop-in board)."]
],
"rec": [
["Address","CV1 = 100","100 · Short address (CV29=2 or 6)","Active 2-digit address (100; note CV1 supports 1–127)"],
["Horn / Bell","CV150 / CV151","Nathan K3LA / Leslie S-3L · Steel Bell","Era-accurate 1990s–present CFNR shortline horn & bell"],
["Top speed","CV5 = 180","Trim SS126 from 86.4 mph down to ~55–65 scale mph","Symmetrical fwd/rev anchors scale cleanly with CV5"],
["Switching & BEMF","CV54=1 / CV57=6","Enable F6 half-speed switching & Scaleable BEMF","Ideal for shortline industrial spur work"]
],
"forms": [
{"label":"1993–Present California Northern (CFNR) Agricultural Valley Local","direction":"left","units":[ ["#100","Lead GP15-1 · CFNR","lead",79], ["Insulated Box","Napa / Sonoma Wine","box",null], ["Covered Hopper","Rice / Grain","hopper",null], ["Centerbeam","NorCal Lumber","box",null], ["Tank Car","Food-Grade / Chem","tank",null] ],"groups":[ [1,"1,500 hp CFNR GP15-1 power"], [4,"Caboose-less agricultural local consist"] ],"note":"Modern caboose-less shortline consist; add a rear FRED marker on the final car."},
{"label":"CFNR Class I Interchange Transfer — Paired Shortline Turn","direction":"left","units":[ ["#100","Lead GP15-1 · CFNR","lead",79], ["GP15-1","Second CFNR Unit","box",null], ["Boxcar","50ft High-Cube","box",null], ["Covered Hopper","Plastics / Grain","hopper",null], ["Boxcar","Cannery Load","box",null] ],"groups":[ [2,"3,000 hp paired CFNR GP15-1 power"], [3,"UP / BNSF interchange transfer cut"] ],"note":"Represents heavier valley interchange transfers to Union Pacific or BNSF."}
],
"design": "65 mph (62:15 GP15-1)", "top": "55 mph freight / 15 yard", "cruise": "25–45 mph shortline",
"anchors": [ [15,18.6,19.6], [32,39,40.9], [63,76.4,80.4], [94,84.5,82.7], [126,86.4,86.4] ],
"anchorNote": "STT snapshot, December 1, 2026. Symmetrical forward/reverse curve (86.4 / 86.4 mph at SS126); trim CV5 (~180) toward 55–65 scale mph.",
"calibrationNote": "Reduce CV5 (~180) so SS126 drops from 86.4 mph down to ~55–65 scale mph for realistic shortline branch running.",
"photoCaption": "Atlas N #40004980 — California Northern (CFNR) EMD GP15-1 #100",
"decoderNote": "Digitrax SDXN147A0 Series 7 SoundFX N-Scale Drop-In Decoder (Manufacturer ID 129). Address 100 uses short address CV1=100.",
"saved": [ ["F0","Light"], ["F1","Bell"], ["F2","Horn"], ["F3","Coupler"], ["F4","Air Dryer"], ["F5","Ditch Lts"], ["F6","Switching"], ["F7","Brake"], ["F8","Mute"], ["F9","Startup"], ["F10","Crossing"] ],
"fnFactory": ["Directional Headlights","Bell","Playable Airhorn","Coupler Clank","Air Dryer / Spitter","FX3 / Ditch Lights","Switching Speed (CV54)","Brake Squeal / Set","Mute / Audio Fade","Startup / Shutdown","Grade Crossing Horn","Sanding Valve","Air Compressor"],
"functionNotes": {"F0":"Directional short-hood and long-hood headlights.","F1":"EMD steel bell.","F2":"Playable Nathan K3LA / Leslie S-3L airhorn.","F6":"Halves throttle speed when CV54=1 is enabled.","F8":"Mutes/fades SoundFX audio.","F9":"EMD 12-645E prime mover startup/shutdown sequence."},
"choice": [
{"cv":"CV150 / CV151","title":"Air Horn & Bell Selection (Digitrax Series 7 SoundFX)","rows":[ ["CV150 = 0 / 1","Nathan K3LA or Leslie S-3L 3-Chime (Recommended)","Matches 1990s–present California Northern GP15-1 3-chime horn"], ["CV151 = 0","EMD Steel Locomotive Bell (Default)","Authentic EMD GP15-1 mechanical steel bell"] ]},
{"cv":"CV54 / CV57","title":"Digitrax Switching Speed & Scaleable BEMF Stabilization","rows":[ ["CV54 = 1","Enable F6 Switching Speed (Recommended)","Halves throttle speed on F6 for precision industrial spur spotting"], ["CV57 = 6","Digitrax Scaleable Speed Stabilization (Default)","Maintains smooth low-speed crawl through branchline turnouts"] ]},
{"cv":"CV29","title":"Short Address 100 & Analog Conversion","rows":[ ["2","Short Address 100 · 28/128 Steps · Analog Off (Recommended)","Address 100 (1–127) uses CV1=100 with CV29 bit 5 = 0 and DC analog disabled"], ["6","Short Address 100 · 28/128 Steps · Analog On","Allows DC power-pack operation if needed"] ]}
],
"cv": [
["1","Short address","100","Active 2-digit address (1–127) when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth crawl at SS1 (lower to 0 if desired)"],
["3","Acceleration rate","3","Crisp shortline road-switcher response"],
["4","Deceleration rate","3","Predictable local spotting stops"],
["5","Max voltage (Vhigh)","180","Lower from 255 (86.4 mph) to cap SS126 around ~55–65 scale mph"],
["6","Mid voltage (Vmid)","90","Linear midpoint speed curve"],
["8","Manufacturer ID","129","Read-only 129 (Digitrax); write 8 only for intentional factory reset"],
["19","Consist address","0","Set 1–127 when consisted with a second CFNR GP15-1"],
["29","Configuration","2","Bit 1 (28/128 steps) + short address 100 (bit 5 = 0); Analog disabled"],
["49 / 50","FX3 Light Effects","0 / 0","Normal directional forward/reverse lighting"],
["54","Switching speed","1","Enables F6 half-speed switching mode"],
["57","BEMF Stabilization","6","Digitrax Scaleable Speed Stabilization (0–15)"],
["58","Master Volume","9","Digitrax SoundFX master volume (0–15)"]
],
"volume": [
["58","Master volume","9 (0–15)","Global Digitrax SoundFX audio level"],
["140","Prime mover (EMD 12-645E)","60 (0–64)","EMD 12-645E non-turbo V12 exhaust level"],
["141","Airhorn","60 (0–64)","Nathan K3LA / Leslie S-3L horn level"],
["142","Bell","45 (0–64)","EMD steel bell level"],
["143","Air compressor","40 (0–64)","Mechanical air compressor level"],
["145","Coupler / Brake","50 (0–64)","Coupler clank and brake squeal level"]
],
"lights": [
["Short-Hood Front Light","F0 (Fwd · LED)","Directional warm-white LED headlight"],
["Long-Hood Rear Light","F0 (Rev · LED)","Directional warm-white rear LED headlight"],
["Ditch Lights","F5 (FX3 · if wired)","Alternating/steady ditch lights if wired on Atlas board"]
],
"bench": [
["1. Readback & short address check","Verify short address 100 (CV1=100, CV29=2) and Manufacturer ID 129 (CV8)."],
["2. Shortline top-speed trim","Lower CV5 (~180) so SS126 drops from 86.4 mph down to ~55–65 scale mph."],
["3. SoundFX & F6 switching check","Test F9 12-645E startup, F2 horn, F1 steel bell, and F6 half-speed switching mode."]
],
"factoryScope": "Digitrax SDXN147A0 Series 7 SoundFX N-scale drop-in reference",
"volumeScope": "Digitrax SoundFX master CV58 (0–15) & channel CVs (CV140–CV145, 0–64)"
});
Object.assign(window.b2Profile['79'], { addressText: '100 (Short address · CV1=100, CV29=2/6)' });
addTrain(80, {
"addr": 1852, "decType": "paragon4",
"title": "CSX #1852 — GE ES44AC (ES44AH) Western Maryland Heritage commemorative locomotive",
"intro": [
"Built by General Electric Transportation in Erie, Pennsylvania as CSX heavy-tractive-effort ES44AH #3068, this 4,400 hp six-axle (C-C) AC-traction Evolution Series locomotive (powered by GE's 12-cylinder GEVO-12 four-stroke V12 prime mover) was repainted and renumbered CSX #1852 in 2023 as part of CSX's Heritage Locomotive Series honoring predecessor Western Maryland Railway—specifically commemorating Western Maryland's famous black-and-gold 'speed lettering' scheme introduced in 1852 (the railroad's founding year).",
"Equipped with six GEB15 AC traction motors, high-ballast heavy adhesion (432,000 lb on CSX ES44AHs), 26L electronic air brakes, and high-capacity dynamic brakes, #1852 operates system-wide across CSX's coal, intermodal, and manifest corridors—including former Western Maryland tracks through Cumberland and the Allegheny grades. This Broadway Limited Imports N-scale Conductors Club release (#9453, cataloged as ES44AC) carries factory BLI Paragon4 Diesel sound, with STT anchors measuring 104.1 mph forward and 106.0 mph reverse at SS126."
],
"specs": {
"Identity & production": [ ["Builder","General Electric Transportation, Erie, Pennsylvania (Evolution Series)"], ["Model / class","GE ES44AC (CSX heavy-ballast designation ES44AH; Western Maryland Heritage #1852)"], ["Lineage & road numbers","Originally CSX #3068 → repainted & renumbered CSX #1852 (Western Maryland 1852 heritage tribute)"], ["Power / gauge","Diesel-electric AC traction; 4 ft 8½ in standard gauge"], ["Wheel arrangement","C-C (two 3-axle HiAd / steerable trucks, six powered AC axles)"] ],
"Engine & electrical": [ ["Prime mover","GE GEVO-12 turbocharged four-stroke 45-degree V12 (4,400 hp @ 1,050 rpm; Tier 2/3 emissions)"], ["Generator / motors","GE 5GMG205 AC traction alternator; 6 × GE GEB15 AC induction traction motors"], ["Gearing & max speed","83:20 standard freight gearing (70 mph maximum design speed)"] ],
"Dimensions & capacity": [ ["Length / height / width","73 ft 2 in over couplers; 15 ft 4 in height; 10 ft 3 in width"], ["Wheels / wheelbase","42 in wheels; 13 ft 2 in truck wheelbase; 57 ft 8 in total wheelbase"], ["Weight & adhesion","416,000 lb standard ES44AC / 432,000 lb CSX ES44AH heavy-ballast working order"], ["Fuel, sand & cooling","5,000 US gal diesel fuel · 40 cu ft sand · closed-loop water-cooled GEVO system"] ],
"Performance & braking": [ ["Tractive effort","180,000–198,000 lbf starting; 166,000 lbf continuous @ 13.7 mph (83:20 gearing)"], ["Braking & warning","WABCO 26L / CCB-II electronic air brakes; high-capacity extended-range dynamic brakes; LED ditch lights"] ],
"Ownership, numbering & career": [ ["Original service","Delivered to CSX Transportation as #3068 in standard CSX YN3 dark blue & yellow"], ["2023–present","Repainted in Western Maryland black & gold speed-lettering heritage livery as CSX #1852"] ]
},
"refs": [ ["CSX Newsroom — CSX Unveils Western Maryland Heritage Locomotive #1852","csx.com"], ["The Bull Sheet — CSX Roster Changes (#3068 renumbered #1852 ES44AH)","bullsheet.com"], ["American-Rails — GE ES44AC Specifications & Tractive Effort","american-rails.com"] ],
"decoderRefs": [ ["Broadway Limited Imports — Paragon4 Diesel Technical Reference Manual","broadway-limited2.com"], ["Broadway Limited Imports — FAQ & Function Reference","broadway-limited.com"] ],
"owned": [ ["Scale / Maker","N (1:160) · Broadway Limited Imports #9453 (Conductors Club Edition)"], ["Model","GE ES44AC / ES44AH (#1852 · CSX Western Maryland Heritage Livery)"], ["Decoder","BLI Paragon4 Diesel · Factory GE GEVO-12 Sound & DC/DCC"], ["DCC Address","1852 (Long Address · CV17=199, CV18=60, CV29=34/38)"] ],
"speeds": [ ["Design maximum","70 mph (83:20 standard freight gearing)."], ["Railroad-authorized max","Employee timetable & signal limits govern (intermodal 60–70 mph; heavy coal 40–50 mph)."], ["Recommended model top","65 scale mph intermodal / 50 scale mph heavy coal drag."], ["Mainline cruise","45–60 scale mph intermodal & manifest / 30–45 mph heavy coal trains."], ["Station / yard / coupling","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."], ["STT measured SS126","104.1 mph forward / 106.0 mph reverse (December 1, 2026 snapshot; trim CV5 toward ~65–70 mph)."] ],
"service": [ ["2023–present (CSX Heritage)","System-wide CSX priority intermodal, manifest merchandise & Appalachian unit coal trains"], ["Consist pairing","Operated as lead heritage unit paired with standard CSX ES44AC/ET44AC/CW44AC Distributed Power or MU units"], ["Layout role","Modern 4,400 hp flagship heritage lead locomotive for intermodal, manifest, or coal consists"] ],
"eraRuns": [
{ "role": "2023–Present · CSX Priority Intermodal & Manifest Lead Unit", "identity": "CSX #1852 Western Maryland Heritage ES44AH leading modern double-stack intermodal and general merchandise freights across CSX.", "cars": "53ft domestic double-stack container wells, spine/TOFC flats, 60ft high-cube boxcars, auto racks & rear EOT/FRED device.", "prototype": "8,800–13,200 hp GEVO sets cruising at 50–65 mph on CSX mainlines with ditch lights illuminated.", "model": "Lower CV5 (~175–185) so SS126 caps near 65–70 scale mph, toggle F7 ditch lights, and cruise at 45–60 mph.", "evidence": ["csx.com","american-rails.com"] },
{ "role": "2023–Present · Appalachian / Sand Patch Unit Coal Drag", "identity": "CSX #1852 paired with CSX AC-traction GEVOs lugging heavy Appalachian unit coal trains over former Western Maryland / B&O mountain grades.", "cars": "100-ton & 120-ton aluminum rapid-discharge coal gondolas and rotary-dump hoppers (caboose-less with rear EOT).", "prototype": "166,000 lbf continuous tractive effort at 13.7 mph enables steady climbing on steep Allegheny grades with extended-range dynamic braking.", "model": "Hold heavy coal drags to 30–45 scale mph (SS32–SS63 is 31.1–52.6 mph) and engage F4 dynamic brakes on downgrades.", "evidence": ["american-rails.com"] }
],
"ops": [
["GE GEVO-12 four-stroke chug & dynamic braking","GE's 12-cylinder four-stroke GEVO prime mover produces a deep, rhythmic thump distinct from 16-cylinder EMD diesels; engage F4 dynamic brakes on grades."],
["Modern ditch lights & E-Bell discipline","Toggle F7 ditch lights for mainline road running and use the modern electronic E-bell (CV223) when approaching grade crossings and yards."],
["Top-speed ceiling calibration","STT anchors are tightly balanced forward/reverse (104.1 / 106.0 mph at SS126); lower CV5 (~175–185) to cap SS126 at 65–70 scale mph."],
["Long 73 ft 2 in C-C truck clearance","Full-length Evolution Series frame tracks best on 11-inch or broader N-scale curves; keep yard turnouts at 5–10 mph."],
["Modern caboose-less train operation","Equip the final car of modern CSX intermodal, manifest, or coal trains with an end-of-train FRED device."]
],
"equipment": [
["Prime mover","GE GEVO-12 turbocharged four-stroke V12 (4,400 hp; factory BLI Paragon4 GEVO-12 sound recording)."],
["Horn & bell","Modern Nathan K5HL / K5LLA 5-chime air horn (CV224=0) and electronic E-bell (CV223=0)."],
["Lighting","Directional bright-white LED headlights, illuminated number boards, and front ditch lights (F7)."]
],
"rec": [
["Address","CV17=199 / CV18=60","1852 · Long address (CV29=34 or 38)","Active 4-digit address (1852)"],
["Horn / Bell","CV224=0 / CV223=0","Matched CSX Nathan K5HL · Electronic E-Bell","Retain BLI factory GEVO-12 horn & E-bell defaults"],
["Top speed","CV5 = 180","Trim SS126 from 104.1/106.0 mph down to ~65–70 scale mph","Matches 70 mph prototype GE ES44AC/ES44AH gearing"],
["Momentum","CV3=7 / CV4=7","Heavy mainline freight & intermodal inertia","Smooth acceleration and braking for heavy modern trains"]
],
"forms": [
{"label":"2023–Present CSX Priority Intermodal — Western Maryland Heritage #1852 Lead","direction":"left","units":[ ["#1852","Lead ES44AH · WM Heritage","lead",80], ["ET44AC","Trailing CSX GEVO","box",null], ["Well Car","Double-Stack 53ft","box",null], ["Well Car","Double-Stack 53ft","box",null], ["Auto Rack","CSX Multi-Level","box",null] ],"groups":[ [2,"8,800 hp CSX AC-traction GEVO power"], [3,"Modern caboose-less intermodal consist"] ],"note":"Modern CSX double-stack intermodal consist; add an EOT/FRED marker on the last car."},
{"label":"2023–Present CSX Appalachian Unit Coal Train — Heavy Grade Consist","direction":"left","units":[ ["#1852","Lead ES44AH · WM Heritage","lead",80], ["ES44AC","Second CSX GEVO","box",null], ["Coal Gon","Aluminum Rapid-Discharge","hopper",null], ["Coal Gon","Aluminum Rapid-Discharge","hopper",null], ["Coal Gon","Aluminum Rapid-Discharge","hopper",null] ],"groups":[ [2,"332,000 lbf continuous AC tractive effort"], [3,"100-ton aluminum unit coal consist"] ],"note":"Hold unit coal drags to 30–45 scale mph and engage F4 dynamic brakes on downgrades."}
],
"design": "70 mph (83:20 ES44AC)", "top": "65 mph intermodal / 50 coal", "cruise": "45–60 mph mainline",
"anchors": [ [15,19.1,19.4], [32,31.1,31.5], [63,51.1,52.6], [94,77.9,78.9], [126,104.1,106] ],
"anchorNote": "STT snapshot, December 1, 2026. Balanced forward/reverse curve (104.1 / 106.0 mph at SS126); trim CV5 (~180) to cap near 65–70 mph.",
"calibrationNote": "Lower CV5 (~175–185) so SS126 scales down from 104.1/106.0 mph to ~65–70 scale mph to match 70 mph prototype gearing.",
"photoCaption": "Broadway Limited Imports N #9453 — CSX GE ES44AC #1852 (Western Maryland Heritage)",
"decoderNote": "BLI Paragon4 Diesel · Factory GE GEVO-12 Sound & DC/DCC (Manufacturer ID 38). Factory default address is 3 unless already programmed to 1852.",
"saved": [ ["F0","Light"], ["F1","Bell"], ["F2","Horn"], ["F3","Coupler"], ["F4","Dyn Brake"], ["F5","RPM Up"], ["F6","RPM Down"], ["F7","Ditch Lts"], ["F8","Mute"], ["F9","Startup"], ["F10","Fan"], ["F11","Air Rel"], ["F12","Brake"] ],
"fnFactory": ["Headlight","Bell","Horn","Coupler","Dynamic Brake / Grid Blower","Manual RPM Up","Manual RPM Down","Front Ditch Lights","Mute / Master Volume","GE GEVO-12 Startup / Shutdown","Cooling Fan","Air Release","Brake Set / Release","Grade Crossing Horn","Sanding Valve","Cab Chatter","Short Horn","Long Horn","Compressor"],
"functionNotes": {"F0":"Directional front/rear LED headlights.","F4":"Extended-range dynamic brake grid blower sound.","F5":"Manual prime mover notch up.","F6":"Manual prime mover notch down.","F7":"Front LED ditch lights for mainline road service.","F8":"Mute / volume step.","F9":"GE GEVO-12 prime mover startup/shutdown sequence.","F12":"Independent brake set/release."},
"choice": [
{"cv":"CV224","title":"Whistle / Air Horn Selection (BLI Paragon4 GE ES44AC)","rows":[ ["0","Factory Matched CSX Nathan K5HL 5-Chime (Default)","Recommended — authentic modern CSX GEVO 5-chime air horn"], ["1","Alternate Horn #1","Alternate BLI modern diesel horn option (verify on bench)"], ["2","Alternate Horn #2","Alternate BLI modern diesel horn option (verify on bench)"] ]},
{"cv":"CV223","title":"Bell Selection & Cadence (BLI Paragon4 GE ES44AC)","rows":[ ["0","Electronic E-Bell #1 (Default)","Recommended — authentic modern CSX electronic locomotive bell"], ["1","Alternate Bell #2","Alternate bell cadence"] ]},
{"cv":"CV190 / CV191","title":"Ditch Light & LED Lighting Configuration","rows":[ ["Default","F7 Front Ditch Lights Active","Recommended — mainline FRA ditch light operation"], ["Adjust","CV190 / CV191","Configure alternating/flashing ditch light behavior on horn per BLI manual"] ]},
{"cv":"CV19 / CV21 / CV22 / CV230","title":"Advanced Consist & Distributed Power (DPU) Mapping","rows":[ ["CV19 = 1–127","Assign shared DCC consist address","Pairs #1852 cleanly with trailing CSX GEVO units"], ["CV21 / CV22 = 0","Disable horn/bell/headlight on trailing units","Keeps horn, E-bell, and ditch lights active only on lead #1852"] ]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","V Start","2","Smooth slow crawl at SS1"],
["3","Acceleration Rate","7","Heavy modern intermodal/coal start momentum"],
["4","Deceleration Rate","7","Heavy modern train braking momentum"],
["5","V High","180","Trim from 255 (104.1/106.0 mph) toward ~65–70 scale mph ceiling"],
["6","V Mid","90","Linear midpoint speed curve"],
["8","Manufacturer ID","38","Read-only 38 (BLI); write 8 only for intentional factory reset"],
["17 / 18","Extended address","199 / 60","Encodes long 4-digit address 1852"],
["19","Consist address","0","Set 1–127 when consisted with trailing CSX locomotives"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 1852); Analog disabled"],
["133","Master Volume","128","Range 0–255; global Paragon4 sound output level"],
["134","Horn Volume","128","Range 0–255; Nathan K5HL horn balance"],
["135","Bell Volume","128","Range 0–255; electronic E-bell balance"],
["136","Prime Mover Volume","128","Range 0–255; GE GEVO-12 four-stroke chug level"],
["180","Bell Ring Interval","200","Adjusts E-bell cadence"],
["185","DCC Brake Control","10","Brake squeal activation threshold"],
["203","Load Sensitivity","63","Adjusts GEVO-12 exhaust load response on grades"],
["223","Bell Selection","0","Selects electronic E-bell variant"],
["224","Horn Selection","0","Selects matched CSX Nathan K5HL horn variant"],
["227","Startup Signal","2","2 = manual horn/bell signals on startup"],
["230","Easy Consist","0","0 = standard NMRA CV19 consisting"]
],
"volume": [
["Master volume","CV133","0–255 (128 default)","Global Paragon4 sound output level"],
["Horn volume","CV134","0–255 (128 default)","Nathan K5HL 5-chime horn level"],
["Bell volume","CV135","0–255 (128 default)","Electronic E-bell level"],
["Prime mover","CV136","0–255 (128 default)","GE GEVO-12 four-stroke V12 chug"],
["Dynamic brake","CV137","0–255 (128 default)","Extended-range dynamic brake grid blower"],
["Air compressor","CV138","0–255 (128 default)","Air compressor volume"],
["Radiator fan","CV149","0–255 (128 default)","Split-cooling radiator fan airflow"],
["Brake squeal","CV151","0–255 (128 default)","Brake shoe squeal volume"]
],
"lights": [
["Front Headlight & Number Boards","F0 (Fwd)","Directional bright-white LED headlight and illuminated number boards"],
["Front Ditch Lights","F7","Bright-white LED ditch lights for mainline road service"],
["Rear Headlight","F0 (Rev)","Directional bright-white rear LED headlight"]
],
"bench": [
["1. Readback & address check","Verify long address 1852 (CV17=199, CV18=60, CV29=34) and Manufacturer ID 38 (CV8) on programming track."],
["2. Freight top-speed trim","Lower CV5 (~180) so SS126 drops from 104.1/106.0 mph down to ~65–70 scale mph."],
["3. GEVO-12 & ditch light check","Test F9 GEVO-12 four-stroke startup, F7 ditch lights, F4 dynamic brake blower, F2 horn, and F1 E-bell."]
],
"factoryScope": "BLI Paragon4 Diesel (GE ES44AC / ES44AH) reference",
"volumeScope": "BLI Paragon4 individual channel CVs (CV133–CV151)"
});
Object.assign(window.b2Profile['80'], { addressText: '1852 (Long address · CV17=199, CV18=60, CV29=34)' });
addTrain(81, {
"addr": 3088, "decType": "esu5",
"title": "Denver & Rio Grande Western #3088 — EMD GP40 'Billboard' large-lettering mountain freight locomotive",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) in La Grange, Illinois in November 1971 (EMD serial 38573), Denver & Rio Grande Western #3088 was a 3,000 hp four-axle (B-B) turbocharged second-generation road-switcher powered by EMD's 16-cylinder 645E3 two-stroke V16 prime mover. Delivered in Rio Grande's iconic Aspen Gold and black livery with oversized 'RIO GRANDE' billboard lettering across the long hood, dynamic brakes, and snowplow/winterization equipment, #3088 worked fast 'Railblazer' bridge-route manifests, Moffat Tunnel / Tennessee Pass mountain freights, and unit coal trains across Colorado and Utah.",
"This ScaleTrains N-scale Rivet Counter model (#SXT41959, 1970s Billboard Lettering) is factory-equipped with an ESU LokSound 5 Nano DCC sound decoder, with STT anchors measuring 88.0 mph forward and 112.3 mph reverse at SS126."
],
"specs": {
"Identity & production": [ ["Builder","General Motors Electro-Motive Division (EMD), La Grange, Illinois (EMD serial 38573; built November 1971)"], ["Model / class","EMD GP40 (B-B 3,000-hp turbocharged road-switcher; D&RGW #3081–#3093 group)"], ["Livery & era","D&RGW Aspen Gold & Black with 1970s large 'RIO GRANDE' billboard hood lettering"], ["Power / gauge","Diesel-electric; 4 ft 8½ in standard gauge"], ["Wheel arrangement","B-B (two 2-axle Blomberg B outside-swing-hanger trucks, four powered axles)"] ],
"Engine & electrical": [ ["Prime mover","EMD 16-645E3 turbocharged two-stroke 45-degree V16 (3,000 hp @ 900 rpm; idle 315 rpm)"], ["Generator / motors","EMD AR10 AC traction alternator with D14 companion alternator; 4 × EMD D77 DC traction motors"], ["Gearing & max speed","62:15 (65 mph standard freight gearing) or 61:16 (71 mph; continuous min 11.2 mph on 61:16 ref)"] ],
"Dimensions & capacity": [ ["Length / height / width","59 ft 2 in over couplers; 15 ft 4 in height; 10 ft 4 in width"], ["Wheels / wheelbase","40 in wheels; 9 ft 0 in Blomberg B truck wheelbase; 34 ft 0 in truck centers"], ["Weight & adhesion","256,000–278,000 lb working order (100% adhesive weight on four powered axles)"], ["Fuel, sand & cooling","2,600–3,600 US gal diesel fuel · 56 cu ft sand · turbocharged intercooled cooling system"] ],
"Performance & braking": [ ["Tractive effort","64,000–69,500 lbf starting (25% adhesion); 54,600 lbf continuous @ 11.2 mph (62:15 gearing)"], ["Braking & mountain gear","WABCO 26-L air brakes; extended-range dynamic brakes; roof rotary beacon & nose gyralite/oscillating light"] ],
"Ownership, numbering & career": [ ["1971–1980s","Denver & Rio Grande Western (#3088) — Moffat Tunnel, Glenwood Canyon & Soldier Summit fast freights"], ["1988–1996","Continued into Southern Pacific / Rio Grande consolidated fleet prior to 1996 Union Pacific merger"] ]
},
"refs": [ ["Rio Grande Modeling & Historical Society — D&RGW GP40 Roster (#3088 serial 38573, Nov 1971)","rgmhs.org"], ["Conrail Historical Society — EMD GP40 Technical Information & Gearing Reference","thecrhs.org"], ["Alaska Railroad — EMD GP40 Specifications (62:15 / 65 mph reference)","alaskarails.org"] ],
"decoderRefs": [ ["ESU LokSound 5 Nano DCC Family Instruction Manual","esu.eu"], ["ScaleTrains Rivet Counter N-Scale EMD GP40 Product & Function Reference","scaletrains.com"] ],
"owned": [ ["Scale / Maker","N (1:160) · ScaleTrains Rivet Counter #SXT41959"], ["Model","EMD GP40 (#3088 · D&RGW 1970s Billboard Lettering)"], ["Decoder","ESU LokSound 5 Nano DCC · Factory ScaleTrains EMD 16-645E3 Turbo Sound"], ["DCC Address","3088 (Long Address · CV17=204, CV18=16, CV29=34/38)"] ],
"speeds": [ ["Design maximum","65 mph (62:15 freight gearing) to 71 mph (61:16 gearing)."], ["Railroad-authorized max","Rio Grande mountain subdivision limits govern (typically 30–50 mph in canyons; 55–65 mph on Utah desert)."], ["Recommended model top","60 scale mph bridge-route fast freight / 15 scale mph yard."], ["Mainline cruise","35–55 scale mph mainline manifest / 25–35 mph climbing Moffat & Soldier Summit grades."], ["Station / yard / coupling","5–10 scale mph yard/turnouts; 2–4 scale mph coupling."], ["STT measured SS126","88.0 mph forward / 112.3 mph reverse (December 1, 2026 snapshot; trim CV5 & reverse trim CV95)."] ],
"service": [ ["1971–1980s (D&RGW)","Fast 'Railblazer' bridge-route manifests, Moffat Tunnel & Tennessee Pass mountain freights, and helpers"], ["Consist pairing","Routinely operated in 4- to 6-unit Rio Grande GP40/GP40-2/SD45 lashups (pairs well with D&RGW #3132, Index 82)"], ["Layout role","Signature 1970s Rio Grande mountain fast-freight road-switcher"] ],
"eraRuns": [
{ "role": "1971–1982 · Rio Grande 'Billboard' Fast Bridge-Route Manifest (Moffat Tunnel – Salt Lake)", "identity": "D&RGW #3088 GP40 in fresh Aspen Gold & black with oversized 'RIO GRANDE' billboard lettering leading a 4-unit Rio Grande lashup.", "cars": "D&RGW & WP 50ft insulated/exterior-post boxcars, covered hoppers, TOFC piggyback flats, bulkhead lumber flats & D&RGW gold/black caboose.", "prototype": "12,000 hp four-unit GP40 sets powered fast Pueblo–Denver–Salt Lake bridge-route freights across the Rockies.", "model": "Pair #3088 with D&RGW #3132 GP40 (Index 82), engage F4 dynamic brakes on downgrades, and cruise at 35–55 scale mph.", "evidence": ["rgmhs.org"] },
{ "role": "1975–1985 · Rocky Mountain Unit Coal & Mid-Train Helper Service", "identity": "D&RGW #3088 working Colorado/Utah unit coal trains or mid-train helper duty over Soldier Summit and the Moffat Route.", "cars": "100-ton open-top triple/quadruple coal hoppers and rotary-dump gondolas with D&RGW wide-vision caboose.", "prototype": "High-horsepower turbocharged 16-645E3 prime movers maintained full power at 9,000–10,200 ft mountain elevations.", "model": "Use F9 Drive Hold to notch up the turbocharged 16-645E3 whine while climbing grades at 25–35 scale mph.", "evidence": ["thecrhs.org"] }
],
"ops": [
["Reverse speed trim calibration","STT runs faster in reverse (112.3 mph at SS126) than forward (88.0 mph); set reverse trim CV95 (~100) and lower CV5 (~180) so both directions cap near 60 scale mph."],
["EMD 16-645E3 turbocharger whine & Drive Hold","Use F9 Drive Hold when climbing mountain grades to hear the turbocharged 645E3 spool up to Notch 8 while holding steady grade speed."],
["Dynamic braking on Rocky Mountain grades","Engage F4 dynamic brake grid blowers when descending Moffat Tunnel or Soldier Summit grades."],
["Rio Grande Mars/Gyralite & roof beacon","F0 controls directional headlights; toggle F5/F6 for Rio Grande oscillating nose warning light and roof rotary beacon."],
["MU consisting with D&RGW #3132 (Index 82)","Speed-match #3088 and #3132 around 60 scale mph at SS126 and disable trailing horn/bell via CV21/CV22."]
],
"equipment": [
["Prime mover","EMD 16-645E3 turbocharged V16 (3,000 hp; factory ScaleTrains ESU LokSound 5 645E3 sound file)."],
["Horn & bell","Nathan P3 / K3LA 3-chime air horn (CV163) and EMD steel locomotive bell (CV164=0)."],
["Lighting","Directional bright LED headlights, oscillating nose warning light (F5), and roof rotary beacon (F6)."]
],
"rec": [
["Address","CV17=204 / CV18=16","3088 · Long address (CV29=34 or 38)","Active 4-digit address (3088)"],
["Horn / Bell","CV163=0 / CV164=0","Nathan P3 / K3LA 3-Chime · Steel Bell","Era-accurate 1970s Rio Grande GP40 horn & bell"],
["Top speed & Rev Trim","CV5 = 180 / CV95 = 100","Cap SS126 around ~60 scale mph both ways","Balances reverse (112.3 mph) to forward (88.0 mph) and pairs with #3132"],
["Momentum","CV3=14 / CV4=12","3.5 s accel / 3.0 s decel mountain freight ramp","Smooth throttle control for heavy bridge-route manifests"]
],
"forms": [
{"label":"1971–82 D&RGW 'Railblazer' Fast Bridge-Route Manifest — Paired GP40 Consist","direction":"left","units":[ ["#3088","Lead GP40 · Billboard","lead",81], ["#3132","Trailing GP40 · D&RGW","box",82], ["TOFC Flat","Rio Grande Piggyback","box",null], ["Boxcar","50ft Insulated","box",null], ["Covered Hopper","D&RGW / WP","hopper",null], ["Caboose","D&RGW Gold/Black","caboose",null] ],"groups":[ [2,"6,000 hp paired D&RGW GP40 power"], [4,"Fast bridge-route manifest consist"] ],"note":"Pairs your D&RGW #3088 (Index 81) directly with D&RGW #3132 GP40 (Index 82)."},
{"label":"1975–85 Rocky Mountain Unit Coal Train — #3088 Lead Consist","direction":"left","units":[ ["#3088","Lead GP40 · Billboard","lead",81], ["GP40 / SD45","Rio Grande Helper","box",null], ["Coal Hopper","100-Ton Open-Top","hopper",null], ["Coal Hopper","100-Ton Open-Top","hopper",null], ["Caboose","D&RGW Wide-Vision","caboose",null] ],"groups":[ [2,"Turbocharged mountain coal power"], [3,"Unit coal consist"] ],"note":"Engage F4 dynamic brakes when descending mountain grades."}
],
"design": "65–71 mph (62:15 / 61:16 GP40)", "top": "60 mph freight / 15 yard", "cruise": "35–55 mph mainline",
"anchors": [ [15,11.5,15], [32,28,36.4], [63,68.8,86], [94,86.6,110.3], [126,88,112.3] ],
"anchorNote": "STT snapshot, December 1, 2026. SS126 reaches 88.0 fwd / 112.3 rev; lower CV5 (~180) and reverse trim CV95 (~100) toward ~60 scale mph.",
"calibrationNote": "Reduce CV5 (~180) and set reverse trim CV95 (~100) so SS126 caps around ~60 scale mph and matches D&RGW #3132 (Index 82).",
"photoCaption": "ScaleTrains Rivet Counter N #SXT41959 — D&RGW EMD GP40 #3088 (Billboard Lettering)",
"decoderNote": "ESU LokSound 5 Nano DCC · Factory ScaleTrains EMD 16-645E3 Turbo Sound (Manufacturer ID 151).",
"saved": [ ["F0","Light"], ["F1","Bell"], ["F2","Horn"], ["F3","Coupler"], ["F4","Dyn Brake"], ["F5","Gyralite"], ["F6","Beacon"], ["F7","Flange"], ["F8","Startup"], ["F9","Drive Hold"], ["F10","Ind Brake"], ["F11","Fan"], ["F12","Fader"] ],
"fnFactory": ["Front/Rear Headlights","Bell","Playable Airhorn","Coupler Clank","Dynamic Brake","AUX1 (Nose Gyralite)","AUX2 (Roof Rotary Beacon)","Flange Squeal","EMD 16-645E3 Startup / Mute","Drive Hold","Independent Brake","Radiator Cooling Fan","Headlight Dimmer / Fader","Grade Crossing Horn","Air Dryer / Spitter","Sanding Valve","Short Horn Toot","Brake Set / Release","Air Compressor","Heavy Load Mode","Coast Mode","Switching Mode (Half Speed)","Volume / Mute Step"],
"functionNotes": {"F0":"Directional short-hood and long-hood headlights (dims with F12).","F4":"Extended-range dynamic brake grid blower sound.","F5":"AUX1 oscillating nose warning light.","F6":"AUX2 roof rotary beacon.","F8":"EMD 16-645E3 turbocharged V16 startup/shutdown.","F9":"Drive Hold — locks speed while spooling up turbocharger.","F10":"Independent locomotive brake.","F12":"Rule 17 headlight dimmer.","F21":"Switching mode (50% speed reduction + momentum bypass)."},
"choice": [
{"cv":"CV163 (SoundCV9)","title":"Air Horn Selection (ESU ScaleTrains GP40 Pack · CV31=16, CV32=0)","rows":[ ["0","Nathan P3 3-Chime (Default)","Recommended — authentic 1970s Rio Grande GP40 3-chime horn"], ["1","Nathan K3LA 3-Chime","Recommended Alt — 1980s Rio Grande replacement 3-chime horn"], ["2","Leslie S-3L 3-Chime","Alternate North American 3-chime horn"] ]},
{"cv":"CV164 (SoundCV10)","title":"Bell Selection & Stroke Rate (ESU ScaleTrains GP40 · CV31=16, CV32=0)","rows":[ ["0","EMD Steel Locomotive Bell — Standard Cadence (Default)","Recommended — authentic 1971 EMD GP40 steel bell"], ["1","EMD Steel Bell — Fast Cadence","Alternate faster clapper rate"] ]},
{"cv":"CV165 (SoundCV11)","title":"Brake Shoe Squeal & 26-L Air Brake Release Type (CV31=16, CV32=0)","rows":[ ["0","Composition Brake Shoes · WABCO 26-L Brake Valve (Default)","Recommended — era-exact 1971 EMD GP40 26-L brake equipment"], ["1","Cast-Iron Brake Shoes · 24RL Valve","Alternate older first-generation brake profile"] ]},
{"cv":"CV166 (SoundCV12)","title":"Air Compressor Type & Governor Cycle (CV31=16, CV32=0)","rows":[ ["0","EMD Mechanical Shaft-Driven WBO Compressor (Default)","Recommended — authentic EMD GP40 compressor tied to 16-645E3 RPM"], ["1","High-Cycle Mountain Brake Compressor","Alternate rapid-recovery compressor cadence"] ]},
{"cv":"CV167 (SoundCV13)","title":"Dynamic Brake & HEP Configuration (CV31=16, CV32=0)","rows":[ ["0","Extended-Range Dynamic Brakes Active (Default)","Recommended — authentic D&RGW mountain dynamic brake equipment"], ["1","Non-Dynamic-Brake Freight Unit","Not prototypical for D&RGW #3088"] ]},
{"cv":"CV54 = 0 + F1","title":"ESU LokSound 5 Automatic BEMF Motor Calibration","rows":[ ["Step 1","Place on ~4 ft straight level track","Ensure clear track ahead in current direction of travel"], ["Step 2","Program CV54 = 0 on main (POM)","Sets decoder into one-shot BEMF auto-calibration mode"], ["Step 3","Press F1","Loco surges forward ~1 second to measure motor back-EMF and auto-populate CV51–CV56"] ]},
{"cv":"CV21 / CV22","title":"Advanced Consist Function Mapping (MU with D&RGW #3132)","rows":[ ["CV21 = 0","Disable F1–F8 on trailing units","Prevents trailing GP40 from blowing horn or ringing bell in MU consist"], ["CV22 = 0","Disable F0/F9–F12 lighting on trailing units","Keeps directional headlights lit only on lead #3088"] ]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","2","Smooth 11.5 / 15.0 mph start at SS15"],
["3","Acceleration momentum","14","ESU uses 0.25 s per unit (14 = 3.5 s smooth mountain freight ramp)"],
["4","Deceleration momentum","12","ESU uses 0.25 s per unit (12 = 3.0 s freight braking ramp)"],
["5","Maximum speed (Vhigh)","180","Lower from 255 (88.0/112.3 mph) to cap SS126 around ~60 scale mph"],
["6","Midpoint speed (Vmid)","75","Linear midpoint speed curve"],
["8","Manufacturer ID","151","Read-only 151 (ESU); write 8 only for intentional reset to sound project defaults"],
["17 / 18","Extended address","204 / 16","Encodes long 4-digit address 3088"],
["19","Consist address","0","Set 1–127 when consisted with D&RGW #3132 (Index 82)"],
["21 / 22","Consist function active","0 / 0","Controls consist-wide function response"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address 3088); Analog disabled"],
["31 / 32","Index registers","16 / 0","Must be set before reading/writing CVs 257–512"],
["51–56","BEMF PID motor control","Auto-tuned","Populated via CV54=0 + F1 routine"],
["63","Master volume","128","Range 0–192; adjust to speaker enclosure and room acoustics"],
["66 / 95","Forward / reverse trim","128 / 100","Trims reverse speed (112.3 mph) down to match forward (88.0 mph)"],
["163 / 164","SoundCV9 / SoundCV10","0 / 0","Selects Nathan P3 / K3LA horn and EMD steel bell"]
],
"volume": [
["259","Prime mover (EMD 16-645E3 Turbo)","128 (0–128; CV31=16, CV32=1)"],
["275","Playable airhorn","140 (0–128; CV31=16, CV32=1)"],
["283","EMD steel bell","100 (0–128; CV31=16, CV32=1)"],
["299","Dynamic brake grid blower","95 (0–128; CV31=16, CV32=1)"],
["307","Radiator cooling fans","85 (0–128; CV31=16, CV32=1)"],
["315","Coupler clank","110 (0–128; CV31=16, CV32=1)"],
["363","Air compressor","95 (0–128; CV31=16, CV32=1)"],
["427","Independent brake","105 (0–128; CV31=16, CV32=1)"]
],
"lights": [
["Short-Hood Front Light","F0 (Fwd · Aux0f)","Directional bright-white LED headlight; dims via F12"],
["Nose Gyralite / Warning Light","F5 (AUX1)","Oscillating nose warning beam for Rio Grande mountain service"],
["Roof Rotary Beacon","F6 (AUX2)","Amber roof rotary beacon on cab roof"]
],
"bench": [
["1. Readback & address check","Verify long address 3088 (CV17=204, CV18=16, CV29=34) and Manufacturer ID 151 (CV8)."],
["2. Bidirectional top-speed trim","Lower CV5 (~180) and set reverse trim CV95 (~100) so SS126 caps around ~60 scale mph both ways."],
["3. Turbo 645E3 & beacon check","Test F9 16-645E3 turbo startup, F5 nose gyralite, F6 roof beacon, F4 dynamic brake blower, and F2 horn."]
],
"factoryScope": "ESU LokSound 5 Nano DCC (ScaleTrains EMD 16-645E3) reference",
"volumeScope": "ESU LokSound 5 indexed sound slots (CV31=16, CV32=1; CV63 master = 128/192)"
});
Object.assign(window.b2Profile['81'], { addressText: '3088 (Long address · CV17=204, CV18=16, CV29=34)' });
