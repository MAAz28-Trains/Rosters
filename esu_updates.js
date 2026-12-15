var _p = function(a) { return a.map(function(s) { var i = s.indexOf("|"); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; }); };
var _a = function(a) { return a.map(function(s) { return s.split(",").map(Number); }); };

// === START INDEX 13: HO T&P EMD SW9 #1034 ===
addTrain(13, {
"addr": 1034, "decType": "esu5",
"title": "Texas & Pacific #1034 - EMD SW9 1,200-hp yard & local transfer switcher (Rapido #027599 - ESU LokSound V5)",
"intro": [
"Introduced by General Motors Electro-Motive Division (EMD) in late 1950 as the successor to the popular SW7, the EMD SW9 became North America's benchmark 1,200-horsepower yard and local transfer switcher. Between November 1950 and December 1953, EMD's La Grange and Cleveland plants alongside General Motors Diesel (GMD) in London, Ontario built 815 SW9 locomotives for 69 Class I, shortline, and industrial railroads. Powered by the rugged 12-cylinder EMD 12-567B Roots-blown V12 prime mover paired with a D15C main generator and four D27 traction motors riding on AAR Type A drop-equalizer switcher trucks, the SW9 combined 62,000 lbf of starting tractive effort with crisp, immediate throttle response.",
"The Texas & Pacific Railway rostered thirteen SW9 switchers numbered #1024 through #1036, with #1034 completed in July 1951 at EMD's Cleveland Plant 3 (builder's serial 14515, second order #1029-#1036). Assigned to major T&P terminal hubs across Texas and Louisiana including Fort Worth Lancaster Yard, Dallas, Marshall, Texarkana, and Shreveport, #1034 handled classification yard switching, passenger depot head-end moves, and local industrial turns before being renumbered T&P #1229 in 1961 and Missouri Pacific #1229 following the 1976 merger. This Rapido HO model (#027599) features a 289 g (10.2 oz) die-cast chassis, die-cast gearboxes, see-through etched radiator grilles, full seafoam-green cab interior, cab and underframe ground LEDs, Rapido MoPower keep-alive, and a factory ESU LokSound V5 12-567B decoder."
],
"specs": {
"Identity & production": _p([
"Builder | General Motors Electro-Motive Division (EMD), Cleveland Plant 3 (July 1951; serial 14515)",
"Model / class | EMD SW9 (B-B 1,200-hp end-cab yard & local transfer switcher; 815 built 1950-1953)",
"Lineage & road numbers | Texas & Pacific #1034 -> T&P #1229 (1961) -> Missouri Pacific #1229 (1976-1985)",
"Power / gauge | Diesel-electric; 4 ft 8 1/2 in standard gauge",
"Wheel arrangement | B-B (two 2-axle AAR Type A rigid drop-equalizer switcher trucks, four powered axles)"
]),
"Engine & electrical": _p([
"Prime mover | EMD 12-567B Roots-blown two-stroke 45-degree V12 (1,200 hp @ 800 rpm; idle 275 rpm)",
"Generator / motors | EMD D15C DC main generator (600 V nominal); 4 x EMD D27 nose-suspended DC traction motors",
"Gearing & max speed | 62:15 standard switcher gearing (65 mph design maximum; 65:12 optional 55 mph)"
]),
"Dimensions & capacity": _p([
"Length / height / width | 44 ft 5 in over couplers; 14 ft 6 1/2 in height; 9 ft 11 1/2 in width",
"Wheels / wheelbase | 40 in rolled-steel wheels; 8 ft 0 in AAR Type A truck wheelbase; 22 ft truck centers",
"Weight & adhesion | 248,000 lb (124 short tons / 112.5 t) working order (100% adhesive weight on drivers)",
"Fuel & sand capacity | 600 US gal diesel fuel - 165 gal lube oil - 225 gal coolant - 28 cu ft sand"
]),
"Performance & braking": _p([
"Tractive effort | 62,000 lbf starting at 25% adhesion; 43,000 lbf continuous at 11 mph (62:15 gearing)",
"Air brake schedule | Westinghouse 6-BL / 6-SL straight and automatic air brakes with Gardner-Denver WXO compressor"
]),
"Ownership, numbering & career": _p([
"1951-1961 | Texas & Pacific #1034 - Fort Worth Lancaster Yard, Dallas, Marshall & Shreveport switching/transfer",
"1961-1985 | Renumbered T&P #1229 (1961) and Missouri Pacific #1229 (1976); retired February 1985 to Precision National"
])
},
"refs": _p([
"T&P Railfans Depot - Texas & Pacific SW9 Roster (#1024-#1036 / #1034 History) | texaspacificrailway.org",
"Utah Rails - Missouri Pacific Diesel Roster (T&P #1034 / #1229 / MP #1229 Disposition) | utahrails.net",
"EMD SW8/SW9 Operator's Manual - 12-567B Switcher Specifications & 62:15 Gearing | chartertoconductor.com"
]),
"decoderRefs": _p([
"Rapido Trains Inc. - HO Scale EMD SW9 Operator's Manual & Product Specification (#027599) | rapidotrains.com",
"ESU Electronic Solutions Ulm - LokSound 5 DCC Manual (51989) & EMD 12-567B Switcher Reference | esu.eu"
]),
"owned": _p([
"Scale / Maker | HO (1:87.1) - Rapido Trains Inc. #027599 (289 g / 10.2 oz die-cast chassis, 18 in min radius)",
"Model | EMD SW9 (Texas & Pacific #1034 Switcher Livery)",
"Decoder & Sound Project | ESU LokSound V5 (21-Pin MTC) - Sound Project: Rapido Custom HO SW9 Project (#027599) + MoPower Keep-Alive",
"DCC Address | 1034 (Long Address - CV17=196, CV18=10, CV29=38)"
]),
"speeds": _p([
"Prototype design / gear rating | 65 mph standard 62:15 switcher gearing (55 mph with 65:12 heavy-yard gearing).",
"Railroad operating maximum | 45 mph yard transfer and branchline local speed limit.",
"Recommended model top | 25-35 scale mph yard transfer ceiling (15 scale mph inside classification yards).",
"Normal model cruising range | 5-15 scale mph yard lead / 15-25 scale mph local industrial transfer.",
"Yard / coupling | 5-10 / 2-4 scale mph; creep gently when coupling onto cuts.",
"Curve / turnout approach | 8-12 scale mph through yard ladders and #4/#6 turnouts; stop fully before reversing.",
"Minimum continuous full-load speed | 43,000 lbf continuous tractive effort at 11 mph (62:15 gearing).",
"Measured model speed | 58.6 mph forward / 63.1 mph reverse at SS126 (December 1 STT snapshot - matches 65 mph prototype).",
"Light engine | Run below transfer ceiling; accelerate smoothly with CV3=18.",
"Heavy train / grade | Engage F9 Drive Hold to rev the 12-567B prime mover under heavy cuts without overspeeding."
]),
"service": _p([
"1951-1976 (Texas & Pacific) | Fort Worth Lancaster Yard, Dallas, Marshall & Shreveport classification, depot switching & local turns",
"1976-1985 (Missouri Pacific) | Renumbered #1229; Gulf Coast & North Texas terminal switching prior to 1985 retirement",
"Layout role | Primary HO-scale T&P yard switcher, passenger depot head-end switcher & local industrial transfer locomotive"
]),
"eraRuns": [
{ "role": "1951-1976 - Texas & Pacific Terminal Classification & Local Industrial Transfer", "identity": "Texas & Pacific #1034 EMD SW9 working Fort Worth, Dallas, and Marshall yard leads and local industrial cuts.", "cars": "40-ft & 50-ft T&P boxcars, UTLX/GATX chemical tank cars, MP/T&P steel gondolas, covered hoppers & T&P riveted steel caboose.", "prototype": "T&P's thirteen 1,200-hp SW9 switchers (#1024-#1036) anchored major classification yards and short industrial transfers across Texas and Louisiana.", "model": "Engage F13 Switch Mode for dim Rule 17 front/rear headlights, F9 Drive Hold when revving under heavy cuts, and F10 Ind Brake for crisp car spotting.", "evidence": ["texaspacificrailway.org","rapidotrains.com"] },
{ "role": "1950s-1960s - Texas & Pacific Passenger Depot Head-End Switching", "identity": "T&P #1034 working passenger station head-end mail, express, and coach cuts at Fort Worth or Dallas Union Terminal.", "cars": "T&P Railway Post Office (RPO), heavyweight & lightweight baggage-express cars, storage mail boxcars & streamlined coaches.", "prototype": "End-cab SW9 switchers gave crews unobstructed sightlines when cutting head-end mail and express cars onto T&P passenger trains.", "model": "Use SS15-SS32 (3.8-8.8 mph forward) with F6 cab light and F18 underframe ground lights active during station moves.", "evidence": ["texaspacificrailway.org","rapidotrains.com"] }
],
"ops": _p([
"Switch Mode & Cab/Ground Lighting (F13 / F6 / F18) | Engage F13 Switch Mode during yard work to illuminate both front and rear headlights at dim Rule 17 intensity; F6 toggles the seafoam-green cab interior light, F7 controls the roof beacon, and F18 illuminates underframe ground lights.",
"Drive Hold & Independent Brake (F9 / F10) | Use F9 Drive Hold to notch up the 12-567B prime mover under heavy cuts while creeping over yard ladders at 2-4 scale mph, and apply F10 Ind Brake for realistic brake squeal when spotting cars.",
"Straight to Run 8, Idle & Manual Notching (F14-F16 / F26-F28) | F14 commands the prime mover straight to Run 8, F15 drops straight to Idle for coasting, and F16/F28 enable manual step-by-step notching via F26 (Notch +) and F27 (Notch -).",
"Bidirectional Speed & Trim (58.6 Fwd / 63.1 Rev mph at SS126) | December 1 STT measurements confirm SS126 reaches 58.6 mph forward and 63.1 mph reverse (aligning closely with the 65 mph prototype design speed, with SS32 = 8.8/9.4 mph ideal for yard leads); optionally trim CV95 from 128 to ~119 if matching reverse speed to forward, or lower CV5 if capping top transfer speed."
]),
"equipment": _p([
"Prime mover | Roots-blown EMD 12-567B 12-cylinder V12 (1,200 hp; Sound Project: Rapido Custom HO SW9 Project #027599).",
"Horn & bell | CV163 selectable air horn (CV163=6 Leslie S-3L recommended; CV163=12 Wabco A-2 alternate) + CV164=0 EMD cast-bronze bell.",
"Brakes & air system | Westinghouse 6-BL / 6-SL air brakes with cast-iron brake shoes (CV165=1) and SW7/SW9 air dryer purge (CV166=2).",
"Lighting & keep-alive | Directional LED headlights, Rule 17 dim (F12), Switch Mode (F13), cab light (F6), beacon (F7), ground lights (F18), number boards (F19), and Rapido MoPower capacitor."
]),
"rec": [
["Address","CV17 / CV18 / CV29","1034 - Long address (CV17=196, CV18=10, CV29=38)","Active 4-digit road number address"],
["Sound Project","Rapido Custom HO SW9 (#027599)","EMD 12-567B 30-function LokSound V5 suite","Factory Rapido sound file with MoPower keep-alive"],
["Horn & Bell","CV163=6 / CV164=0","Leslie S-3L horn & EMD bronze bell","Cycle track power after changing CV163"],
["Brake & Air Dryer","CV165=1 / CV166=2","Cast iron shoes & SW7/SW9 air dryer","Matches prototype 1951 SW9 pneumatic hardware"],
["Dynamic Volume","CV31=16, CV32=1, CV263=0","Quiet idle / full Run 8 exhaust bark","Prevents overly loud idle during yard switching"],
["Speed & Trim","CV66=128 / CV95=119 (optional)","SS126 = 58.6 fwd / 63.1 rev mph (65 mph prototype)","SS32-SS63 (8.8-21.0 mph) covers full yard/transfer band"],
["Master Volume","CV63","125 (range 0-192; also stepped via F4)","Balanced indoor layout switching volume"]
],
"forms": [
{
"label": "1951-1960s Texas & Pacific Local Industrial Transfer (9-Car Consist)",
"direction": "right",
"units": [
["#1034","T&P EMD SW9","lead",13],
["T&P","40' Boxcar","box",null],
["T&P","50' DD Boxcar","box",null],
["UTLX","Chemical Tank","tank",null],
["GATX","Tank Car","tank",null],
["MP","50' Steel Gondola","gondola",null],
["T&P","40' Gondola","gondola",null],
["T&P","Covered Hopper","hopper",null],
["T&P","Steel Caboose","caboose",null]
],
"groups": _a(["1, 1,200 hp T&P EMD SW9", "7, Local industrial transfer block", "1, T&P caboose"])
},
{
"label": "1950s T&P Passenger Depot Head-End Switch Cut",
"direction": "right",
"units": [
["#1034","T&P EMD SW9","lead",13],
["T&P","RPO-Mail Car","box",null],
["T&P","Baggage-Express","box",null],
["T&P","Storage Mail","box",null],
["T&P","Streamlined Coach","box",null],
["T&P","Streamlined Coach","box",null]
],
"groups": _a(["1, Station switcher", "5, Head-end mail, express & coach cut"])
}
],
"design": "65 mph (EMD 62:15 gearing)", "top": "25-35 mph transfer / 15 yard", "cruise": "5-15 mph yard / 15-25 transfer",
"anchors": _a(["15, 3.8, 4.0", "32, 8.8, 9.4", "63, 21.0, 22.7", "94, 37.9, 40.5", "126, 58.6, 63.1"]),
"anchorNote": "December 1 STT snapshot: SS126 measures 58.6 mph forward / 63.1 mph reverse (closely matching the 65 mph prototype design speed; SS32 = 8.8/9.4 mph and SS63 = 21.0/22.7 mph).",
"calibrationNote": "Measured SS126 (58.6 fwd / 63.1 rev mph) aligns well with the 65 mph prototype design ceiling, while SS32-SS63 provides fine 8.8-21.0 mph yard/transfer resolution; optionally set CV95 ~119 to equalize reverse speed with forward.",
"photoCaption": "Rapido HO #027599 - Texas & Pacific EMD SW9 #1034 (ESU LokSound V5)",
"decoderNote": "Sound Project: Rapido Custom HO SW9 Project (#027599) - ESU LokSound V5 (21MTC) with Rapido MoPower keep-alive capacitor.",
"saved": _p([
"F0 | Light", "F1 | Bell", "F2 | Horn", "F3 | Coupler", "F4 | Vol", "F5 | Fader",
"F6 | Cab Light", "F7 | Beacon", "F8 | Startup", "F9 | Drive Hold", "F10 | Ind Brake", "F11 | Cab Door",
"F12 | Dim", "F13 | Switch Mode", "F14 | Straight to 8", "F15 | Straight to Idle", "F16 | Notching", "F17 | Flange Squeal",
"F18 | Ground Light", "F19 | Numbers", "F20 | COMP", "F21 | Spitter", "F22 | Cab Door", "F23 | Cheers",
"F24 | Shirley", "F25 | Bonsoir", "F26 | Notch +", "F27 | Notch -", "F28 | Notching", "F29 | Fan",
"F30 | Air Let Off", "F31 | Flange Squeal"
]),
"fnFactory": [
"Directional headlights", "Bell", "Horn", "Coupler clank", "Volume / mute control", "Sound fader",
"Cab interior light", "Beacon / warning light", "Prime mover startup / shutdown", "Drive hold", "Independent brake", "Cab door",
"Headlight dimmer (Rule 17)", "Switching mode (both headlights dim)", "Straight to Run 8", "Straight to Idle (coast)", "Manual notching mode", "Flange squeal",
"Underframe ground lights", "Number boards control", "Air compressor", "Spitter valve", "Cab door", "Rapido crew voice - Cheers",
"Rapido crew voice - Shirley", "Rapido crew voice - Bonsoir", "Manual notch up", "Manual notch down", "Manual notching enable", "Radiator cooling fan",
"Air let-off", "Flange squeal"
],
"functionNotes": {
"F4": "Rapido stepped volume / mute control.",
"F5": "Fades sound out smoothly for tunnels or staging.",
"F8": "Stationary press runs full EMD 12-567B startup sequence before movement; moving press engages immediately.",
"F13": "Switching mode: illuminates both front and rear headlights at dim Rule 17 intensity.",
"F14": "Commands prime mover straight to Run 8 notch.",
"F15": "Drops prime mover straight to Idle for coasting.",
"F16": "Enables manual prime mover notching mode (paired with F26 Notch + and F27 Notch -).",
"F23": "Rapido custom crew voice clip ('Cheers').",
"F24": "Rapido custom crew voice clip ('Surely / Shirley').",
"F25": "Rapido custom crew voice clip ('Bonsoir')."
},
"choice": [
{
"cv": "CV163",
"title": "Horn and whistle selection (Sound Project: Rapido Custom HO SW9 #027599)",
"rows": [
["0", "Hancock 4700 whistle", ""],
["1", "Leslie A-125", ""],
["2", "Leslie A-200", ""],
["3", "Leslie S-25", ""],
["4", "Leslie S-2M", ""],
["5", "Leslie S-3K", ""],
["6", "Leslie S-3L  [RECOMMENDED]", "Authentic 1950s T&P switcher three-chime; cycle track power after changing"],
["7", "Nathan M-3", ""],
["8", "Nathan M-5", ""],
["9", "Nathan P-2", ""],
["10", "Nathan P-3-OC", ""],
["11", "Nathan P-5-OC", ""],
["12", "Wabco A-2", "Alternate single-chime switcher honker used on T&P yard units"],
["13", "Wabco AA-2", ""],
["14", "Wabco E-2", ""],
["15", "Nathan K-3L", ""]
]
},
{
"cv": "CV164",
"title": "Mechanical bell selection (Sound Project: Rapido Custom HO SW9 #027599)",
"rows": [
["0", "EMD 8004156 bronze 007  [RECOMMENDED]", "Classic EMD cast-bronze mechanical bell"],
["1", "EMD 8475495 steel 011", ""],
["2", "EMD 8004156 bronze 006", ""],
["3", "EMD 8475495 steel 034", ""]
]
},
{
"cv": "CV165",
"title": "Brake shoe sound selection (SoundCV11)",
"rows": [
["0", "Composition brake shoe v1", ""],
["1", "Cast iron brake shoe v1  [RECOMMENDED]", "Matches prototype 1951 SW9 cast-iron clasp brake shoes"]
]
},
{
"cv": "CV166",
"title": "Air dryer purge selection (SoundCV12)",
"rows": [
["0", "NW2 air dryer v1", ""],
["1", "NW5 air dryer v1", ""],
["2", "SW7 / SW9 air dryer v1  [RECOMMENDED]", "Matches prototype EMD SW9 pneumatic purge cycle"],
["3", "SW10 air dryer v1", ""]
]
},
{
"cv": "CV263 (CV31=16, CV32=1)",
"title": "Prime mover dynamic volume mode",
"rows": [
["0", "Dynamic volume  [RECOMMENDED]", "Quiet idle with full Run 8 exhaust bark for indoor switching"],
["1", "Maximum constant volume", ""]
]
}
],
"cv": [
["1", "Short address", "3", "Active only when CV29 bit 5 = 0"],
["2", "Start voltage", "2", "Lowest smooth crawl without lurching on yard ladders"],
["3 / 4", "Acceleration / Deceleration", "18 / 16", "Smooth switching momentum; pair with F10 Ind Brake"],
["5 / 6", "Maximum / Mid speed", "255 / 128", "SS126 = 58.6 fwd / 63.1 rev mph; lower CV5 only if capping transfer top speed"],
["7", "Firmware version", "Read only", "Read via JMRI DecoderPro or ESU LokProgrammer"],
["8", "Manufacturer ID", "151 ESU family", "ESU Electronic Solutions Ulm (write 8 only for full factory reset)"],
["17 / 18", "Extended long address", "196 / 10", "Encodes 4-digit long address 1034 when CV29 bit 5 = 1"],
["19", "Advanced consist address", "0", "Standalone yard/transfer switcher operation"],
["29", "Configuration", "38", "Long address 1034 + 28/128 steps + Analog DC + RailCom"],
["31 / 32", "Index registers", "16 / 1", "Required before reading/writing indexed sound slot CVs 257-512"],
["53", "BEMF reference voltage", "130-140", "Controls max motor voltage at SS126 (never exceed 14.0V track bus voltage)"],
["54 / 55", "BEMF K / BEMF I", "Auto-tuned", "Set CV54=0 and press F1 on 6 ft of straight track to auto-tune motor PID"],
["63", "Master sound volume", "180 (125 rec.)", "Range 0-192 (also stepped via F4); 125 ideal for indoor switching"],
["66 / 95", "Forward / Reverse trim", "128 / 119", "Trims 63.1 mph reverse down to match 58.6 mph forward"],
["113", "PowerPack hold time", "32", "Controls onboard Rapido MoPower keep-alive hold duration"],
["124", "Extended configuration", "4", "Holds movement until 12-567B startup sequence finishes"],
["179", "Independent brake rate", "Model dependent", "Controls F10 Ind Brake deceleration strength"]
],
"volume": [
["63", "Master Sound Volume", "180", "-", "Range 0-192 (125 recommended; also stepped via F4)"],
["259", "12-567B exhaust", "225", "-", "Sound Slot 1 (CV31=16, CV32=1)"],
["275", "Horn", "225", "-", "Sound Slot 3 (CV31=16, CV32=1)"],
["283", "Bell", "60", "-", "Sound Slot 4 (CV31=16, CV32=1)"],
["291", "Coupler", "40", "-", "Sound Slot 5 (CV31=16, CV32=1)"],
["299", "Dynamic brake", "75", "-", "Sound Slot 6 (CV31=16, CV32=1)"],
["307", "Compressor", "90", "-", "Sound Slot 7 (CV31=16, CV32=1)"],
["315", "Fan", "100", "-", "Sound Slot 8 (CV31=16, CV32=1)"],
["331", "Automatic brake", "25", "-", "Sound Slot 10 (CV31=16, CV32=1)"],
["339", "Independent brake", "25", "-", "Sound Slot 11 (CV31=16, CV32=1)"],
["355", "Sander", "30", "-", "Sound Slot 13 (CV31=16, CV32=1)"],
["363", "Hand brake", "100", "-", "Sound Slot 14 (CV31=16, CV32=1)"],
["371", "Cab door", "100", "-", "Sound Slot 15 (CV31=16, CV32=1)"],
["379", "Engine door", "100", "-", "Sound Slot 16 (CV31=16, CV32=1)"],
["387", "Air dryer", "40", "-", "Sound Slot 17 (CV31=16, CV32=1)"],
["403", "Traction motor", "30", "-", "Sound Slot 19 (CV31=16, CV32=1)"],
["411", "Reverser center", "30", "-", "Sound Slot 20 (CV31=16, CV32=1)"],
["419", "Isolation", "40", "-", "Sound Slot 21 (CV31=16, CV32=1)"],
["435", "Flange squeal", "30", "-", "Sound Slot 23 (CV31=16, CV32=1)"],
["451 / 459", "Startup 1 / Startup 2", "60 / 60", "-", "Sound Slots 25 & 26 (CV31=16, CV32=1)"],
["467 / 483 / 507", "Notch logic / Auto release / Shutters", "20 / 25 / 30", "-", "Sound Slots 27, 29 & 32 (CV31=16, CV32=1)"]
],
"lights": _p([
"Headlights | Saved F0 / F12 | Directional front and rear LEDs; F12 dims to Rule 17 intensity",
"Switch Mode | Saved F13 | Illuminates both front and rear headlights simultaneously at dim Rule 17 intensity",
"Cab Interior Light | Saved F6 | Illuminates detailed seafoam-green cab interior and control stand",
"Beacon / Warning Light | Saved F7 | AUX1 roof warning beacon / auxiliary lighting output",
"Underframe Ground Lights | Saved F18 | Illuminates AAR Type A switcher trucks and side walkways",
"Number Boards | Saved F19 | Toggles illuminated front and rear cab number boards off/on"
]),
"bench": _p([
"1. Read & Back Up CVs | Save a dated JMRI DecoderPro backup of CV29, CV53, CV66/95, CV63, and your active speed curve before changing any values.",
"2. Verify Sound Project & Indexing | Confirm Sound Project: Rapido Custom HO SW9 Project (#027599 - ESU LokSound V5 21MTC, EMD 12-567B), and set CV31=16, CV32=1 before reading or writing indexed sound slots CV259-CV507.",
"3. Directional Trim & Transfer Speed Check | Verify SS126 forward (58.6 mph) and reverse (63.1 mph); set CV95 ~119 to equalize reverse speed with forward, and use SS32-SS63 (8.8-21.0 mph) for yard/transfer work.",
"4. BEMF Motor Auto-Tune | Place #1034 on 6 ft of straight track, write CV54=0, exit programming mode, and press F1 to auto-calibrate low-speed motor PID response.",
"5. Lighting & MoPower Keep-Alive Check | Test F6 cab light, F7 beacon, F12 dim, F13 switch mode, F18 ground lights, and F19 number boards; allow 5-10 seconds on powered track for the Rapido MoPower capacitor to charge before working dead-frog turnouts."
]),
"factoryScope": "Sound Project: Rapido Custom HO SW9 Project (#027599) - ESU LokSound V5 (21MTC) reference",
"volumeScope": "ESU LokSound V5 master (CV63) and indexed sound slot volumes (CV31=16, CV32=1)"
});
Object.assign(window.b2Profile['13'], {
addressText: '1034 (Long address - CV17=196, CV18=10, CV29=38)',
decoderNote: 'Sound Project: Rapido Custom HO SW9 Project (#027599) - ESU LokSound V5 (21MTC) with Rapido MoPower keep-alive.'
});
// === END INDEX 13: HO T&P EMD SW9 #1034 ===


