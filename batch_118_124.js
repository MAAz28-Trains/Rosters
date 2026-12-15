// === BATCH_118_124.JS: INDICES 118-124 ===
addTrain(118, {
"addr": 737, "decType": "kato",
"title": "Central Japan Railway (JR Central) #737-3 — N700S Shinkansen Set 1 Motor Car 10 (Kato EM13)",
"intro": [
"Serving as the powered traction car (Car 10, Green Car / business-class motor unit) of JR Central's Series N700S ('Supreme') Shinkansen trainset introduced in July 2020, #737-3 houses the silicon-carbide (SiC) VVVF inverter and low-profile flywheel motor drive that propels the 4-car Kato N-scale Set 1 (#10-1697S). On the full-scale Tokaido and Sanyo Shinkansen, N700S trainsets operate at up to 285 km/h (177.1 mph) between Tokyo and Shin-Osaka and 300 km/h (186.4 mph) west of Shin-Osaka toward Hakata, averaging ~145 mph including intermediate stops on the fastest 341-mile Tokyo–Shin-Osaka Nozomi schedule (2 h 21 min).",
"This Kato N-scale Motor Car #737-3 (#10-1697S) is fitted with a Kato EM13 (29-351) drop-in motor decoder sharing its DCC address with Set 1 End Cars #743-3 (Index 116) and #744-3 (Index 117), with STT anchors measuring 140.4 mph forward and 143.7 mph reverse at SS126—right in the ~145 mph Nozomi schedule average band out of the box."
],
"specs": {
"Identity & production": [["Operator & builder","Central Japan Railway Company (JR Central) / JR West; introduced July 2020"],["Model / class","Series N700S-0 Shinkansen (#737-3 · Set 1 Motor Car 10, Green Car)"],["Service & formation","Tokaido & Sanyo Shinkansen; 16-car prototype (14M2T, 1,314 seats); 4-car Kato #10-1697S model"],["Traction & acceleration","Electric multiple unit with silicon-carbide (SiC) drive system; 2.6 km/h/s prototype acceleration"]],
"Dimensions & speeds": [["Carbody dimensions","Intermediate motor cars 24.5 m (80 ft 5 in) long; end cars 27.1 m; width 3.36 m; bogie centers 17.5 m"],["Authorized top speeds","Tokaido Shinkansen: 285 km/h (177.1 mph) · Sanyo Shinkansen: 300 km/h (186.4 mph) · Nozomi avg ~145 mph"]],
"Model decoder configuration": [["Installed board","Kato EM13 (29-351) drop-in DCC motor decoder (shared Set 1 address with FL12 end cars #116 & #117)"]]
},
"refs": [["JR Central — Series N700S Shinkansen Official Technology & Service Overview","jr-central.co.jp"],["JR Central — Tokaido Shinkansen Tokyo–Shin-Osaka Timetable Reference","jr-central.co.jp"],["Kato Japan — N-Scale Series N700S Shinkansen #10-1697S Product Page","katomodels.com"]],
"decoderRefs": [["Kato USA — EM13 (29-351) Drop-In Motor Decoder User Guide","katousa.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #10-1697S (Set 1 · 4-Car Basic Set)"],["Model","N700S Shinkansen Motor Car #737-3 (Car 10 · Green Car Powered Unit)"],["Decoder","Kato EM13 (29-351) Drop-In Motor Decoder (No Lighting / Non-Sound)"],["DCC Address","Shared Set 1 Address with End Cars #743-3 (Index 116) & #744-3 (Index 117)"]],
"speeds": [["Prototype authorized max","285 km/h (177.1 mph) Tokaido / 300 km/h (186.4 mph) Sanyo."],["Schedule average","~145 mph (341 miles Tokyo–Shin-Osaka in 2 h 21 min, stops included)."],["Recommended model top","120–145 scale mph on wide-radius Shinkansen curves (reduce to 70–90 mph on tighter N-scale curves)."],["Mainline cruise","100–140 scale mph high-speed corridor / 50–70 mph terminal approaches."],["STT measured SS126","140.4 mph forward / 143.7 mph reverse (December 1, 2026 snapshot — matches ~145 mph Nozomi schedule average!)."]],
"service": [["2020–present (JR Central)","Nozomi, Hikari & Kodama high-speed Shinkansen services on Tokaido & Sanyo lines"],["Layout role","Motorized propulsion car of N700S Shinkansen Set 1 (#743-3 + #737-3 + #744-3)"]],
"eraRuns": [
{ "role": "2020–Present · JR Central Tokaido / Sanyo Shinkansen 'Nozomi' Express (Set 1)", "identity": "N700S Shinkansen Set 1 (#743-3 Car 1 + #737-3 Car 10 Motor + #744-3 Car 16) operating as a unified 4-car bullet trainset.", "cars": "Coupled between End Car #743-3 (Index 116), intermediate trailer Car 5, and End Car #744-3 (Index 117).", "prototype": "285–300 km/h (177–186 mph) high-speed corridor averaging ~145 mph including station stops.", "model": "STT SS126 (140.4 / 143.7 mph) sits right at the ~145 mph Nozomi schedule average—keep CV5=255 on wide-radius curves or lower CV5 (~170) for tighter layout curves.", "evidence": ["jr-central.co.jp","katomodels.com"] }
],
"ops": [
["Dead-even bidirectional speed curve (140.4 / 143.7 mph at SS126)","Forward and reverse STT anchors match within 3 mph across every step (17.9/17.3, 38.4/38.1, 79.1/77.4, 114.6/114.2, 140.4/143.7 mph) and align directly with the ~145 mph Nozomi schedule average."],
["Shared DCC address with Set 1 FL12 end cars (#116 & #117)","Program EM13 (#737-3) and both FL12 end cars (#743-3 and #744-3) to the same DCC address (distinct from Set 2 #119–#121) so motor propulsion and directional white/red head/tail lights operate as one trainset."],
["Single-arm pantograph & diaphragm coupler care","Raise the single-arm pantograph gently, check bridge/tunnel portal clearance, and couple the Kato diaphragm couplers on a straight rerailer track."]
],
"equipment": [
["Electric propulsion","Kato low-profile flywheel motor drive in Car 10 (#737-3) controlled by Kato EM13 (29-351) drop-in motor decoder."],
["Pantograph & couplers","Roof-mounted single-arm Shinkansen pantograph with insulator shields; Kato body-mounted diaphragm couplers."]
],
"rec": [
["Address sync","Shared Set 1 DCC Address (distinct from Set 2 #121)","Synchronizes EM13 motor drive with FL12 end cars #116 & #117","Allows Set 1 and Set 2 to run independently on the same layout"],
["Top speed","CV5 = 255 (or ~170 on tight curves)","Already calibrated at 140.4 / 143.7 mph at SS126","Matches ~145 mph Nozomi schedule average out of the box"],
["Momentum","CV3=8 / CV4=8","Smooth Shinkansen acceleration & braking","Simulates smooth 2.6 km/h/s SiC VVVF acceleration and station stops"]
],
"forms": [
{"label":"2020–Present JR Central N700S Shinkansen Set 1 — Kato #10-1697S 4-Car Formation","direction":"left","units":[["#743-3","Car 1 Cab · FL12","lead",116],["Car 5","Intermediate Trailer","box",null],["#737-3","Car 10 Motor · EM13","lead",118],["#744-3","Car 16 Cab · FL12","lead",117]],"groups":[[1,"End Car 1 FL12 (Index 116)"],[1,"Intermediate coach"],[1,"Motor Car 10 EM13 (Index 118)"],[1,"End Car 16 FL12 (Index 117)"]],"note":"Motor Car #737-3 (Index 118) powers the complete 4-car Set 1 trainset."}
],
"design": "177.1–186.4 mph (285–300 km/h)", "top": "140 mph (matches Nozomi avg)", "cruise": "100–140 mph Shinkansen",
"anchors": [[15,17.9,17.3],[32,38.4,38.1],[63,79.1,77.4],[94,114.6,114.2],[126,140.4,143.7]],
"anchorNote": "STT snapshot, December 1, 2026. Symmetrical forward/reverse curve (140.4 / 143.7 mph at SS126)—matches the ~145 mph Nozomi schedule average out of the box.",
"calibrationNote": "Forward and reverse curves match within 3 mph across every step; leave CV5=255 for wide-radius mainline running or lower CV5 (~170) for tighter curves.",
"photoCaption": "Kato N #10-1697S — JR Central N700S Shinkansen Set 1 Motor Car #737-3 (EM13)",
"decoderNote": "Kato EM13 (29-351) drop-in motor decoder (Manufacturer ID 129 / Digitrax-built OEM; motor only, no lighting or sound).",
"saved": [["F0","End Cars Light (Shared Addr)"]],
"fnFactory": ["Motor Control Only (FL12 End Cars #116 & #117 Handle F0 Lights on Shared Address)"],
"functionNotes": {"F0":"Handled by companion FL12 lighting decoders in End Cars #743-3 (Index 116) and #744-3 (Index 117) on the shared Set 1 address."},
"choice": [
{"cv":"CV29","title":"Address Mode, Motor Direction & Analog Conversion (Kato EM13)","rows":[["34","Long Address · Normal Direction · Analog Off (Recommended)","Synchronizes motor direction with Set 1 FL12 end cars without DC runaway"],["35","Long Address · Reversed Motor Direction · Analog Off","Use ONLY if Motor Car #737-3 runs opposite to End Car #743-3 white headlights"]]},
{"cv":"CV5 / CV6","title":"Shinkansen Speed Ceiling Selection (Kato EM13)","rows":[["CV5 = 255 / CV6 = 128","Full 140.4 / 143.7 Scale MPH (Default / Recommended)","Matches the ~145 mph Tokyo–Shin-Osaka Nozomi schedule average"],["CV5 = 170 / CV6 = 85","~95 Scale MPH Curve-Safe Cap","Recommended if operating Set 1 on tighter N-scale layout curves"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","0","Smooth 17.9 / 17.3 mph departure at SS15"],
["3","Acceleration rate","8","Smooth Shinkansen SiC VVVF acceleration"],
["4","Deceleration rate","8","Gradual high-speed platform braking"],
["5","Max voltage (Vhigh)","255","Already calibrated at 140.4 / 143.7 mph at SS126 (set ~170 on tight curves)"],
["6","Mid voltage (Vmid)","128","Linear midpoint speed curve"],
["8","Manufacturer ID","129","Read-only 129 (Digitrax-manufactured Kato EM13); write 8 only for reset"],
["17 / 18","Extended address","Shared Set 1 Addr","Match FL12 end cars #743-3 (Index 116) & #744-3 (Index 117)"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address); Analog disabled"]
],
"volume": [
["Audio capability","None","Silent motor decoder (Kato EM13)","Kato EM13 has no onboard sound or speaker"]
],
"lights": [
["End Car Lighting","Handled by #116 & #117","White headlights and red tail lights are driven by FL12 boards in Cars 1 and 16"]
],
"bench": [
["1. Shared Set 1 address & direction sync","Verify Motor Car #737-3 shares the exact address of End Cars #743-3 (#116) and #744-3 (#117) and moves toward whichever cab displays white headlights."],
["2. Speed curve check","Confirm smooth 140.4 / 143.7 mph top speed at SS126 (or trim CV5 to ~170 if layout curves require lower top speed)."]
],
"factoryScope": "Kato EM13 (29-351) Drop-In Motor Decoder reference",
"volumeScope": "Non-sound motor decoder"
});
Object.assign(window.b2Profile['118'], { addressText: 'Shared Set 1 Address (EM13 · Distinct from Set 2 #121)' });
addTrain(119, {
"addr": 743, "decType": "kato",
"title": "Central Japan Railway (JR Central) #743-3 — N700S Shinkansen Set 2 End Car 1 (Kato FL12 Lighting)",
"intro": [
"Representing End Car #743-3 (Car 1, Hakata/westbound cab) of your second JR Central Series N700S ('Supreme') Shinkansen trainset (Kato #10-1697S Set 2), this unpowered cab car carries a Kato FL12 (29-352) function-only directional head/tail lighting decoder—programmed to a distinct Set 2 DCC address shared with Set 2 End Car #744-3 (Index 120) and Set 2 Motor Car #737-3 (Index 121) so both N700S bullet trains can run simultaneously on your layout without address conflicts."
],
"specs": {
"Identity & production": [["Operator & builder","Central Japan Railway Company (JR Central) / JR West; introduced July 2020"],["Model / class","Series N700S-0 Shinkansen (#743-3 · Set 2 End Car 1, Hakata-bound cab)"],["Service & formation","Tokaido & Sanyo Shinkansen; 16-car prototype (14M2T, 1,314 seats); 4-car Kato #10-1697S Set 2"],["Traction & acceleration","Electric multiple unit with silicon-carbide (SiC) drive system; 2.6 km/h/s prototype acceleration"]],
"Dimensions & speeds": [["Carbody dimensions","End cars 27.1 m (88 ft 11 in) long; intermediate cars 24.5 m; width 3.36 m; bogie centers 17.5 m"],["Authorized top speeds","Tokaido Shinkansen: 285 km/h (177.1 mph) · Sanyo Shinkansen: 300 km/h (186.4 mph) · Nozomi avg ~145 mph"]],
"Model decoder configuration": [["Installed board","Kato FL12 (29-352) function-only directional head/tail lighting decoder (shared Set 2 address)"]]
},
"refs": [["JR Central — Series N700S Shinkansen Official Technology & Service Overview","jr-central.co.jp"],["Kato Japan — N-Scale Series N700S Shinkansen #10-1697S Product Page","katomodels.com"]],
"decoderRefs": [["Kato USA — FL12 (29-352) Function-Only Directional Lighting Decoder User Guide","katousa.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #10-1697S (Set 2 · 4-Car Basic Set)"],["Model","N700S Shinkansen End Car #743-3 (Set 2 Car 1 · Hakata Cab)"],["Decoder","Kato FL12 (29-352) Function-Only Directional Head/Tail Lighting Decoder (No Motor / No Readback)"],["DCC Address","Shared Set 2 Address (Distinct from Set 1 #116–#118; shared with #120 & #121)"]],
"speeds": [["Prototype authorized max","285 km/h (177.1 mph) Tokaido / 300 km/h (186.4 mph) Sanyo."],["Model role","Unpowered cab end car (Set 2 Car 1); speed follows Set 2 Motor Car #737-3 (Index 121, measured 142.0/141.7 mph at SS126)."]],
"service": [["2020–present (JR Central)","Nozomi, Hikari & Kodama high-speed Shinkansen services on Tokaido & Sanyo lines"],["Layout role","Cab Car 1 of N700S Set 2 providing directional white headlights and red tail lights"]],
"eraRuns": [
{ "role": "2020–Present · JR Central Tokaido / Sanyo Shinkansen 'Nozomi' Express (Set 2)", "identity": "Second N700S Shinkansen trainset (#743-3 Car 1 + #737-3 Car 10 Motor + #744-3 Car 16) for passing-train Shinkansen operations.", "cars": "4-car Kato #10-1697S Set 2 coupled via Kato diaphragm couplers.", "prototype": "High-frequency Tokaido Shinkansen departures every 3–5 minutes between Tokyo and Shin-Osaka.", "model": "Run Set 2 on its distinct Set 2 DCC address opposite Set 1 (#116–#118) for realistic double-track Shinkansen meets.", "evidence": ["jr-central.co.jp","katomodels.com"] }
],
"ops": [
["Distinct Set 2 DCC address from Set 1 (#116–#118)","Keep Set 2 (#119, #120, #121) programmed to its own distinct DCC address separate from Set 1 (#116, #117, #118) so both N700S sets can pass each other independently."],
["Kato FL12 has NO motor output and NO CV readback","Program only on an isolated track if changing address or CV29 bit 0 polarity, and verify white/red directional lights visually."]
],
"equipment": [
["Lighting","Directional white LED headlights (forward) and red LED tail lights (reverse) driven by Kato FL12 (29-352) board."],
["Control","Kato FL12 (29-352) function-only DCC lighting decoder (write-only; no motor or sound)."]
],
"rec": [
["Address sync","Same DCC address as Set 2 Motor Car #737-3 (Index 121)","Distinct from Set 1 so both Shinkansen sets run independently","Program only on isolated track if changing address"],
["Direction polarity","CV29 = 0/32 (Normal) or 1/33 (Reversed)","Verify white headlights lead and red tail lights trail","Visual check confirms proper orientation with Set 2 Motor Car #121"]
],
"forms": [
{"label":"2020–Present JR Central N700S Shinkansen Set 2 — Kato #10-1697S 4-Car Formation","direction":"left","units":[["#743-3","Set 2 Car 1 · FL12","lead",119],["Car 5","Intermediate Trailer","box",null],["#737-3","Set 2 Car 10 · EM13","box",121],["#744-3","Set 2 Car 16 · FL12","lead",120]],"groups":[[1,"Set 2 End Car 1 FL12 (#119)"],[1,"Intermediate coach"],[1,"Set 2 Motor Car 10 EM13 (#121)"],[1,"Set 2 End Car 16 FL12 (#120)"]],"note":"Complete 4-car N700S Set 2 operating on its own distinct Set 2 DCC address."}
],
"design": "177.1–186.4 mph (285–300 km/h)", "top": "Follows Set 2 Motor Car #121", "cruise": "120–145 mph Shinkansen",
"anchors": [],
"anchorNote": "Unpowered end cab car (FL12 lighting decoder only); train speed follows Set 2 Motor Car #737-3 (Index 121).",
"calibrationNote": "FL12 has no motor or CV readback; confirm F0 white/red directional lights match Set 2 travel direction.",
"photoCaption": "Kato N #10-1697S — JR Central N700S Shinkansen Set 2 End Car #743-3 (FL12)",
"decoderNote": "Kato FL12 (29-352) function-only head/tail lighting decoder (write-only; shared Set 2 address).",
"saved": [["F0","Head / Tail Light"]],
"fnFactory": ["Directional White Headlight / Red Tail Light (F0)"],
"functionNotes": {"F0":"Switches white headlights and red tail lights by travel direction."},
"choice": [
{"cv":"CV29","title":"Kato FL12 Directional Light Polarity (Write-Only — Verify Visually)","rows":[["0 / 32","Normal Direction (Short / Long Address)","White headlights on in Forward; Red tail lights on in Reverse"],["1 / 33","Reversed Direction (Short / Long Address)","Inverts F0 directional polarity if Car 1 lights oppose Set 2 Motor Car #121"]]}
],
"cv": [
["1","Short address","Distinct Set 2 Addr","Active if CV29 bit 5 = 0 (write-only; no readback)"],
["17 / 18","Extended address","Set to match Set 2 #121","Encodes shared Set 2 long address when CV29 bit 5 = 1"],
["29","Configuration","32 / 33","Bit 5 = long address; Bit 0 = 0 normal or 1 reversed light polarity"]
],
"volume": [
["Audio capability","None","Function-only head/tail lighting decoder (Kato FL12)","No motor or sound hardware in Car 1"]
],
"lights": [
["Set 2 Car 1 White Headlights","F0 (Fwd · FL12)","Illuminates nose headlights when Car 1 leads"],
["Set 2 Car 1 Red Tail Lights","F0 (Rev · FL12)","Illuminates red marker tail lights when Car 1 trails"]
],
"bench": [
["1. Visual F0 directional check","Confirm Set 2 Car 1 (#119) displays white headlights when leading and red tail lights when trailing on Set 2's distinct DCC address."],
["2. Isolated-track write only","Never attempt CV readback on FL12; adjust CV29 bit 0 only on an isolated track."]
],
"factoryScope": "Kato FL12 (29-352) Function-Only Directional Lighting Decoder reference",
"volumeScope": "Function-only lighting decoder (non-sound, unpowered)"
});
Object.assign(window.b2Profile['119'], { addressText: 'Shared Set 2 Address (FL12 · Distinct from Set 1)' });
addTrain(120, {
"addr": 744, "decType": "kato",
"title": "Central Japan Railway (JR Central) #744-3 — N700S Shinkansen Set 2 End Car 16 (Kato FL12 Lighting)",
"intro": [
"Representing End Car #744-3 (Car 16, Tokyo/eastbound cab) of your second JR Central Series N700S ('Supreme') Shinkansen trainset (Kato #10-1697S Set 2), this unpowered cab car carries a Kato FL12 (29-352) function-only directional head/tail lighting decoder—programmed to the shared Set 2 DCC address alongside Set 2 End Car #743-3 (Index 119) and Set 2 Motor Car #737-3 (Index 121), with complementary directional polarity opposite to Car 1 (#119)."
],
"specs": {
"Identity & production": [["Operator & builder","Central Japan Railway Company (JR Central) / JR West; introduced July 2020"],["Model / class","Series N700S-0 Shinkansen (#744-3 · Set 2 End Car 16, Tokyo-bound cab)"],["Service & formation","Tokaido & Sanyo Shinkansen; 16-car prototype (14M2T, 1,314 seats); 4-car Kato #10-1697S Set 2"],["Traction & acceleration","Electric multiple unit with silicon-carbide (SiC) drive system; 2.6 km/h/s prototype acceleration"]],
"Dimensions & speeds": [["Carbody dimensions","End cars 27.1 m (88 ft 11 in) long; intermediate cars 24.5 m; width 3.36 m; bogie centers 17.5 m"],["Authorized top speeds","Tokaido Shinkansen: 285 km/h (177.1 mph) · Sanyo Shinkansen: 300 km/h (186.4 mph) · Nozomi avg ~145 mph"]],
"Model decoder configuration": [["Installed board","Kato FL12 (29-352) function-only directional head/tail lighting decoder (opposite polarity to Set 2 Car 1 #119)"]]
},
"refs": [["JR Central — Series N700S Shinkansen Official Technology & Service Overview","jr-central.co.jp"],["Kato Japan — N-Scale Series N700S Shinkansen #10-1697S Product Page","katomodels.com"]],
"decoderRefs": [["Kato USA — FL12 (29-352) Function-Only Directional Lighting Decoder User Guide","katousa.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #10-1697S (Set 2 · 4-Car Basic Set)"],["Model","N700S Shinkansen End Car #744-3 (Set 2 Car 16 · Tokyo Cab)"],["Decoder","Kato FL12 (29-352) Function-Only Directional Head/Tail Lighting Decoder (No Motor / No Readback)"],["DCC Address","Shared Set 2 Address (Complementary polarity to #119; shared with #121)"]],
"speeds": [["Prototype authorized max","285 km/h (177.1 mph) Tokaido / 300 km/h (186.4 mph) Sanyo."],["Model role","Unpowered cab end car (Set 2 Car 16); speed follows Set 2 Motor Car #737-3 (Index 121)."]],
"service": [["2020–present (JR Central)","Nozomi, Hikari & Kodama high-speed Shinkansen services on Tokaido & Sanyo lines"],["Layout role","Opposite-end Cab Car 16 of N700S Set 2 providing complementary red tail / white headlights"]],
"eraRuns": [
{ "role": "2020–Present · JR Central Tokaido / Sanyo Shinkansen 'Nozomi' Express (Set 2)", "identity": "Second N700S Shinkansen trainset (#743-3 Car 1 + #737-3 Car 10 Motor + #744-3 Car 16) operating push-pull on Set 2's distinct DCC address.", "cars": "4-car Kato #10-1697S Set 2 coupled via Kato diaphragm couplers.", "prototype": "Symmetric double-ended cab cars allow instant direction reversal at Tokyo and Hakata terminals.", "model": "Confirm Set 2 Car 16 (#120) displays red tail lights when Car 1 (#119) leads, and switches to white headlights when running in reverse.", "evidence": ["jr-central.co.jp","katomodels.com"] }
],
"ops": [
["Complementary directional polarity vs. Set 2 Car 1 (#119)","Car 16 (#120) uses opposite CV29 bit 0 polarity from Car 1 (#119) so one end displays white headlights while the opposite end displays red tail lights."],
["Kato FL12 is write-only (no CV readback)","Program only on an isolated track if adjusting CV29 bit 0, and verify light color visually on the layout."]
],
"equipment": [
["Lighting","Directional white LED headlights and red LED tail lights driven by Kato FL12 (29-352) board."],
["Control","Kato FL12 (29-352) function-only DCC lighting decoder (write-only; no motor or sound)."]
],
"rec": [
["Address sync","Same DCC address as Set 2 Motor Car #737-3 (Index 121)","Synchronizes F0 directional lighting with Set 2 train movement","Program only on isolated track if changing address"],
["Complementary polarity","CV29 = 1/33 (opposite to Set 2 Car 1 #119)","Ensures red tail lights show when Car 1 leads and white headlights show when Car 16 leads","Visual check confirms proper push-pull Shinkansen lighting"]
],
"forms": [
{"label":"2020–Present JR Central N700S Shinkansen Set 2 — Kato #10-1697S 4-Car Formation","direction":"left","units":[["#743-3","Set 2 Car 1 · FL12","lead",119],["Car 5","Intermediate Trailer","box",null],["#737-3","Set 2 Car 10 · EM13","box",121],["#744-3","Set 2 Car 16 · FL12","lead",120]],"groups":[[1,"Set 2 End Car 1 FL12 (#119)"],[1,"Intermediate coach"],[1,"Set 2 Motor Car 10 EM13 (#121)"],[1,"Set 2 End Car 16 FL12 (#120)"]],"note":"Car 16 (#120) provides complementary directional head/tail lighting at the opposite end of Set 2."}
],
"design": "177.1–186.4 mph (285–300 km/h)", "top": "Follows Set 2 Motor Car #121", "cruise": "120–145 mph Shinkansen",
"anchors": [],
"anchorNote": "Unpowered end cab car (FL12 lighting decoder only); train speed follows Set 2 Motor Car #737-3 (Index 121).",
"calibrationNote": "FL12 has no motor or CV readback; confirm Set 2 Car 16 displays opposite white/red lights from Car 1 (#119).",
"photoCaption": "Kato N #10-1697S — JR Central N700S Shinkansen Set 2 End Car #744-3 (FL12)",
"decoderNote": "Kato FL12 (29-352) function-only head/tail lighting decoder (write-only; opposite polarity to Set 2 Car 1 #119).",
"saved": [["F0","Head / Tail Light"]],
"fnFactory": ["Directional White Headlight / Red Tail Light (F0)"],
"functionNotes": {"F0":"Switches white headlights and red tail lights opposite to Set 2 Car 1 (#119)."},
"choice": [
{"cv":"CV29","title":"Kato FL12 Complementary Directional Polarity (Write-Only — Verify Visually)","rows":[["1 / 33","Reversed Direction (Complementary to Car 1 #119)","Red tail lights on when Car 1 leads; White headlights on when Car 16 leads"],["0 / 32","Normal Direction","Use if Set 2 Car 1 (#119) is set to 1 / 33"]]}
],
"cv": [
["1","Short address","Distinct Set 2 Addr","Active if CV29 bit 5 = 0 (write-only; no readback)"],
["17 / 18","Extended address","Set to match Set 2 #121","Encodes shared Set 2 long address when CV29 bit 5 = 1"],
["29","Configuration","33 / 1","Bit 0 opposite to Set 2 Car 1 (#119) so head and tail lights alternate properly"]
],
"volume": [
["Audio capability","None","Function-only head/tail lighting decoder (Kato FL12)","No motor or sound hardware in Car 16"]
],
"lights": [
["Set 2 Car 16 White Headlights","F0 (Rev · FL12)","Illuminates nose headlights when Car 16 leads"],
["Set 2 Car 16 Red Tail Lights","F0 (Fwd · FL12)","Illuminates red marker tail lights when Car 1 leads"]
],
"bench": [
["1. Visual F0 complementary check","Confirm Set 2 Car 16 (#120) displays red tail lights while Car 1 (#119) displays white headlights, and both swap cleanly on direction reversal."],
["2. Isolated-track write only","Never attempt CV readback on FL12; adjust CV29 bit 0 only on an isolated track."]
],
"factoryScope": "Kato FL12 (29-352) Function-Only Directional Lighting Decoder reference",
"volumeScope": "Function-only lighting decoder (non-sound, unpowered)"
});
Object.assign(window.b2Profile['120'], { addressText: 'Shared Set 2 Address (FL12 · Complementary polarity to #119)' });
addTrain(121, {
"addr": 737, "decType": "kato",
"title": "Central Japan Railway (JR Central) #737-3 — N700S Shinkansen Set 2 Motor Car 10 (Kato EM13)",
"intro": [
"Serving as the powered traction car (Car 10, Green Car / business-class motor unit) of your second JR Central Series N700S ('Supreme') Shinkansen trainset (Kato #10-1697S Set 2), #737-3 carries a Kato EM13 (29-351) drop-in motor decoder programmed to Set 2's distinct DCC address alongside Set 2 End Cars #743-3 (Index 119) and #744-3 (Index 120).",
"With STT anchors measuring 142.0 mph forward and 141.7 mph reverse at SS126, Set 2 Motor Car #737-3 is virtually identical in speed performance to Set 1 Motor Car #737-3 (Index 118, 140.4 / 143.7 mph) and aligns directly with the ~145 mph Tokyo–Shin-Osaka Nozomi schedule average."
],
"specs": {
"Identity & production": [["Operator & builder","Central Japan Railway Company (JR Central) / JR West; introduced July 2020"],["Model / class","Series N700S-0 Shinkansen (#737-3 · Set 2 Motor Car 10, Green Car)"],["Service & formation","Tokaido & Sanyo Shinkansen; 16-car prototype (14M2T, 1,314 seats); 4-car Kato #10-1697S Set 2"],["Traction & acceleration","Electric multiple unit with silicon-carbide (SiC) drive system; 2.6 km/h/s prototype acceleration"]],
"Dimensions & speeds": [["Carbody dimensions","Intermediate motor cars 24.5 m (80 ft 5 in) long; end cars 27.1 m; width 3.36 m; bogie centers 17.5 m"],["Authorized top speeds","Tokaido Shinkansen: 285 km/h (177.1 mph) · Sanyo Shinkansen: 300 km/h (186.4 mph) · Nozomi avg ~145 mph"]],
"Model decoder configuration": [["Installed board","Kato EM13 (29-351) drop-in DCC motor decoder (shared Set 2 address with FL12 end cars #119 & #120)"]]
},
"refs": [["JR Central — Series N700S Shinkansen Official Technology & Service Overview","jr-central.co.jp"],["Kato Japan — N-Scale Series N700S Shinkansen #10-1697S Product Page","katomodels.com"]],
"decoderRefs": [["Kato USA — EM13 (29-351) Drop-In Motor Decoder User Guide","katousa.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #10-1697S (Set 2 · 4-Car Basic Set)"],["Model","N700S Shinkansen Motor Car #737-3 (Set 2 Car 10 · Green Car Powered Unit)"],["Decoder","Kato EM13 (29-351) Drop-In Motor Decoder (No Lighting / Non-Sound)"],["DCC Address","Shared Set 2 Address (Distinct from Set 1 #118; shared with #119 & #120)"]],
"speeds": [["Prototype authorized max","285 km/h (177.1 mph) Tokaido / 300 km/h (186.4 mph) Sanyo."],["Schedule average","~145 mph (341 miles Tokyo–Shin-Osaka in 2 h 21 min, stops included)."],["Recommended model top","120–145 scale mph on wide-radius Shinkansen curves (reduce to 70–90 mph on tighter N-scale curves)."],["Mainline cruise","100–140 scale mph high-speed corridor / 50–70 mph terminal approaches."],["STT measured SS126","142.0 mph forward / 141.7 mph reverse (December 1, 2026 snapshot — matches Set 1 #118 within 2 mph!)."]],
"service": [["2020–present (JR Central)","Nozomi, Hikari & Kodama high-speed Shinkansen services on Tokaido & Sanyo lines"],["Layout role","Motorized propulsion car of N700S Shinkansen Set 2 for double-track Shinkansen meets with Set 1"]],
"eraRuns": [
{ "role": "2020–Present · JR Central Tokaido / Sanyo Shinkansen 'Nozomi' Express (Set 2)", "identity": "Second N700S Shinkansen trainset (#743-3 Car 1 + #737-3 Car 10 Motor + #744-3 Car 16) operating on Set 2's distinct DCC address.", "cars": "Coupled between Set 2 End Car #743-3 (Index 119), intermediate trailer Car 5, and End Car #744-3 (Index 120).", "prototype": "285–300 km/h (177–186 mph) high-speed corridor averaging ~145 mph including station stops.", "model": "STT SS126 (142.0 / 141.7 mph) matches Set 1 (#118) within 2 mph—run both sets in opposite directions on double track!", "evidence": ["jr-central.co.jp","katomodels.com"] }
],
"ops": [
["Symmetrical speed curve matching Set 1 (142.0 / 141.7 mph at SS126)","Forward and reverse STT anchors match within 0.3 mph at SS126 (142.0 vs. 141.7 mph) and match Set 1 (#118) within 2 mph—allowing synchronized double-track Shinkansen meets."],
["Distinct Set 2 DCC address from Set 1 (#116–#118)","Keep Set 2 (#119, #120, #121) on its own distinct DCC address separate from Set 1 (#116, #117, #118) so both sets operate independently."],
["Single-arm pantograph & diaphragm coupler care","Raise the single-arm pantograph gently, verify portal clearance, and couple diaphragm couplers on a straight rerailer track."]
],
"equipment": [
["Electric propulsion","Kato low-profile flywheel motor drive in Car 10 (#737-3) controlled by Kato EM13 (29-351) drop-in motor decoder."],
["Pantograph & couplers","Roof-mounted single-arm Shinkansen pantograph with insulator shields; Kato body-mounted diaphragm couplers."]
],
"rec": [
["Address sync","Shared Set 2 DCC Address (distinct from Set 1 #118)","Synchronizes EM13 motor drive with Set 2 FL12 end cars #119 & #120","Allows Set 1 and Set 2 to pass each other independently"],
["Top speed","CV5 = 255 (or ~170 on tight curves)","Already calibrated at 142.0 / 141.7 mph at SS126","Matches ~145 mph Nozomi schedule average out of the box"],
["Momentum","CV3=8 / CV4=8","Smooth Shinkansen acceleration & braking","Simulates smooth 2.6 km/h/s SiC VVVF acceleration"]
],
"forms": [
{"label":"2020–Present JR Central N700S Shinkansen Set 2 — Kato #10-1697S 4-Car Formation","direction":"left","units":[["#743-3","Set 2 Car 1 · FL12","lead",119],["Car 5","Intermediate Trailer","box",null],["#737-3","Set 2 Car 10 · EM13","lead",121],["#744-3","Set 2 Car 16 · FL12","lead",120]],"groups":[[1,"Set 2 End Car 1 FL12 (#119)"],[1,"Intermediate coach"],[1,"Set 2 Motor Car 10 EM13 (#121)"],[1,"Set 2 End Car 16 FL12 (#120)"]],"note":"Motor Car #737-3 (Index 121) powers the complete 4-car Set 2 trainset."}
],
"design": "177.1–186.4 mph (285–300 km/h)", "top": "142 mph (matches Nozomi avg)", "cruise": "100–140 mph Shinkansen",
"anchors": [[15,22.8,15.8],[32,41.5,38.8],[63,81.2,79.5],[94,116.8,115.4],[126,142,141.7]],
"anchorNote": "STT snapshot, December 1, 2026. Virtually identical forward/reverse top speed (142.0 / 141.7 mph at SS126)—matches Set 1 (#118) within 2 mph.",
"calibrationNote": "Forward and reverse top speeds match within 0.3 mph; leave CV5=255 for wide-radius mainline running or lower CV5 (~170) for tighter curves.",
"photoCaption": "Kato N #10-1697S — JR Central N700S Shinkansen Set 2 Motor Car #737-3 (EM13)",
"decoderNote": "Kato EM13 (29-351) drop-in motor decoder (Manufacturer ID 129 / Digitrax-built OEM; motor only, no lighting or sound).",
"saved": [["F0","End Cars Light (Shared Addr)"]],
"fnFactory": ["Motor Control Only (FL12 End Cars #119 & #120 Handle F0 Lights on Shared Address)"],
"functionNotes": {"F0":"Handled by companion FL12 lighting decoders in Set 2 End Cars #743-3 (Index 119) and #744-3 (Index 120)."},
"choice": [
{"cv":"CV29","title":"Address Mode, Motor Direction & Analog Conversion (Kato EM13)","rows":[["34","Long Address · Normal Direction · Analog Off (Recommended)","Synchronizes motor direction with Set 2 FL12 end cars without DC runaway"],["35","Long Address · Reversed Motor Direction · Analog Off","Use ONLY if Set 2 Motor Car #737-3 runs opposite to Set 2 Car 1 white headlights"]]},
{"cv":"CV5 / CV6","title":"Shinkansen Speed Ceiling Selection (Kato EM13)","rows":[["CV5 = 255 / CV6 = 128","Full 142.0 / 141.7 Scale MPH (Default / Recommended)","Matches the ~145 mph Tokyo–Shin-Osaka Nozomi schedule average"],["CV5 = 170 / CV6 = 85","~95 Scale MPH Curve-Safe Cap","Recommended if operating Set 2 on tighter N-scale layout curves"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0"],
["2","Start voltage (Vstart)","0","Smooth 22.8 / 15.8 mph departure at SS15"],
["3","Acceleration rate","8","Smooth Shinkansen SiC VVVF acceleration"],
["4","Deceleration rate","8","Gradual high-speed platform braking"],
["5","Max voltage (Vhigh)","255","Already calibrated at 142.0 / 141.7 mph at SS126 (set ~170 on tight curves)"],
["6","Mid voltage (Vmid)","128","Linear midpoint speed curve"],
["8","Manufacturer ID","129","Read-only 129 (Digitrax-manufactured Kato EM13); write 8 only for reset"],
["17 / 18","Extended address","Shared Set 2 Addr","Match Set 2 FL12 end cars #743-3 (#119) & #744-3 (#120)"],
["29","Configuration","34","Bit 1 (28/128 steps) + Bit 5 (long address); Analog disabled"]
],
"volume": [
["Audio capability","None","Silent motor decoder (Kato EM13)","Kato EM13 has no onboard sound or speaker"]
],
"lights": [
["End Car Lighting","Handled by #119 & #120","White headlights and red tail lights are driven by FL12 boards in Set 2 Cars 1 and 16"]
],
"bench": [
["1. Shared Set 2 address & direction sync","Verify Set 2 Motor Car #737-3 shares the exact address of Set 2 End Cars #743-3 (#119) and #744-3 (#120) and moves toward whichever cab displays white headlights."],
["2. Speed curve check","Confirm smooth 142.0 / 141.7 mph top speed at SS126 (or trim CV5 to ~170 if layout curves require lower top speed)."]
],
"factoryScope": "Kato EM13 (29-351) Drop-In Motor Decoder reference",
"volumeScope": "Non-sound motor decoder"
});
Object.assign(window.b2Profile['121'], { addressText: 'Shared Set 2 Address (EM13 · Distinct from Set 1 #118)' });
addTrain(122, {
"addr": 8507, "decType": "kato",
"title": "Metra #8507 — Nippon Sharyo stainless-steel Gallery Bi-Level commuter cab-coach (Kato FL12)",
"intro": [
"Built by Nippon Sharyo in Toyokawa, Japan (with final U.S. assembly in the Chicago area during the 2002–2008 Metra Gallery Bi-Level fleet renewal), Metra #8507 is an 85-foot fluted stainless-steel push-pull commuter cab-control coach seating 137 passengers across main-level walkover seats and upper single-seat gallery balconies. Equipped with a full engineer's cab, dual-beam headlights, oscillating/flashing ditch lights, red marker lights, and a roof-mounted Nathan K5LA air horn, #8507 leads inbound Chicago commuter trains in cab-forward push mode while a Metra locomotive (such as an EMD F40PH, F59PHI, or MP36PH-3C) pushes from the rear—eliminating terminal turning at Chicago's downtown stations.",
"This Kato N-scale cab-coach (#106-8701) is unpowered and fitted with a Kato FL12 (29-352) function-only directional head/tail lighting decoder (write-only, no motor output or CV readback) so white headlights and red marker lights switch automatically during push-pull commuter operations."
],
"specs": {
"Identity & production": [["Builder","Nippon Sharyo, Ltd., Japan / U.S. assembly (2002–2008 Metra Gallery Bi-Level fleet order)"],["Model / class","Nippon Sharyo Gallery Bi-Level Cab-Coach (#8507 · Chicagoland Commuter Push-Pull Cab Car)"],["Operator & service","Metra (Northeast Illinois Regional Commuter Railroad Corporation) — Chicago suburban lines"],["Car type","Unpowered push-pull cab-control coach (137 seats; main deck + upper gallery levels)"]],
"Dimensions & equipment": [["Dimensions & weight","85 ft 0 in over couplers; 15 ft 10 in height; 10 ft 0 in width; ~118,000 lb light weight"],["Cab & safety gear","Full engineer's control stand, cab air horn/bell, headlights, ditch lights, red markers & ADA lift/vestibule"]],
"Model decoder configuration": [["Installed board","Kato FL12 (29-352) function-only directional head/tail lighting decoder (write-only; no motor or readback)"]]
},
"refs": [["Nippon Sharyo USA — Metra Gallery Bi-Level Commuter Cars Official Specifications","nipponsharyousa.com"],["Kato USA — N-Scale Metra Gallery Bi-Level Commuter Set #106-8701 Reference","katousa.com"]],
"decoderRefs": [["Kato USA — FL12 (29-352) Function-Only Directional Lighting Decoder User Guide","katousa.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #106-8701"],["Model","Nippon Sharyo Gallery Bi-Level Cab-Coach (#8507 · Metra Stainless Steel & Blue/Orange)"],["Decoder","Kato FL12 (29-352) Function-Only Directional Head/Tail Lighting Decoder (Unpowered Cab Car)"],["DCC Address","8507 (or Consist / Shared Push-Pull Address with Pushing Locomotive; CV17=225, CV18=59)"]],
"speeds": [["Prototype authorized max","70–79 mph (Chicagoland commuter timetable limits; 79 mph FRA Class 4 passenger ceiling)."],["Model role","Unpowered push-pull cab-control coach; train speed follows the pushing Metra locomotive."]],
"service": [["2000s–present (Metra)","Chicago Union Station / Ogilvie / LaSalle St. suburban push-pull commuter corridors"],["Layout role","Push-pull commuter cab-control car leading inbound trains and trailing outbound trains"]],
"eraRuns": [
{ "role": "2000s–Present · Chicagoland Metra Push-Pull Commuter Service", "identity": "Metra Gallery Bi-Level Cab-Coach #8507 leading inbound commuter trains (cab-forward) with a pushing Metra locomotive at the rear.", "cars": "2–5 Kato Metra Nippon Sharyo Gallery Bi-Level intermediate coaches + Metra F40PH / MP36PH-3C locomotive at opposite end.", "prototype": "Push-pull gallery trains eliminate turning loops at Chicago's stub-end downtown terminals.", "model": "Consist #8507 with your pushing commuter locomotive (or assign shared address) and confirm white headlights illuminate when #8507 leads and red markers illuminate when pushed.", "evidence": ["nipponsharyousa.com","katousa.com"] }
],
"ops": [
["Push-pull directional lighting synchronization (FL12)","When #8507 leads in push mode (cab-forward), F0 illuminates white cab headlights; when the locomotive pulls #8507 at the rear, F0 switches to red marker tail lights. Invert CV29 bit 0 (write CV29=33 for long address) if light colors are opposite to locomotive direction."],
["Kato FL12 is write-only (no motor, no CV readback)","Never attempt CV readback on FL12; program only on an isolated track if changing address or CV29 polarity, and verify visually."],
["Push-mode curve & turnout speed discipline","When pushing a multi-car bi-level commuter consist from the rear locomotive, keep speeds smooth (40–65 scale mph mainline; 5–10 mph through yard turnouts) to prevent car-body buckling on tight curves."]
],
"equipment": [
["Lighting","Directional warm-white cab headlights (forward) and red marker tail lights (reverse) driven by Kato FL12 (29-352) board."],
["Control","Kato FL12 (29-352) function-only DCC lighting decoder (write-only; no motor or sound)."]
],
"rec": [
["Address / Consist","CV17=225 / CV18=59 (Address 8507) or CV19","Program to 8507 (or match pushing locomotive / CV19 consist)","Synchronizes F0 cab headlights and red markers with train direction"],
["Direction polarity","CV29 = 32 (Normal) or 33 (Reversed)","Verify white headlights lead in push mode and red markers trail in pull mode","Program on isolated track only (FL12 cannot read back)"]
],
"forms": [
{"label":"2000s–Present Metra Chicagoland Push-Pull Commuter Train — Cab-Coach #8507","direction":"left","units":[["#8507","Cab-Coach · Metra FL12","lead",122],["Gallery Coach","Metra Bi-Level","dome",null],["Gallery Coach","Metra Bi-Level","dome",null],["Locomotive","Metra F40PH / MP36","lead",null]],"groups":[[1,"Metra #8507 FL12 cab-control car"],[2,"Nippon Sharyo gallery coaches"],[1,"Pushing Metra commuter locomotive"]],"note":"Push-pull formation: #8507 leads inbound with white headlights and trails outbound with red markers."}
],
"design": "79 mph (FRA Class 4)", "top": "Follows pushing locomotive", "cruise": "45–65 mph commuter",
"anchors": [],
"anchorNote": "Unpowered push-pull cab-control coach (Kato FL12 lighting decoder only); train speed follows the pushing locomotive.",
"calibrationNote": "FL12 has no motor or CV readback; confirm F0 displays white cab headlights in push mode and red markers in pull mode.",
"photoCaption": "Kato N #106-8701 — Metra Nippon Sharyo Gallery Bi-Level Cab-Coach #8507 (FL12)",
"decoderNote": "Kato FL12 (29-352) function-only head/tail lighting decoder (write-only; no motor output, no CV readback).",
"saved": [["F0","Cab / Marker Light"]],
"fnFactory": ["Directional White Cab Headlight / Red Marker Light (F0)"],
"functionNotes": {"F0":"Switches white cab headlights (push mode) and red marker tail lights (pull mode)."},
"choice": [
{"cv":"CV29","title":"Kato FL12 Push-Pull Directional Light Polarity (Write-Only — Verify Visually)","rows":[["32","Long Address 8507 · Normal Direction","White cab headlights on in Forward; Red markers on in Reverse"],["33","Long Address 8507 · Reversed Direction","Inverts F0 directional polarity if cab lights oppose pushing locomotive"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0 (write-only; no readback)"],
["17 / 18","Extended address","225 / 59","Encodes long 4-digit address 8507 when CV29 bit 5 = 1"],
["19","Consist address","0","Optional NMRA consist address (1–127) to link F0 with pushing locomotive"],
["29","Configuration","32 / 33","Bit 5 = long address 8507; Bit 0 = 0 normal or 1 reversed light polarity"]
],
"volume": [
["Audio capability","None","Function-only head/tail lighting decoder (Kato FL12)","No motor or sound hardware in cab-coach"]
],
"lights": [
["Cab White Headlights","F0 (Fwd · FL12)","Illuminates cab-end white headlights when leading in push mode"],
["Cab Red Marker Lights","F0 (Rev · FL12)","Illuminates red marker tail lights when trailing in pull mode"]
],
"bench": [
["1. Visual F0 push-pull check","Place #8507 on powered track, select address 8507 (or consist address), press F0, and confirm white headlights and red markers swap cleanly by direction."],
["2. Isolated-track write only","Never attempt CV readback on FL12; adjust CV29 bit 0 only on an isolated track."]
],
"factoryScope": "Kato FL12 (29-352) Function-Only Directional Lighting Decoder reference",
"volumeScope": "Function-only lighting decoder (non-sound, unpowered)"
});
Object.assign(window.b2Profile['122'], { addressText: '8507 (Long address · FL12 write-only lighting decoder)' });
addTrain(123, {
"addr": 6907, "decType": "kato",
"title": "Amtrak #6907 — Alstom Surfliner bi-level cab-control coach 'Pacific Surfliner' (Kato FL12)",
"intro": [
"Built by Alstom Transportation in Hornell, New York in 2000–2002 (part of Amtrak California / Caltrans' 40-car Surfliner bi-level fleet; cab-coach series #6900–#6908), Amtrak #6907 is an 85-foot stainless-steel push-pull intercity cab-control coach wearing Amtrak's ocean-blue, silver, and red 'Pacific Surfliner' wave livery. Equipped with a full engineer's cab, dual-beam headlights, flashing ditch lights, red marker lights, and roof air horn, #6907 operates in push-pull corridor service between San Luis Obispo, Santa Barbara, Los Angeles Union Station, and San Diego alongside Amtrak Siemens SC-44 Charger #2122 (Index 19) or EMD F59PHI locomotives.",
"This Kato N-scale cab-coach (#106-9001, from the Pacific Surfliner set) is unpowered and fitted with a Kato FL12 (29-352) function-only directional head/tail lighting decoder (write-only, no motor output or CV readback) so white cab headlights and red marker lights alternate automatically in push-pull corridor operation."
],
"specs": {
"Identity & production": [["Builder","Alstom Transportation, Hornell, New York (2000–2002 Surfliner bi-level fleet; cab-coach #6900–#6908)"],["Model / class","Alstom Surfliner Bi-Level Cab-Control Coach (#6907 · Amtrak 'Pacific Surfliner')"],["Operator & service","Amtrak / Caltrans LOSSAN Corridor (San Luis Obispo–Los Angeles–San Diego)"],["Car type","Unpowered push-pull intercity cab-control coach (82 seats + wheelchair spaces + full cab)"]],
"Dimensions & equipment": [["Dimensions & weight","85 ft 0 in over couplers; 16 ft 2 in height; 10 ft 0 in width; ~130,000 lb light weight"],["Cab & safety gear","Full engineer's control stand, roof Nathan K5LA horn, headlights, ditch lights & red marker lights"]],
"Model decoder configuration": [["Installed board","Kato FL12 (29-352) function-only directional head/tail lighting decoder (write-only; no motor or readback)"]]
},
"refs": [["Amtrak / Caltrans — California Passenger Rail & Surfliner Fleet Specifications","dot.ca.gov"],["Kato USA — N-Scale Amtrak Pacific Surfliner SC-44 & Coach Set #106-9001 Reference","katousa.com"]],
"decoderRefs": [["Kato USA — FL12 (29-352) Function-Only Directional Lighting Decoder User Guide","katousa.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #106-9001"],["Model","Alstom Surfliner Cab-Control Coach (#6907 · Amtrak 'Pacific Surfliner')"],["Decoder","Kato FL12 (29-352) Function-Only Directional Head/Tail Lighting Decoder (Unpowered Cab Car)"],["DCC Address","6907 (or Consist / Shared Address with Amtrak SC-44 #2122; CV17=218, CV18=251)"]],
"speeds": [["Prototype authorized max","79–90 mph (LOSSAN Pacific Surfliner corridor limits; 90 mph ATS/PTC segments)."],["Model role","Unpowered push-pull cab-control coach; train speed follows Amtrak Siemens SC-44 #2122 (Index 19) or F59PHI."]],
"service": [["2002–present (Amtrak)","San Luis Obispo–Santa Barbara–Los Angeles–San Diego 'Pacific Surfliner' push-pull corridor"],["Consist pairing","Pairs directly with your Amtrak Siemens SC-44 Charger #2122 (Kato #106-9001, Index 19)"],["Layout role","Push-pull intercity cab-control car for Pacific Surfliner consists"]],
"eraRuns": [
{ "role": "2018–Present · Amtrak 'Pacific Surfliner' Push-Pull Corridor (With SC-44 #2122)", "identity": "Amtrak Surfliner Cab-Coach #6907 leading northbound/westbound trains (cab-forward) with Amtrak Siemens SC-44 #2122 pushing at the rear.", "cars": "3–5 Kato Pacific Surfliner bi-level coaches & cafe-business coach + Amtrak SC-44 Charger #2122 (Index 19).", "prototype": "Push-pull Surfliner sets reverse direction rapidly at Los Angeles Union Station and San Diego Santa Fe Depot without turning.", "model": "Consist #6907 with Amtrak SC-44 #2122 (Index 19) via CV19 and confirm white headlights lead in push mode and red markers trail in pull mode.", "evidence": ["dot.ca.gov","katousa.com"] }
],
"ops": [
["Push-pull pairing with Amtrak Siemens SC-44 #2122 (Index 19)","Both #6907 and SC-44 #2122 belong to Kato's Pacific Surfliner #106-9001 set—assign #6907 to your push-pull consist address (CV19) so F0 white cab headlights illuminate when #6907 leads and switch to red markers when SC-44 #2122 pulls."],
["Kato FL12 is write-only (no motor, no CV readback)","Never attempt CV readback on FL12; program only on an isolated track if changing address or CV29 bit 0 polarity, and verify visually."],
["Push-mode curve & turnout speed discipline","When pushing a multi-car Surfliner consist from the rear SC-44 locomotive, keep speeds smooth (50–75 scale mph mainline; 5–10 mph through yard turnouts)."]
],
"equipment": [
["Lighting","Directional warm-white cab headlights (forward) and red marker tail lights (reverse) driven by Kato FL12 (29-352) board."],
["Control","Kato FL12 (29-352) function-only DCC lighting decoder (write-only; no motor or sound)."]
],
"rec": [
["Address / Consist","CV17=218 / CV18=251 (Address 6907) or CV19","Program to 6907 (or link via CV19 with Amtrak SC-44 #2122)","Synchronizes F0 cab headlights and red markers with Surfliner train direction"],
["Direction polarity","CV29 = 32 (Normal) or 33 (Reversed)","Verify white headlights lead in push mode and red markers trail in pull mode","Program on isolated track only (FL12 cannot read back)"]
],
"forms": [
{"label":"2018–Present Amtrak Pacific Surfliner Push-Pull — Cab-Coach #6907 + SC-44 #2122","direction":"left","units":[["#6907","Surfliner Cab · AMTK FL12","lead",123],["Surfliner Coach","Amtrak Bi-Level","dome",null],["Surfliner Cafe","Business / Cafe","dome",null],["#2122","SC-44 Charger · AMTK","lead",19]],"groups":[[1,"Amtrak #6907 FL12 cab-control car"],[2,"Alstom Surfliner bi-level coaches"],[1,"Amtrak Siemens SC-44 #2122 (Index 19)"]],"note":"Complete Kato #106-9001 Pacific Surfliner push-pull trainset pairing #6907 with SC-44 #2122!"}
],
"design": "79–90 mph (LOSSAN Corridor)", "top": "Follows SC-44 #2122", "cruise": "55–75 mph corridor",
"anchors": [],
"anchorNote": "Unpowered push-pull cab-control coach (Kato FL12 lighting decoder only); train speed follows Amtrak SC-44 #2122 (Index 19).",
"calibrationNote": "FL12 has no motor or CV readback; confirm F0 displays white cab headlights in push mode and red markers in pull mode.",
"photoCaption": "Kato N #106-9001 — Amtrak Pacific Surfliner Cab-Control Coach #6907 (FL12)",
"decoderNote": "Kato FL12 (29-352) function-only head/tail lighting decoder (write-only; no motor output, no CV readback).",
"saved": [["F0","Cab / Marker Light"]],
"fnFactory": ["Directional White Cab Headlight / Red Marker Light (F0)"],
"functionNotes": {"F0":"Switches white cab headlights (push mode) and red marker tail lights (pull mode)."},
"choice": [
{"cv":"CV29","title":"Kato FL12 Push-Pull Directional Light Polarity (Write-Only — Verify Visually)","rows":[["32","Long Address 6907 · Normal Direction","White cab headlights on in Forward; Red markers on in Reverse"],["33","Long Address 6907 · Reversed Direction","Inverts F0 directional polarity if cab lights oppose pushing SC-44 #2122"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0 (write-only; no readback)"],
["17 / 18","Extended address","218 / 251","Encodes long 4-digit address 6907 when CV29 bit 5 = 1"],
["19","Consist address","0","Optional NMRA consist address (1–127) to link F0 with Amtrak SC-44 #2122"],
["29","Configuration","32 / 33","Bit 5 = long address 6907; Bit 0 = 0 normal or 1 reversed light polarity"]
],
"volume": [
["Audio capability","None","Function-only head/tail lighting decoder (Kato FL12)","No motor or sound hardware in cab-coach"]
],
"lights": [
["Cab White Headlights","F0 (Fwd · FL12)","Illuminates cab-end white headlights when leading in push mode"],
["Cab Red Marker Lights","F0 (Rev · FL12)","Illuminates red marker tail lights when trailing in pull mode"]
],
"bench": [
["1. Visual F0 push-pull check","Place #6907 on powered track, select address 6907 (or consist address with #2122), press F0, and confirm white headlights and red markers swap cleanly."],
["2. Isolated-track write only","Never attempt CV readback on FL12; adjust CV29 bit 0 only on an isolated track."]
],
"factoryScope": "Kato FL12 (29-352) Function-Only Directional Lighting Decoder reference",
"volumeScope": "Function-only lighting decoder (non-sound, unpowered)"
});
Object.assign(window.b2Profile['123'], { addressText: '6907 (Long address · FL12 write-only lighting decoder)' });
addTrain(124, {
"addr": 716, "decType": "kato",
"title": "Virginia Railway Express (VRE) #716 — Nippon Sharyo Gallery Bi-Level commuter cab-coach (Kato FL12)",
"intro": [
"Built by Nippon Sharyo in Toyokawa, Japan (with final U.S. assembly during Virginia Railway Express's 2006–2008 Gallery Bi-Level fleet expansion; VRE cab-coach series #710–#730), VRE #716 is an 85-foot fluted stainless-steel push-pull commuter cab-control coach wearing Virginia Railway Express's red, white, and royal-blue livery. Seating 133–137 passengers across main-level walkover seats and upper gallery balconies and fitted with a full engineer's cab, headlights, ditch lights, red markers, and roof air horn, #716 operates in push-pull commuter service on VRE's Fredericksburg and Manassas lines into Washington Union Station.",
"This Kato N-scale cab-coach (#156-0947) is unpowered and fitted with a Kato FL12 (29-352) function-only directional head/tail lighting decoder (write-only, no motor output or CV readback) so white cab headlights and red marker lights switch automatically during push-pull commuter operations."
],
"specs": {
"Identity & production": [["Builder","Nippon Sharyo, Ltd., Japan / U.S. assembly (2006–2008 VRE Gallery Bi-Level fleet order)"],["Model / class","Nippon Sharyo Gallery Bi-Level Cab-Coach (#716 · Virginia Railway Express Push-Pull Cab Car)"],["Operator & service","Virginia Railway Express (VRE) — Fredericksburg & Manassas Lines to Washington Union Station"],["Car type","Unpowered push-pull cab-control coach (133–137 seats; main deck + upper gallery levels)"]],
"Dimensions & equipment": [["Dimensions & weight","85 ft 0 in over couplers; 15 ft 10 in height; 10 ft 0 in width; ~118,000 lb light weight"],["Cab & safety gear","Full engineer's control stand, roof air horn, headlights, flashing ditch lights & red marker lights"]],
"Model decoder configuration": [["Installed board","Kato FL12 (29-352) function-only directional head/tail lighting decoder (write-only; no motor or readback)"]]
},
"refs": [["Virginia Railway Express (VRE) — Rolling Stock & Nippon Sharyo Gallery Fleet Overview","vre.org"],["Kato USA — N-Scale VRE Nippon Sharyo Gallery Bi-Level Cab-Coach #156-0947 Reference","katousa.com"]],
"decoderRefs": [["Kato USA — FL12 (29-352) Function-Only Directional Lighting Decoder User Guide","katousa.com"]],
"owned": [["Scale / Maker","N (1:160) · Kato #156-0947"],["Model","Nippon Sharyo Gallery Bi-Level Cab-Coach (#716 · Virginia Railway Express Red, White & Blue)"],["Decoder","Kato FL12 (29-352) Function-Only Directional Head/Tail Lighting Decoder (Unpowered Cab Car)"],["DCC Address","716 (or Consist / Shared Push-Pull Address with Pushing Locomotive; CV17=194, CV18=204)"]],
"speeds": [["Prototype authorized max","70–79 mph (RF&P / Norfolk Southern corridor commuter limits into Washington, D.C.)."],["Model role","Unpowered push-pull cab-control coach; train speed follows the pushing VRE locomotive (MP36PH-3C / F40PH)."]],
"service": [["2007–present (VRE)","Fredericksburg–Alexandria–Washington Union Station & Manassas–Washington push-pull commuter trains"],["Layout role","Push-pull commuter cab-control car leading inbound D.C. trains and trailing outbound trains"]],
"eraRuns": [
{ "role": "2007–Present · Virginia Railway Express (VRE) Washington Union Station Push-Pull Commuter", "identity": "VRE Gallery Bi-Level Cab-Coach #716 leading inbound commuter trains into Washington, D.C. with a VRE locomotive pushing from the rear.", "cars": "2–5 Kato VRE Nippon Sharyo Gallery Bi-Level intermediate coaches + VRE MP36PH-3C / F40PH locomotive at opposite end.", "prototype": "Push-pull gallery sets operate into stub-end tracks at Washington Union Station without turning.", "model": "Consist #716 with your pushing commuter locomotive (or assign shared address) and confirm white headlights illuminate when #716 leads and red markers illuminate when pushed.", "evidence": ["vre.org","katousa.com"] }
],
"ops": [
["Push-pull directional lighting synchronization (FL12)","When #716 leads in push mode (cab-forward), F0 illuminates white cab headlights; when the locomotive pulls #716 at the rear, F0 switches to red marker tail lights. Invert CV29 bit 0 (write CV29=33 for long address) if light colors are opposite to locomotive direction."],
["Kato FL12 is write-only (no motor, no CV readback)","Never attempt CV readback on FL12; program only on an isolated track if changing address or CV29 polarity, and verify visually."],
["Push-mode curve & turnout speed discipline","When pushing a multi-car bi-level commuter consist from the rear locomotive, keep speeds smooth (40–65 scale mph mainline; 5–10 mph through yard turnouts) to prevent car-body buckling on tight curves."]
],
"equipment": [
["Lighting","Directional warm-white cab headlights (forward) and red marker tail lights (reverse) driven by Kato FL12 (29-352) board."],
["Control","Kato FL12 (29-352) function-only DCC lighting decoder (write-only; no motor or sound)."]
],
"rec": [
["Address / Consist","CV17=194 / CV18=204 (Address 716) or CV19","Program to 716 (or link via CV19 with pushing VRE locomotive)","Synchronizes F0 cab headlights and red markers with VRE train direction"],
["Direction polarity","CV29 = 32 (Normal) or 33 (Reversed)","Verify white headlights lead in push mode and red markers trail in pull mode","Program on isolated track only (FL12 cannot read back)"]
],
"forms": [
{"label":"2007–Present Virginia Railway Express Push-Pull Commuter — Cab-Coach #716","direction":"left","units":[["#716","Cab-Coach · VRE FL12","lead",124],["Gallery Coach","VRE Bi-Level","dome",null],["Gallery Coach","VRE Bi-Level","dome",null],["Locomotive","VRE MP36PH-3C / F40PH","lead",null]],"groups":[[1,"VRE #716 FL12 cab-control car"],[2,"Nippon Sharyo gallery coaches"],[1,"Pushing VRE commuter locomotive"]],"note":"Push-pull formation: #716 leads inbound with white headlights and trails outbound with red markers."}
],
"design": "79 mph (FRA Class 4)", "top": "Follows pushing locomotive", "cruise": "45–65 mph commuter",
"anchors": [],
"anchorNote": "Unpowered push-pull cab-control coach (Kato FL12 lighting decoder only); train speed follows the pushing locomotive.",
"calibrationNote": "FL12 has no motor or CV readback; confirm F0 displays white cab headlights in push mode and red markers in pull mode.",
"photoCaption": "Kato N #156-0947 — Virginia Railway Express Gallery Bi-Level Cab-Coach #716 (FL12)",
"decoderNote": "Kato FL12 (29-352) function-only head/tail lighting decoder (write-only; no motor output, no CV readback).",
"saved": [["F0","Cab / Marker Light"]],
"fnFactory": ["Directional White Cab Headlight / Red Marker Light (F0)"],
"functionNotes": {"F0":"Switches white cab headlights (push mode) and red marker tail lights (pull mode)."},
"choice": [
{"cv":"CV29","title":"Kato FL12 Push-Pull Directional Light Polarity (Write-Only — Verify Visually)","rows":[["32","Long Address 716 · Normal Direction","White cab headlights on in Forward; Red markers on in Reverse"],["33","Long Address 716 · Reversed Direction","Inverts F0 directional polarity if cab lights oppose pushing locomotive"]]}
],
"cv": [
["1","Short address","3","Active only when CV29 bit 5 = 0 (write-only; no readback)"],
["17 / 18","Extended address","194 / 204","Encodes long 3-digit address 716 when CV29 bit 5 = 1"],
["19","Consist address","0","Optional NMRA consist address (1–127) to link F0 with pushing locomotive"],
["29","Configuration","32 / 33","Bit 5 = long address 716; Bit 0 = 0 normal or 1 reversed light polarity"]
],
"volume": [
["Audio capability","None","Function-only head/tail lighting decoder (Kato FL12)","No motor or sound hardware in cab-coach"]
],
"lights": [
["Cab White Headlights","F0 (Fwd · FL12)","Illuminates cab-end white headlights when leading in push mode"],
["Cab Red Marker Lights","F0 (Rev · FL12)","Illuminates red marker tail lights when trailing in pull mode"]
],
"bench": [
["1. Visual F0 push-pull check","Place #716 on powered track, select address 716 (or consist address), press F0, and confirm white headlights and red markers swap cleanly by direction."],
["2. Isolated-track write only","Never attempt CV readback on FL12; adjust CV29 bit 0 only on an isolated track."]
],
"factoryScope": "Kato FL12 (29-352) Function-Only Directional Lighting Decoder reference",
"volumeScope": "Function-only lighting decoder (non-sound, unpowered)"
});
Object.assign(window.b2Profile['124'], { addressText: '716 (Long address · FL12 write-only lighting decoder)' });

