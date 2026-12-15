/* MAAz28 Decoder Setup master presentation — version 1.0
   Load AFTER roster_contract.js and roster_app.js. New profiles contain DATA only.
   This is a presentation adapter: original technical tables, notes, references,
   function IDs, evidence qualifiers and record-specific values are retained.
*/
(() => {
  'use strict';
  const templateId = 'MAAZ28-DECODER-1';
  const sections = MAAz28Contract.decoderSections;
  const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
  // Split the trusted HTML produced by the existing renderers into complete
  // top-level elements. Do not interpret or rewrite any table or cell contents.
  function blocks(markup) {
    const result = [];
    const token = /<!--[\s\S]*?-->|<\/?[a-z][\w:-]*(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi;
    let depth = 0, start = 0, match;
    while ((match = token.exec(markup))) {
      const tag = /^<(\/?)([a-z][\w:-]*)/i.exec(match[0]);
      if (!tag) continue;
      const close = Boolean(tag[1]), name = tag[2].toLowerCase();
      if (!close && depth === 0 && match.index > start) {
        const between = markup.slice(start, match.index);
        if (between.trim()) result.push(between);
        start = match.index;
      }
      if (close) depth = Math.max(0, depth - 1);
      else if (!voidTags.has(name) && !/\/>$/.test(match[0])) depth++;
      if (depth === 0) {
        result.push(markup.slice(start, token.lastIndex));
        start = token.lastIndex;
      }
    }
    if (markup.slice(start).trim()) result.push(markup.slice(start));
    return result.filter(x => x.trim());
  }
  function flatten(markup) {
    return blocks(markup).flatMap(block => {
      const m = /^\s*<div\b([^>]*)>([\s\S]*)<\/div>\s*$/i.exec(block);
      if (m && (!m[1].trim() || /\b(?:r5-compact|spec-grid|full-roster|wp-sound-choices)\b/.test(m[1]))) {
        return flatten(m[2]);
      }
      return [block];
    });
  }
  function category(block, previous) {
    const raw = /<(?:h3|summary)\b[^>]*>([\s\S]*?)<\/(?:h3|summary)>/i.exec(block)?.[1];
    if (!raw) return previous;
    const h = raw.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').toLowerCase();
    if (/source|documentation|manufacturer references|decoder references/.test(h) && !/sourced research/.test(h)) return 'sources';
    if (/identification|installed decoder|exact decoder|decoder and model-specific|recorded sound project/.test(h)) return 'identity';
    if (/^sound (?:&|and) operating equipment|prototype equipment and operating/.test(h)) return 'equipment';
    if (/^lighting (?:&|and) signal equipment/.test(h)) return 'lighting';
    if (/^recommended (?:decoder )?setup|model-specific setup notes|decoder setup — sourced research/.test(h)) return 'recommendations';
    if (/^function (?:keys|assignments)/.test(h)) return 'functions';
    if (/^documented sound and control choices|^all selectable|^horn recordings|^whistle \/ horn recordings|^bell recordings|^prime mover —|^air compressor —|^air release \/ dryer —|^coupler —/.test(h)) return 'choices';
    if (/^core tuning|^applicable programming controls|^programming (?:and operating )?controls/.test(h)) return 'cv';
    if (/sound (?:levels|volumes)|volume bank|volume groups|soundtraxx mixers|^additional volume/.test(h)) return 'volume';
    if (/^bench programming|^programming guidance/.test(h)) return 'bench';
    if (/operating speed reference|measured .*mph|^stt snapshot|^model speed check|^builder gearing|^calibration and operating notes/.test(h)) return 'speed';
    // Unknown controls or future sections are retained, never discarded.
    return 'advanced';
  }
  // Canonical columns for equivalent tables. Some projects have additional
  // reference revisions or indexed mixer banks; those remain explicit columns.
  const schemas = {
    recommendations: {
      names:['Item','CV / control','Target','Reason / evidence'],
      mappings:{
        'Item|CV / control|Target|Use or evidence':[0,1,2,3],
        'Item|CV / control|Target|Reason':[0,1,2,3],
        'Item|CV / value|Target selection|Reason / applicability':[0,1,2,3],
        'Item|Target|Applicability':[0,2,3],
        'Item|Target setting|How to configure / applicability':[0,2,3]
      }
    },
    functions: {
      names:['Key','Mapping CV / control','Published assignment','Later reference','Saved label if different','Guidance / status'],
      mappings:{
        'Key|Published reference|Saved label if different|Use':[0,2,4,5],
        'Key|Mapping CV = default|Factory label|Saved label if different|Note':[0,1,2,4,5],
        'Key|Family reference|Saved label if different|Note':[0,2,4,5],
        'Key|Original OEM|R2 if different|Saved label (selected differences)|Use':[0,2,3,4,5],
        'Function|Assignment|Status':[0,2,5],
        'Key|Assignment|Status':[0,2,5]
      }
    },
    cv: {
      names:['CV / control','Purpose','Published default','Saved / changed','Recommendation','Note'],
      mappings:{
        'CV|Control|Default|Saved / changed|Recommendation':[0,1,2,3,4],
        'CV|Control|Default|Saved / changed|Recommendation|Note':[0,1,2,3,4,5],
        'Control|Purpose|Guidance':[0,1,4],
        'Control|Purpose|Recommendation / qualification':[0,1,4],
        'CV / setting|Purpose|Guidance':[0,1,4]
      }
    },
    equipment: {
      names:['Item','Prototype / model','Source / reference'],
      mappings:{
        'Item|Prototype / model evidence':[0,1],
        'Item|Prototype / model':[0,1],
        'Item|Prototype / model evidence|Evidence scope':[0,1,2],
        'Item|Prototype / model|Evidence':[0,1,2]
      }
    },
    lighting: {
      names:['Item','Equipment / control','Application'],
      mappings:{
        'Item|Control or circuit|Application':[0,1,2],
        'Equipment|Control and operating guidance':[0,1],
        'Item|Equipment / location|Evidence scope':[0,1,2],
        'Item|Equipment / operation|Function':[0,1,2]
      }
    },
    volume: {
      names:['CV / index','Sound / control','Published default','Saved / changed','Recommendation','Note'],
      mappings:{
        'CV|Sound|Published default|Saved / changed':[0,1,2,3],
        'CV|Control|Default|Saved / changed|Recommendation|Note':[0,1,2,3,4,5],
        'CV|Sound|Published default|Evidence':[0,1,2,5],
        'CV|Sound|Default|Saved':[0,1,2,3]
      }
    }
  };
  function uniformTable(block, key) {
    const schema = schemas[key];
    if (!schema) return block;
    return block.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, table => {
      const head = /<thead><tr>([\s\S]*?)<\/tr><\/thead>/i.exec(table);
      if (!head) return table;
      const titles = [...head[1].matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map(m=>m[1].replace(/&amp;/g,'&'));
      // A legacy mixer table has five cells (sound name, CV, documented
      // range/typical value, application, saved value) under four headings.
      // Fix its actual schema; do not treat a range as a factory default.
      if(key==='volume'&&titles.join('|')==='CV|Sound|Published default|Saved / changed'){
        const rr=[...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].slice(1);
        if(rr.length&&rr.every(r=>[...r[1].matchAll(/<td\b[^>]*>/gi)].length===5)){
          return table.replace(head[0],'<thead><tr>'+['Sound / control','CV / index','Range / typical value','Application','Saved / changed'].map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead>');
        }
      }
      const map = schema.mappings[titles.join('|')];
      if (!map) return table; // specialized table: preserve its exact semantics
      // Check row cardinality before changing anything. Retain original on an
      // unexpected schema rather than drop or misalign data.
      const bodies = [...table.matchAll(/<tbody>([\s\S]*?)<\/tbody>/gi)];
      if (bodies.length !== 1) return table;
      const rows = [...bodies[0][1].matchAll(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi)];
      const cells = rows.map(r=>[...r[2].matchAll(/<td\b[^>]*>[\s\S]*?<\/td>/gi)].map(m=>m[0]));
      if (cells.some(row=>row.length!==map.length)) return table;
      const mappedCells = cells.map(row=>{
        const newCells = schema.names.map(()=>'<td class="decoder-not-recorded">—</td>');
        row.forEach((cell,j)=>{newCells[map[j]]=cell;});
        return newCells;
      });
      // Equipment/lighting references are optional; do not render a third
      // column containing nothing but empty placeholders.
      const isEmpty=cell=>/^(?:—|–|-|&mdash;|&ndash;|&nbsp;|&#160;)?$/.test(cell.replace(/<[^>]*>/g,'').trim());
      const keep = schema.names.map((_,i)=>i).filter(i=>!(i===2&&['equipment','lighting'].includes(key)&&mappedCells.every(row=>isEmpty(row[i]))));
      const mappedRows = rows.map((row,i)=>'<tr'+row[1]+'>'+keep.map(j=>mappedCells[i][j]).join('')+'</tr>');
      return table.replace(head[0],'<thead><tr>'+keep.map(i=>'<th>'+esc(schema.names[i])+'</th>').join('')+'</tr></thead>')
        .replace(bodies[0][0],'<tbody>'+mappedRows.join('')+'</tbody>');
    });
  }
  function familyFor(d) {
    const m = String(d.decoderModel || '');
    if (/paragon\s*4/i.test(m)) return 'Paragon 4';
    return d.decoderMfg || 'Decoder';
  }
  // One technical matrix per Paragon 4 family. The manufacturer manual defines
  // the control and reference key; the exact model sheet supplies values only
  // for its own record. Saved JMRI labels remain separate from factory mapping.
  function paragon4Family(d) {
    return /paragon\s*4/i.test(d.decoderModel||'') ?
      (/steam/i.test(d.kind+' '+d.decoderModel)?'steam':'diesel') : null;
  }
  function paragon4Tables(bins,k,d){
    const family=paragon4Family(d);if(!family)return;
    const ref=paragon4Reference[family], exact=r5Rows[k], p=b2Profile[k]||{};
    const sheet=paragon4FactorySheets[paragon4SheetByRecord[k]], sheetRows=sheet?.rows||{};
    const defaults = Object.fromEntries([...(exact?.programming||[]),...(exact?.volume||[])].map(r=>[String(r[0]),r[2]]));
    const def=cv=>sheetRows[String(cv)]?.[0]??defaults[String(cv)]??'—';
    const saved=new Map(p.saved||finalBatch1Profiles[k]?.recordedFunctions||[]);
    const modelMap=new Map((exact?.functions||[]).map((r,i)=>[i,r]));
    const codeNames={'8':'L1 light effect','21':'Smoke control (fitted models)','25':'L5 light output','27':'L7 light output','60':'Cab light','91':'Model-specific function 91'};
    const frows=ref.functions.map((label,i)=>{
      const r=modelMap.get(i), raw=sheetRows[String(33+i)],code=raw?.[0]??(r?String(r[2]):''),key='F'+i;
      let actual=raw?raw[1].replace(/^F\d+\s*\(/,'').replace(/\)$/,''):(r?.[1]||label);
      if(code==='0')actual='Unassigned';
      if(family==='steam'&&i===7&&code==='8')actual='Smoke control (fitted hardware)';
      let note=r?r5Useful(r[3]):'';
      if(i===7)note='Operate only the installed lamp or smoke equipment.';
      if(i===8)note='Mute or adjust sound volume. Horn and bell may remain available.';
      if(i===9)note='Start sound or shut it down at idle.';
      if(i===27)note='Use deliberately; recording can replace the prior macro.';
      if(i===10&&[12,59,106].includes(k))note='Oil-fired prototype; omit coal-shoveling effects during oil-fired operation.';
      if(i===4&&k===3)note='Compressor sound; omit dynamic-brake simulation on the original passenger set.';
      return [key,'CV'+(33+i),actual,code||'—',saved.get(key)||'—',note];
    });
    bins.functions=[r5Matrix('Function keys · Paragon 4 '+family+' reference',
      ['Key','Mapping CV','Operating reference','Model-sheet value','Saved roster label','Guidance'],frows)];
    const cvMap=new Map((exact?.programming||[]).map(r=>[String(r[0]),r]));
    const volumeMap=new Map((exact?.volume||[]).map(r=>[String(r[0]),r]));
    const standard={
      '1':'Short address when selected by CV29.',
      '2':'Adjust for reliable slow-speed movement.',
      '3':'Tune acceleration to train mass.',
      '4':'Tune braking distance to train mass.',
      '5':'Tune using measured STT scale speeds.',
      '6':'Retain the measured speed curve.',
      '7':'Read the installed firmware version.',
      '8':'Manufacturer ID reads 38. CV8=8 is a reset command; back up before using.',
      '17':'High byte of long address. Use the address programming dialog.',
      '18':'Low byte of long address. Use the address programming dialog.',
      '19':'Use the chosen consist address, or 0 for independent operation.',
      '21':'Consist response for F1–F8; set for lead/trailing role.',
      '22':'Consist response for F0 and F9–F12.',
      '29':'Use the address/step-mode dialog; preserve unrelated bits.',
      '67–94':'Optional speed table, when enabled in CV29.',
      '121':'Consist response for F13–F20.',
      '122':'Consist response for F21–F28.',
      '128':'Mode selection may remap multiple settings. Save settings first.',
      '180':'Decrease for faster ringing, increase for slower. Turn on F1 and compare one adjustment at a time.',
      '185':'Brake squeal response to throttle reduction.',
      '223':'Select the bell recording; retain the appropriate model recording.',
      '224':'Select the primary warning recording appropriate to the model.',
      '227':'Automatic warning: 2 off, 6 on, 14 warning with movement delay. Preserve unrelated flags.',
      '228':'DCC detection delay; not a sound-start selector.',
      '230':'Convenient consist configuration; can change other consist settings.',
      '231':'Adjust directional lamp brightness.',
      '240':'Random sound timing; use the family manual.',
      '241':'Random sound timing; use the family manual.',
      '245':'Control flags vary by revision. Preserve unrelated bits; see the model manual.',
      '246':'Power-up and system flags. Preserve unrelated bits; use model-specific smoke instructions where applicable.',
      '248':'Motor delay, not a mute control.'
    };
    const special = (cv,label)=>{
      if(family==='steam'&&cv==='193')return 'Chuff timing for articulated or other configured locomotive types; retain hardware-appropriate setup.';
      if(family==='diesel'&&cv==='203')return 'Load-based sound response; adjust only with a representative train.';
      if(/smoke/i.test(label))return 'Fitted smoke system only; retain factory settings and do not run dry.';
      return '';
    };
    const coreKeys=new Set(['1','2','3','4','5','6','7','8','9','10','11','17','18','19','21','22','29','65','66','67–94','95','120','121','122','128','180','185','203','223','224','227','230','231']);
    if(family==='steam')coreKeys.delete('203');
    // Exact sheets may contain additional documented CVs. Display them in the
    // same advanced table rather than discard them or claim other models share defaults.
    const all=new Map(ref.programming);
    for(const [cv,label] of cvMap.values())if(!all.has(String(cv))&&!volumeMap.has(String(cv)))all.set(String(cv),label);
    const rows=[...all].sort((a,b)=>parseInt(a[0],10)-parseInt(b[0],10)).map(([cv,label])=>{
      const r=cvMap.get(cv),target=p.p4TuningTargets?.[cv];
      const owner=k===6&&cv==='3'?'10 (owner preference)':k===6&&cv==='4'?'0 (owner preference)':'';
      const name=({'227':'Automatic warning and start/stop flags','245':'Startup recording / system flags','246':'System flags / smoke startup','203':family==='diesel'?'Load sensitivity / '+(sheetRows[cv]?.[1]||r?.[1]||label):undefined})[cv]||sheetRows[cv]?.[1]||r?.[1]||label;
      const guidance=target?.[1]||((['180','185','203','223','224','227'].includes(cv)&&!(family==='steam'&&cv==='203'))?'':(standard[cv]||special(cv,name)||(r?r5Useful(r[3]):'')));
      return [cv,name,cv==='67–94'?(sheet?'See individual speed table':'—'):def(cv),'—',owner||target?.[0]||'',guidance];
    });
    const cvHead=['CV / control','Purpose','Published default','Saved / changed','Recommendation','Note'];
    const soundCore=new Set(['180','185','203','223','224','227']);
    const consistCore=new Set(['19','21','22','121','122','230']);
    bins.cv=[
      r5Matrix('Address, motor and core tuning',cvHead,rows.filter(r=>coreKeys.has(r[0])&&!soundCore.has(r[0])&&!consistCore.has(r[0]))),
      r5Matrix('Sound selections, warning and brake response',cvHead,rows.filter(r=>coreKeys.has(r[0])&&soundCore.has(r[0]))),
      r5Matrix('Consist programming',cvHead,rows.filter(r=>coreKeys.has(r[0])&&consistCore.has(r[0])))
    ];
    // Only remove old redundant numeric controls table, keeping sound/load
    // descriptions and any model-specific non-CV reference sections.
    bins.advanced=bins.advanced.filter(b=>!/<h3>Advanced controls(?:\s|<)/i.test(b)&&!/<summary>Advanced controls/i.test(b));
    const smokeSet=new Set(['218','219','232','233','234','235','236','237','246']);
    const chuffSet=new Set(['189','193','194','195','196','197','199','200','201','202','203','204','205','206','207','211','220']);
    const advancedRows=rows.filter(r=>!coreKeys.has(r[0]));
    if(family==='steam'){
      bins.advanced.push(r5Fold('Smoke setup',r5Matrix('Smoke setup · fitted smoke unit',cvHead,advancedRows.filter(r=>smokeSet.has(r[0])))));
      bins.advanced.push(r5Fold('Chuff setup',r5Matrix('Chuff setup · synchronized exhaust',cvHead,advancedRows.filter(r=>chuffSet.has(r[0])))));
    }
    bins.advanced.push(r5Fold('Advanced controls',r5Matrix('Other advanced controls',cvHead,advancedRows.filter(r=>family!=='steam'||(!smokeSet.has(r[0])&&!chuffSet.has(r[0]))))));
    if(sheet)bins.advanced.push(r5Fold('Speed table · CV67–94',r5Matrix('Individual speed steps',['CV','Step','Published default'],Array.from({length:28},(_,i)=>[String(67+i),String(i+1),def(67+i)]))));
    const volumeRows=ref.volume.map(([cv,label])=>{
      const r=volumeMap.get(cv);
      const guide=cv==='133'?'Power-up sound level; 0 = off.':cv==='134'?'Maximum sound level.':r?r5Useful(r[3]):'';
      return [cv,sheetRows[cv]?.[1]||label,def(cv),'—','',guide||(cv==='130'?'Volume step size for the mapped volume function.':'Adjust channel level relative to master volume.')];
    });
    bins.volume=[r5Fold('Individual sound levels',r5Matrix('Sound levels',
      ['CV / index','Sound / control','Published default','Saved / changed','Recommendation','Note'],volumeRows))];
    // A bench sheet must expose selector values AND the practical selection method.
    const warning=family==='steam'?'Whistle':'Horn';
    const warningRows=[
      ['0','Factory primary recording',def(224)==='0'?'Recommended starting point — BLI model-matched sound.':'Original primary sound; compare against factory setting.'],
      ['1','Alternate recording (Horn 3)','Write CV224; test F2 against the prototype recording.'],
      ['2','Alternate recording (Horn 4)','Write CV224; test F2 against the prototype recording.'],
      ['3','Complete warning sound','Additional technical-reference selection; test F2, then restore the preferred recording.']
    ];
    // Keep the control name beside its CV number in every programming guide.
    const controlLabels={
      'CV224 / F2':warning+' selection','CV223 / F1':'Bell selection','CV180':'Bell ring interval',
      'CV135 / CV136':warning+' volume / Bell volume','CV227':'Automatic start/stop warning',
      'F7 / CV40':'Smoke function assignment','CV246':'Smoke power-up configuration',
      '218':'Idle heater setpoint','219':'Chuff heater setpoint','232':'Idle fan power',
      '233':'Normal chuff fan power','234':'Loaded chuff fan power','235':'Steam-cock fan power',
      '236':'Rod-knock fan power','237':'Fan chuff time','193':'Articulated chuff type',
      '194':'Articulated chuff phase','195':'Articulated slip timer','196':'Steam-cock duration',
      '197':'Rod-knock duration','198':'Rod-knock volume','189':'Load-chuff filter',
      '199':'Loaded chuff intensity','200 / 201':'DCC chuff increase / decrease thresholds',
      '204 / 205':'F5 / F6 chuff intensity steps','202 / 203':'DC chuff increase / decrease thresholds',
      '206':'DC chuff load scaling','207':'N-scale chuff load scaling','211':'Power chuff threshold',
      '220':'Chuff timer adjustment','155':'Chuff volume','CV137':'Prime mover volume',
      'CV203':'Load sensitivity','F5 / F6':'Engine rev up / down','CV185':'DCC brake sound control',
      'F8 (CV41 = 9)':'Mute / volume','CV133':'Power-up master volume','CV245':'Startup recording control',
      'F9 (CV42 = 10)':'Sound startup / shutdown'
    };
    const namedControls=(title,rows)=>r5Matrix(title,['CV / function','Control / purpose','Published default','How to select and tune'],rows.map(([id,value,guide])=>[id,controlLabels[id],value,guide]));
    const selectionTables=[
      r5Matrix(warning+' recordings · CV224 · published default '+def(224),['Value','Selection','Programming approach'],warningRows),
      r5Matrix('Bell recordings · CV223 · published default '+def(223),['Value','Selection','Programming approach'],[
        ['0','Bell 1 – model factory recording','Begin here; listen to F1.'],['1','Bell 2 – alternative recording','Audition at the same CV136 volume. Restore the factory recording if it matches better.']]),
      namedControls('Sound selection and bell cadence',[
        ['CV224 / F2',def(224),'Compare primary and alternate recordings 0, 1, 2 with the actual locomotive; preserve the desired selection. F22 switches to the secondary warning sound.'],
        ['CV223 / F1',def(223),'Compare Bell 1 and Bell 2 at the same loudness.'],
        ['CV180',def(180),'Enable F1 and adjust in small steps from this model’s factory value. Smaller values shorten the interval; larger values lengthen it. Match the prototype cadence, not a universal value.'],
        ['CV135 / CV136',def(135)+' / '+def(136),'Warning and bell level: balance after selecting the recordings.'],
        ['CV227',def(227),'2 = no automatic warning; 6 = warning on; 14 = warning plus delayed movement. Preserve unrelated control bits.']
      ]),
      r5Matrix('Consist selection · CV230 · published default '+def(230),['Value','Role','Approach'],[['0','Independent','Normal independent operation.'],['1','Leading','Forward-facing lead.'],['2','Middle','Intermediate unit.'],['3','Trailing, rear facing','Rear-facing unit.']])
    ];
    if(family==='steam'){
      const smokeCVs=[218,219,232,233,234,235,236,237];
      const smokeNotes={218:'Idle heater setting on supported smoke hardware.',219:'Chuff heater setting on supported smoke hardware.',232:'Idle fan output.',233:'Fan output for normal exhaust.',234:'Fan output under load.',235:'Fan output for steam-cock effect.',236:'Fan output for rod-knock effect.',237:'Fan pulse timing.'};
      selectionTables.push(namedControls('Smoke setup · fitted smoke unit',[
        ['F7 / CV40',def(40),'Toggle fitted smoke independently of sound. Use the physical smoke switch and '+(d.scale==='N'?'thin-viscosity N-scale smoke fluid.':'approved HO smoke fluid.')+' Never run a dry heater.'],
        ['CV246',def(246),'With the listed factory baseline, '+(Number(def(246))&127)+' = smoke initially off; '+(Number(def(246))|128)+' = smoke initially on. When editing current CV246, preserve the lower seven bits.'],
        ...smokeCVs.map(cv=>[String(cv),def(cv),smokeNotes[cv]+(d.scale==='N'&&[218,219].includes(cv)?' HO-style temperature setpoint; do not alter on N-scale hardware unless its own instructions authorize it.':' Retain factory output as the baseline; never increase heat beyond model instructions.')])
      ]));
      selectionTables.push(namedControls('Chuff setup · synchronized exhaust',[
        ['193',def(193),'Bit 7: clear = conventional; set = articulated (add 128 if bit is clear). Keep the manufacturer’s configured type.'],
        ['194',def(194),'Articulated exhaust phase offset (0–25). Adjust only on an articulated locomotive.'],
        ['195',def(195),'Articulated slip timing: delay before phase advances. Retain factory timing as the baseline.'],
        ['196',def(196),'Steam-cock effect duration in wheel rotations.'],
        ['197',def(197),'Rod-knock effect duration in wheel rotations.'],
        ['198',def(198),'Rod-knock sound level: reduce independently of chuff.'],
        ['189',def(189),'Filter load response to keep chuff intensity changes smooth.'],
        ['199',def(199),'Loaded chuff magnitude: start with the model factory value.'],
        ['200 / 201',def(200)+' / '+def(201),'DCC thresholds for increasing and decreasing chuff intensity.'],
        ['204 / 205',def(204)+' / '+def(205),'Manual chuff intensity increments: F5 raises, F6 lowers while moving.'],
        ['202 / 203',def(202)+' / '+def(203),'DC-mode chuff intensity thresholds.'],
        ['206',def(206),'DC chuff load scaling.'],
        ['207',def(207),'N-scale load-chuff scaling. Use only on applicable N-scale decoder.'],
        ['211',def(211),'Load threshold for the stronger exhaust effect.'],
        ['220',def(220),'Chuff interval adjustment; timer mode uses CV246 bit 6. Test against slow wheel rotation; keep other CV246 bits.'],
        ['155',def(155),'Balance exhaust sound level after synchronization.']
      ]));
    }else{
      selectionTables.push(namedControls('Prime mover and load response',[
        ['CV137',def(137),'Set engine level relative to horn and bell.'],
        ['CV203',def(203),'Lower CV203 for greater sensitivity; raise it for less. Tune while hauling a representative consist.'],
        ['F5 / F6',def(38)+' / '+def(39),'Increase or decrease engine rev level while testing sound transitions.'],
        ['CV185',def(185),'Tune throttle-reduction brake response.']
      ]));
    }
    // Keep other distinct sound/project choices; replace duplicate whistle/bell tables.
    bins.choices=bins.choices.filter(b=>!/(?:horn|whistle|bell) (?:recordings|selection)/i.test(b));
    bins.choices.unshift(...selectionTables);
    if(sheet)bins.identity.push(tdSection('Factory CV reference',[['Model-family worksheet',sheet.title],['Values','Published factory reference, not the locomotive’s current readback.']])+tdLinks([sheet.url]));
    bins.bench.unshift(repairTable('Quiet-running controls',['CV / function','Control / purpose','Application'],[
      ['F8 (CV41 = 9)','Mute engine and effects; horn and bell can remain active. Toggle volume using the decoder’s mapped control.'],
      ['CV133','Power-up master level. Record the current value; a setting of 0 starts at zero master volume. Restore the volume using the mapped volume control.'],
      ['CV227','Automatic direction warning toots are distinct from engine sound.'],
      ...(family==='steam'?[['CV245','Bit 2 suppresses the startup recording when set; with factory CV245='+def(245)+', that is '+(Number(def(245))|4)+'. This does not silence running sounds. Preserve all other bits.']]:[]),
      ['F9 (CV42 = 10)','Startup and shutdown at idle. Throttle can also activate sound.']
    ].map(([id,guide])=>[id,controlLabels[id],guide])));
    const urls=paragon4Reference.sources;
    bins.sources.push(tdSection('Manufacturer reference',[
      ['Factory setting sheets','Choose the sheet for the scale and locomotive model.']
    ])+tdLinks([urls[family],...(family==='steam'?[urls.steamOperator]:['https://www.broadway-limited2.com/support/techDiesel%280.06%29.pdf']),urls.factory]));
  }

  function sharedFamily(d) {
    const model=d.decoderModel||'';
    if(/paragon\s*3.*steam/i.test(model))return 'p3Steam';
    if(/FL12/i.test(model)&&/Kato/i.test(d.decoderMfg||''))return 'FL12';
    if(/EM13/i.test(model)&&/Kato/i.test(d.decoderMfg||''))return 'EM13';
    return null;
  }
  function applySharedReference(bins,k,d){
    const family=sharedFamily(d);if(!family)return;
    const ref=sharedDecoderReferences[family],p=b2Profile[k]||{};
    const head=['CV / control','Purpose','Published default','Saved / changed','Recommendation','Note'];
    bins.cv=[r5Matrix(family==='p3Steam'?'Core tuning · Paragon 3 N steam manual':'Programming controls',head,ref.core.map(([cv,label,value,note])=>[cv,label,value,'—','',note]))];
    if(family==='p3Steam'){
      const saved=new Map(p.saved||[]);
      bins.functions=[r5Matrix('Function keys · Paragon 3 N steam reference',['Key','Mapping CV','Operating reference','Model-sheet value','Saved roster label','Guidance'],ref.functions.map((label,i)=>['F'+i,'CV'+(33+i),label,'—',saved.get('F'+i)||'—',i===7?'Fitted lamp only.':'']))];
      bins.volume=[r5Fold('Individual sound levels',r5Matrix('Sound levels · Paragon 3 N steam manual',['CV / index','Sound / control','Published default','Saved / changed','Recommendation','Note'],ref.volume.map(([cv,label,value])=>[cv,label,value,'—','','0–255'])) )];
      bins.bench.unshift(repairTable('Programming guidance',['Control','Application'],[['F8','Sound level and mute.'],['CV133','Startup volume; record the previous setting before changing.'],['CV33–61','Assign F0–F28 using the Paragon 3 technical reference.']]));
    }else if(family==='FL12'){
      bins.functions=[r5Matrix('Light function assignment',['Key','Mapping CV','Operating reference','Model-sheet value','Saved roster label','Guidance'],[['F0','CV64','Directional lighting','0 (default)','—','Factory light key.'],['F3','CV64','Alternative light key','1','—','Optional remapping.'],['F5','CV64','Alternative light key','2','—','Optional remapping.']])];
      bins.choices=[r5Matrix('FL12 lighting and transponding',['CV61','CV64','Light key','Transponding'],[0,2].flatMap(t=>[0,1,2].map((v,i)=>[t,v,['F0','F3','F5'][i],t?'On':'Off'])))];
      bins.bench.unshift(repairTable('Programming guidance',['Control','Application'],[['FL12','CVs are write-only; check the actual directional lights after programming.']]));
    }else{
      bins.functions=[];bins.volume=[];
    }
    bins.sources.push(tdSection('Manufacturer reference',[['Decoder','Exact hardware family instructions']])+tdLinks(ref.sources));
  }

  // Reconcile programming information from legacy tables into a single
  // authoritative row. Only merge when the address and its interpretation
  // are clear; indexed/multi-bank control references remain distinct.
  function consolidateProgramming(bins,d){
    const is4=!!paragon4Family(d);
    const plain=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;|&#160;/g,' ').trim();
    const norm=s=>plain(s).toLowerCase().replace(/[.\s]+$/,'').replace(/\s+/g,' ');
    const empty=s=>!plain(s)||/^(?:—|–|-)$/.test(plain(s));
    const wrap=s=>'<td>'+s+'</td>';
    const content=s=>s.replace(/^<td\b[^>]*>/i,'').replace(/<\/td>$/i,'');
    const append=(row,col,fragment)=>{
      const v=content(row.cells[col]),p=norm(fragment),q=norm(v);
      if(!p||empty(fragment)||q.includes(p))return;
      row.cells[col]=wrap((empty(v)?'':v+'<div class="cv-extra">')+fragment+(empty(v)?'':'</div>'));
    };
    const tables=[];
    for(const [section,bb] of Object.entries(bins))for(const [bi,block] of bb.entries()){
      const title=plain(/<(?:h3|summary)\b[^>]*>([\s\S]*?)<\/(?:h3|summary)>/i.exec(block)?.[1]);
      for(const m of block.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/gi)){
        const t=m[0],head=/<thead><tr>([\s\S]*?)<\/tr><\/thead>/i.exec(t),body=/<tbody>([\s\S]*?)<\/tbody>/i.exec(t);
        if(!head||!body)continue;
        const headers=[...head[1].matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map(m=>plain(m[1]));
        const rows=[...body[1].matchAll(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi)].map(m=>({attrs:m[1],cells:[...m[2].matchAll(/<td\b[^>]*>[\s\S]*?<\/td>/gi)].map(m=>m[0]),drop:false}));
        if(!headers.length||!rows.length||rows.some(r=>r.cells.length!==headers.length))continue;
        tables.push({section,bi,title,t,head,body,headers,rows});
      }
    }
    const main=new Map(), funcs=new Map();
    const canon=t=>['cv','volume','advanced'].includes(t.section)&&t.headers.length===6&&/^(CV \/ control|CV \/ index|CV)$/.test(t.headers[0])&&/^(Purpose|Sound \/ control|Control)$/.test(t.headers[1])&&/^(Published default|Default)$/.test(t.headers[2]);
    const simple=s=>/^(?:CV\s*)?(\d{1,3})$/i.exec(plain(s))?.[1];
    for(const t of tables){
      if(canon(t)){
        for(const row of t.rows){
          const id=simple(row.cells[0])||(is4&&plain(row.cells[0])==='67–94'?'67–94':null);if(!id)continue;
          // ESU indexed CVs above 255 and TCS indexed access have separate namespaces.
          if(!is4&&(Number(id)>255||/indexed|bank|page\s*\d/i.test(t.title)))continue;
          if(!main.has(id))main.set(id,{t,row});
          else{
            const prev=main.get(id);
            if(prev.t===t||is4||norm(prev.row.cells[1])===norm(row.cells[1])){
              if(norm(prev.row.cells[2])===norm(row.cells[2])&&norm(prev.row.cells[3])===norm(row.cells[3])){
                for(const i of [4,5])append(prev.row,i,content(row.cells[i]));
                row.drop=true;
              }
            }
          }
        }
      }
      if(t.section==='functions')for(const row of t.rows){const id=plain(row.cells[0]);if(/^F\d+$/.test(id))funcs.set(id,{t,row});}
    }
    const attach=(id,fragment,col=5)=>{
      const r=main.get(id);if(!r)return false;
      append(r.row,col,fragment);return true;
    };
    const attachF=(id,fragment)=>{
      const f=funcs.get(id);if(!f)return false;
      append(f.row,f.row.cells.length-1,fragment);return true;
    };
    // A selector list is complementary to its value, but its options belong
    // in the same authoritative control row for Paragon 4.
    for(const t of tables){
      if(t.section!=='choices')continue;
      // A non-indexed single-CV selector may be consolidated if its table
      // names exactly that CV, and the canonical row identifies the same
      // setting. Leave shared horn matrices and indexed sound projects intact.
      if(!is4&&/SoundTraxx/i.test(d.decoderMfg||'')&&t.headers[0]==='Value'&&t.headers.length===3){
        const id=/\bCV\s*(\d{1,3})\b/i.exec(t.title)?.[1];
        const refs=[...t.title.matchAll(/\bCV\s*\d+/gi)];
        if(id&&refs.length===1&&main.has(id)&&!/index|bank|page/i.test(t.title)){
          const opts=t.rows.map(r=>'<div><strong>'+content(r.cells[0])+'</strong> — '+content(r.cells[1])+(empty(r.cells[2])?'':' · '+content(r.cells[2]))+'</div>').join('');
          attach(id,opts);t.rows.forEach(r=>r.drop=true);
        }
      }
      if(is4&&/^(?:Horn|Whistle|Bell) recordings|^Consist selection/i.test(t.title)&&t.headers[0]==='Value'){
        const id=/\bCV(223|224|230)\b/.exec(t.title)?.[1];
        if(id&&main.has(id)){
          const opts=t.rows.map(r=>'<div><strong>'+content(r.cells[0])+'</strong> — '+content(r.cells[1])+(empty(r.cells[2])?'':' · '+content(r.cells[2]))+'</div>').join('');
          attach(id,opts);t.rows.forEach(r=>r.drop=true);
        }
      }
      if(is4&&t.headers.join('|')==='CV / function|Control / purpose|Published default|How to select and tune'){
        for(const r of t.rows){
          const ref=plain(r.cells[0]),label=plain(r.cells[1]),guide=content(r.cells[3]);
          const ids=ref.match(/\d+/g)||[];
          let ok=false;
          if(/^F\d+\s*\/\s*F\d+$/.test(ref))ok=attachF('F'+ids[0],guide);
          else if(/^F\d+\s*\/\s*CV\d+$/.test(ref))ok=attachF('F'+ids[0],guide);
          else if(/^CV\d+\s*\/\s*F\d+$/.test(ref))ok=attach(ids[0],ids[0]==='224'?esc('F22 switches to the secondary warning sound.'):ids[0]==='223'?esc('Compare the recordings at the same loudness.'):guide);
          else if(ids.length&&ids.every(id=>main.has(id)))ok=attach(ids[0],ids.length===1?guide:esc(label+': ')+guide);
          if(ok)r.drop=true;
        }
      }
    }
    // Legacy summaries usually repeat the standard CV table. Move their
    // actionable instructions to the existing CV or function row; do not
    // copy a value into a numeric default or invent a bank.
    for(const t of tables){
      if(canon(t)||t.section==='functions')continue;
      const h=t.headers.join('|');
      if(t.section==='recommendations'&&h==='Item|CV / control|Target|Reason / evidence'){
        for(const r of t.rows){
          const ref=plain(r.cells[1]),id=/^CV\s*(\d{1,3})(?:\s*=\s*[^/]+)?$/i.exec(ref)?.[1];
          if(id&&main.has(id)&&(is4||!/index|bank|CV31|CV32/i.test(plain(r.cells[3])))){
            const details=(ref.includes('=')?esc(ref)+': ':'')+content(r.cells[2])+(empty(r.cells[3])?'':' — '+content(r.cells[3]));
            if(attach(id,details,4))r.drop=true;
          }else if(is4){
            const first=/\bCV\s*(\d{1,3})\b/i.exec(ref)?.[1],fid=/^F\d+/.exec(ref)?.[0];
            const details=esc(plain(r.cells[0])+' ('+ref+'): ')+content(r.cells[2])+(empty(r.cells[3])?'':' — '+content(r.cells[3]));
            if((fid&&attachF(fid,details))||(first&&attach(first,details,4)))r.drop=true;
          }
        }
      }
      if(!['advanced','bench'].includes(t.section))continue;
      if(is4&&h==='CV / function|Control / purpose|Application'){
        for(const r of t.rows){
          const ref=plain(r.cells[0]),id=simple(ref),fid=/^(F\d+)\s*\(/.exec(ref)?.[1];
          if((id&&attach(id,content(r.cells[2])))||(fid&&attachF(fid,content(r.cells[2]))))r.drop=true;
        }
      }else if(is4&&h==='CV|Purpose|Handling'){
        for(const r of t.rows){
          const ref=plain(r.cells[0]),id=/67[–-]94/.test(ref)?'67–94':ref.match(/\d+/)?.[0];
          if(id&&attach(id,esc(plain(r.cells[1])+' ('+ref+'): ')+content(r.cells[2])))r.drop=true;
        }
      }else if(/^(?:Setting|Control)\|CV(?: or function)?\|(?:Use|Recommended use|Procedure and scope)$/.test(h)){
        for(const r of t.rows){
          const ref=plain(r.cells[1]),id=/^(?:CV\s*)?(\d{1,3})(?:\s*=\s*\d+)?$/i.exec(ref)?.[1];
          if(is4&&main.has('180')&&/^180$/.test(ref)&&/keep factory timing/i.test(plain(r.cells[2])))r.drop=true;
          else if(is4&&/^227\s*=/.test(ref)&&main.has('227')){attach('227',esc('Retain 2 for manual warning signals.'));r.drop=true;}
          else if(is4&&/^230:/.test(ref)&&main.has('230')){r.drop=true;/* role list and caution in authoritative row */}
          else if(id&&attach(id,(ref.includes('=')?esc(ref)+': ':'')+content(r.cells[2])))r.drop=true;
          else if(is4&&/^(?:CV\s*)?\d/.test(ref)){
            const first=ref.match(/\d+/)?.[0];
            if(ref.includes('F22')&&attachF('F22',content(r.cells[2])))r.drop=true;
            else if(first&&attach(first,esc(plain(r.cells[0])+' ('+ref+'): ')+content(r.cells[2])))r.drop=true;
          }
        }
      }
    }
    // Prototype equipment in a programming reference must have a decoder
    // application. Add only hardware-supported context, without inventing CVs.
    const model=String(d.decoderModel||''),maker=String(d.decoderMfg||'');
    const sound=!!paragon4Family(d)||/paragon\s*3|loksound|wow|tsu|econami|sound value|SDH|SDX|SDN|MRC XLS/i.test(model)||/SoundTraxx/i.test(maker)||(/ESU/i.test(maker)&&!/lokpilot|59941|59820|59827/i.test(model));
    const motorOnly=/lokpilot|59941|59820|59827|FL12|EM13|\bD(?:H|N|Z)\d|K0D8|CN-GP/i.test(model);
    for(const t of tables.filter(t=>t.section==='equipment'&&t.headers[0]==='Item')){
      for(const row of t.rows){
        const item=plain(row.cells[0]),text=plain(row.cells[1]);
        // Retain prototype context once, beside the control it actually informs.
        // Do not move lighting or grouped equipment to speculative outputs.
        if(is4){
          const cv=/^horn|^whistle/i.test(item)?'224':/^bell/i.test(item)?'223':/^prime mover|^engine sound|^exhaust/i.test(item)?'137':/^air system|^air compressor|^compressor|^air pump/i.test(item)?'143':/^brake sound|^brakes?$/i.test(item)?'151':null;
          if(cv&&main.has(cv)){
            const context=esc(item+': ')+content(row.cells[1])+(row.cells[2]&&!empty(row.cells[2])?' — '+content(row.cells[2]):'');
            if(attach(cv,context)){row.drop=true;continue;}
          }
        }
        if(/\b(?:CV\s*\d|F\d+|retain|preserve|select|use|avoid|apply|omit|configure|adjust|test|match|disable|enable|no sound|silent)\b/i.test(text))continue;
        let action='';
        if(/horn|whistle|bell|warning/i.test(item))action=sound?'Apply the model-matched warning recordings in the sound selection controls.':motorOnly?'No sound output on this motor/lighting decoder.':'Apply only if supported by installed hardware.';
        else if(/engine|prime mover|exhaust|chuff/i.test(item))action=sound?'Match this equipment to the installed sound project; adjust its sound level in the mixer.':motorOnly?'No engine or exhaust sound output on this motor/lighting decoder.':'Apply only if supported by installed hardware.';
        else if(/light|lamp|signal|marker|numberboard/i.test(item))action='Use only the corresponding fitted lamps and mapped outputs in the lighting and function groups.';
        else if(/brake|air|compressor|pump|auxiliary|heating|fuel/i.test(item))action=sound?'Use the corresponding installed sound effect only when it represents the fitted prototype equipment.':motorOnly?'No sound output on this motor/lighting decoder.':'Apply only if supported by installed hardware.';
        if(action)append(row,1,esc(action));
      }
    }
    // Hide unused optional columns rather than fill public pages with dashes.
    // Keep all actual default, selector, index, recommendation and saved data.
    const removeOptional=new Set(['Saved / changed','Recommendation','Note','Later reference','Saved label if different','Saved roster label','Guidance / status','Guidance','Evidence / guidance','Reason / evidence','Application','Source / reference']);
    const replacements=new Map();
    for(const t of tables){
      let rows=t.rows.filter(r=>!r.drop);
      if(!rows.length){
        const key=t.section+'|'+t.bi;
        (replacements.get(key)||replacements.set(key,[]).get(key)).push([t.t,'']);
        continue;
      }
      // Remove exact duplicate rows, even if an older renderer emitted them twice.
      const seen=new Set();rows=rows.filter(r=>{const key=r.cells.join('|');if(seen.has(key))return false;seen.add(key);return true;});
      const keep=t.headers.map((_,i)=>i).filter(i=>!removeOptional.has(t.headers[i])||!rows.every(r=>empty(r.cells[i])));
      const next=t.t.replace(t.head[0],'<thead><tr>'+keep.map(i=>'<th>'+esc(t.headers[i])+'</th>').join('')+'</tr></thead>').replace(t.body[0],'<tbody>'+rows.map(r=>'<tr'+r.attrs+'>'+keep.map(i=>r.cells[i]).join('')+'</tr>').join('')+'</tbody>');
      const key=t.section+'|'+t.bi;
      (replacements.get(key)||replacements.set(key,[]).get(key)).push([t.t,next]);
    }
    for(const [key,changes] of replacements){
      const [sec,idx]=key.split('|');let block=bins[sec][Number(idx)];
      for(const [original,repl] of changes)block=block.replace(original,repl);
      if(changes.some(([a,b])=>a!==b))block=block.replace(/<span class="r7-count"[^>]*>[\s\S]*?<\/span>/gi,'');
      // One table per legacy block in normal use. Avoid leaving titles of
      // removed tables but retain standalone source links and non-table text.
      if(!/<table\b/i.test(block)&&changes.every(([,r])=>!r)){
        const textOutside=plain(block.replace(/<h3\b[^>]*>[\s\S]*?<\/h3>/gi,'').replace(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi,''));
        if(!textOutside)block='';
        else block=block.replace(/<h3\b[^>]*>[\s\S]*?<\/h3>/gi,'').replace(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi,'');
      }
      bins[sec][Number(idx)]=block;
    }
    for(const key of Object.keys(bins))bins[key]=bins[key].filter(Boolean);
    if(is4&&!bins.bench.some(b=>/<table/.test(b)))bins.bench.push(repairTable('Bench verification',['Step','What to check'],[
      ['Back up','Save a dated copy of the installed decoder settings before programming.'],
      ['Verify','Test address and direction, then sound, lighting, and calibrated running in both directions. Change one setting at a time.']
    ]));
  }

  function renderMaster(markup, d, k) {
    if (!markup || markup.includes('data-decoder-template="'+templateId+'"')) return markup;
    const bins = Object.fromEntries(sections.map(([key]) => [key, []]));
    let previous = 'identity';
    for (const block of flatten(markup)) {
      previous = category(block, previous);
      if (/<tbody><\/tbody>/i.test(block) && /^<section\b[^>]*class="spec-group r5-matrix"/i.test(block)) continue;
      bins[previous].push(uniformTable(block, previous));
    }
    paragon4Tables(bins,k,d);
    applySharedReference(bins,k,d);
    // Core controls for older entries that had only narrative/function tables.
    // Cross-project values are deliberately not inherited as factory defaults.
    if(!bins.cv.some(block=>/<tbody><tr/.test(block))){
      const maker=d.decoderMfg||'';
      if(/ESU|Digitrax|SoundTraxx/i.test(maker)){
        const controls=[['1','Short address','Use the intended operating address.'],['2','Starting voltage','Tune for smooth low-speed movement.'],['3','Acceleration','Tune to train mass.'],['4','Deceleration','Tune to braking distance.'],['17 / 18','Extended address','Use the decoder address programming dialog.'],['29','DCC configuration','Preserve unrelated configuration bits.']];
        if(/ESU|Digitrax/i.test(maker))controls.splice(4,0,['5','Maximum speed','Tune using measured scale speeds.'],['6','Midpoint speed','Preserve the measured curve.']);
        if(/LokSound|ESU 58941/i.test(d.decoderModel||'')&&/ESU/i.test(maker))controls.push(['63','Master volume','Adjust volume for the enclosure.']);
        if(/SoundTraxx/i.test(maker))controls.push(['128','Master volume','Adjust to speaker and room.']);
        bins.cv.push(r5Matrix('Core tuning',['CV / control','Purpose','Published default','Saved / changed','Recommendation','Note'],controls.map(([cv,label,note])=>[cv,label,'—','—','',note])));
      }
    }
    consolidateProgramming(bins,d);
    return '<div class="r5-compact decoder-master" data-decoder-template="'+templateId+'" data-decoder-family="'+esc(familyFor(d))+'">'+
      sections.filter(([key]) => bins[key].length).map(([key,title]) => '<section class="decoder-master-section" data-setup-section="'+key+'"><h2>'+esc(title)+'</h2>'+
        bins[key].join('')+'</section>').join('')+'</div>';
  }
  // Missing arrays occur in some newly appended profiles. Absence is not a
  // factory default: show an empty section and keep existing recorded values.
  const originalB2Setup = b2Setup;
  b2Setup = function(k,d,p) {
    if (!p?.auditedBatch02) return originalB2Setup(k,d,p);
    const defaults = {equipment:[],lights:[],rec:[],fnFactory:[],saved:[],functionNotes:{},choice:[],cv:[],volume:[],bench:[],speeds:[],anchors:[],tuningNotes:[],refs:[]};
    const safe = {...p};
    for (const [key,value] of Object.entries(defaults)) if (safe[key] == null) safe[key] = value;
    safe.factoryScope = safe.factoryScope || 'recorded reference (exact scope not stated)';
    safe.volumeScope = safe.volumeScope || '';
    safe.anchorNote = safe.anchorNote || '';
    safe.calibrationNote = safe.calibrationNote || '';
    return originalB2Setup(k,d,safe);
  };
  const previousDraw = drawDetails;
  drawDetails = function() {
    previousDraw();
    if(paragon4Family(data[activeTrain]||{})||sharedFamily(data[activeTrain]||{})==='p3Steam'){
      const quick=$('r7Quick');
      if(!quick.innerHTML.includes('id="r7AllFunctions"')){quick.innerHTML+='<button type="button" id="r7AllFunctions">Full function list · 29</button>';quick.hidden=false;}
    }
    if (activeSection !== 1 || !data[activeTrain] || data[activeTrain].power !== 'DCC') return;
    const body = $('trainDetailsBody');
    body.innerHTML = renderMaster(body.innerHTML, data[activeTrain], activeTrain);
  };
  // Stable header elements survive every detail/decoder render. Use one
  // delegated action rather than rebinding a disposable button per renderer.
  function navigate(section, jumpToFunctions = false) {
    const d = data[activeTrain];
    if (!d || !trainDetailData[activeTrain] || (section === 1 && d.power !== 'DCC')) return;
    if (section !== activeSection) {
      activeSection = section;
      drawDetails();
    }
    if (jumpToFunctions) {
      const target = $('trainDetailsBody').querySelector('[data-setup-section="functions"]');
      if (target) target.scrollIntoView({block:'start'});
    }
  }
  $('detailTabs').onclick = e => {
    const button = e.target.closest('button[data-section]');
    if (button) {
      const section = Number(button.dataset.section);
      if (section === 0 || section === 1) navigate(section);
    }
  };
  $('r7Quick').onclick = e => {
    if (e.target.closest('#r7AllFunctions')) navigate(1, true);
  };
  window.decoderSetupTemplate = Object.freeze({version:templateId, sections:Object.freeze(sections.map(([key])=>key))});
})();
