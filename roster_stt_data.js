// Replaceable STT data layer. Future STT exporter can replace this file directly.
// Keys are exact JMRI roster IDs (never merely DCC address or road number).
// Example structure, not real data:
// "N TRE 126": { "consistNumber": "12", "anchors": [[15, null, null]] }
// Anchors are reserved for a future STT speed integration; the function sheet uses only consistNumber.
// No owner STT measurements or consist numbers were supplied for this release.
window.rosterSttData = { schemaVersion: 1, byRosterId: {} };
