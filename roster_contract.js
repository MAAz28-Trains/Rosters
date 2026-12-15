/* MAAz28 qualification contract — foundation candidate 1.
   The full Master Locomotive Qualification Standard (Dec 5, revision 6)
   remains authoritative. This contract groups its requirements into a
   reusable acceptance gate; it does not certify the accuracy of research.
   All legacy records are retained. No decoder defaults are written here. */
const MAAz28Contract = (() => {
  'use strict';
  function freeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze); Object.freeze(value);
    }
    return value;
  }
  const decoderSections = [
    ['identity','Decoder identification'],
    ['equipment','Sound & operating equipment'],
    ['lighting','Lighting & signal equipment'],
    ['recommendations','Recommended decoder setup'],
    ['functions','Function keys'],
    ['choices','Sound & control choices'],
    ['cv','CV settings & core tuning'],
    ['volume','Individual sound levels'],
    ['advanced','Advanced controls'],
    ['bench','Bench programming & verification'],
    ['speed','Operating speeds & STT calibration'],
    ['sources','Sources & technical documentation']
  ];
  // Checklist IDs are deliberately stable. Each review entry needs scope,
  // evidence and applicability, not just a populated field or row count.
  const detail = {
    identity:'Exact scale, physical item, SKU, road/number, variant, era; JMRI/STT identity distinct.',
    history:'Development, individual build/serial, lineage, modifications, livery, service and disposition; scoped sources.',
    model:'Actual owned model, hardware/features, drive, pickup, speaker/power storage, lighting, fitted smoke, radius, decoder/project; approved photo and avatar.',
    specs:'Applicable identity, production, mechanical/electrical/steam or EMU, dimensions, capacities, performance and braking, career.',
    speeds:'Design/gearing, railroad-authorized and restricted speeds, service pace, real model targets, unmodified STT anchors and calibration rationale.',
    service:'Actual road-number assignments, era, routes and service; distinguish illustrative operation.',
    formations:'Run by era; documented/illustrative formations, layout compression, direction, realistic driving, power and consist.',
    equipment:'Prototype sound/mechanical and visual equipment, road/era evidence, fitted and omitted equipment.',
    sources:'Scoped linked sources and prototype imagery; compact linked Decoder Setup recommendations where applicable.'
  };
  const decoder = {
    exactProject:'Exact manufacturer, family, hardware, scale, OEM/project/revision and reference scope; distinct saved values.',
    choices:'Enumerate all documented selectors, options, CV/index/bit/value/default, applicability and prototype recommendation; fixed recordings identified.',
    lighting:'Document actual circuits, signal effects, mapping, direction, timing and brightness; preserve wiring. Connect prototype facts to actual decoder applications; do not duplicate prototype history.',
    functions:'One full documented function matrix across the exact project supported keys; separate published, saved and recommendations.',
    core:'Address, configuration bits, speed/momentum/trim, load and brake controls, consist, reset precaution, energy storage as supported. One authoritative entry per exact CV or indexed address; name, published value, supported choices/range, recommendation and adjustment guidance together.',
    volumes:'Every applicable documented mixer channel/bank, master, factory defaults, saved values and recommendations distinguished.',
    advanced:'Applicable startup, warning, crossing, timing, coupler, notching, smoke, synchronizing and other family controls.',
    bench:'Precise programming steps, evidence-backed targets, original values backed up, verify without reset or overwrite.',
    sources:'Exact manufacturer/OEM manuals and project/factory sheets or explicitly documented source-limited fallback.',
    operating:'Consistent target speeds and actual STT anchors; no guessed CV settings or measured values.'
  };
  const families = {
    'P4-diesel':{name:'Paragon 4 Diesel',mode:'sound',keys:[0,28],mappingCV:[33,61],
      reviewControls:['CV1–6','CV7/8 identification','CV17–22 and CV29','CV66/95 and speed table CV67–94','CV121–122','CV130, CV133–134','CV135–156 individual channels','CV180','CV184–186','CV193–199','CV203–204','CV208','CV223–231','CV240–241','CV244–246'],
      scope:'Shared diesel reference matrix; exact model sheet and installed values remain separate.'},
    'P4-steam':{name:'Paragon 4 Steam',mode:'sound',keys:[0,28],mappingCV:[33,61],
      reviewControls:['CV1–6','CV7/8 identification','CV17–22 and CV29','CV66/95 and speed table CV67–94','CV121–122','CV130, CV133–134','CV135–158 individual channels','CV180','CV184–186','CV193–205 (articulated and geared exceptions)','CV218–220 and CV232–237 (fitted smoke)','CV223–231','CV240–241','CV245–246'],
      scope:'Shared steam reference matrix; smoke controls only on fitted hardware; exact model sheet and installed values remain separate.'},
    'P3-steam':{name:'Paragon 3 Steam',mode:'sound',scope:'Independent manual and model factory sheet; do not copy P4 values.'},
    'P3-diesel':{name:'Paragon 3 Diesel',mode:'sound',scope:'Independent manual and model factory sheet; do not copy P4 values.'},
    'ESU-sound':{name:'ESU LokSound / exact sound project',mode:'sound',scope:'Exact project/version defines selectors, indexed banks, physical outputs, functions and defaults; do not reuse indexes across projects.'},
    'ESU-motor':{name:'ESU LokPilot motor/lighting',mode:'motor',scope:'Exact hardware, firmware and output mapping.'},
    'ST-sound':{name:'SoundTraxx / exact installed family/project',mode:'sound',scope:'Distinguish Tsunami2, Econami, Sound Value and OEM variants; use exact supported selectors/mixer.'},
    'TCS-sound':{name:'TCS WOWSound / exact generation',mode:'sound',scope:'Exact generation, OEM version, indexed Audio Assist and choices.'},
    'TCS-motor':{name:'TCS motor/lighting',mode:'motor',scope:'Exact decoder-specific motor and lighting controls.'},
    'Digitrax-sound':{name:'Digitrax sound-equipped',mode:'sound',scope:'Exact decoder and loaded sound project; defaults not interchangeable.'},
    'Digitrax-motor':{name:'Digitrax motor/lighting',mode:'motor',scope:'Exact hardware and FX controls.'},
    'Kato-FL12':{name:'Kato FL12 lighting only',mode:'light',scope:'No motor or sound controls; verify directional lighting and exact applicable functions.'},
    'Kato-EM13':{name:'Kato EM13 motor only',mode:'motor',scope:'No sound; confirm exact motor and applicable control functions.'},
    'MRC':{name:'MRC exact model',mode:'unknown',scope:'Establish capability and exact manufacturer manual before qualification.'},
    'Bachmann-OEM':{name:'Bachmann OEM exact model',mode:'unknown',scope:'Identify actual OEM hardware and capability; do not infer sound.'},
    'unknown':{name:'Decoder identity unresolved',mode:'unknown',scope:'Resolve exact decoder, capability and project before qualification.'}
  };
  function family(record) {
    const d=record.inventory, maker=String(d.decoderMfg||''), model=String(d.decoderModel||''), kind=String(d.kind||'');
    if(d.power!=='DCC')return {id:null,mode:'none',name:'No DCC decoder'};
    let id='unknown', conflict='';
    if(/paragon\s*[34]/i.test(model)){
      const generation=/paragon\s*4/i.test(model)?4:3;
      const prototypeSteam=/steam|shay|mikado|pacific|northern|challenger|big boy/i.test(kind);
      const explicit=/steam/i.test(model)?'steam':/diesel/i.test(model)?'diesel':null;
      if(explicit==='diesel'&&prototypeSteam)conflict='Prototype appears steam but decoder label says diesel; confirm exact installed decoder.';
      if(!explicit&&!/steam|diesel/i.test(kind))conflict='Confirm steam/diesel variant of generic decoder label.';
      id='P'+generation+'-'+(explicit||(prototypeSteam?'steam':'diesel'));
    }else if(/ESU/i.test(maker))id=/lokpilot|\b59941\b/i.test(model)?'ESU-motor':'ESU-sound';
    else if(/SoundTraxx/i.test(maker))id='ST-sound';
    else if(/TCS/i.test(maker))id=/wow/i.test(model)?'TCS-sound':'TCS-motor';
    else if(/Digitrax/i.test(maker))id=/\b(?:SDH|SDX|SDN)/i.test(model)?'Digitrax-sound':'Digitrax-motor';
    else if(/Kato/i.test(maker))id=/FL12/i.test(model)?'Kato-FL12':/EM13/i.test(model)?'Kato-EM13':'unknown';
    else if(/MRC/i.test(maker))id='MRC';
    else if(/Bachmann/i.test(maker))id='Bachmann-OEM';
    return {id,...families[id],conflict};
  }
  // A candidate must supply one substantive outcome per review group. This
  // is a release check, not a public badge; it does NOT change legacy records.
  // Unresolved items must be explicitly source-limited, documented and accepted.
  const statuses = ['VERIFIED_EXACT','VERIFIED_SCOPE','RECOMMENDATION','OWNER_DATA','NOT_APPLICABLE','UNRESOLVED'];
  function qualification(record) {
    const f=family(record), q=record.qualification, issues=[];
    if(!q)return {id:record.id,family:f.id,status:'NOT_CERTIFIED_BY_CONTRACT',issues:['No new contract review ledger. Existing owner acceptance is unchanged.']};
    if(f.conflict)issues.push(f.conflict);
    if(record.inventory.power==='DCC'&&f.id==='unknown')issues.push('Resolve decoder identity.');
    const checks=[...Object.keys(detail).map(k=>['detail',k]),...Object.keys(decoder).filter(()=>record.inventory.power==='DCC').map(k=>['decoder',k])];
    for(const [section,key] of checks){
      const item=q[section]?.[key];
      if(!item||!statuses.includes(item.status)||typeof item.note!=='string'||!item.note.trim()){
        issues.push(section+'.'+key+': missing review outcome and rationale');continue;
      }
      if(item.status==='NOT_APPLICABLE'){
        if(!item.note.trim())issues.push(section+'.'+key+': explain inapplicability');
      }else if(item.status==='UNRESOLVED'){
        if(!item.exceptionAccepted||!item.source)issues.push(section+'.'+key+': unresolved exception lacks source/scope or acceptance');
      }else if(typeof item.source!=='string'||!item.source.trim()){
        issues.push(section+'.'+key+': missing source or evidence reference');
      }
    }
    // New or revised Gold Standard entries use the existing structured
    // profile renderer, not the old per-unit renderer branches. Empty datasets
    // cannot be disguised by a populated review note.
    const profile=record.b2Profile;
    if(!record.trainDetailData)issues.push('Missing trainDetailData registration: the existing detail renderer will not expose this record.');
    if(!profile?.auditedBatch02)issues.push('New qualification requires a structured profile using the common renderer.');
    const has=(key)=> Array.isArray(profile?.[key])?profile[key].length>0: !!(profile?.[key]&&typeof profile[key]==='object'&&Object.keys(profile[key]).length);
    const requirements={intro:'history',owned:'model',specs:'specs',speeds:'speeds',service:'service',forms:'formations',ops:'formations',equipment:'equipment',refs:'sources'};
    for(const [key,group] of Object.entries(requirements)){
      if(!has(key)&&q.detail?.[group]?.status!=='NOT_APPLICABLE')issues.push('profile.'+key+': no structured dataset.');
    }
    if(!record.operatingExamples?.length&&!profile?.eraRuns?.length&&q.detail?.formations?.status!=='NOT_APPLICABLE')issues.push('Run by era dataset missing.');
    if(record.inventory.power==='DCC'){
      const required={lights:'lighting',rec:'choices',cv:'core',bench:'bench'};
      if(f.mode==='sound')Object.assign(required,{choice:'choices',volume:'volumes'});
      for(const [key,group] of Object.entries(required)){
        if(!has(key)&&!['NOT_APPLICABLE','UNRESOLVED'].includes(q.decoder?.[group]?.status))issues.push('profile.'+key+': no structured decoder dataset.');
      }
      const range=f.keys||q.supportedFunctionRange;
      if(!Array.isArray(range)||range.length!==2||!Number.isInteger(range[0])||!Number.isInteger(range[1])||range[0]<0||range[1]>255||range[1]<range[0]){
        issues.push('Record exact manufacturer-supported function range.');
      }else{
        const missing=[];
        for(let i=range[0];i<=range[1];i++){
          if(typeof profile?.fnFactory?.[i]!=='string'||!profile.fnFactory[i].trim())missing.push('F'+i);
        }
        if(missing.length)issues.push('Function map missing explicit entries: '+missing.join(', ')+'. Use documented unassigned or unknown status, not invented labels.');
      }
    }
    if(!q.visual?.desktop||!q.visual?.narrow)issues.push('Visual verification at desktop and narrow widths not recorded.');
    if(!q.regression)issues.push('Regression check not recorded.');
    return {id:record.id,family:f.id,status:issues.length?'CANDIDATE_GAPS_OPEN':'READY_FOR_OWNER_REVIEW',issues};
  }
  return freeze({version:'2',decoderSections,detail,decoder,families,family,qualification});
})();
window.MAAz28Contract=MAAz28Contract;