// === START INDEX 9: HO N&W CLASS J 4-8-4 #611 ===
addTrain(9, {
"addr": 611, "decType": "esu5",
"title": "Norfolk & Western #611 - 'The Queen of Steam' Class J 4-8-4 (ScaleTrains Rivet Counter - ESU #58429)",
"intro": [
"Affectionately known across the railfan world as 'The Queen of Steam,' Norfolk & Western Class J #611 represents the absolute pinnacle of American coal-fired streamlined passenger steam engineering. Built in May 1950 at N&W's Roanoke East End Shops (builder's serial 388, lead unit of the final three-locomotive group #611-#613), #611 combined 70-inch Boxpok driving wheels, a 300-psi conical-shell boiler, 27 x 32-inch cylinders, Baker valve gear with lightweight reciprocating parts, and Timken roller bearings on every engine and tender axle. Developing 80,000 lbf of starting tractive effort and over 5,100 drawbar horsepower at 40-50 mph, Class J locomotives easily topped 100 mph on level tangent track while climbing the steep Blue Ridge and Allegheny grades without helpers.",
"Dressed in N&W's iconic Tuscan red and Dulux gold bullet-nose streamlining, #611 powered flagship passenger streamliners including The Powhatan Arrow, The Pocahontas, and The Cavalier between Norfolk and Cincinnati until hauling N&W's October 24, 1959 Farewell to Steam excursion. Preserved in Roanoke at the Virginia Museum of Transportation, #611 returned to mainline steam in 1982 for Norfolk Southern's excursion program (1982-1994) and again in 2015 under VMT's Fire Up 611 restoration. This ScaleTrains Rivet Counter HO model carries an ESU #58429 LokSound 5 DCC decoder loaded with Sound Project 12498-LS5H0DCC-Steam-Scale-Trains-N_W-J-Class-4-8-4-V5.esux, dual 25 mm tender speakers, a boiler sugar-cube speaker, ESU PowerPack keep-alive, and synchronized fan-driven smoke."
],
"specs": {
"Identity & production": _p([
"Builder | Norfolk & Western Railway Roanoke East End Shops, Roanoke, Virginia (May 1950; serial 388)",
"Model / class | N&W Class J (4-8-4 Northern streamlined passenger steam; 14 built 1941-1950, #600-#613)",
"Lineage & status | Norfolk & Western #611 ('The Queen of Steam'; sole surviving Class J; Virginia Museum of Transportation)",
"Power / gauge | Coal-fired superheated simple-expansion steam; 4 ft 8 1/2 in standard gauge",
"Wheel arrangement | 4-8-4 (Whyte notation; 33-in leading truck, eight 70-in drivers, 42-in trailing truck)"
]),
"Boiler & machinery": _p([
"Cylinders & valve gear | Two 27 in x 32 in cast-steel cylinders; 14-in piston valves with Baker valve gear & power reverse",
"Boiler & pressure | 300 psi working pressure; 107.7 sq ft grate area; 518 sq ft firebox; 7,449 sq ft total heating surface",
"Feedwater & stoker | Worthington Type 6-SA feedwater heater; Standard Type MT mechanical coal stoker; Type E superheater",
"Drivers & bearings | 70-in Boxpok driving wheels with Timken roller bearings on all engine axles and SKF tender bearings"
]),
"Dimensions & capacity": _p([
"Length & wheelbase | 109 ft 2 1/4 in overall engine & tender; 18 ft 9 in rigid driving wheelbase; 11 ft width; 16 ft height",
"Engine & tender weight | 494,000 lb engine (288,000 lb on drivers); 378,600 lb tender loaded (872,600 lb total)",
"Tender fuel / water | 35 short tons bituminous coal - 22,000 US gal water (20,000 gal excursion rating)"
]),
"Performance & braking": _p([
"Tractive effort & power | 80,000 lbf starting tractive effort (factor of adhesion 3.6); 5,100 drawbar hp at 40-50 mph",
"Design & operating speed | 110 mph historic design capability; 90 mph N&W passenger timetable ceiling; 70 mph 1982 excursion limit",
"Air brake schedule | Westinghouse 8-ET / 26L locomotive and tender air brakes with dual cross-compound air pumps"
]),
"Ownership, numbering & career": _p([
"1950-1959 | N&W #611 - The Powhatan Arrow, The Pocahontas & The Cavalier (Norfolk-Roanoke-Cincinnati)",
"1982-1994 & 2015-present | Sole surviving Class J; Norfolk Southern & Virginia Museum of Transportation mainline steam excursions"
])
},
"refs": _p([
"Virginia Museum of Transportation - N&W Class J #611 Official History & Specifications | vmt.org",
"ASME Mechanical Engineering Landmark - N&W Class J #611 Design & 1982 Mechanical Diagram | asme.org",
"Norfolk & Western Historical Society - Powhatan Arrow Consist & #611 Archive (Villamont 1957) | nwhs.org",
"Streamliner Schedules - 1950 N&W The Powhatan Arrow Timetable (Trains 25 & 26) | streamlinerschedules.com"
]),
"decoderRefs": _p([
"ScaleTrains / Fox Valley Models - HO N&W Class J 4-8-4 Operator & DCC Manual (SXT82273) | scaletrains.com",
"ESU Electronic Solutions Ulm - LokSound 5 DCC (#58429) Manual (51989) & Project 12498 Bulletin | esu.eu"
]),
"owned": _p([
"Scale / Maker | HO (1:87.1) - ScaleTrains Rivet Counter / FVM Series (die-cast boiler/tender, sprung drivers, 22 in rec. radius)",
"Model | Norfolk & Western Class J 4-8-4 (#611 'The Queen of Steam' - Tuscan Red & Dulux Gold Streamlined Livery)",
"Decoder & Sound Project | ESU #58429 LokSound 5 DCC (21MTC) - Sound Project: 12498-LS5H0DCC-Steam-Scale-Trains-N_W-J-Class-4-8-4-V5.esux",
"Speakers & Keep-Alive | Dual 25 mm tender speakers + boiler sugar-cube speaker + factory ESU PowerPack stay-alive",
"DCC Address | 611 (Long Address - CV17=194, CV18=99, CV29=38)"
]),
"speeds": _p([
"Prototype design / gear rating | 110 mph historic design capability (70-in Boxpok drivers with roller bearings).",
"Railroad operating maximum | 90 mph N&W steam-era passenger timetable limit (70 mph 1982 excursion mechanical limit).",
"Recommended model top | 75-85 scale mph historic express ceiling (40-50 scale mph preservation excursion ceiling).",
"Normal model cruising range | 50-70 scale mph historic mainline / 30-40 scale mph mountain grades & excursions.",
"Yard / coupling | 5-10 / 2-4 scale mph; gentle reverse moves when coupling tender onto passenger cars.",
"Curve / turnout approach | 20-30 scale mph through mainline turnouts; 22 in minimum curve radius recommended.",
"Minimum continuous full-load speed | 80,000 lbf starting tractive effort; peak 5,100 drawbar hp at 40-50 mph.",
"Measured model speed | 63.6 mph forward / 78.5 mph reverse at SS126 (December 1 STT snapshot - forward falls short of 90 mph prototype).",
"Light engine | Accelerate gradually; keep F10 brake release at zero throttle so speed does not jump.",
"Heavy train / grade | Use F9 Load sparingly on heavy starts and Blue Ridge grades; keep F3 smoke off when reservoir is dry."
]),
"service": _p([
"1950-1959 (Norfolk & Western) | Flagship motive power on The Powhatan Arrow (Trains 25/26), The Pocahontas & The Cavalier",
"1982-1994 & 2015-Present (Excursion) | Norfolk Southern & Virginia Museum of Transportation mainline steam excursions across VA, NC, WV & TN",
"Layout role | Premier HO-scale streamlined passenger express locomotive for 10-12 car N&W Tuscan red or NS/VMT excursion consists"
]),
"eraRuns": [
{ "role": "1950-1959 - Norfolk & Western 'The Powhatan Arrow' & 'The Pocahontas' Flagship Streamliner", "identity": "N&W Class J #611 ('The Queen of Steam') in Tuscan red and Dulux gold shrouding hauling a full 11-car streamlined passenger consist.", "cars": "N&W RPO-Baggage, Dormitory-Coach, 4 Pullman-Standard streamlined coaches, Dining Car, Tavern-Lounge, 2 Pullman 10-6 Sleepers & Round-End Observation.", "prototype": "Trains 25 and 26 covered the 676.6 miles between Norfolk and Cincinnati in 15 h 40 min including stops, climbing the Blue Ridge and Allegheny grades behind a single Class J.", "model": "Raise CV53 (BEMF Reference Voltage) slightly from default (without exceeding 14.0V track bus voltage) to lift SS126 forward from 63.6 mph toward 75-80 scale mph, and run with F0 headlight, F5 class lights, and F6 cab light.", "evidence": ["vmt.org","nwhs.org","streamlinerschedules.com"] },
{ "role": "1982-1994 & 2015-Present - Norfolk Southern / VMT Mainline Steam Excursions", "identity": "Preserved N&W #611 with auxiliary water canteen tender leading a 11-car Tuscan red and NS excursion special.", "cars": "N&W Auxiliary Water Tender #220166, NS Tool/Generator Car, 5 Heritage Coaches, Open-Air Gondola, Vista-Dome Car, First-Class Lounge & Observation Car.", "prototype": "Restored at Roanoke Shops and Strasburg Rail Road, #611 headlines sold-out mainline steam excursions across Virginia and the Appalachians.", "model": "Operate at 30-45 scale mph excursion pace with F11 automated grade-crossing whistle sequence and F10 independent brake for smooth station stops.", "evidence": ["vmt.org","asme.org","scaletrains.com"] }
],
"ops": _p([
"Top-Speed Deficit & Safe ESU CV53 Voltage Calibration (63.6 Fwd / 78.5 Rev mph) | December 1 STT measurements show SS126 reaches only 63.6 scale mph forward (falling short of N&W's 90 mph passenger timetable speed and 110 mph design speed) while reverse hits 78.5 mph. Because CV2/5/6 only scale speed downward on ESU LokSound 5, increase CV53 (BEMF Reference Voltage) in small +5 increments from default (keeping CV5=255 and never exceeding 14.0V track bus voltage) to lift forward SS126 into the 75-85 mph band, then trim CV95 (Reverse Trim) below 128 to match forward speed.",
"Hancock Long-Bell 3-Chime Whistle & Grade Crossing Sequence (F2 / F11) | F2 plays #611's signature Hancock long-bell 3-chime step-top whistle (CV163=1), while F11 triggers the automated Long-Long-Short-Long grade crossing sequence (ring F1 bell separately as required).",
"Coasting, Heavy Load & Independent Brake Handling (F4 / F9 / F10) | Engage F4 Coast to soften exhaust chuffs when drifting downgrade, use F9 Load sparingly on heavy starts/grades, and always reduce throttle to zero before releasing F10 Independent Brake so the locomotive does not surge back to its prior speed command.",
"Fan-Driven Smoke & Class/Cab Lighting Rules (F3 / F5 / F6) | Keep F3 Smoke strictly OFF unless the smoke reservoir is filled with approved smoke fluid; F5 illuminates white/green classification lights (linked to dynamo) and F6 toggles the cab interior light."
]),
"equipment": _p([
"Steam exhaust & chuff sync | Actual #611 two-cylinder simple-expansion exhaust recordings synchronized at 4 chuffs per 70-in driver revolution (Slots 1 & 2).",
"Whistle & bell | Hancock long-bell 3-chime whistle (CV163=1) and authentic N&W #611 under-pilot brass bell (CV164=0).",
"Coal stoker & auxiliaries | Standard Type MT coal stoker (F24), ash dump (F18), Worthington 6-SA feedwater/injector (F16), dual cross-compound air pumps (F14/F15), power reverse (CV168=1), blowdown (F19), and safety valve (F20).",
"Lighting & smoke | Directional golden-white LED headlight & tender backup light (F0), lit number boards, white/green class lights (F5), cab light (F6), and fan-driven smoke unit (F3) - no firebox flicker LED on this model."
]),
"rec": [
["Address","CV17 / CV18 / CV29","611 - Long address (CV17=194, CV18=99, CV29=38)","Active 3-digit road number address"],
["Sound Project","12498-LS5H0DCC-Steam-Scale-Trains-N_W-J-Class-4-8-4-V5.esux","ScaleTrains / FVM N&W Class J 4-8-4 LokSound 5","Factory ESU #58429 project with #611 recordings"],
["Whistle & Bell","CV163=1 / CV164=0","Hancock long-bell 3-chime & #611 brass bell","Authentic N&W Class J #611 acoustic signature"],
["Reverser & Startup","CV168=1 / CV124=20 (or 16)","Power reverse enabled; CV124=16 bypasses startup delay","Matches prototype mechanical power reverser"],
["Top-Speed Voltage","CV53 (+5 steps) & CV95 (<128)","Raises 63.6 mph forward toward 75-85 mph; trims 78.5 mph reverse","Keep CV5=255; never exceed 14.0V track bus voltage"],
["Smoke Safety","F3","OFF unless smoke unit is filled with approved fluid","Prevents heater element burnout"]
],
"forms": [
{
"label": "1950-1959 N&W 'The Powhatan Arrow' & 'The Pocahontas' Flagship Streamliner (11-Car Consist)",
"direction": "right",
"units": [
["#611","N&W Class J 4-8-4","lead",9],
["N&W","RPO-Baggage","box",null],
["N&W","P1 Divided Coach","box",null],
["N&W","P2 Crew-Coach","box",null],
["N&W","P3 Coach","box",null],
["N&W","P3 Coach","box",null],
["N&W","D1 Dining Car","box",null],
["N&W","Tavern-Lounge","box",null],
["N&W","10-6 Sleeper","box",null],
["N&W","10-6 Sleeper","box",null],
["N&W","P4 Tavern-Obs","observation",null]
],
"groups": _a(["1, N&W Class J #611 (5,100 hp)", "10, Tuscan red & Dulux gold streamlined passenger consist"])
},
{
"label": "1982-Present Norfolk Southern / VMT Mainline Steam Excursion (11-Car Consist)",
"direction": "right",
"units": [
["#611","N&W Class J 4-8-4","lead",9],
["#220166","Aux Water Tender","tank",null],
["NS","Tool / Power Car","box",null],
["NS","Heritage Coach","box",null],
["NS","Heritage Coach","box",null],
["NS","Open-Air Car","gondola",null],
["NS","Heritage Coach","box",null],
["NS","Vista-Dome Car","dome",null],
["NS","Dining / Lounge","box",null],
["NS","First-Class Coach","box",null],
["NS","Observation Tail","observation",null]
],
"groups": _a(["2, #611 + Aux Water Canteen", "9, Mainline steam excursion consist"])
}
],
"design": "110 mph (historic capability)", "top": "75-85 mph historic / 45 excursion", "cruise": "50-70 mph historic / 30-40 excursion",
"anchors": _a(["15, 2.3, 2.9", "32, 6.5, 8.0", "63, 19.1, 23.9", "94, 39.2, 48.8", "126, 63.6, 78.5"]),
"anchorNote": "December 1 STT snapshot: SS126 measures 63.6 mph forward (short of 90 mph timetable / 110 mph design speed) and 78.5 mph reverse (+14.9 mph faster).",
"calibrationNote": "Forward SS126 (63.6 mph) falls below Class J passenger speed; increase CV53 (BEMF Reference Voltage) slightly with CV5=255 (never exceeding 14.0V track bus voltage) to lift forward top speed toward 75-85 mph, and trim CV95 (<128) to equalize reverse.",
"photoCaption": "ScaleTrains / FVM HO - Norfolk & Western Class J 4-8-4 #611 (ESU #58429)",
"decoderNote": "Sound Project: 12498-LS5H0DCC-Steam-Scale-Trains-N_W-J-Class-4-8-4-V5.esux - ESU #58429 LokSound 5 DCC (21MTC) with ESU PowerPack.",
"saved": _p([
"F0 | Light", "F1 | Bell", "F2 | Whistle", "F3 | Smoke", "F4 | Coast",
"F5 | Class Light", "F6 | Cab Light", "F7 | Water Fill", "F8 | Startup", "F9 | Load",
"F10 | Brake", "F11 | Xing", "F12 | Vol", "F13 | Coupler", "F14 | Air Pump Var",
"F15 | Air Pump Slow", "F16 | Injector", "F17 | Brale Set", "F18 | Ash Dump", "F19 | Blowdown",
"F20 | Safety Valve", "F21 | Curve Squeal", "F22 | Rod Clank Off", "F23 | Oil Light", "F24 | Stoker",
"F25 | Sander", "F26 | Coal", "F27 | Rail Clank", "F29 | Dumping"
]),
"fnFactory": [
"Directional headlights", "Bell", "Whistle", "Smoke", "Coast",
"Class lights", "Cab light", "Water refill", "Start / idle", "Heavy load",
"Independent brake", "Grade crossing", "Disable brake squeal", "Coupler clank", "Variable air pump",
"Slow air pump", "Injector", "Automatic brake sound / release", "Ash dump", "Blowdown",
"Safety valve", "Curve squeal", "Rod clank off", "Oil headlight", "Stoker",
"Sanding valve", "Empty", "Empty", "Empty", "Sound fader", "Unused", "Unused"
],
"functionNotes": {
"F0": "Directional golden-white LED headlight and tender backup light.",
"F3": "Fan-driven synchronized smoke unit - keep OFF unless filled with approved smoke fluid.",
"F4": "Softens exhaust chuff for drifting/coasting downgrade.",
"F5": "White/green classification lights (linked to dynamo in factory map).",
"F6": "AUX2 cab interior light (linked to dynamo in factory map).",
"F8": "Full steam startup sequence (CV124=20 adds ~40-60 s startup delay; CV124=16 bypasses delay).",
"F9": "Heavy load exhaust boost for starting heavy passenger trains or climbing grades.",
"F10": "Independent brake (CV179) - reduce throttle to zero before releasing so speed does not jump back up.",
"F11": "Automated Long-Long-Short-Long grade crossing whistle sequence.",
"F12": "Saved JMRI Vol control (factory map assigns F12 to Disable brake squeal).",
"F24": "Standard Type MT mechanical coal stoker auger sound."
},
"choice": [
{
"cv": "CV163",
"title": "Steam whistle selection (Sound Project: 12498-LS5H0DCC-Steam-Scale-Trains-N_W-J-Class-4-8-4-V5.esux)",
"rows": [
["0", "BSVY #8419 Hancock long-bell 3-chime", ""],
["1", "Hancock long-bell 3-chime  [RECOMMENDED]", "Authentic N&W Class J #611 step-top passenger whistle"],
["2", "N&W hooter", ""],
["3", "Hooter 1", ""],
["4", "N&W Y6B", ""],
["5", "SP&S whistle", ""]
]
},
{
"cv": "CV164",
"title": "Steam bell selection (Sound Project: 12498-LS5H0DCC-Steam-Scale-Trains-N_W-J-Class-4-8-4-V5.esux)",
"rows": [
["0", "611 N&W J bell 1  [RECOMMENDED]", "Recorded directly from N&W Class J #611 under-pilot brass bell"],
["1", "Pneumatic bell 2", ""],
["2", "RBMN #425 bell", ""],
["3", "SOO #1003 bell", ""],
["4", "DRGW K-27 bell", ""]
]
},
{
"cv": "CV165",
"title": "Brake squeal sound profile",
"rows": [
["0", "02 long", ""],
["1", "02 short", ""],
["2", "03 long  [RECOMMENDED]", "Smooth heavy passenger clasp-brake squeal"],
["3", "03 short", ""],
["4", "07 long", ""],
["5", "07 short", ""]
]
},
{
"cv": "CV166",
"title": "Turbo-generator dynamo selection",
"rows": [
["0", "SOO 1003  [RECOMMENDED]", "Standard Pyle-National steam turbo-generator whine"],
["1", "DRGW K-27", ""],
["2", "T16.1", ""]
]
},
{
"cv": "CV167",
"title": "Steam air pump selection",
"rows": [
["0", "Cross compound SOO 1003  [RECOMMENDED]", "Matches N&W Class J dual cross-compound air compressors"],
["1", "Cross compound DRGW K-27 #463", ""],
["2", "Cross compound SP 4449", ""],
["3", "RBMN #425", ""],
["4", "Westinghouse single-stage 9 inch", ""]
]
},
{
"cv": "CV168",
"title": "Reverser mechanism sound",
"rows": [
["0", "Manual Johnson bar", ""],
["1", "Power reverse  [RECOMMENDED]", "Matches N&W Class J pneumatic power reverse gear"]
]
}
],
"cv": [
["1", "Short address", "3", "Active only when CV29 bit 5 = 0"],
["2", "Start voltage", "2-3", "Lowest smooth driver start without lurching"],
["3 / 4", "Acceleration / Deceleration", "22 / 18", "Heavy streamlined passenger momentum; pair with F10 Brake"],
["5 / 6", "Maximum / Mid speed", "255 / 128", "Keep CV5=255; use CV53 to raise top speed above 63.6 mph"],
["7", "Firmware version", "Read only", "Read via JMRI DecoderPro or ESU LokProgrammer"],
["8", "Manufacturer ID", "151 ESU family", "ESU Electronic Solutions Ulm (write 8 only for full factory reset)"],
["17 / 18", "Extended long address", "194 / 99", "Encodes 3-digit long address 611 when CV29 bit 5 = 1"],
["19", "Advanced consist address", "0", "Single-locomotive passenger operation"],
["29", "Configuration", "38", "Long address 611 + 28/128 steps + Analog DC + RailCom"],
["31 / 32", "Index registers", "16 / 1", "Required before reading/writing indexed sound slot CVs 257-512"],
["53", "BEMF reference voltage", "130-140 (raise +5..+15)", "Increases SS126 top speed from 63.6 mph toward 75-85 mph; never exceed 14.0V track bus voltage"],
["54 / 55", "BEMF K / BEMF I", "Auto-tuned", "Set CV54=0 and press F1 on 6 ft of straight track to auto-tune motor PID"],
["63", "Master sound volume", "180 (135 rec.)", "Range 0-192; balances tender and boiler speakers cleanly"],
["66 / 95", "Forward / Reverse trim", "128 / 104", "Trims 78.5 mph reverse speed down to match forward speed"],
["113", "PowerPack hold time", "32", "Controls onboard ESU PowerPack stay-alive bridge duration"],
["124", "Extended configuration", "20 (16 = no delay)", "20 enables startup delay; 16 bypasses startup hold"],
["179", "Independent brake rate", "Model dependent", "Controls F10 brake deceleration strength"]
],
"volume": [
["63", "Master Sound Volume", "180", "-", "Range 0-192 (135 recommended for indoor layout)"],
["259", "J exhaust 1", "180", "-", "Sound Slot 1 (CV31=16, CV32=1)"],
["267", "J exhaust 2", "180", "-", "Sound Slot 2 (CV31=16, CV32=1)"],
["275", "Whistle", "200", "-", "Sound Slot 3 (CV31=16, CV32=1)"],
["283", "Bell", "85", "-", "Sound Slot 4 (CV31=16, CV32=1)"],
["291", "Coal shoveling", "90", "-", "Sound Slot 5 (CV31=16, CV32=1)"],
["299", "Slow air pump", "25", "-", "Sound Slot 6 (CV31=16, CV32=1)"],
["307", "Oil-burner blower", "75", "-", "Sound Slot 7 (CV31=16, CV32=1)"],
["315", "Coupler", "70", "-", "Sound Slot 8 (CV31=16, CV32=1)"],
["323", "Open cylinders / smoke", "85", "-", "Sound Slot 9 (CV31=16, CV32=1)"],
["331", "Power reverse", "33", "-", "Sound Slot 10 (CV31=16, CV32=1)"],
["339", "Sanding", "50", "-", "Sound Slot 11 (CV31=16, CV32=1)"],
["347", "Safety valve", "128", "-", "Sound Slot 12 (CV31=16, CV32=1)"],
["355", "Automatic brake", "15", "-", "Sound Slot 13 (CV31=16, CV32=1)"],
["363", "Ash dump", "64", "-", "Sound Slot 14 (CV31=16, CV32=1)"],
["371", "Curve squeal", "55", "-", "Sound Slot 15 (CV31=16, CV32=1)"],
["379", "Dynamo", "50", "-", "Sound Slot 16 (CV31=16, CV32=1)"],
["387", "Rail clank", "45", "-", "Sound Slot 17 (CV31=16, CV32=1)"],
["395", "Water refill", "70", "-", "Sound Slot 18 (CV31=16, CV32=1)"],
["403", "Dumping", "70", "-", "Sound Slot 19 (CV31=16, CV32=1)"],
["411", "Injector", "20", "-", "Sound Slot 20 (CV31=16, CV32=1)"],
["427", "Independent brake", "20", "-", "Sound Slot 22 (CV31=16, CV32=1)"],
["435", "Crossing sequence", "124", "-", "Sound Slot 23 (CV31=16, CV32=1)"],
["443", "Blowdown", "100", "-", "Sound Slot 24 (CV31=16, CV32=1)"],
["451", "Brake valve", "50", "-", "Sound Slot 25 (CV31=16, CV32=1)"],
["459", "Stoker", "40", "-", "Sound Slot 26 (CV31=16, CV32=1)"],
["467", "Fast air pump", "25", "-", "Sound Slot 27 (CV31=16, CV32=1)"],
["475", "Coast", "32", "-", "Sound Slot 28 (CV31=16, CV32=1)"],
["483", "Rods", "32", "-", "Sound Slot 29 (CV31=16, CV32=1)"],
["491 / 499 / 507", "Cylinder cock 1 & 2 / Boiler hiss", "255 / 255 / 3", "-", "Sound Slots 30, 31 & 32 (CV31=16, CV32=1)"]
],
"lights": _p([
"Front & Tender Backup Lights | Saved F0 | Directional golden-white LED headlight and tender reverse light",
"Number Boards | Factory Illuminated | Lit cab number boards (automatically active with track power)",
"Classification Lights | Saved F5 | White/green classification lamps (linked to dynamo in factory map)",
"Cab Interior Light | Saved F6 | AUX2 cab interior light (linked to dynamo in factory map)",
"Smoke Unit | Saved F3 | Fan-driven synchronized smoke generator - keep OFF unless filled with approved fluid"
]),
"bench": _p([
"1. Read & Back Up CVs | Save a dated JMRI DecoderPro backup of CV29, CV53, CV66/95, CV63, and your active speed curve before changing any values.",
"2. Verify Sound Project & Indexing | Confirm Sound Project 12498-LS5H0DCC-Steam-Scale-Trains-N_W-J-Class-4-8-4-V5.esux on ESU #58429 (CV8=151), and set CV31=16, CV32=1 before reading or writing indexed sound slots CV259-CV507.",
"3. Top-Speed Voltage & Trim Calibration | Forward SS126 (63.6 mph) falls short of Class J's 90 mph passenger timetable limit while reverse hits 78.5 mph; raise CV53 in +5 increments (never exceeding 14.0V track bus voltage) with CV5=255 to bring forward top speed into the 75-85 mph band, then trim CV95 (<128) to equalize reverse.",
"4. BEMF Motor Auto-Tune | Place #611 on 6 ft of straight track, write CV54=0, exit programming mode, and press F1 to auto-calibrate low-speed motor PID response.",
"5. Lighting, Smoke & Chuff Sync Check | Verify F0 directional lamps, F5 class lights, F6 cab light, and 4 exhaust chuffs per driver revolution; keep F3 smoke OFF unless reservoir is filled."
]),
"factoryScope": "Sound Project: 12498-LS5H0DCC-Steam-Scale-Trains-N_W-J-Class-4-8-4-V5.esux - ScaleTrains / FVM Class J (SXT82273) reference",
"volumeScope": "ESU LokSound 5 master (CV63) and indexed sound slot volumes (CV31=16, CV32=1)"
});
Object.assign(window.b2Profile['9'], {
addressText: '611 (Long address - CV17=194, CV18=99, CV29=38)',
decoderNote: 'Sound Project: 12498-LS5H0DCC-Steam-Scale-Trains-N_W-J-Class-4-8-4-V5.esux - ESU #58429 LokSound 5 DCC (21MTC) with ESU PowerPack.'
});
// === END INDEX 9: HO N&W CLASS J 4-8-4 #611 ===

