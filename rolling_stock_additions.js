// Rolling Stock Additions
// Filename convention: <scale>_<mfg>_<itemno>_<road-num>_<kind>.jpg
window.addRollingStock = function(car, photoUrl) {
  if (typeof window.data === "undefined") return;
  const key = "rs-custom-" + (window.data.length + 1);
  if (photoUrl && window.collectionMedia) window.collectionMedia[key] = { photo: photoUrl };
  window.data.push(Object.assign({
    section: "Rolling stock", scale: "N", kind: "Boxcar", road: "", number: "",
    model: "", mfg: "", catalog: "", desc: "", power: "", length: "",
    lighting: "", interior: "", qty: 1, mediaKey: photoUrl ? key : "",
    rollingStock: true, dccEquipment: false, modelMotor: "unknown"
  }, car));
  if (typeof render === "function") render();
};

// 1. Minitrix Baby Ruth Old-Time Reefer
addRollingStock({
  scale: "N", kind: "Reefer", road: "CCX", number: "308",
  model: "Curtiss Baby Ruth Candy 36' Old-Time Wood Billboard Reefer",
  mfg: "Minitrix", catalog: "51 3185 00",
  desc: "Yellow/orange sides, boxcar red ends & roof, truss rods, Rapido couplers",
  length: "36'", qty: 1,
  comments: "N Scale Minitrix 51 3185 00 Old Time Wood Reefer — Curtiss Baby Ruth Candy #308 (CCX), 1920s-1930s billboard era."
}, "images/n_minitrix_51-3185-00_ccx-308_reefer.jpg");

// 2. Con-Cor Box Car #32284 (Yellow/Red/Blue N-21)
addRollingStock({
  scale: "N", kind: "Boxcar", road: "Borden / Cracker Jack", number: "32284",
  model: "50' Single-Door Boxcar — Borden / Cracker Jack",
  mfg: "Con-Cor", catalog: "32284 (N-21)",
  desc: "Yellow/red/blue Borden Cracker Jack billboard scheme, Rapido couplers",
  length: "50'", qty: 1,
  comments: "N Scale Con-Cor #32284 (N-21) Box Car — Borden / Cracker Jack #32284, listed as 53' over couplers (50' carbody), Rapido couplers."
}, "images/n_concor_32284_borden-32284_boxcar.jpg");

// 3. Con-Cor Borden's / Cracker Jack 50' Grain Boxcar (Car 1 of 2)
addRollingStock({
  scale: "N", kind: "Boxcar", road: "NADX", number: "32284",
  model: "Borden's Farm Products / Cracker Jack 50' Grain Loading Boxcar",
  mfg: "Con-Cor", catalog: "Con-Cor 1681F",
  desc: "Orange & white sides, red & blue lettering, die-cast underframe, Rapido couplers",
  length: "50'", qty: 1,
  comments: "N Scale Con-Cor 1681F (0001-1681F) 50' Grain Loading Boxcar — Borden's / Cracker Jack #32284 (NADX), late 1970s release (Box N-21)."
}, "images/n_concor_1681F_nadx-32284_boxcar.jpg");

// 4. Third Rail Graphics / Con-Cor Mars Milky Way Reefer
addRollingStock({
  scale: "N", kind: "Reefer", road: "MWEX", number: "",
  model: "Mars Milky Way 40' Wood Billboard Reefer",
  mfg: "Third Rail Graphics", catalog: "Third Rail Graphics 173",
  desc: "Black body, silver/white MARS Milky Way lettering with 'When You Crave Good Candy' slogan, Rapido couplers",
  length: "40'", qty: 1,
  comments: "N Scale Con-Cor custom decorated by Third Rail Graphics (#173) — Mars Milky Way 40' Wood Reefer (black variant, unnumbered)."
}, "images/n_trg_173_mwex-unnum_reefer.jpg");

