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