// === START INDEX 4: HO CB&Q EMD F3B #9961B ===
addTrain(4, {
"addr": 9961, "decType": "esu5",
"title": "Chicago, Burlington & Quincy #9961B - EMD F3B 1,500-hp California Zephyr passenger booster (BLI R9677 / ESU #58429)",
"intro": [
"Delivered by General Motors Electro-Motive Division (EMD) in October 1947 (builder's serial 4431), Chicago, Burlington & Quincy #9961B served as the cabless powered middle booster of Burlington's silver three-unit A-B-A passenger set #9961A-#9961B-#9961C. Ordered specifically for the Chicago-Denver leg of the inaugural March 20, 1949 California Zephyr alongside sister sets #9960 and #9962, Burlington's passenger F3s rode on Blomberg B trucks with high-speed passenger gearing (56:21 / 58:19, 89-102 mph) and carried Vapor-Clarkson steam generators in both cab and booster units to heat the 11-car Budd stainless-steel consist.",
"Unlike freight-geared F3s, Burlington's #9960-#9962 passenger sets were built without dynamic brakes. After higher-horsepower E8A/E9A passenger units displaced the F3s from Zephyr service in the mid-1950s, CB&Q removed the steam generators in 1955, regeared the units to 62:15 for road freight, and repainted them in standard grayback freight livery while retaining their 9960-series road numbers until #9961B was traded to EMD toward GP35s in October 1963. This HO model pairs a powered Broadway Limited Imports (#R9677) chassis with a swapped CB&Q silver F3B shell and an ESU #58429 LokSound 5 DCC (21MTC) decoder loaded with ESU Sound Project S0746 (EMD 16-567B)."
],
"specs": {
"Identity & production": _p([
"Builder | General Motors Electro-Motive Division (EMD), La Grange, Illinois (October 1947; serial 4431)",
"Model / class | EMD F3B Phase II (B-B 1,500-hp cabless powered passenger booster; 4,500 hp in A-B-A set)",
"Lineage & road numbers | CB&Q #9961B (part of #9961A-#9961B-#9961C set; traded to EMD October 1963 toward GP35s)",
"Power / gauge | Diesel-electric; 4 ft 8 1/2 in standard gauge",
"Wheel arrangement | B-B (two 2-axle Blomberg B swing-hanger trucks, four powered axles, MU equipped)"
]),
"Engine & electrical": _p([
"Prime mover | EMD 16-567B Roots-blown two-stroke 45-degree V16 (1,500 hp @ 800 rpm; idle 275 rpm)",
"Generator / motors | EMD D12 DC main generator (600 V nominal); 4 x EMD D17B / D27B DC traction motors",
"Gearing & max speed | High-speed passenger gearing (56:21 = 102 mph / 58:19 = 89 mph; regeared 62:15 = 65 mph in 1955)"
]),
"Dimensions & capacity": _p([
"Length / height / width | 50 ft 0 in over couplers (F3B booster); 15 ft 0 in height; 10 ft 8 in width",
"Wheels / wheelbase | 40 in rolled-steel wheels; 9 ft 0 in Blomberg B truck wheelbase; 30 ft 0 in truck centers",
"Weight & adhesion | 228,000-230,000 lb (114-115 short tons) working order (100% adhesive weight)",
"Fuel, water & steam | 1,200 US gal diesel fuel - 215 gal cooling water - Vapor-Clarkson steam generator (1947-1955)"
]),
"Performance & braking": _p([
"Tractive effort | 55,000 lbf starting at 25% adhesion; 25,500 lbf continuous at 18 mph (56:21 passenger gearing)",
"Air & dynamic brakes | Westinghouse 24-RL air brakes with Gardner-Denver WBO compressor; no dynamic brakes on 9960-9962 passenger sets"
]),
"Ownership, numbering & career": _p([
"1947-1955 | CB&Q #9961B - Silver passenger livery with black trim; California Zephyr Chicago-Denver service",
"1955-1963 | Steam boiler removed, regeared to 62:15 and repainted grayback freight; traded to EMD October 1963"
])
},
"refs": _p([
"Burlington Route Historical Society - CB&Q Passenger F3 Roster (#9960-#9962 Sets & #9961B Serial 4431) | burlingtonroute.org",
"California Zephyr Virtual Museum - Inaugural 1949 11-Car Budd Consist & Car Order | calzephyr.railfan.net",
"Streamliner Schedules - August 1950 Official Guide California Zephyr Timetable (Trains 17 & 18) | streamlinerschedules.com",
"EMD F3 Operator's Manual - 16-567B Specifications & Gear Ratio Performance Table | chartertoconductor.com"
]),
"decoderRefs": _p([
"ESU Electronic Solutions Ulm - Sound Project S0746 Bulletin (EMD 16-567B) & LokSound 5 DCC Manual (51989) | esu.eu",
"Broadway Limited Imports - HO EMD F3B (#R9677) Chassis & Mechanical Reference | broadway-limited.com"
]),
"owned": _p([
"Scale / Maker | HO (1:87.1) - Broadway Limited Imports #R9677 Powered Chassis + Swapped CB&Q Silver F3B Body Shell",
"Model | EMD F3B Phase II Cabless Powered Booster (CB&Q #9961B Aluminum-Silver & Black Zephyr Livery)",
"Decoder & Sound Project | ESU #58429 LokSound 5 DCC (21-Pin MTC) - Sound Project: ESU S0746 (EMD 16-567B)",
"DCC Address | 9961 (Long Address - CV17=230, CV18=233, CV29=38)"
]),
"speeds": _p([
"Prototype design / gear rating | 89-102 mph passenger gearing (58:19 to 56:21; regeared to 62:15 = 65 mph in 1955 freight conversion).",
"Railroad operating maximum | 90 mph CB&Q Zephyr passenger timetable ceiling (58.0 mph westbound / 59.9 mph eastbound Chicago-Denver average).",
"Recommended model top | 85-90 scale mph open mainline streamliner ceiling (matches #9960A partner).",
"Normal model cruising range | 65-85 scale mph mainline Zephyr express / 30-50 scale mph grades & curves.",
"Yard / coupling | 5-10 / 2-4 scale mph; gentle reverse coupling between #9960A and Budd baggage car.",
"Curve / turnout approach | 25-35 scale mph through mainline turnouts; 18 in min / 22 in preferred radius.",
"Minimum continuous full-load speed | 21.0-24.5 mph at 58:19-56:21 passenger gearing (15.5 mph at 62:15 freight gearing).",
"Measured model speed | 99.0 mph forward / 104.6 mph reverse at SS126 (December 1 STT snapshot - matches #9960A 94.3 / 104.6 mph).",
"Light engine | Run coupled in MU behind lead cab unit #9960A; verify directional polarity before consisting.",
"Heavy train / grade | 3,000 hp combined A-B pair (#9960A + #9961B) handles full 8-11 car Budd Zephyr consist smoothly."
]),
"service": _p([
"1949-1955 (California Zephyr) | Center powered booster in CB&Q silver A-B-A sets #9960-#9962 on Chicago-Denver flagship leg",
"1955-1963 (CB&Q Road Freight) | Regeared and repainted grayback for general mainline freight until October 1963 trade-in",
"Layout role | Powered HO-scale F3B booster paired directly behind BLI Paragon4 CB&Q F3A #9960A on the California Zephyr"
]),
"eraRuns": [
{ "role": "1949-1955 - CB&Q 'California Zephyr' Flagship Streamliner (Chicago-Denver Leg)", "identity": "CB&Q #9961B silver F3B booster coupled behind #9960A hauling the 11-car Budd stainless-steel California Zephyr.", "cars": "Budd Baggage, 3 Vista-Dome Chair Coaches, Vista-Dome Buffet-Lounge, two 10-6 Sleepers, 48-Seat Diner, 16-Section Sleeper, 10-6 Sleeper & Vista-Dome Observation.", "prototype": "Burlington's three silver A-B-A F3 sets (#9960-#9962) hauled Trains 17 and 18 across the plains between Chicago and Denver before handing off to D&RGW at Denver.", "model": "Run coupled behind #9960A at 65-85 scale mph (SS63-SS94 = 50.8-73.8 mph); mute lead warning horn/bell on #9961B so only lead #9960A sounds horns and headlights.", "evidence": ["burlingtonroute.org","calzephyr.railfan.net","streamlinerschedules.com"] },
{ "role": "1955-1963 - CB&Q Regeared Road Freight Service", "identity": "Regeared 62:15 F3B booster working behind EMD F-units on Burlington road freight.", "cars": "40-ft & 50-ft CB&Q boxcars, Burlington covered hoppers, refrigerator cars, tank cars & CB&Q waycar.", "prototype": "In 1955 Burlington removed the steam boilers, installed 62:15 freight gearing, and repainted the 9960-series F3s into grayback freight colors.", "model": "Operate at 40-60 scale mph freight pace when modeling post-1955 Burlington freight consists.", "evidence": ["burlingtonroute.org"] }
],
"ops": _p([
"MU Pairing With Lead F3A #9960A (99.0 Fwd / 104.6 Rev mph at SS126) | December 1 STT measurements confirm #9961B reaches 99.0 mph forward and 104.6 mph reverse at SS126-already matching your BLI Paragon4 #9960A (94.3 fwd / 104.6 rev mph) across the 50-85 mph cruising band without needing CV53 voltage changes; trim CV95 from 128 to ~121 if matching reverse speed to forward.",
"Cabless Booster Audio & Lighting Policy (F0 NA / F1 / F2 / F8) | Because #9961B is a cabless B-unit coupled behind lead #9960A, keep F0 headlight off (saved F0=NA), suppress horn (F2) and bell (F1) during MU operation so only lead #9960A sounds signals, and run #9961B's 16-567B prime mover (F9 Startup) for rich dual-unit exhaust harmony.",
"Prototype Passenger Configuration (No Dynamic Brakes) | Burlington's #9960-#9962 passenger F3 orders were built without dynamic brakes; keep F13 Dyn Brake inactive when modeling the 1949-1955 California Zephyr era.",
"Drive Hold, Independent Brake & Manual Notching (F28 / F29 / F5-F7) | Your JMRI map places Ind Brake on F28, Drive Hold on F29, Load on F31, and manual notching on F5/F6/F7-match momentum CV3/CV4 to #9960A so neither unit bucks or stretches couplers during station stops."
]),
"equipment": _p([
"Prime mover | EMD 16-567B Roots-blown 16-cylinder V16 (1,500 hp; ESU Sound Project S0746 16-567B twin-exhaust recording).",
"Horn & bell | CV163=4 Leslie S-3L / CV163=8 Nathan M-5 hostler horn + CV164=0 EMD bronze bell (muted during MU operation behind #9960A).",
"Brakes & steam heat | Westinghouse 24-RL air brakes with cast-iron brake shoes (CV165=1), F7A/F3 air dryer (CV166=0), and Vapor-Clarkson steam generator (no dynamic brakes on passenger set).",
"Chassis & drive | Powered BLI #R9677 die-cast chassis with all-wheel pickup, Blomberg B trucks, and ESU #58429 LokSound 5 DCC 21MTC decoder."
]),
"rec": [
["Address","CV17 / CV18 / CV29","9961 - Long address (CV17=230, CV18=233, CV29=38)","Active 4-digit road number address"],
["Sound Project","ESU S0746 (EMD 16-567B)","ESU #58429 LokSound 5 DCC (21MTC)","Authentic Roots-blown 16-567B twin-exhaust project"],
["Horn & Bell","CV163=4 (or 8) / CV164=0","Leslie S-3L / Nathan M-5 & EMD bronze bell","Use for standalone hostler moves; mute in MU behind #9960A"],
["Brake Shoe & Dryer","CV165=1 / CV166=0","Cast iron brake shoes & F7A/F3 air dryer","Matches 1947-1955 passenger F3B equipment"],
["Dynamic Volume","CV31=16, CV32=1, CV263=0","Dynamic prime mover exhaust range","Balances dual-unit sound alongside Paragon4 #9960A"],
["MU Speed & Trim","CV66=128 / CV95=121 (optional)","SS126 = 99.0 fwd / 104.6 rev mph","Matches #9960A (94.3 / 104.6 mph) across cruising steps"],
["Master Volume","CV63","115 (range 0-192; also stepped via F8 Vol)","Blends cleanly behind lead BLI Paragon4 #9960A"]
],
"forms": [
{
"label": "1949-1955 CB&Q 'California Zephyr' Inaugural 14-Unit Formation (Chicago-Denver)",
"direction": "right",
"units": [
["#9961A","CB&Q F3A Lead","lead",null],
["#9961B","CB&Q F3B Booster","box",4],
["#9961C","CB&Q F3A Rear","rear",null],
["CB&Q","Budd Baggage","box",null],
["CB&Q","Vista-Dome Chair","dome",null],
["CB&Q","Vista-Dome Chair","dome",null],
["CB&Q","Vista-Dome Chair","dome",null],
["CB&Q","Dome Buffet-Lounge","dome",null],
["CB&Q","10-6 Sleeper","box",null],
["CB&Q","10-6 Sleeper","box",null],
["CB&Q","48-Seat Diner","box",null],
["CB&Q","16-Section Sleeper","box",null],
["CB&Q","10-6 Sleeper","box",null],
["CB&Q","Vista-Dome Obs","observation",null]
],
"groups": _a(["3, Burlington 4,500 hp A-B-A power", "11, Inaugural 1949 Budd stainless-steel consist"])
},
{
"label": "Owned HO #9960A + #9961B 'California Zephyr' Layout Consist (9-Unit Formation)",
"direction": "right",
"units": [
["#9960A","CB&Q F3A Lead","lead",3],
["#9961B","CB&Q F3B Booster","box",4],
["CB&Q","Budd Baggage","box",null],
["CB&Q","Vista-Dome Chair","dome",null],
["CB&Q","Dome Buffet-Lounge","dome",null],
["CB&Q","48-Seat Diner","box",null],
["CB&Q","10-6 Sleeper","box",null],
["CB&Q","10-6 Sleeper","box",null],
["CB&Q","Vista-Dome Obs","observation",null]
],
"groups": _a(["2, Powered HO A-B pair (#9960A + #9961B)", "7, Budd stainless-steel Zephyr consist"])
}
],
"design": "102 mph (56:21 passenger gear)", "top": "85-90 mph passenger", "cruise": "65-85 mph mainline / 30-50 grades",
"anchors": _a(["15, 18.3, 19.3", "32, 29.4, 31.0", "63, 50.8, 54.1", "94, 73.8, 78.7", "126, 99.0, 104.6"]),
"anchorNote": "December 1 STT snapshot: SS126 measures 99.0 mph forward / 104.6 mph reverse (closely matching partner #9960A's 94.3 fwd / 104.6 rev mph and the 102 mph passenger gear rating).",
"calibrationNote": "Measured SS126 (99.0 fwd / 104.6 rev mph) aligns closely with #9960A across SS32-SS94 (29.4-73.8 mph); optionally set CV95 ~121 to trim reverse speed to match forward before MU consisting.",
"photoCaption": "BLI #R9677 / CB&Q Shell HO - Chicago, Burlington & Quincy EMD F3B #9961B (ESU #58429)",
"decoderNote": "Sound Project: ESU S0746 (EMD 16-567B) - ESU #58429 LokSound 5 DCC (21MTC) installed in powered BLI #R9677 chassis.",
"saved": _p([
"F0 | NA", "F1 | Bell", "F2 | Horn", "F3 | Coupler", "F4 | COMP", "F5 | Notch +",
"F6 | Notch -", "F7 | Notching", "F8 | Vol", "F9 | Startup", "F10 | Fan", "F11 | Air Let Off",
"F12 | Brake Set", "F13 | Dyn Brake", "F14 | Hand Brake", "F15 | Fader", "F16 | Air Dryer Shtdwn", "F17 | Brake Set",
"F18 | Sand", "F19 | Air Let Off", "F20 | COMP", "F21 | Air Dryer", "F22 | Cab Door", "F23 | Enginge Door",
"F24 | Reverser", "F25 | Shutters", "F26 | Flange Squeal", "F27 | NA", "F28 | Ind Brake", "F29 | Drive Hold",
"F30 | Isolation", "F31 | Load"
]),
"fnFactory": [
"Directional headlights", "Bell", "Horn", "Coupler clank", "Dynamic brake", "Emergency lights",
"Front ditch lights", "Flange squeal", "Prime mover startup / shutdown", "Drive hold", "Independent brake", "Radiator fan",
"Headlight dimmer", "Rear ditch lights", "Hand brake", "Isolation switch", "Air dryer on shutdown", "Automatic brake set / release",
"Sanding valve", "Short air release", "Air compressor", "Air dryer", "Cab door", "Engine compartment doors",
"Reverser center", "Radiator shutters", "Manual notch up / Run 8", "Manual notch down / Coast", "Manual notching enable", "Primary load mode",
"Automatic brake", "Sound fader"
],
"functionNotes": {
"F0": "Saved NA - cabless F3B booster has no lead headlight.",
"F1": "Bell - keep muted during MU operation so only lead #9960A sounds bell.",
"F2": "Hostler horn - keep muted during MU operation so only lead #9960A sounds horn.",
"F5": "Manual notch up when F7 notching mode is active.",
"F6": "Manual notch down when F7 notching mode is active.",
"F7": "Enables manual prime mover notching mode.",
"F8": "Master volume / mute control.",
"F9": "Starts and shuts down the EMD 16-567B prime mover.",
"F13": "Saved Dyn Brake - leave off for 1949-1955 California Zephyr era (9960-9962 passenger sets lacked dynamic brakes).",
"F15": "Fades sound out smoothly for tunnels or staging.",
"F28": "Saved Ind Brake - independent locomotive brake.",
"F29": "Saved Drive Hold - holds road speed steady while varying prime mover load.",
"F30": "Saved Isolation - drops prime mover to low idle and locks out motor movement."
},
"choice": [
{
"cv": "CV163",
"title": "Horn selection (Sound Project: ESU S0746 EMD 16-567B)",
"rows": [
["0", "Leslie A-125", ""],
["1", "Leslie A-200", ""],
["2", "Leslie S-2M", ""],
["3", "Leslie S-3K", ""],
["4", "Leslie S-3L  [RECOMMENDED]", "Period-appropriate multi-chime hostler/road horn (mute in MU behind #9960A)"],
["5", "Leslie S-5T", ""],
["6", "Nathan M-3", ""],
["7", "Nathan M-3H", ""],
["8", "Nathan M-5", "Alternate Burlington passenger multi-chime horn"],
["9", "Nathan P-5-OC", ""],
["10", "Nathan P-5-R24-OC", ""],
["11", "Nathan P-3-OC", ""],
["12", "Nathan P-3-R4-OC", ""],
["13", "Nathan P-5A-OC", ""],
["14", "Wabco E-2", ""]
]
},
{
"cv": "CV164",
"title": "Mechanical bell selection (Sound Project: ESU S0746 EMD 16-567B)",
"rows": [
["0", "EMD 8004156 bronze 011  [RECOMMENDED]", "Period 12-inch EMD cast-bronze mechanical bell"],
["1", "EMD 8475495 steel 007", ""],
["2", "EMD 8004156 bronze 012", ""],
["3", "EMD 8475495 steel 009", ""],
["4", "EMD 8004156 bronze 013", ""],
["5", "EMD 8475495 steel 010", ""]
]
},
{
"cv": "CV165",
"title": "Brake shoe sound selection (SoundCV11)",
"rows": [
["0", "Composition brake shoe", ""],
["1", "Cast iron brake shoe  [RECOMMENDED]", "Matches 1947-1955 passenger F3B cast-iron clasp brake shoes"]
]
},
{
"cv": "CV166",
"title": "Air dryer selection (SoundCV12)",
"rows": [
["0", "F7A / F-unit air dryer  [RECOMMENDED]", "Matches first-generation EMD F-unit pneumatic system"],
["1", "GP7 / GP7U air dryer", ""]
]
},
{
"cv": "CV263 (CV31=16, CV32=1)",
"title": "Prime mover dynamic volume mode",
"rows": [
["0", "Dynamic volume  [RECOMMENDED]", "Dynamic idle-to-Run-8 range that blends smoothly with Paragon4 #9960A"],
["1", "Maximum constant volume", ""]
]
}
],
"cv": [
["1", "Short address", "3", "Active only when CV29 bit 5 = 0"],
["2", "Start voltage", "2-3", "Match initial crawl start to partner #9960A"],
["3 / 4", "Acceleration / Deceleration", "16 / 14", "Match momentum curve to BLI Paragon4 #9960A for smooth MU coupling"],
["5 / 6", "Maximum / Mid speed", "255 / 128", "SS126 = 99.0 fwd / 104.6 rev mph (matches #9960A 94.3 / 104.6 mph)"],
["7", "Firmware version", "Read only", "Read via JMRI DecoderPro or ESU LokProgrammer"],
["8", "Manufacturer ID", "151 ESU family", "ESU Electronic Solutions Ulm (write 8 only for full factory reset)"],
["17 / 18", "Extended long address", "230 / 233", "Encodes 4-digit long address 9961 when CV29 bit 5 = 1"],
["19", "Advanced consist address", "0 (or consist ID)", "Set consist ID if using decoder-assisted consisting; leave 0 for command-station MU"],
["21 / 22", "Consist function masks", "0 / 0", "Suppresses F1 bell, F2 horn, and F0 lights on B-unit in consist"],
["29", "Configuration", "38", "Long address 9961 + 28/128 steps + Analog DC + RailCom"],
["31 / 32", "Index registers", "16 / 1", "Required before reading/writing indexed sound slot CVs 257-512"],
["53", "BEMF reference voltage", "130-140", "Already achieves 99.0 / 104.6 mph at SS126; no voltage boost needed"],
["54 / 55", "BEMF K / BEMF I", "Auto-tuned", "Set CV54=0 and press F1 on 6 ft of straight track to auto-tune motor PID"],
["63", "Master sound volume", "180 (115 rec.)", "Range 0-192 (also stepped via F8 Vol); 115 blends cleanly behind #9960A"],
["66 / 95", "Forward / Reverse trim", "128 / 121", "Trims 104.6 mph reverse down to match 99.0 mph forward"],
["113", "PowerPack hold time", "32", "Controls stay-alive bridge duration if PowerPack is fitted"],
["124", "Extended configuration", "4", "Holds motor start until 16-567B startup sequence finishes"],
["179", "Independent brake rate", "Model dependent", "Controls F28 Ind Brake deceleration strength"]
],
"volume": [
["63", "Master Sound Volume", "180", "-", "Range 0-192 (115 recommended in MU behind #9960A)"],
["259", "16-567B Prime Mover", "225", "-", "Sound Slot 1 (CV31=16, CV32=1)"],
["275", "Horn", "225", "-", "Sound Slot 3 (CV31=16, CV32=1)"],
["283", "Bell", "60", "-", "Sound Slot 4 (CV31=16, CV32=1)"],
["291", "Coupler", "60", "-", "Sound Slot 5 (CV31=16, CV32=1)"],
["299", "Dynamic brake", "75", "-", "Sound Slot 6 (CV31=16, CV32=1) - leave muted for passenger era"],
["307", "Compressor", "80", "-", "Sound Slot 7 (CV31=16, CV32=1)"],
["315", "Radiator fan", "60", "-", "Sound Slot 8 (CV31=16, CV32=1)"],
["331", "Automatic brake", "30", "-", "Sound Slot 10 (CV31=16, CV32=1)"],
["339", "Independent brake", "30", "-", "Sound Slot 11 (CV31=16, CV32=1)"],
["355", "Sander", "20", "-", "Sound Slot 13 (CV31=16, CV32=1)"],
["363", "Hand brake", "50", "-", "Sound Slot 14 (CV31=16, CV32=1)"],
["371", "Cab door", "60", "-", "Sound Slot 15 (CV31=16, CV32=1)"],
["379", "Engine compartment doors", "60", "-", "Sound Slot 16 (CV31=16, CV32=1)"],
["387", "Air dryer", "80", "-", "Sound Slot 17 (CV31=16, CV32=1)"],
["403", "Traction motor", "30", "-", "Sound Slot 19 (CV31=16, CV32=1)"],
["411", "Reverser center", "30", "-", "Sound Slot 20 (CV31=16, CV32=1)"],
["419", "Isolation switch", "30", "-", "Sound Slot 21 (CV31=16, CV32=1)"],
["435", "Flange squeal", "30", "-", "Sound Slot 23 (CV31=16, CV32=1)"],
["443", "Short air release", "80", "-", "Sound Slot 24 (CV31=16, CV32=1)"],
["451 / 459", "Startup 1 / Startup 2", "100 / 60", "-", "Sound Slots 25 & 26 (CV31=16, CV32=1)"],
["467 / 483 / 507", "Notch logic / Auto brake / Shutters", "20 / 30 / 30", "-", "Sound Slots 27, 29 & 32 (CV31=16, CV32=1)"]
],
"lights": _p([
"Cabless Booster Lighting | Saved F0 (NA) | Cabless F3B booster has no lead headlight or Mars light; lead #9960A supplies all forward signals",
"Consist Function Suppression | CV21=0 / CV22=0 | Prevents F0 lights, F1 bell, or F2 horn from activating on the B-unit when consisted behind #9960A"
]),
"bench": _p([
"1. Read & Back Up CVs | Save a dated JMRI DecoderPro backup of CV29, CV53, CV66/95, CV63, and your active speed curve before making changes.",
"2. Verify Sound Project & Indexing | Confirm Sound Project: ESU S0746 (EMD 16-567B) on ESU #58429 (CV8=151), and set CV31=16, CV32=1 before reading or writing indexed sound slots CV259-CV507.",
"3. MU Speed Match & Directional Trim | Verify #9961B (99.0 fwd / 104.6 rev mph) against partner #9960A (94.3 fwd / 104.6 rev mph) uncoupled on straight track; set CV95 ~121 to trim reverse speed to match forward, and match CV3/CV4 momentum.",
"4. BEMF Motor Auto-Tune | Place #9961B solo on 6 ft of straight track, write CV54=0, exit programming mode, and press F1 to auto-calibrate motor PID response.",
"5. MU Audio & Consist Policy Check | Confirm F9 starts the 16-567B prime mover cleanly, set CV63 ~115 so B-unit exhaust complements lead #9960A without overpowering it, and verify F1 bell / F2 horn remain muted in MU consist."
]),
"factoryScope": "Sound Project: ESU S0746 (EMD 16-567B) - ESU #58429 LokSound 5 DCC (21MTC) reference",
"volumeScope": "ESU LokSound 5 master (CV63) and indexed sound slot volumes (CV31=16, CV32=1)"
});
Object.assign(window.b2Profile['4'], {
addressText: '9961 (Long address - CV17=230, CV18=233, CV29=38)',
decoderNote: 'Sound Project: ESU S0746 (EMD 16-567B) - ESU #58429 LokSound 5 DCC (21MTC) in powered BLI #R9677 chassis.'
});
// === END INDEX 4: HO CB&Q EMD F3B #9961B ===