// 5. Micro-Trains Nestle Baby Ruth #1 Ice Reefer
addRollingStock({
  scale: "N", kind: "Reefer", road: "NADX", number: "4093",
  model: "Nestle Baby Ruth #1 40' Double-Sheathed Wood Ice Reefer",
  mfg: "Micro Trains Line", catalog: "Micro Trains 049 00 710",
  desc: "Yellow sides, boxcar red ends & roof, red & brown Baby Ruth lettering, Magne-Matic knuckle couplers",
  length: "40'", qty: 1,
  comments: "N Scale Micro-Trains 049 00 710 (4900710) — Nestle Series #1 Baby Ruth 40' Wood Ice Reefer #4093 (NADX)."
}, "images/n_mtl_049-00-710_nadx-4093_reefer.jpg");

// 6. Bachmann Baby Ruth Old-Time Wood Reefer
addRollingStock({
  scale: "N", kind: "Reefer", road: "NADX", number: "6268",
  model: "Curtiss Baby Ruth 36' Old-Time Wood Reefer",
  mfg: "Bachmann", catalog: "Bachmann 531018A1",
  desc: "Silver/gray sides, black ends & roof, red Baby Ruth billboard lettering, Rapido couplers",
  length: "36'", qty: 1,
  comments: "N Scale Bachmann 531018A1 Old-Time Wood Reefer — Baby Ruth #6268 (NADX), truss rods (Lot CB16)."
}, "images/n_bachmann_531018A1_nadx-6268_reefer.jpg");


// 7. Bachmann Baby Ruth Old-Time Wood Reefer
addRollingStock({
  scale: "N", kind: "Reefer", road: "NADX", number: "6268",
  model: "Curtiss Baby Ruth 36' Old-Time Wood Reefer",
  mfg: "Bachmann", catalog: "Bachmann 531018A1",
  desc: "Silver/gray sides, black ends & roof, red Baby Ruth billboard lettering, Rapido couplers",
  length: "36'", qty: 1,
  comments: "N Scale Bachmann 531018A1 Old-Time Wood Reefer — Baby Ruth #6268 (NADX), truss rods (Lot CB16)."
}, "images/n_bachmann_531018A1_nadx-6268_reefer.jpg");

// 8. Micro-Trains Nestle Baby Ruth #3 Wood-Sheathed Ice Reefer
addRollingStock({
  scale: "N", kind: "Reefer", road: "NADX", number: "4530",
  model: "Nestle Baby Ruth #3 Wood-Sheathed Ice Reefer",
  mfg: "Micro Trains Line", catalog: "Micro Trains 05800220",
  desc: "",
  length: "36'", qty: 1,
  comments: "N Scale Micro-Trains MTL 05800220 NADX Nestle Baby Ruth #3 Wood Reefer 4530 RTR"
}, "images/n_micro_trains_05800220_nadx-4530_reefer.jpg");

// 9. Micro-Trains Nestle Baby Ruth #8 Wood-Sheathed Ice Reefer
addRollingStock({
  scale: "N", kind: "Reefer", road: "NADX", number: "6266",
  model: "Nestle Baby Ruth #8 Wood-Sheathed Ice Reefer",
  mfg: "Micro Trains Line", catalog: "Micro Trains 04900730",
  desc: "",
  length: "40'", qty: 1,
  comments: "N Scale Micro-Trains MTL 04900730 NADX Nestle Baby Ruth #8 40' Wood Reefer #6266"
}, "images/n_micro_trains_04900730_nadx-6266_reefer.jpg");

