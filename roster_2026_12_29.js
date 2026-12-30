// December 29, 2026 - one RhB Crocodile trainset, appended after the Dec 26 additions.
(function () {
  "use strict";
  if (data.some(d => d.scale === "N" && d.mfg === "Kato" && d.catalog === "10-1987")) return;
  const k = data.length;
  const mediaKey = "n-dc-kato-10-1987-415";
  const d = {
    section:"N", scale:"N", kind:"Trainset", road:"RhB", number:"415",
    model:"Ge 6/6-I Rhaetian Crocodile",
    mfg:"Kato", catalog:"10-1987", power:"DC", qty:1,
    desc:"Brown electric locomotive and four green cars, early 1980s RhB passenger service.",
    length:"", lighting:"Directional locomotive headlights", interior:"Kato 11-212 LED interior lighting installed",
    comments:"Five-vehicle set: locomotive #415, baggage D4220, first-class A1235, second-class B2355 and B2362.",
    mediaKey, modelMotor:"present", rollingStock:false, dccEquipment:false,
    searchAliases:"Rhaetian Railway Rhätische Bahn Rhaetische Bahn RhB Krokodil Crocodile Ge6/6 Ge 6/6 I Switzerland Swiss Alpine Express EW I"
  };
  const refs = [
    ["Kato Japan - exact 10-1987 set, equipment and minimum radius","https://www.katomodels.com/product/n/rhb_ge66_i_ew1green"],
    ["Kato Europe - model specifications and manufacturer photographs","https://www.kato-eu.com/aitemu/ge-66-i-rhaetian-crocodile-with-green-passenger-cars-5-car-set"],
    ["Bahnorama - exact five vehicle numbers in 10-1987","https://shop.bahnorama.ch/en/105393/kato-n-rhb-zugpackung-ge-6-6-415-krokodil-ew-i-gruen-5-tlg"],
    ["RhB - historic Crocodile fleet and service history","https://www.rhb.ch/de/aktuelles/blog/fakten-krokodil/"],
    ["Historic RhB - assessment of locomotive #415, 2013 (p. 26)","https://www.historic-rhb.ch/rollmaterial.html?file=files%2FPDF%2FUeber_uns%2FRollmaterial%2FGR-RhB-DP-Fahrzeuge-Dr.-Hans-Peter-B-rtschi-Winterthur.pdf#page=26"],
    ["Deutsches Museum - sister locomotive #411, class design speed and mountain duty","https://www.deutsches-museum.de/verkehrszentrum/ausstellungen/reisen/highlights-reisen"],
    ["RhB historic-train brochure - authorized locomotive speed for #414 and #415 (p. 2)","https://reiseziele.ch/wp-content/uploads/2018/05/20180508_Flyer-historische-Fahrten-Unterschnitt.pdf#page=2"],
    ["Schmale Rote - locomotive #415 specifications and photograph","https://www.schmalerote.ch/fahrzeuge/ge-6-6-i-415/"],
    ["Ge 6/6-I class data - dimensions, electrical supply and hourly rating","https://de.wikipedia.org/wiki/RhB_Ge_6/6_I"]
  ];
  const source = n => refs[n-1][1];
  const owned = [
    ["Scale","N (1:150, Kato Swiss narrow-gauge series on 9 mm N-gauge track). [1,2]"],
    ["Manufacturer / catalog","Kato 10-1987"],
    ["Power / control","DC; one powered locomotive, four unpowered cars. Kato lists this set as not DCC-friendly. [1]"],
    ["Collection / set","I have one complete five-vehicle set."],
    ["Locomotive","Ge 6/6-I #415, brown with yellow handrails. [1,2,3]"],
    ["Baggage car","D4220, green, pre-rebuild appearance. [1,3]"],
    ["First-class coach","A1235, green EW I with yellow first-class stripe. [1,2,3]"],
    ["Second-class coaches","B2355 and B2362, green EW I. [1,2,3]"],
    ["Model motor","Coreless motor; mechanical side rods and pivoting end sections. [1,2]"],
    ["Locomotive lighting","Three forward-facing warm-white headlights; the light between the cab windows is not illuminated. [1]"],
    ["Interior lighting","My passenger cars have Kato 11-212 LED interior light kits installed."],
    ["Couplers","Glacier Express-style short couplers; alternate Arnold couplers supplied for locomotive and baggage car. [1]"],
    ["Minimum curve radius","R150 mm (5.91 in), manufacturer specification. [1,2]"],
    ["Model year represented","Early 1980s: brown locomotive with green pre-modernization EW I passenger cars. [1,2]"]
  ];
  const speeds = [
    ["Original design speed","45 km/h (28 mph); class maximum raised to 55 km/h in 1937. [6]"],
    ["Rated / later design top speed","55 km/h (34 mph) for the mature class. [6]"],
    ["RR-authorized maximum","55 km/h (34 mph), listed for historic RhB Ge 6/6-I #414 and #415; lower route and curve limits apply. [7]"],
    ["Mountain-duty reference","The class design requirement was to haul 200 t up a 35‰ grade at 30 km/h (19 mph), not a universal line speed or measured performance of #415. [6,9]"],
    ["Model top speed target","34 scale mph (about 4.0 in/s at 1:150) model operating target on suitable track."],
    ["Model cruising speed target","22–28 scale mph (about 2.6–3.3 in/s at 1:150) on open track; slow further for mountain grades, tight curves and stations."],
    ["Grade / yard operation","15–20 scale mph uphill where appropriate; 5–10 scale mph for coupling, yard moves and terminal approaches."],
    ["Measurement scope","Model operating targets for my DC trainset."]
  ];
  const eraRuns = [
    {
      role:"1920s–1950s - Alpine electrification and heavy trains",
      identity:"Ge 6/6-I locomotives entered RhB service in 1921; #415 joined in 1929, the last of the 15 class members.",
      cars:"Period passenger, baggage and mixed freight vehicles, according to assignment. My green EW I set represents a later era.",
      prototype:"Class maximum 45 km/h originally, 55 km/h from 1937; lower speeds on demanding grades.",
      model:"For early-era operation, I would use period-appropriate coaches or mixed stock rather than my later EW I cars.",
      evidence:[source(4),source(5),source(6)]
    },
    {
      role:"Early 1980s - Green RhB passenger trains",
      identity:"The period represented by Kato 10-1987; older Crocodiles remained useful in passenger and other assignments.",
      cars:"#415 + D4220 + A1235 + B2355 + B2362: the exact five vehicles in my set; one useful representative formation.",
      prototype:"55 km/h (34 mph) locomotive maximum; run more slowly on grades, through stations and around tight curves.",
      model:"My five-vehicle set is ideal for the Alpine Express layout. A cruising target of 22–28 scale mph lets the rod drive take center stage.",
      evidence:[source(1),source(2),source(3),source(6)]
    },
    {
      role:"Preservation era - Historic excursion duties",
      identity:"RhB retained #414 and #415 as historic locomotives after the class's regular-service years.",
      cars:"Heritage passenger and baggage vehicles appropriate to an excursion; my Kato green cars represent a heritage excursion-style formation.",
      prototype:"The RhB historic-train brochure lists 55 km/h as the maximum for both preserved Crocodiles.",
      model:"Operate as a leisurely heritage special at 18–25 scale mph, with generous station dwell time.",
      evidence:[source(4),source(5),source(7),source(8)]
    }
  ];
  const formation = {
    label:"Kato 10-1987 - five-vehicle RhB passenger train",
    direction:"left",
    units:[["#415","Ge 6/6-I","lead",k],["D4220","Baggage","box",null],["A1235","EW I · 1st class","box",null],["B2355","EW I · 2nd class","box",null],["B2362","EW I · 2nd class","box",null]],
    groups:[[1,"Powered locomotive"],[1,"Baggage"],[3,"Passenger coaches"]],
    note:"My five-vehicle set in a representative early-1980s RhB passenger formation. [1,2,3]"
  };
  b2Profile[k] = {
    auditedBatch02:true, trainsetComponent:true, decType:"dc",
    title:"RhB Ge 6/6-I #415 - Rhaetian Crocodile",
    intro:[
      "The Rhaetian Railway introduced its Ge 6/6-I electric locomotives in 1921 as the mountainous Swiss metre-gauge system converted to electric traction. Fifteen were built from 1921 through 1929. Their short articulated end sections, long central body and outside rod drives earned them the Crocodile nickname. [4,5]",
      "Number 415 was built in 1929 by Swiss Locomotive and Machine Works (SLM) with Brown, Boveri & Cie. electrical equipment. Each of its two three-axle running-gear sections used one traction motor and a mechanical rod drive to transmit power to the wheels. This arrangement suited the tight curves and steep grades of the Alpine network. [5,6]",
      "As more modern electric locomotives arrived, the Crocodiles gradually gave up their heaviest work. Kato recreates the classic 1980s brown locomotive with green baggage and standard passenger cars. Locomotives #414 and #415 were retained for heritage purposes. [1,4,5,7]"
    ],
    specs:{
      "Identity & construction":[["Railroad","Rhätische Bahn (RhB), Switzerland"],["Class / road number","Ge 6/6-I #415"],["Builder / year","SLM and Brown, Boveri & Cie.; 1929. [5,8]"],["Class production","15 locomotives, #401–415, 1921–1929. [4]"],["Prototype track gauge","1,000 mm (metre gauge). [5,6]"]],
      "Electrical & mechanical":[["Overhead supply","11 kV, 16.7 Hz single-phase AC. [9]"],["Wheel arrangement","C′C′: two three-axle driven groups, six powered axles. [5]"],["Traction motors","Two, one per drive group. [5]"],["Transmission","Winterthur-type inclined rod drive with external connecting rods. [5]"],["Power rating","840 kW (about 1,126 hp), published class hourly rating. [8,9]"],["Brakes","Vacuum train brake, electric resistance brake, air shunting brake from 1955, handbrake. [5]"]],
      "Dimensions & performance":[["Overall length","13.3 m (43.6 ft) over buffers. [9]"],["Service weight","Approximately 66 metric tonnes (73 US short tons), class reference. [6,9]"],["Later maximum speed","55 km/h (34 mph). [6,7]"]],
      "Service & preservation":[["Original duties","Heavy passenger and freight trains, especially on the Albula mountain route. [4,6]"],["Preserved examples","#414 and #415. [4,5,7]"],["Model-era appearance","Brown Ge 6/6-I with green EW I coaches and baggage car, early 1980s. [1,2]"]]
    },
    owned, refs, speeds,
    design:"55 km/h · 34 mph", authorized:"55 km/h · 34 mph", top:"34 mph", cruise:"22–28 mph",
    anchors:[], saved:[], fnFactory:[], functionNotes:{}, rec:[], tuningNotes:[],
    forms:[formation], eraRuns,
    photoCaption:"Kato 10-1987: brown Crocodile #415 with the four green cars (manufacturer photograph).",
    avatarCaption:"Locomotive #415 — side-profile avatar (Kato)",
    service:[
      ["Electrification-era main-line work","Operated heavy passenger and goods services over Alpine mountain routes. [4,6]"],
      ["Albula Line","Steep grades, curves and tunnels between the Landquart/Chur area and the Engadin favored the compact rod-drive electric locomotives. [4,6]"],
      ["Later passenger service","Brown locomotives worked with green EW I coaches and baggage cars into the period modeled by this set. [1]"],
      ["Historic operation","Number 415 and sister #414 were retained as historical locomotives. [5,7,8]"]
    ],
    ops:[
      ["Normal formation","Lead with #415, then baggage D4220 and the three green EW I passenger coaches; all are included in 10-1987."],
      ["Direction changes","The double-ended prototype can work in either direction. At a terminus, run the locomotive around its train when the track arrangement allows; do not treat the rear coach as a cab car."],
      ["Mountain driving","Make gentle starts, keep the speed moderate on the grade, and reduce before downhill curves, turnouts and station approaches."],
      ["Curvature","Published minimum R150 mm (5.91 in); broader curves improve appearance and smoothness. [1,2]"],
      ["Coupling and clearance","Check free movement of the articulated locomotive ends, side rods and short couplers; do not force connections on curves."],
      ["My layout operation","My DC trainset is suited to the Alpine Express layout; one powered locomotive, no decoder setup or STT data."]
    ],
    equipment:[
      ["Prototype traction","Overhead AC power, two pantographs and twin traction motors feeding the rod drives. [5,6]"],
      ["Mechanical arrangement","Rotating end sections and visible side rods; the rods move with the driving wheels. [1,5]"],
      ["Prototype braking","Use gradual acceleration and allow realistic braking distance on descents; locomotive electric resistance and train vacuum brakes are prototype features, not DC model functions. [5]"],
      ["Model motor","Coreless motor for smooth DC operation. [1]"],
      ["Model lights","Directional warm-white three-lamp leading headlight arrangement; nonlit central cab-window lamp. [1]"],
      ["Model interior details","Green EW I first- and second-class coach windows and compartment layouts; baggage car has its distinct doors and windows. [1,2]"],
      ["Model interior lighting","Kato 11-212 LED interior light kits are installed in my passenger cars."],
      ["Model pantographs","Two large pantographs reproduced; use in accordance with the model's clearance requirements. [1,2]"]
    ]
  };
  window.collectionMedia[mediaKey] = {
    photo:"images/kato_10-1987_crocodile_photo.jpg",
    avatar:"images/kato_10-1987_crocodile_avatar.jpg",
    source:source(2)
  };
  trainDetailData[k] = {
    prototype:"RhB metre-gauge electric locomotive with four passenger-service cars",
    model:owned, anchors:[], source:refs.map(row=>row[1])
  };
  operatingExamples[k] = eraRuns;
  fullRosterAdded.delete(k);
  data.push(d);
  filters();
})();