// === START INDEX 15: HO WESTERN PACIFIC EMD GP40 #1776 ===
addTrain(15, {
"addr": 1776, "decType": "esu5",
"title": "Western Pacific #1776 - EMD GP40 Phase IIc 1976 U.S. Bicentennial (ScaleTrains Rivet Counter SXT40223 - ESU #58429)",
"intro": [
"Built by General Motors Electro-Motive Division (EMD) at La Grange, Illinois in September 1971 (builder's serial 37851), Western Pacific #3540 belonged to WP's final late-production GP40 order (#3527-#3544). Powered by the turbocharged 16-cylinder EMD 16-645E3 V16 prime mover rated at 3,000 horsepower riding on Blomberg B trucks, this late Phase IIc group featured a larger snowplow pilot, an extended electrical-equipment cabinet blister behind the cab to isolate high-voltage wiring from exhaust heat, and a dual clear/red Pyle-National Gyralite mounted in the low short hood.",
"On March 22, 1976, Western Pacific unveiled #3540 repainted in striking red, white, and blue U.S. Bicentennial livery and renumbered #1776 alongside sister locomotive #1976 (ex-#3541). Unlike Freedom Train display locomotives, #1776 and #1976 worked hard in regular revenue freight service-regularly paired on the point of eastbound Trailer-on-Flatcar (TOF) and General Merchandise (GGM) trains through the Feather River Canyon and across Nevada until returning to #3540 on December 2, 1979. This ScaleTrains Rivet Counter HO model (#SXT40223) reproduces #1776's exact Phase IIc body details and carries an ESU #58429 LokSound 5 DCC (21MTC) decoder loaded with Sound Project 13424.6-LS5H0DCC-Diesel-Scale-Trains-GP40-RC-WP-V4-R2.esux, dual cube speakers, and an ESU PowerPack stay-alive."
],
"specs": {
"Identity & production": _p([
"Builder | General Motors Electro-Motive Division (EMD), La Grange, Illinois (September 1971; serial 37851)",
"Model / class | EMD GP40 Phase IIc (B-B 3,000-hp turbocharged four-axle road switcher; WP order #3527-#3544)",
"Lineage & road numbers | Western Pacific #3540 (1971) -> Bicentennial #1776 (Mar 1976 - Dec 1979) -> #3540",
"Power / gauge | Diesel-electric; 4 ft 8 1/2 in standard gauge",
"Wheel arrangement | B-B (two 2-axle Blomberg B swing-hanger trucks, four powered axles, MU equipped)"
]),
"Engine & electrical": _p([
"Prime mover | EMD 16-645E3 turbocharged two-stroke 45-degree V16 (3,000 hp @ 900 rpm; idle 275-315 rpm)",
"Alternator / motors | EMD AR10 AC traction alternator with rectifier bank; 4 x EMD D77 DC traction motors",
"Gearing & max speed | 62:15 standard road-freight gearing (65 mph design; 71 mph WP timetable limit)"
]),
"Dimensions & capacity": _p([
"Length / height / width | 59 ft 2 in over couplers; 15 ft 5 in height; 10 ft 2 1/2 in width over grab irons",
"Wheels / wheelbase | 40 in rolled-steel wheels; 9 ft 0 in Blomberg B truck wheelbase; 34 ft 0 in bolster centers",
"Weight & adhesion | 245,000-260,000 lb (122.5-130 short tons) working order (100% adhesive weight)",
"Fuel & sand capacity | 3,600 US gal enlarged fuel tank - 56 cu ft sand"
]),
"Performance & braking": _p([
"Tractive effort | 62,500 lbf starting at 25% adhesion; 54,700 lbf continuous at 11.1 mph (62:15 gearing)",
"Air & dynamic brakes | Westinghouse 26-L air brakes; standard-range dynamic braking; 75 mph WP overspeed penalty"
]),
"Ownership, numbering & career": _p([
"1971-1976 | Delivered September 1971 as Western Pacific #3540 in Pearlman green & orange mainline freight service",
"1976-1979 | Renumbered #1776 on March 22, 1976 in red, white & blue U.S. Bicentennial livery; reverted to #3540 Dec 2, 1979"
])
},
"refs": _p([
"Feather River Rail Society (WPLives) - WP Train Sheet #20: Bicentennial #1776 & #1976 Revenue Service | wplives.org",
"Feather River Rail Society (WPLives) - WP GP35/GP40 Phase IIc Modeling & Technical Guide | wplives.org",
"The Diesel Shop - Western Pacific Diesel Roster (#3501-#3544 / #1776 & #1976 Renumbering Dates) | thedieselshop.us",
"Western Pacific Consolidated Timetable (June 1972, p. 28) - 71 mph GP40 Engine Speed Restriction | wplives.org"
]),
"decoderRefs": _p([
"ScaleTrains - Rivet Counter HO EMD GP40 Operator & DCC Manual (SXT82079) | scaletrains.com",
"ESU Electronic Solutions Ulm - Sound Project 13424.6 (WP GP40 V4-R2) & LokSound 5 DCC Manual (51989) | esu.eu"
]),
"owned": _p([
"Scale / Maker | HO (1:87.1) - ScaleTrains Rivet Counter Series SXT40223 (18 in min / 22 in preferred radius)",
"Model | EMD GP40 Phase IIc (Western Pacific #1776 1976 U.S. Bicentennial Livery)",
"Decoder & Sound Project | ESU #58429 LokSound 5 DCC (21MTC) - Sound Project: 13424.6-LS5H0DCC-Diesel-Scale-Trains-GP40-RC-WP-V4-R2.esux",
"Speakers & Keep-Alive | Dual cube speakers + factory ESU PowerPack stay-alive capacitor",
"DCC Address | 1776 (Long Address - CV17=198, CV18=240, CV29=38)"
]),
"speeds": _p([
"Prototype design / gear rating | 65 mph with 62:15 standard GP40 gearing.",
"Railroad operating maximum | 71 mph WP timetable engine limit for #3501-#3544 (75 mph overspeed brake penalty).",
"Recommended model top | 65 scale mph mainline expedited freight ceiling (60 scale mph normal TOF cruise).",
"Normal model cruising range | 40-55 scale mph general merchandise / 45-60 scale mph expedited TOF intermodal.",
"Yard / coupling | 5-10 / 2-4 scale mph; gentle reverse coupling onto freight cuts.",
"Curve / turnout approach | 15-30 scale mph through Feather River Canyon curves and mainline turnouts.",
"Minimum continuous full-load speed | 54,700 lbf continuous tractive effort at 11.1 mph (62:15 gearing).",
"Measured model speed | 64.3 mph forward / 116.0 mph reverse at SS126 (December 1 STT snapshot - forward matches 65 mph prototype!).",
"Light engine | Run below 65 mph ceiling; accelerate gradually with CV3=20.",
"Heavy train / grade | Use F4 Dynamic Braking on Feather River Canyon downgrades; keep F9 Drive Hold steady on grades."
]),
"service": _p([
"1976-1979 (Bicentennial Era) | Western Pacific revenue freight, regularly paired with #1976 on eastbound TOF and GGM trains",
"1971-1976 & 1979-1980 | Mainline WP general merchandise and TOFC service between Oakland, Stockton, Oroville & Salt Lake City",
"Layout role | Lead HO-scale Western Pacific Bicentennial road locomotive for expedited TOFC or general merchandise freights"
]),
"eraRuns": [
{ "role": "1976-1979 - Western Pacific Expedited Trailer-on-Flatcar (TOF) Service (#1776 + #1976)", "identity": "WP #1776 and sister #1976 in red, white, and blue U.S. Bicentennial paint leading eastbound TOFC flatcars through the Feather River Canyon.", "cars": "85-ft & 89-ft TTX piggyback flatcars carrying WP, Pacific Motor Trucking (PMT), and Fruit Growers Express trailers + WP bay-window caboose.", "prototype": "Feather River Rail Society archives document #1776 and #1976 regularly teamed together on the point of eastbound TOF and GGM freights across California and Nevada.", "model": "Operate at 45-60 scale mph forward (SS94 = 45.4 mph, SS126 = 64.3 mph forward) with F0 headlight, F6 clear Gyralite, and F5 white classification lights.", "evidence": ["wplives.org","thedieselshop.us","scaletrains.com"] },
{ "role": "1976-1979 - Western Pacific General Merchandise (GGM) Mainline Freight", "identity": "WP #1776 leading mixed WP GP40/GP35 power on a 1970s Western Pacific manifest freight.", "cars": "50-ft WP insulated & standard boxcars, UTLX/GATX chemical tank cars, 3-bay covered hoppers, bulkhead flatcars & WP steel bay-window caboose.", "prototype": "Paired with Pearlman green and orange WP road switchers, #1776 handled heavy manifest freights over Keddie Wye and Altamont Pass.", "model": "Cruise at 40-55 scale mph; engage F4 Dynamic Braking on descending grades and use F10 Ind Brake for smooth yard stops.", "evidence": ["wplives.org","scaletrains.com"] }
],
"ops": _p([
"Forward Speed Spot-On / Reverse Trim Calibration (64.3 Fwd / 116.0 Rev mph at SS126) | December 1 STT measurements confirm SS126 forward reaches 64.3 scale mph-matching the 65 mph prototype design speed right out of the box-while reverse runs fast at 116.0 mph (+51.7 mph faster). Keep forward trim CV66=128 untouched and reduce CV95 (Reverse Trim) from 128 to ~71 so reverse matches 64.3 mph before MU consisting.",
"Pyle-National Clear/Red Gyralite & Tri-Color Class Lights (F6 / F15 / F5) | F6 activates the clear oscillating nose Gyralite for normal forward mainline running, F15 triggers the red emergency Gyralite indication only when stopped in emergency, and F5 cycles the illuminated tri-color classification lights (off for scheduled trains, white for extra, green for following section).",
"Nathan AirChime M5-R24 Horn & Frame Bell (F2 / F1 / CV163=19) | F2 sounds the exact cab-mounted Nathan AirChime M5-R24 five-chime horn (CV163=19) and F1 operates the frame-mounted EMD bronze mechanical bell (CV164=1) independently.",
"Dynamic Braking, Drive Hold & Ancillary Lighting (F4 / F9 / F8) | Engage F4 Dynamic Braking on descending canyon grades, use F9 Drive Hold to hold road speed steady while varying 16-645E3 turbo exhaust load, and keep F8 Startup active to illuminate number boards, walkway lights, and ground inspection LEDs."
]),
"equipment": _p([
"Prime mover | Turbocharged two-stroke EMD 16-645E3 16-cylinder V16 (3,000 hp; Sound Project 13424.6 WP GP40 V4-R2).",
"Horn & bell | Cab-mounted Nathan AirChime M5-R24 five-chime horn (CV163=19) + frame-mounted EMD 8004156 bronze bell (CV164=1).",
"Brakes & air system | Westinghouse 26-L air brakes (F30 automatic / F10 independent), standard-range dynamic brakes (F4), composition brake shoes (CV165=0), and Air Dryer 1 (CV166=0).",
"Lighting & keep-alive | Directional LED headlights (F0), Rule 17 dim (F12), clear/red nose Gyralite (F6/F15), tri-color class lights (F5), number boards (F14 off), walkway/ground lights (F8), and ESU PowerPack stay-alive."
]),
"rec": [
["Address","CV17 / CV18 / CV29","1776 - Long address (CV17=198, CV18=240, CV29=38)","Active 4-digit road number address"],
["Sound Project","13424.6-LS5H0DCC-Diesel-Scale-Trains-GP40-RC-WP-V4-R2.esux","ScaleTrains WP GP40 Phase IIc LokSound 5","Factory ScaleTrains ESU #58429 project"],
["Horn & Bell","CV163=19 / CV164=1","Nathan M5-R24 horn & EMD bronze 8004156 bell","Exact #1776 prototype roof horn & frame bell"],
["Brake & Dryer","CV165=0 / CV166=0","Composition brake shoes & Air Dryer 1","Matches 1971-1979 WP GP40 pneumatic hardware"],
["Directional Trim","CV66=128 / CV95=71","Forward SS126 (64.3 mph) spot-on; trims 116.0 mph reverse","Equalizes reverse top speed to ~64.3 mph forward"],
["Momentum & Startup","CV3=20 / CV4=15 / CV124=4","Smooth road-freight momentum & startup delay","Pairs with F4 dynamic brake & F10 independent brake"]
],
"forms": [
{
"label": "1976-1979 Western Pacific Eastbound 'TOF' Piggyback Express (#1776 + #1976, 10-Unit Consist)",
"direction": "right",
"units": [
["#1776","WP GP40 Bicentennial","lead",15],
["#1976","WP GP40 Bicentennial","box",null],
["WP","GP40 Road Power","box",null],
["TTX","89' Piggyback Flat","flat",null],
["TTX","89' Piggyback Flat","flat",null],
["TTX","89' Piggyback Flat","flat",null],
["TTX","89' Piggyback Flat","flat",null],
["TTX","89' Piggyback Flat","flat",null],
["TTX","89' Piggyback Flat","flat",null],
["WP","Bay-Window Caboose","caboose",null]
],
"groups": _a(["3, 9,000 hp WP GP40 road power (#1776 + #1976 + WP GP40)", "6, Expedited TOFC piggyback trailers", "1, WP caboose"])
},
{
"label": "1976-1979 Western Pacific 'GGM' General Merchandise Freight (10-Unit Consist)",
"direction": "right",
"units": [
["#1776","WP GP40 Bicentennial","lead",15],
["WP","GP40 Pearlman Green","box",null],
["WP","50' Insulated Boxcar","box",null],
["WP","50' DD Boxcar","box",null],
["UTLX","Chemical Tank","tank",null],
["GATX","Tank Car","tank",null],
["WP","3-Bay Covered Hopper","hopper",null],
["WP","Bulkhead Flatcar","flat",null],
["WP","50' Gondola","gondola",null],
["WP","Bay-Window Caboose","caboose",null]
],
"groups": _a(["2, 6,000 hp WP GP40 road power", "7, General merchandise freight block", "1, WP caboose"])
}
],
"design": "65 mph (EMD 62:15 gearing)", "top": "65 mph mainline / 60 TOF cruise", "cruise": "40-55 mph freight / 45-60 TOF",
"anchors": _a(["15, 2.7, 4.7", "32, 7.9, 13.6", "63, 22.4, 38.8", "94, 45.4, 78.5", "126, 64.3, 116.0"]),
"anchorNote": "December 1 STT snapshot: SS126 measures 64.3 mph forward (matching the 65 mph prototype design speed) and 116.0 mph reverse (+51.7 mph faster).",
"calibrationNote": "Forward SS126 (64.3 mph) already hits the 65 mph prototype target cleanly; reduce CV95 (Reverse Trim) from 128 to ~71 to trim 116.0 mph reverse speed down to 64.3 mph before MU running.",
"photoCaption": "ScaleTrains Rivet Counter HO SXT40223 - Western Pacific EMD GP40 #1776 (ESU #58429)",
"decoderNote": "Sound Project: 13424.6-LS5H0DCC-Diesel-Scale-Trains-GP40-RC-WP-V4-R2.esux - ESU #58429 LokSound 5 DCC (21MTC) with ESU PowerPack.",
"saved": _p([
"F0 | Light", "F1 | Bell", "F2 | Horn", "F3 | Coupler", "F4 | Dynamic Brakes",
"F5 | Class Light", "F6 | Gyra Light", "F7 | Xing", "F8 | Startup", "F9 | Drive Hold",
"F10 | Ind Brake", "F11 | Rad Fan", "F12 | Dim", "F13 | Vol", "F14 | Numbers Off",
"F15 | Red Gyra", "F16 | Switch Mode", "F17 | Xing", "F18 | Sander", "F19 | Air Let Off",
"F20 | Compressor", "F21 | Air Dryer", "F22 | Cab Door", "F23 | Engine Door", "F24 | Reverser Center",
"F25 | Shutters", "F26 | Notch Up", "F27 | Notch Down", "F28 | Notching"
]),
"fnFactory": [
"Directional headlights", "Bell", "Horn", "Handbrake", "Dynamic braking",
"Classification lights", "Gyralite", "Warning beacon (if fitted)", "Startup/shutdown; ancillary lights", "Drive Hold",
"Independent brake", "Radiator fan", "Headlight dim", "Air dryer", "Numberboards off",
"Red emergency signal", "Shutdown dryer", "Brake set/release", "Sanding", "Short air release",
"Compressor", "Air dryer", "Cab door", "Engine hood doors", "Reverser center",
"Cooling shutters", "Notch up", "Notch down", "Notching logic", "Load simulation",
"Automatic train brake", "Sound fade"
],
"functionNotes": {
"F0": "Directional golden-white LED headlights (F12 dims to Rule 17 intensity).",
"F4": "Standard-range dynamic brake grid blower sound for descending Feather River Canyon grades.",
"F5": "Cycles illuminated tri-color classification lights (off = scheduled, white = extra, green = following section).",
"F6": "Clear oscillating Pyle-National nose Gyralite for forward mainline operation.",
"F8": "Starts/shuts down the 16-645E3 prime mover and activates number boards, walkway, and ground lights.",
"F9": "ESU Full Throttle Drive Hold - locks road speed while varying engine load sound.",
"F10": "Independent locomotive brake (CV179).",
"F14": "Turns off illuminated number boards when running as a trailing MU unit.",
"F15": "Red emergency Gyralite indication (use only when stopped in emergency).",
"F26": "Manual notch up (when F28 notching mode is active).",
"F27": "Manual notch down (when F28 notching mode is active)."
},
"choice": [
{
"cv": "CV163",
"title": "Air horn selection (Sound Project: 13424.6-LS5H0DCC-Diesel-Scale-Trains-GP40-RC-WP-V4-R2.esux)",
"rows": [
["0", "Nathan K-5LA", ""],
["1", "Nathan P-3", ""],
["2", "Leslie S-4L-R", ""],
["3", "Nathan P-3-R1", ""],
["4", "Nathan M-3-R1", ""],
["5", "Leslie S-5T", ""],
["6", "Leslie SU-3L-LR", ""],
["7", "Leslie RS-3-L", ""],
["8", "Nathan P-5-R24 OC", ""],
["9", "Leslie S-3K-R", ""],
["10", "Nathan P-5A", ""],
["11", "Nathan K-5L-R24", ""],
["12", "Nathan K-3LA", ""],
["13", "Leslie S-5T-RRO", ""],
["14", "Nathan K-3LA-R2", ""],
["15", "Leslie S-2M", ""],
["16", "Nathan P-3-OC", ""],
["17", "Nathan P-5A-OC", ""],
["18", "Leslie S-3L", ""],
["19", "Nathan M5-R24  [RECOMMENDED]", "Exact cab-mounted 5-chime horn carried by Western Pacific #1776"]
]
},
{
"cv": "CV164",
"title": "Mechanical / electronic bell selection (Sound Project: 13424.6 WP GP40 V4-R2)",
"rows": [
["0", "EMD 8475495 steel 003", ""],
["1", "EMD 8004156 bronze 003  [RECOMMENDED]", "Period-correct frame-mounted pneumatic bronze bell for 1971 WP GP40"],
["2", "Graham-White electronic 003", ""],
["3", "WC Hayes 0333 mechanical 001 (CNW gong)", ""],
["4", "Prime PM-516 electronic", ""],
["5", "Prime PM-733 electronic", ""]
]
},
{
"cv": "CV165",
"title": "Brake shoe sound selection (SoundCV11)",
"rows": [
["0", "Composition brake shoe  [RECOMMENDED]", "Matches 1970s WP GP40 composition friction brake shoes"],
["1", "Cast iron brake shoe", ""]
]
},
{
"cv": "CV166",
"title": "Air dryer purge selection (SoundCV12)",
"rows": [
["0", "Air Dryer 1  [RECOMMENDED]", "Standard second-generation EMD pneumatic air dryer purge"],
["1", "Air Dryer 2", ""]
]
},
{
"cv": "CV263 (CV31=16, CV32=1)",
"title": "Prime mover dynamic volume mode",
"rows": [
["0", "Dynamic volume  [RECOMMENDED]", "Balanced idle with full turbocharged 16-645E3 Run 8 bark"],
["1", "Maximum constant volume", ""]
]
}
],
"cv": [
["1", "Short address", "3", "Active only when CV29 bit 5 = 0"],
["2", "Start voltage", "1-3", "Lowest smooth crawl without lurching"],
["3 / 4", "Acceleration / Deceleration", "20 / 15", "Road-freight momentum (~17.9 s / 13.4 s); pair with F4 & F10"],
["5 / 6", "Maximum / Mid speed", "255 / 128", "Forward SS126 = 64.3 mph (matches 65 mph prototype design speed)"],
["7", "Firmware version", "Read only", "Read via JMRI DecoderPro or ESU LokProgrammer"],
["8", "Manufacturer ID", "151 ESU family", "ESU Electronic Solutions Ulm (write 8 only for full factory reset)"],
["17 / 18", "Extended long address", "198 / 240", "Encodes 4-digit long address 1776 when CV29 bit 5 = 1"],
["19", "Advanced consist address", "0", "Standalone or command-station MU consist"],
["29", "Configuration", "38", "Long address 1776 + 28/128 steps + Analog DC + RailCom"],
["31 / 32", "Index registers", "16 / 1", "Required before reading/writing indexed sound slot CVs 257-512"],
["53", "BEMF reference voltage", "130-140", "Forward SS126 (64.3 mph) already matches 65 mph prototype; no boost needed"],
["54 / 55", "BEMF K / BEMF I", "Auto-tuned", "Set CV54=0 and press F1 on 6 ft of straight track to auto-tune motor PID"],
["63", "Master sound volume", "128 (96 rec.)", "Range 0-192 (also stepped via F13 Vol); 96 balances dual cube speakers"],
["66 / 95", "Forward / Reverse trim", "128 / 71", "Keeps 64.3 mph forward; trims 116.0 mph reverse down to ~64.3 mph"],
["113", "PowerPack hold time", "32", "Controls onboard ESU PowerPack stay-alive bridge duration"],
["124", "Extended configuration", "4", "Holds motor start until 16-645E3 startup sequence finishes"],
["179", "Independent brake rate", "Model dependent", "Controls F10 Ind Brake deceleration strength"]
],
"volume": [
["63", "Master Sound Volume", "128", "-", "Range 0-192 (96 recommended for dual cube speakers)"],
["259", "16-645E3 Prime Mover", "192", "-", "Sound Slot 1 (CV31=16, CV32=1)"],
["275", "Nathan M5-R24 Horn", "225", "-", "Sound Slot 3 (CV31=16, CV32=1)"],
["283", "EMD Bronze Bell", "50", "-", "Sound Slot 4 (CV31=16, CV32=1)"],
["291", "Coupler clank", "60", "-", "Sound Slot 5 (CV31=16, CV32=1)"],
["299", "Dynamic brake fan", "75", "-", "Sound Slot 6 (CV31=16, CV32=1)"],
["307", "Air compressor", "60", "-", "Sound Slot 7 (CV31=16, CV32=1)"],
["315", "Radiator fan", "75", "-", "Sound Slot 8 (CV31=16, CV32=1)"],
["323", "Emergency brake", "90", "-", "Sound Slot 9 (CV31=16, CV32=1)"],
["331", "Automatic brake", "30", "-", "Sound Slot 10 (CV31=16, CV32=1)"],
["339", "Independent brake", "30", "-", "Sound Slot 11 (CV31=16, CV32=1)"],
["347", "Independent bail-off", "30", "-", "Sound Slot 12 (CV31=16, CV32=1)"],
["355", "Sanding valve", "52", "-", "Sound Slot 13 (CV31=16, CV32=1)"],
["363", "Handbrake ratchet", "50", "-", "Sound Slot 14 (CV31=16, CV32=1)"],
["371", "Cab door", "68", "-", "Sound Slot 15 (CV31=16, CV32=1)"],
["379", "Hood doors", "68", "-", "Sound Slot 16 (CV31=16, CV32=1)"],
["387", "Air dryer", "100", "-", "Sound Slot 17 (CV31=16, CV32=1)"],
["395", "Shutdown dryer", "85", "-", "Sound Slot 18 (CV31=16, CV32=1)"],
["403 / 411", "Reverser / Reverser center", "30 / 30", "-", "Sound Slots 19 & 20 (CV31=16, CV32=1)"],
["419 / 427 / 435", "Isolation / Alarm bell / Curve squeal", "30 / 30 / 30", "-", "Sound Slots 21, 22 & 23 (CV31=16, CV32=1)"],
["443 / 451 / 459", "Short air release / Traction motors / Start delay", "95 / 80 / 60", "-", "Sound Slots 24, 25 & 26 (CV31=16, CV32=1)"],
["467 / 483 / 507", "Manual notch / 26L brake / Shutters", "20 / 45 / 30", "-", "Sound Slots 27, 29 & 32 (CV31=16, CV32=1)"]
],
"lights": _p([
"Directional Headlights | Saved F0 / F12 | High-mounted front & horizontal rear golden-white LEDs; F12 dims to Rule 17 intensity",
"Clear Nose Gyralite | Saved F6 | Oscillating clear Pyle-National lower nose signal light for forward mainline running",
"Red Emergency Gyralite | Saved F15 | Oscillating red lower nose signal light (emergency stop indication only)",
"Tri-Color Class Lights | Saved F5 | Cycles off / white (extra) / green (following section)",
"Number Boards Off | Saved F14 | Toggles illuminated cab number boards off when running as a trailing MU unit",
"Walkway & Ground Lights | Saved F8 | Activated with F8 prime mover startup"
]),
"bench": _p([
"1. Read & Back Up CVs | Save a dated JMRI DecoderPro backup of CV29, CV53, CV66/95, CV63, and your active speed curve before making changes.",
"2. Verify Sound Project & Indexing | Confirm Sound Project: 13424.6-LS5H0DCC-Diesel-Scale-Trains-GP40-RC-WP-V4-R2.esux on ESU #58429 (CV8=151), and set CV31=16, CV32=1 before reading or writing indexed sound slots CV259-CV507.",
"3. Reverse Speed Trim Calibration | Forward SS126 (64.3 mph) already matches the 65 mph prototype design speed, while reverse hits 116.0 mph; set CV95 ~71 (keeping CV66=128) to equalize reverse speed with forward.",
"4. BEMF Motor Auto-Tune | Place #1776 on 6 ft of straight track, write CV54=0, exit programming mode, and press F1 to auto-calibrate low-speed motor PID response.",
"5. Phase IIc Lighting & Horn Check | Verify CV163=19 (Nathan M5-R24), CV164=1 (EMD bronze bell), F5 tri-color class lights, F6 clear Gyralite, F15 red emergency Gyralite, and F14 number-board cutoff."
]),
"factoryScope": "Sound Project: 13424.6-LS5H0DCC-Diesel-Scale-Trains-GP40-RC-WP-V4-R2.esux - ScaleTrains HO GP40 (SXT82079) reference",
"volumeScope": "ESU LokSound 5 master (CV63) and indexed sound slot volumes (CV31=16, CV32=1)"
});
Object.assign(window.b2Profile['15'], {
addressText: '1776 (Long address - CV17=198, CV18=240, CV29=38)',
decoderNote: 'Sound Project: 13424.6-LS5H0DCC-Diesel-Scale-Trains-GP40-RC-WP-V4-R2.esux - ESU #58429 LokSound 5 DCC (21MTC) with ESU PowerPack.'
});
// === END INDEX 15: HO WESTERN PACIFIC EMD GP40 #1776 ===