// 1. Roundhouse Mars / Snickers 36' Old-Timer Billboard Reefer - added 2026-12-29
addRollingStock({
  scale: "N", kind: "Reefer", road: "MWEX", number: "1023",
  model: "Mars Snickers 36' Old-Timer Wood Billboard Reefer",
  mfg: "Roundhouse", catalog: "Roundhouse 8701",
  desc: "Silver/gray wood-sheathed sides, brown ends & roof, MARS SNICKERS lettering with 'When You Crave Good Candy' slogan, Rapido couplers",
  length: "36'", qty: 1,
  comments: "N Scale MDC / Roundhouse #8701 — 36' Old-Timer Wood Billboard Reefer, Mars / Snickers #1023 (MWEX), archbar trucks, truss rods."
}, "images/n_roundhouse_8701_mwex-1023_reefer.jpg");

// 2. Roundhouse Southern Pacific / Railbox 50' Boxcar - added 2026-12-29
addRollingStock({
  scale: "N", kind: "Boxcar", road: "SP", number: "16719",
  model: "Southern Pacific (Railbox) 50' Exterior-Post Boxcar",
  mfg: "Roundhouse", catalog: "Roundhouse 8924",
  desc: "Yellow body, black sliding door, black Railbox logo & 'The nationwide boxcar pool' lettering, roller bearing trucks, Rapido couplers",
  length: "50'", qty: 1,
  comments: "N Scale MDC / Roundhouse #8924 — 50' FMC Exterior-Post Boxcar, Southern Pacific Railbox patch #16719 (SP)."
}, "images/n_roundhouse_8924_sp-16719_boxcar.jpg");

// 3. Roundhouse CSXT / Railgon 50' Gondola (#360105) - added 2026-12-29
addRollingStock({
  scale: "N", kind: "Gondola", road: "CSXT", number: "360105",
  model: "CSX Transportation (Railgon) 50' Mill Gondola",
  mfg: "Roundhouse", catalog: "Roundhouse 8850",
  desc: "Black body, yellow ends & sill stripe, yellow Railgon logo & 'Nationwide gondola pool' lettering, roller bearing trucks, Rapido couplers",
  length: "50'", qty: 1,
  comments: "N Scale MDC / Roundhouse #8850 — 50' Mill Gondola, CSXT Railgon patch #360105 (CSXT)."
}, "images/n_roundhouse_8850_csxt-360105_gondola.jpg");

// 4. Roundhouse CSXT / Railgon 50' Gondola (#310118) - added 2026-12-29
addRollingStock({
  scale: "N", kind: "Gondola", road: "CSXT", number: "310118",
  model: "CSX Transportation (Railgon) 50' Mill Gondola",
  mfg: "Roundhouse", catalog: "Roundhouse 8850",
  desc: "Black body, yellow ends & sill stripe, yellow Railgon logo & 'Nationwide gondola pool' lettering, roller bearing trucks, Rapido couplers",
  length: "50'", qty: 1,
  comments: "N Scale MDC / Roundhouse #8850 — 50' Mill Gondola, CSXT Railgon patch #310118 (CSXT)."
}, "images/n_roundhouse_8850_csxt-310118_gondola.jpg");

// 5. Roundhouse Burlington Northern / Railgon 50' Gondola - added 2026-12-29
addRollingStock({
  scale: "N", kind: "Gondola", road: "BN", number: "350419",
  model: "Burlington Northern (Railgon) 50' Mill Gondola",
  mfg: "Roundhouse", catalog: "Roundhouse 8852",
  desc: "Black body, yellow ends & sill stripe, yellow Railgon logo & 'Nationwide gondola pool' lettering, roller bearing trucks, Rapido couplers",
  length: "50'", qty: 1,
  comments: "N Scale MDC / Roundhouse #8852 — 50' Mill Gondola, Burlington Northern Railgon patch #350419 (BN)."
}, "images/n_roundhouse_8852_bn-350419_gondola.jpg");