// === START INDEX 62: N-SCALE KATO ATSF ALCO PA-1 #54L ===
window.addEventListener("DOMContentLoaded", function() {
if (typeof fullRosterAdded !== "undefined") fullRosterAdded.delete(62);
if (typeof trainDetailData !== "undefined") trainDetailData['62'] = trainDetailData['62'] || { prototype: "ALCO PA-1", anchors: _a(["15, 11.6, 14.1", "32, 30.5, 28.9", "63, 60.2, 55.6", "94, 91.5, 84.0", "126, 103.0, 109.4"]) };
b2Profile['62'] = Object.assign(b2Profile['62'] || {}, {
"auditedBatch02": true,
"addr": 54, "decType": "esu5",
"title": "Atchison, Topeka & Santa Fe #54L - ALCO PA-1 2,000-hp Warbonnet passenger locomotive (Kato #176-4102 - ESU #58741)",
"intro": [
"Built by the American Locomotive Company (ALCO) in partnership with General Electric at Schenectady, New York between 1946 and 1950, the ALCO PA-1 combined iconic industrial styling by General Electric's Ray Patten with a 2,000-horsepower turbocharged 16-cylinder ALCO 244 V16 prime mover, GE GT566C1 main traction generator, and four GE 746A2/752 DC traction motors riding on long-wheelbase A1A-A1A Trimount passenger trucks. Known for its long, sculpted bulldog nose, recessed windshield, and distinctive turbocharged 244 exhaust burble, the PA-1 became one of North America's most celebrated postwar streamliner locomotives.",
"The Atchison, Topeka & Santa Fe Railway rostered 28 PA-1 cab units and 16 PB-1 boosters (numbered #51-#78), finished in Santa Fe's legendary red, silver, and yellow Warbonnet passenger livery. Assigned to flagship trains including The Texas Chief, The Super Chief, The Chief, and El Capitan, Santa Fe #54L operated in matched Warbonnet sets across Central Texas, Cajon Pass, Raton Pass, and the Mojave Desert. This Kato N-scale model (#176-4102) features a five-pole flywheel motor, all-wheel pickup, directional golden-white LED headlight and illuminated number boards, and an ESU #58741 LokSound 5 Micro DCC Direct Kato board loaded with Sound Project S0501 (ALCO 16-244)."
],
"specs": {
"Identity & production": _p([
"Builder | American Locomotive Company (ALCO) & General Electric, Schenectady, NY (PA-1 production 1946-1950)",
"Model / class | ALCO PA-1 (A1A-A1A 2,000-hp streamlined passenger cab unit; 28 PA-1 & 16 PB-1 built for ATSF)",
"Lineage & road numbers | Atchison, Topeka & Santa Fe #54L (lead cab unit of matched A-B-A passenger set #54L-#54A-#54B)",
"Power / gauge | Diesel-electric; 4 ft 8 1/2 in standard gauge",
"Wheel arrangement | A1A-A1A (two 3-axle Trimount passenger trucks; outer axles powered, center idler axle)"
]),
"Engine & electrical": _p([
"Prime mover | ALCO 16-244 turbocharged four-stroke 45-degree V16 (2,000 hp @ 1,000 rpm; idle 350 rpm)",
"Generator / motors | GE GT566C1 DC main traction generator; 4 x GE 746A2 / 752 DC traction motors",
"Gearing & max speed | High-speed passenger gearing (64:23 = 100 mph / 60:23 = 104 mph / 58:25 = 117 mph)"
]),
"Dimensions & capacity": _p([
"Length / height / width | 65 ft 8 in over couplers; 14 ft 11 in height; 10 ft 6 1/2 in width",
"Wheels / wheelbase | 42 in rolled-steel wheels; 15 ft 6 in Trimount truck wheelbase",
"Weight & adhesion | 303,000-319,000 lb (151.5-159.5 short tons) working order (~204,000 lb adhesive weight)",
"Fuel, steam & sand | 1,200 US gal diesel fuel - 1,200 US gal train-heating boiler water - Vapor-Clarkson steam generator"
]),
"Performance & braking": _p([
"Tractive effort | 51,000 lbf starting at 25% adhesion; 30,500 lbf continuous at 20 mph (62:21 gearing)",
"Air & dynamic brakes | Westinghouse 24-RL air brakes; dynamic braking equipped on Santa Fe passenger PA-1 fleet"
]),
"Ownership, numbering & career": _p([
"1948-1960s | Atchison, Topeka & Santa Fe #54L - Red & silver Warbonnet streamliner service (Texas Chief, Super Chief & El Capitan)",
"Late 1960s | Retired from Santa Fe passenger service following arrival of EMD FP45 and F45 power"
])
},
"refs": _p([
"Santa Fe Railway Historical & Modeling Society - ATSF ALCO PA-1/PB-1 Roster (#51-#78) & Horns | sfrhms.org",
"American-Rails - ALCO PA-1 & PB-1 Engineering Specifications & Gear Ratio Table | american-rails.com",
"Streamliner Schedules - March 1951 Santa Fe Texas Chief & Super Chief Timetables | streamlinerschedules.com"
]),
"decoderRefs": _p([
"ESU Electronic Solutions Ulm - Sound Project S0501 Bulletin (ALCO 16-244) & LokSound 5 Micro Manual | esu.eu",
"Kato USA - N Scale ALCO PA-1 (#176-4102) & ESU #58741 LokSound 5 Micro Direct Kato Board Guide | katousa.com"
]),
"owned": _p([
"Scale / Maker | N (1:160) - Kato USA #176-4102 (five-pole flywheel motor, all-wheel pickup, Kato magnetic knuckle couplers)",
"Model | ALCO PA-1 Streamlined Passenger Cab Unit (Santa Fe #54L Red & Silver Warbonnet Livery)",
"Decoder & Sound Project | ESU #58741 LokSound 5 Micro DCC Direct Kato USA - Sound Project: ESU S0501 (ALCO 16-244)",
"DCC Address | 54 (Short Address - CV1=54, CV29=6)"
]),
"speeds": _p([
"Prototype design / gear rating | 100-117 mph passenger gear options (64:23 = 100 mph; 60:23 = 104 mph; 58:25 = 117 mph).",
"Railroad operating maximum | 100 mph Santa Fe passenger timetable ceiling (55.9 mph Super Chief scheduled average).",
"Recommended model top | 85-90 scale mph open mainline streamliner ceiling (up to 95 mph on broad curves).",
"Normal model cruising range | 60-75 scale mph mainline express / 35-50 scale mph grades & curves.",
"Yard / coupling | 5-10 / 2-4 scale mph; gentle reverse coupling onto stainless-steel Budd passenger consist.",
"Curve / turnout approach | 25-35 scale mph through mainline turnouts; 11 in min / 15 in preferred N-scale radius.",
"Minimum continuous full-load speed | 30,500 lbf continuous tractive effort at 20 mph (62:21 gearing).",
"Measured model speed | 103.0 mph forward / 109.4 mph reverse at SS126 (December 1 STT snapshot - matches 100-104 mph prototype).",
"Light engine | Run below 90 mph operating ceiling; accelerate smoothly with CV3=20.",
"Heavy train / grade | Engage F4 Dynamic Braking on descending grades; use F9 Drive Hold on sustained climbs."
]),
"service": _p([
"1948-Early 1960s (Texas Chief) | Flagship power on Trains 15 & 16 (Chicago - Fort Worth - Temple - Houston - Galveston)",
"1948-1960s (Transcontinental) | Matched Warbonnet power on The Super Chief, The Chief & El Capitan",
"Layout role | Lead N-scale Santa Fe Warbonnet streamliner locomotive for fluted stainless-steel passenger consists"
]),
"eraRuns": [
{ "role": "1948-Early 1960s - Santa Fe 'The Texas Chief' (Chicago - Fort Worth - Temple - Houston - Galveston)", "identity": "ATSF #54L ALCO PA-1 in red and silver Warbonnet livery leading fluted stainless-steel lightweight streamliner cars through Central Texas.", "cars": "3400-series Baggage-Dormitory (plus occasional green Fe-24 express boxcar), 2800/3000-series Chair Cars (#2851), 1500-series Lunch-Counter Diner (#1576), 1400-series Diner (#1498), Pine/Palm/Regal Sleepers (Pine Fern, Pine Gorge, Palm Star, Regal Stream, Regal Dome) & Vista-series Lounge-Observation with illuminated blue/gold/white Texas Chief drumhead.", "prototype": "From The Texas Chief's 1948 debut through the early 1960s, Santa Fe ALCO PA-1 #54L hauled fluted stainless-steel Budd, Pullman-Standard, and ACF cars with bold black Railroad Roman SANTA FE letterboards, named sleepers/observations, 4-digit numbered coaches/diners/baggage cars, pre-1958 PULLMAN end lettering, and the illuminated Texas Chief tail drumhead.", "model": "Cruise at 60-75 scale mph forward (SS63 = 60.2 mph, SS94 = 91.5 mph) with F0 headlight, F5/F6 warning lights, and F12 Rule 17 dimming at meets.", "evidence": ["sfrhms.org","streamlinerschedules.com","katousa.com"] },
{ "role": "1948-1960s - Santa Fe 'The Super Chief' & 'El Capitan' Transcontinental Streamliners", "identity": "ATSF #54L ALCO PA-1 leading matched A-B-A Warbonnet power (#54L-#54A-#54B) on Chicago-Los Angeles streamliners.", "cars": "ATSF Budd Baggage, RPO, 10-6 & 4-4-2 Sleepers, Pleasure Dome Turquoise Room Lounge, Fred Harvey Diner, Dormitory-Lounge & Vista-Dome Observation.", "prototype": "Alongside Texas Chief assignments, Santa Fe's 2,000-hp ALCO PA-1 fleet powered The Super Chief, The Chief, and El Capitan across Cajon and Raton Passes.", "model": "Use F9 Drive Hold to load the turbocharged ALCO 16-244 prime mover on grades and F4 Dynamic Braking on descents.", "evidence": ["sfrhms.org","american-rails.com"] }
],
"ops": _p([
"Bidirectional Speed & Reverse Trim (103.0 Fwd / 109.4 Rev mph at SS126) | December 1 STT measurements confirm SS126 reaches 103.0 scale mph forward and 109.4 mph reverse - matching Santa Fe's 100-104 mph passenger gearing right out of the box without needing a CV53 voltage boost; trim CV95 from 128 to ~120 if equalizing reverse speed with forward, or lower CV5 slightly if capping top speed at 85-90 mph.",
"Leslie S-5T / Wabco E-2 Horn & Mechanical Bell (F2 / F1 / CV163) | F2 plays the multi-chime air horn (CV163=11 Leslie S-5T for 1960s Santa Fe or CV163=15 Wabco E-2 for as-delivered 1948 service) and F1 operates the mechanical bronze bell (CV164=0) independently.",
"Turbocharged ALCO 16-244 Notching, Drive Hold & Dynamic Brakes (F8 / F9 / F4) | F8 starts the distinctive ALCO 16-244 prime mover with authentic turbo spool-up; engage F9 Drive Hold on grades to load the engine without surging, and activate F4 Dynamic Braking on downgrades.",
"Directional Headlight, Illuminated Number Boards & Rule 17 Dimming (F0 / F12) | F0 controls the golden-white LED nose headlight and illuminated number boards; press F12 to dim the headlight to Rule 17 intensity when meeting opposing trains or entering station platforms."
]),
"equipment": _p([
"Prime mover | Turbocharged four-stroke ALCO 16-244 V16 (2,000 hp; ESU Sound Project S0501 ALCO 16-244 recording).",
"Horn & bell | CV163 selectable air horn (11=Leslie S-5T recommended 1960s ATSF; 15=Wabco E-2 as-delivered) + CV164=0 mechanical bronze bell.",
"Brakes & steam heat | Westinghouse 24-RL air brakes, dynamic braking (F4), cast-iron brake shoes (CV165=1), and Vapor-Clarkson steam generator.",
"Chassis & lighting | Kato #176-4102 five-pole flywheel drive, all-wheel pickup, directional golden-white LED headlight, and illuminated number boards."
]),
"rec": [
["Address","CV1 / CV29","54 - Short address (CV1=54, CV29=6)","Active 2-digit road number address"],
["Sound Project","ESU S0501 (ALCO 16-244)","ESU #58741 LokSound 5 Micro Direct Kato","Authentic turbocharged ALCO 16-244 sound suite"],
["Horn & Bell","CV163=11 (or 15) / CV164=0","Leslie S-5T (or Wabco E-2) & bronze bell","Matches Santa Fe PA-1 horn history"],
["Brake & Dryer","CV165=1 / CV166=0","Cast iron brake shoes & PA/FA air dryer","Matches 1948-1960s passenger PA-1 hardware"],
["Dynamic Volume","CV31=16, CV32=1, CV263=0","Balanced idle with full ALCO turbo Run 8 bark","Ideal for N-scale micro speaker clarity"],
["Directional Trim","CV66=128 / CV95=120 (optional)","SS126 = 103.0 fwd / 109.4 rev mph","Matches 100-104 mph prototype; trims reverse to match forward"],
["Master Volume","CV63","110 (range 0-192; also stepped via F8)","Prevents micro-speaker distortion at full throttle"]
],
"forms": [
{
"label": "1948-1960s Santa Fe 'The Texas Chief' Central Texas Streamliner (11-Unit Consist)",
"direction": "right",
"units": [
["#54L","ATSF ALCO PA-1 Lead","lead",62],
["#54A","ATSF ALCO PB-1","box",null],
["ATSF #3400s","Baggage-Dormitory","box",null],
["ATSF #2851","Chair Car (2800s)","box",null],
["ATSF #3000s","Chair Car (3000s)","box",null],
["ATSF #1576","Lunch-Counter Diner","box",null],
["ATSF #1498","Dining Car (1400s)","box",null],
["Pine Gorge","Pine-Series Sleeper","box",null],
["Palm Star","Palm-Series Sleeper","box",null],
["Regal Dome","Regal-Series Sleeper","dome",null],
["Vista Obs","Lounge-Obs (Drumhead)","observation",null]
],
"groups": _a(["2, Santa Fe 4,000 hp A-B ALCO PA-1/PB-1", "9, Fluted stainless-steel Texas Chief (SANTA FE letterboards & tail drumhead)"]),
"note": "Fluted stainless-steel Budd/Pullman-Standard/ACF cars with black Railroad Roman SANTA FE letterboards, named sleepers/observations, 4-digit numbered coaches/diners/baggage cars, pre-1958 PULLMAN end lettering, and blue/gold/white Texas Chief tail drumhead."
},
{
"label": "1950s Santa Fe 'The Super Chief' Transcontinental Streamliner (11-Unit Consist)",
"direction": "right",
"units": [
["#54L","ATSF ALCO PA-1 Lead","lead",62],
["#54A","ATSF ALCO PB-1","box",null],
["#54B","ATSF ALCO PA-1 Rear","rear",null],
["ATSF","Budd Baggage","box",null],
["ATSF","Railway Post Office","box",null],
["ATSF","10-6 Sleeper","box",null],
["ATSF","Pleasure Dome Lounge","dome",null],
["ATSF","Fred Harvey Diner","box",null],
["ATSF","4-4-2 Sleeper","box",null],
["ATSF","10-6 Sleeper","box",null],
["ATSF","Vista-Dome Obs","observation",null]
],
"groups": _a(["3, Santa Fe 6,000 hp A-B-A ALCO PA-1/PB-1 power", "8, Budd stainless-steel Super Chief consist"]),
"note": "Matched A-B-A Warbonnet PA-1/PB-1 passenger consist for Chicago-Los Angeles mainline running."
}
],
"design": "100-117 mph (passenger gearing)", "top": "85-90 mph streamliner", "cruise": "60-75 mph mainline / 35-50 grades",
"anchors": _a(["15, 11.6, 14.1", "32, 30.5, 28.9", "63, 60.2, 55.6", "94, 91.5, 84.0", "126, 103.0, 109.4"]),
"anchorNote": "December 1 STT snapshot: SS126 measures 103.0 mph forward / 109.4 mph reverse (closely matching Santa Fe's 100-104 mph passenger gearing; SS63 = 60.2 mph forward).",
"calibrationNote": "Measured SS126 (103.0 fwd / 109.4 rev mph) aligns with Santa Fe's 100 mph passenger gearing and provides 60.2 mph cruise at SS63; optionally set CV95 ~120 to trim reverse speed to match forward.",
"photoCaption": "Kato N #176-4102 - Atchison, Topeka & Santa Fe ALCO PA-1 #54L (ESU #58741)",
"addressText": "54 (Short address - CV1=54, CV29=6)",
"decoderNote": "Sound Project: ESU S0501 (ALCO 16-244) - ESU #58741 LokSound 5 Micro DCC Direct Kato USA.",
"saved": _p([
"F0 | Light", "F1 | Bell", "F2 | Horn", "F3 | Coupler", "F4 | Dynamic Brake",
"F5 | Warning Light", "F6 | Auxiliary Light", "F7 | Flange Squeal", "F8 | Startup", "F9 | Drive Hold",
"F10 | Independent Brake", "F11 | Radiator Fan", "F12 | Dimmer", "F13 | Air Compressor", "F14 | Hand Brake",
"F15 | Isolation Switch", "F16 | Air Dryer Shutdown", "F17 | Automatic Brake", "F18 | Sanding Valve", "F19 | Short Air Release",
"F20 | Air Dryer", "F21 | Cab Door", "F22 | Engine Room Door", "F23 | Reverser Center", "F24 | Shutters",
"F25 | Notch Up", "F26 | Notch Down", "F27 | Manual Notching", "F28 | Load Mode", "F29 | Sound Fader"
]),
"fnFactory": [
"Directional headlights", "Bell", "Horn", "Coupler clank", "Dynamic brake",
"Emergency / Mars light", "Auxiliary / ditch light", "Flange squeal", "Prime mover startup / shutdown", "Drive hold",
"Independent brake", "Radiator fan", "Headlight dimmer (Rule 17)", "Air compressor", "Hand brake",
"Isolation switch", "Air dryer on shutdown", "Automatic brake set / release", "Sanding valve", "Short air release",
"Air dryer", "Cab door", "Engine room doors", "Reverser center", "Radiator shutters",
"Manual notch up / Run 8", "Manual notch down / Coast", "Manual notching enable", "Primary load mode", "Sound fader"
],
"functionNotes": {
"F0": "Directional golden-white LED headlight and illuminated number boards.",
"F1": "Mechanical bronze bell (independent of horn).",
"F2": "Playable air horn (CV163=11 Leslie S-5T or CV163=15 Wabco E-2).",
"F4": "Dynamic brake grid blower sound for descending Cajon and Raton Pass grades.",
"F8": "Starts/shuts down the turbocharged ALCO 16-244 V16 prime mover.",
"F9": "ESU Full Throttle Drive Hold - holds road speed steady while varying turbo exhaust load.",
"F10": "Independent locomotive brake (CV179).",
"F12": "Dims headlight to Rule 17 intensity when meeting opposing trains or entering stations."
},
"choice": [
{
"cv": "CV163",
"title": "Air horn selection (Sound Project: ESU S0501 ALCO 16-244)",
"rows": [
["0", "Hancock 4700 air whistle", ""],
["1", "Leslie A-125", ""],
["2", "Leslie A-200", ""],
["3", "Leslie S-2M", ""],
["4", "Leslie S-3K", ""],
["5", "Leslie S-3L", ""],
["6", "Nathan M-3", ""],
["7", "Nathan M-5", "Alternate 1950s Santa Fe passenger chime"],
["8", "Nathan P-3-OC", ""],
["9", "Nathan P-5-OC", ""],
["10", "Nathan P-5A", ""],
["11", "Leslie S-5T  [RECOMMENDED]", "Fleet-standard 1960s Santa Fe ALCO PA-1 five-chime passenger horn"],
["12", "Nathan K-3LA", ""],
["13", "Nathan K-5LA", ""],
["14", "Wabco A-2", ""],
["15", "Wabco E-2", "Authentic as-delivered 1948 Santa Fe PA-1 single-chime horn"]
]
},
{
"cv": "CV164",
"title": "Mechanical bell selection (Sound Project: ESU S0501 ALCO 16-244)",
"rows": [
["0", "ALCO cast-bronze bell 001  [RECOMMENDED]", "Classic ALCO pneumatic swinging bronze bell"],
["1", "ALCO steel bell 002", ""],
["2", "ALCO bronze bell slow 003", ""]
]
},
{
"cv": "CV165",
"title": "Brake shoe sound selection (SoundCV11)",
"rows": [
["0", "Composition brake shoe", ""],
["1", "Cast iron brake shoe  [RECOMMENDED]", "Matches 1948-1960s passenger PA-1 cast-iron clasp brake shoes"]
]
},
{
"cv": "CV166",
"title": "Air dryer purge selection (SoundCV12)",
"rows": [
["0", "ALCO PA / FA air dryer  [RECOMMENDED]", "Matches first-generation ALCO passenger pneumatic purge cycle"],
["1", "ALCO RS-3 / RSD-5 air dryer", ""]
]
},
{
"cv": "CV263 (CV31=16, CV32=1)",
"title": "Prime mover dynamic volume mode",
"rows": [
["0", "Dynamic volume  [RECOMMENDED]", "Balanced idle with full turbocharged ALCO 16-244 Run 8 bark"],
["1", "Maximum constant volume", ""]
]
}
],
"cv": [
["1", "Short address", "54", "Active 2-digit road number address when CV29 bit 5 = 0"],
["2", "Start voltage", "2-3", "Lowest smooth crawl without lurching"],
["3 / 4", "Acceleration / Deceleration", "20 / 16", "Smooth heavy passenger streamliner momentum; pair with F4 & F10"],
["5 / 6", "Maximum / Mid speed", "255 / 128", "SS126 = 103.0 fwd / 109.4 rev mph (matches 100-104 mph prototype)"],
["7", "Firmware version", "Read only", "Read via JMRI DecoderPro or ESU LokProgrammer"],
["8", "Manufacturer ID", "151 ESU family", "ESU Electronic Solutions Ulm (write 8 only for full factory reset)"],
["17 / 18", "Extended long address", "192 / 54", "Used only if switching to long address mode (CV29 bit 5 = 1)"],
["19", "Advanced consist address", "0", "Standalone or command-station MU consist with PB-1 booster"],
["29", "Configuration", "6", "Short address 54 + 28/128 steps + Analog DC + RailCom"],
["31 / 32", "Index registers", "16 / 1", "Required before reading/writing indexed sound slot CVs 257-512"],
["53", "BEMF reference voltage", "120-130", "SS126 already hits 103.0 / 109.4 mph; no voltage boost needed"],
["54 / 55", "BEMF K / BEMF I", "Auto-tuned", "Set CV54=0 and press F1 on 4 ft of straight N-scale track to auto-tune PID"],
["63", "Master sound volume", "180 (110 rec.)", "Range 0-192 (also stepped via F8); 110 prevents N-scale micro-speaker clipping"],
["66 / 95", "Forward / Reverse trim", "128 / 120", "Trims 109.4 mph reverse down to match 103.0 mph forward"],
["124", "Extended configuration", "4", "Holds motor start until ALCO 16-244 startup sequence finishes"],
["179", "Independent brake rate", "Model dependent", "Controls F10 Independent Brake deceleration strength"]
],
"volume": [
["63", "Master Sound Volume", "180", "-", "Range 0-192 (110 recommended for N-scale micro speaker)"],
["259", "ALCO 16-244 Prime Mover", "215", "-", "Sound Slot 1 (CV31=16, CV32=1)"],
["275", "Air Horn", "220", "-", "Sound Slot 3 (CV31=16, CV32=1)"],
["283", "Mechanical Bell", "65", "-", "Sound Slot 4 (CV31=16, CV32=1)"],
["291", "Coupler clank", "55", "-", "Sound Slot 5 (CV31=16, CV32=1)"],
["299", "Dynamic brake", "75", "-", "Sound Slot 6 (CV31=16, CV32=1)"],
["307", "Air compressor", "80", "-", "Sound Slot 7 (CV31=16, CV32=1)"],
["315", "Radiator fan", "70", "-", "Sound Slot 8 (CV31=16, CV32=1)"],
["331", "Automatic brake", "30", "-", "Sound Slot 10 (CV31=16, CV32=1)"],
["339", "Independent brake", "30", "-", "Sound Slot 11 (CV31=16, CV32=1)"],
["355", "Sander valve", "25", "-", "Sound Slot 13 (CV31=16, CV32=1)"],
["363", "Hand brake", "45", "-", "Sound Slot 14 (CV31=16, CV32=1)"],
["371", "Cab door", "55", "-", "Sound Slot 15 (CV31=16, CV32=1)"],
["379", "Engine room doors", "55", "-", "Sound Slot 16 (CV31=16, CV32=1)"],
["387", "Air dryer", "75", "-", "Sound Slot 17 (CV31=16, CV32=1)"],
["403", "Traction motor", "35", "-", "Sound Slot 19 (CV31=16, CV32=1)"],
["411", "Reverser center", "30", "-", "Sound Slot 20 (CV31=16, CV32=1)"],
["419", "Isolation switch", "30", "-", "Sound Slot 21 (CV31=16, CV32=1)"],
["435", "Flange squeal", "30", "-", "Sound Slot 23 (CV31=16, CV32=1)"],
["443", "Short air release", "75", "-", "Sound Slot 24 (CV31=16, CV32=1)"],
["451 / 459", "Startup 1 / Startup 2", "90 / 60", "-", "Sound Slots 25 & 26 (CV31=16, CV32=1)"],
["467 / 483 / 507", "Notch logic / Auto brake / Shutters", "20 / 30 / 30", "-", "Sound Slots 27, 29 & 32 (CV31=16, CV32=1)"]
],
"lights": _p([
"Directional Nose Headlight | Saved F0 / F12 | Golden-white LED headlight; F12 dims to Rule 17 intensity",
"Number Boards | Factory Illuminated | Illuminated front number boards on Kato #176-4102 light board"
]),
"bench": _p([
"1. Read & Back Up CVs | Save a dated JMRI DecoderPro backup of CV1/29, CV53, CV66/95, CV63, and your active speed curve before making changes.",
"2. Verify Sound Project & Indexing | Confirm Sound Project: ESU S0501 (ALCO 16-244) on ESU #58741 (CV8=151), and set CV31=16, CV32=1 before reading or writing indexed sound slots CV259-CV507.",
"3. Directional Speed Trim | Forward SS126 (103.0 mph) already matches Santa Fe's 100-104 mph passenger gearing while reverse hits 109.4 mph; set CV95 ~120 (keeping CV66=128) to equalize reverse speed with forward.",
"4. BEMF Motor Auto-Tune | Place #54L on 4 ft of straight N-scale track, write CV54=0, exit programming mode, and press F1 to auto-calibrate motor PID response.",
"5. Horn, Volume & Lighting Check | Verify CV163=11 (Leslie S-5T) or CV163=15 (Wabco E-2), set master volume CV63 ~110 to prevent micro-speaker clipping, and confirm F0 headlight and number boards."
]),
"tuningNotes": [],
"factoryScope": "Sound Project: ESU S0501 (ALCO 16-244) - ESU #58741 LokSound 5 Micro Direct Kato reference",
"volumeScope": "ESU LokSound 5 master (CV63) and indexed sound slot volumes (CV31=16, CV32=1)"
});
if (typeof operatingExamples !== "undefined") operatingExamples['62'] = b2Profile['62'].eraRuns;
});
// === END INDEX 62: N-SCALE KATO ATSF ALCO PA-1 #54L ===