// Roundhouse Atchison, Topeka & Santa Fe 50' Boxcar (#15700) - added 2027-01-01
addRollingStock({
  scale: "N", kind: "Boxcar", road: "ATSF", number: "15700",
  model: "Atchison, Topeka & Santa Fe 50' PS-1 Rib-Side Boxcar",
  mfg: "Roundhouse", catalog: "Roundhouse 8126",
  desc: "Boxcar red body, black roof, white Santa Fe circle-cross herald & yellow/white 'Super Shock Control - A smoother ride' lettering, roller bearing trucks, Micro-Trains couplers",
  length: "50'", qty: 1,
  comments: "N Scale MDC / Roundhouse #8126 — 50' PS-1 Rib-Side Single-Door Boxcar, Atchison, Topeka & Santa Fe #15700 (ATSF), upgraded with Micro-Trains trucks/couplers (came in mismatched #8844 jewel case)."
}, "images/n_roundhouse_8126_atsf-15700_boxcar.jpg");

// === AUTO-LINK MISSING ROLLING STOCK IMAGES ===
(function attachMissingImages() {
  const rosterList = typeof data !== "undefined" ? data : window.data; if (!Array.isArray(rosterList)) return;
  window.collectionMedia = window.collectionMedia || {};

  // [roadMatch, numberMatch, modelOrSkuMatch, filename]
  const imageMap = [
    // --- AMTRAK (Kato) ---
    ["Amtrak", "1234", "", "n_kato_106-3531_amtk-1234_baggage.jpg"],
    ["Amtrak", "9350", "", "n_kato_106-081_amtk-9350_dome.jpg"],
    ["Amtrak", "25079", "", "n_kato_106-6286_amtk-25079_coach.jpg"],
    ["Amtrak", "28004", "", "n_kato_106-6286_amtk-28004_cafe.jpg"],
    ["Amtrak", "31005", "", "n_kato_106-3530_amtk-31005_coach-baggage.jpg"],
    ["Amtrak", "31021", "", "n_kato_10-1788_amtk-31021_coach-baggage.jpg"],
    ["Amtrak", "32002", "", "n_kato_106-3531_amtk-32002_sleeper.jpg"],
    ["Amtrak", "32026", "", "n_kato_10-1789_amtk-32026_sleeper.jpg"],
    ["Amtrak", "32052", "", "n_kato_10-1788_amtk-32052_sleeper.jpg"],
    ["Amtrak", "32064", "", "n_kato_106-3530_amtk-32064_sleeper.jpg"],
    ["Amtrak", "33023", "", "n_kato_10-1789_amtk-33023_lounge.jpg"],
    ["Amtrak", "33024", "", "n_kato_106-3531_amtk-33024_lounge.jpg"],
    ["Amtrak", "34055", "", "n_kato_10-1788_amtk-34055_coach.jpg"],
    ["Amtrak", "34058", "", "n_kato_10-1789_amtk-34058_coach.jpg"],
    ["Amtrak", "34071", "", "n_kato_106-3530_amtk-34071_coach.jpg"],
    ["Amtrak", "34100", "", "n_kato_106-3531_amtk-34100_coach.jpg"],
    ["Amtrak", "38010", "", "n_kato_106-3531_amtk-38010_diner.jpg"],
    ["Amtrak", "38016", "", "n_kato_10-1789_amtk-38016_diner.jpg"],
    ["Amtrak", "39029", "", "n_kato_10-1789_amtk-39029_trans-sleeper.jpg"],
    ["Amtrak", "39930", "", "n_kato_106-3531_amtk-39930_stepdown.jpg"],
    ["Amtrak", "61017", "", "n_kato_10-1789_amtk-61017_viewliner-bag.jpg"],

    // --- SANTA FE (ATSF) ---
    ["Santa Fe", "", "14755", "n_bachmann_14755_atsf_coach.jpg"],
    ["Santa Fe", "", "Cupola Caboose", "n_kato_106-6271_atsf_caboose.jpg"],
    ["Santa Fe", "", "Silver Saddle", "n_kato_106-056_atsf_silver-saddle.jpg"],
    ["Santa Fe", "", "Regal Court", "n_kato_805340_atsf_regal-court.jpg"],
    ["Santa Fe", "501", "1603", "n_kato_106-1603_atsf-501_dome.jpg"],
    ["Santa Fe", "3077", "1603", "n_kato_106-1603_atsf-3077_coach.jpg"],
    ["Santa Fe", "3499", "1603", "n_kato_106-1603_atsf-3499_baggage.jpg"],
    ["Santa Fe", "", "Pine Arroyo", "n_kato_106-1603_atsf_pine-arroyo.jpg"],
    ["Santa Fe", "2063", "561001A", "n_rapido_561001a_atsf-2063_reefer.jpg"],
    ["Santa Fe", "2095", "561003A", "n_rapido_561003a_atsf-2095_reefer.jpg"],
    ["Santa Fe", "2106", "561003A", "n_rapido_561003a_atsf-2106_reefer.jpg"],
    ["Santa Fe", "2103", "561005A", "n_rapido_561005a_atsf-2103_reefer.jpg"],
    ["Santa Fe", "179508", "7433", "n_bli_7433_atsf-179508_hopper.jpg"],
    ["Santa Fe", "179637", "7433", "n_bli_7433_atsf-179637_hopper.jpg"],
    ["Santa Fe", "179720", "7433", "n_bli_7433_atsf-179720_hopper.jpg"],
    ["Santa Fe", "179918", "7433", "n_bli_7433_atsf-179918_hopper.jpg"],
    ["Santa Fe", "301727", "50005730", "n_atlas_50005730_atsf-301727_hopper.jpg"],
    ["Santa Fe", "", "84010", "n_modelpower_84010_atsf_flatcar.jpg"],

    // --- FREIGHT & CANDY / HERITAGE ---
    ["Brach", "47526", "50005809", "n_atlas_50005809_brachs-47526_hopper.jpg"],
    ["Burlington Northern", "437359", "23449", "n_athearn_23449_bn-437359_hopper.jpg"],
    ["Burlington Northern", "450066", "50005732", "n_atlas_50005732_bn-450066_hopper.jpg"],
    ["Burlington Northern", "450069", "50005733", "n_atlas_50005733_bn-450069_hopper.jpg"],
    ["Chessie", "602916", "24430", "n_trainworx_24430-04_bo-602916_hopper.jpg"],
    ["CHTT", "100377", "33549", "n_scaletrains_sxt33549_chtt-100377_coil.jpg"],
    ["CSX", "259310", "81010", "n_tangent_81010-19_csx-259310_hopper.jpg"],
    ["Duluth", "5026", "50006117", "n_atlas_50006117_dmir-5026_hopper.jpg"],
    ["GTW", "146021", "46120", "n_microtrains_46120_gtw-146021_gondola.jpg"],
    ["GW", "656208", "537005A", "n_rapido_537005a_gw-656208_boxcar.jpg"],
    ["KCPL", "45312", "6381", "n_atlas_50006381_kclx-45312_gondola.jpg"],
    ["Milwaukee", "123456", "", "n_bachmann_milw-123456_hopper.jpg"],
    ["Pennsylvania", "4111", "", "n_modelpower_4111_prr-4111_flatcar.jpg"],
    ["Pennsylvania", "4112", "", "n_modelpower_4112_prr-4112_flatcar.jpg"],
    ["Pennsylvania", "135387", "6577", "n_bli_6577_prr-135387_stock.jpg"],
    ["Pure Carbonic", "218", "19855", "n_bachmann_19855_pccx-218_reefer.jpg"],
    ["SP ACF", "", "106-6271", "n_kato_106-6271_sp_hopper.jpg"],
    ["UNPX", "123400", "560007A", "n_rapido_560007a_unpx-123400_hopper.jpg"],
    ["Western Pacific", "56057", "Track Cleaning", "n_bachmann_wp-56057_boxcar.jpg"],

    // --- CALIFORNIA ZEPHYR (HO BLI & N Kato) ---
    ["Chicago, Burlington", "193", "1504", "ho_bli_1504_cbq-193_silver-cafe.jpg"],
    ["Chicago, Burlington", "250", "505", "ho_bli_505_cbq-250_silver-club.jpg"],
    ["Chicago, Burlington", "423", "507", "ho_bli_507_cbq-423_silver-point.jpg"],
    ["Chicago, Burlington", "4716", "502", "ho_bli_502_cbq-4716_silver-bridle.jpg"],
    ["Chicago, Burlington", "4719", "504", "ho_bli_504_cbq-4719_silver-ranch.jpg"],
    ["Chicago, Burlington", "", "Silver Spirit", "n_kato_106-1503_cbq_silver-spirit.jpg"],
    ["Chicago, Burlington", "", "Silver Spoon", "n_kato_106-1503_cbq_silver-spoon.jpg"],
    ["Chicago, Burlington", "", "Silver Sheen", "n_kato_106-1503_cbq_silver-sheen.jpg"],
    ["Chicago, Burlington", "", "Silver Siesta", "n_kato_106-1503_cbq_silver-siesta.jpg"],
    ["D&RGW", "1105", "514", "ho_bli_514_drgw-1105_silver-bronco.jpg"],
    ["D&RGW", "1511", "", "n_bachmann_drgw-1511_caboose.jpg"],
    ["Western Pacific", "802", "1492", "ho_bli_1492_wp-802_silver-stag.jpg"],
    ["Western Pacific", "881", "534", "ho_bli_534_wp-881_silver-crescent.jpg"],

    // --- NO ROAD NAME / NOVELTY / KATO 10-033 ---
    ["No Road Name", "", "14554", "n_bachmann_14554_unlettered_observation.jpg"],
    ["No Road Name", "2011", "21280", "n_microtrains_21280_hersheys-2011_boxcar.jpg"],
    ["No Road Name", "4011", "100120", "n_microtrains_100120_hersheys-4011_caboose.jpg"],
    ["No Road Name", "6011", "92150", "n_microtrains_92150_hersheys-6011_hopper.jpg"],
    ["No Road Name", "7602", "21300", "n_microtrains_21300_texas-7602_boxcar.jpg"],
    ["No Road Name", "9002", "21310", "n_microtrains_21310_hersheys-9002_boxcar.jpg"],
    ["No Road Name", "5044", "10-033", "n_kato_10-033_jnr-5044_boxcar.jpg"],
    ["No Road Name", "7322", "10-033", "n_kato_10-033_jnr-7322_flatcar.jpg"],
    ["No Road Name", "12012", "10-033", "n_kato_10-033_jnr-12012_reefer.jpg"],
    ["No Road Name", "12580", "10-033", "n_kato_10-033_jnr-12580_hopper.jpg"],
    ["No Road Name", "13785", "10-033", "n_kato_10-033_jnr-13785_caboose.jpg"],
    ["No Road Name", "45270", "10-033", "n_kato_10-033_jnr-45270_gondola.jpg"],
    ["No Road Name", "52314", "8464", "n_bli_8464_sheep-52314_stock.jpg"],
    ["Unlettered", "", "6588", "n_bli_6588_cattle_stock.jpg"],

    // --- RINGLING BROS (RBBX Micro-Trains) ---
    ["RBBX", "", "04700410", "n_microtrains_04700410_rbbx_car10.jpg"],
    ["RBBX", "", "04700403", "n_microtrains_04700403_rbbx_billboard.jpg"],
    ["RBBX", "", "47000069", "n_microtrains_47000069_rbbx_wagon-cage.jpg"],
    ["RBBX", "", "04700408", "n_microtrains_04700408_rbbx_car8.jpg"],
    ["RBBX", "", "04700404", "n_microtrains_04700404_rbbx_reefer.jpg"],
    ["RBBX", "", "04500371", "n_microtrains_04500371_rbbx-20156_flatcar.jpg"],
    ["RBBX", "", "04700405", "n_microtrains_04700405_rbbx_bear-boxcar.jpg"],
    ["RBBX", "", "04700406", "n_microtrains_04700406_rbbx_car6.jpg"],
    ["RBBX", "", "04700411", "n_microtrains_04700411_rbbx_car11.jpg"],
        ["RBBX", "", "Car #2", "n_microtrains_04700402_rbbx_car2.jpg"],
    ["RBBX", "", "Car #9", "n_microtrains_04700402_rbbx_car9.jpg"],
    ["RBBX", "", "47000119", "n_microtrains_47000119_rbbx_wagon-2pk.jpg"],
    ["RBBX", "", "04500391", "n_microtrains_04500391_rbx-30_flatcar.jpg"],
    ["RBBX", "", "47000129", "n_microtrains_47000129_rbbx_vintage-wagon.jpg"],

    // --- UNION PACIFIC ---
    ["Union Pacific", "", "N10002", "n_valuetrains_n10002_up_mopac.jpg"],
    ["Union Pacific", "", "N10071", "n_valuetrains_n10071_up_4014.jpg"],
    ["Union Pacific", "", "N10004", "n_valuetrains_n10004_up_flag.jpg"],
    ["Union Pacific", "", "N10003", "n_valuetrains_n10003_up_mkt.jpg"],
    ["Union Pacific", "", "N10009", "n_valuetrains_n10009_up_drgw.jpg"],
    ["Union Pacific", "", "N10007", "n_valuetrains_n10007_up_sp.jpg"],
    ["Union Pacific", "809", "106-085", "n_kato_106-085_up-809_water-tender.jpg"],
    ["Union Pacific", "814", "106-085", "n_kato_106-085_up-814_water-tender.jpg"],
    ["Union Pacific", "47470D", "99305045", "n_microtrains_99305045_up-47470d_stock.jpg"],
    ["Union Pacific", "47483D", "99305045", "n_microtrains_99305045_up-47483d_stock.jpg"],
    ["Union Pacific", "48246D", "99305046", "n_microtrains_99305046_up-48246d_stock.jpg"],
    ["Union Pacific", "48279D", "99305046", "n_microtrains_99305046_up-48279d_stock.jpg"],
    ["Union Pacific", "", "106-014", "n_kato_106-014_up_rpo.jpg"]
  ];

  // Build unique list of candidate filenames to test
  const uniqueFiles = [...new Set(imageMap.map((entry) => entry[3]))];

  Promise.all(
    uniqueFiles.map(
      (file) =>
        new Promise((resolve) => {
          const probe = new Image();
          probe.onload = () => resolve(file);
          probe.onerror = () => resolve(null);
          probe.src = `images/${file}`;
        })
    )
  ).then((loadedFiles) => {
    const validSet = new Set(loadedFiles.filter(Boolean));
    let linkedCount = 0;

    rosterList.forEach((item, idx) => {
      const road = String(item.road || item.railroad || "");
      const num = String(item.number || item.roadNumber || "");
      const blob = `${item.model || ""} ${item.sku || item.catalog || ""} ${item.description || ""}`;

      const hit = imageMap.find(([r, n, m, file]) => {
        if (!validSet.has(file)) return false;
        const roadOk = !r || road.toLowerCase().includes(r.toLowerCase());
        const numOk = !n || num.toLowerCase() === n.toLowerCase();
        const modOk = !m || blob.toLowerCase().includes(m.toLowerCase());
        return roadOk && numOk && modOk;
      });

      if (hit) {
        const key = item.mediaKey || `auto-img-${idx}`;
        item.mediaKey = key;
        window.collectionMedia[key] = { photo: `images/${hit[3]}` };
        linkedCount++;
      }
    });

    if (linkedCount > 0 && typeof window.render === "function") {
      window.render();
    }
  });
})();


