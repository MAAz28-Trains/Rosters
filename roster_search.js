// Shared railroad vocabulary and offline roster search (MiniSearch 7.3.0, MIT).
// Only explicitly listed source-road spellings are combined by the dropdown.
// Add future railroad aliases here; the original roster entries stay unchanged.
(function () {
  'use strict';
  const fold = value => String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const words = value => fold(value).match(/[a-z0-9]+/g) || [];
  const key = value => words(value).join('');
  const phrase = value => words(value).join(' ');
  const specs = [
    ['Atchison, Topeka & Santa Fe', 'ATSF', ['Santa Fe', 'AT&SF'], ['Santa','Atchison Topeka and Santa Fe','Atchison Topeka Santa Fe Railway']],
    ['Chicago, Burlington & Quincy', 'CBQ', ['CB&Q'], ['Chicago Burlington and Quincy','Chicago Burlington Quincy Railroad','Q Railroad']],
    ['Trinity Railway Express', 'TRE', ['Trinity Rail Express'], ['Trinity Railway','Trinity Rail','TRWX']],
    ['Union Pacific', 'UP', [], ['Union Pacific Railroad']],
    ['Southern Pacific', 'SP', [], ['Southern Pacific Railroad']],
    ['Western Pacific', 'WP', [], ['Western Pacific Railroad']],
    ['Burlington Northern', 'BN', ['BN - (ex-GWF)'], ['Burlington Northern Railroad']],
    ['BNSF Railway', 'BNSF', [], ['Burlington Northern Santa Fe','Burlington Northern Santa Fe Railway']],
    ['Canadian National', 'CN', [], ['Canadian National Railway']],
    ['Canadian Pacific Kansas City', 'CPKC', [], []],
    ['Kansas City Southern', 'KCS', [], ['Kansas City Southern Railway']],
    ['Norfolk & Western', 'NW', ['N&W'], ['Norfolk and Western','Norfolk Western Railway']],
    ['Norfolk Southern', 'NS', [], ['Norfolk Southern Railway']],
    ['Denver & Rio Grande Western', 'D&RGW', ['DRGW'], ['Denver and Rio Grande Western','Rio Grande']],
    ['Texas & Rio Grande Western', 'T&RGW', [], ['Texas and Rio Grande Western']],
    ['Texas & Pacific Railway', 'T&P', ['Texas & Pacific'], ['Texas and Pacific','Texas Pacific']],
    ['Southern Railway', 'SOU', [], []],
    ['Baltimore & Ohio', 'B&O', [], ['Baltimore and Ohio','Baltimore Ohio']],
    ['Great Northern', 'GN', [], ['Great Northern Railway']],
    ['Pennsylvania Railroad', 'PRR', [], ['Pennsylvania RR']],
    ['Penn Central', 'PC', [], ['Penn Central Railroad']],
    ['New Haven', 'NH', [], ['New York New Haven and Hartford','New York New Haven & Hartford']],
    ['Milwaukee Road', 'MILW', ['Milw Rd'], ['Chicago Milwaukee St Paul and Pacific']],
    ['Nickel Plate Road', 'NKP', ['Nickle Plate Road'], ['New York Chicago and St Louis']],
    ['CSX', 'CSXT', [], ['CSX Transportation']],
    ['Duluth, Missabe & Iron Range', 'DMIR', ['Duluth Missabe & Iron Range'], ['DM&IR','Duluth Missabe and Iron Range']],
    ['Grand Trunk Western', 'GTW', [], []],
    ['Indiana Harbor Belt', 'IHB', [], []],
    ['Virginia Railway Express', 'VRE', [], []],
    ['Rhaetian Railway', 'RhB', [], ['Rhätische Bahn','Rhaetian','Rhaetische Bahn']],
    ['Société Nationale des Chemins de fer Français', 'SNCF', [], ['French National Railway']],
    ['East Japan Railway Company', 'JR East', [], ['East Japan Railway']],
    ['Central Japan Railway Company', 'JR Central', [], ['Central Japan Railway']],
    ['Japanese National Railways', 'JNR', [], []],
    ['Erie Railway', 'ERIE', [], ['Erie Railroad']],
    ['Bessemer & Lake Erie', 'B&LE', [], ['Bessemer and Lake Erie']],
    ['California Northern', 'CFNR', ['California Northern (CFNR) (GWRR)'], ['California Northern Railroad']],
    ['El Paso and Rock Island', 'EP&RI', [], ['El Paso & Rock Island']],
    ['Monon', 'CI&L', ['Monon (CI&L)'], ['MON','Chicago Indianapolis and Louisville']],
    ['Missouri Pacific', 'MP', ['MISSOURI PACIFIC EAGLE MERCHANDISE SERVICE'], ['Missouri Pacific Railroad','MoPac']]
  ];
  const byRoad = new Map(), byAlias = new Map(), aliasPatterns = [];
  for (const [name, code, sourceVariants, extra] of specs) {
    const aliases = [...new Set([name, code, key(code), ...sourceVariants, ...extra])];
    const info = { id: key(code), label: key(name) === key(code) ? name : name + ' (' + code + ')', aliases };
    for (const v of [name, code, ...sourceVariants]) byRoad.set(key(v), info);
    for (const alias of aliases) {
      const tokens = words(alias);
      byAlias.set(key(alias), info);
      aliasPatterns.push({tokens, info});
    }
    // Recognize reporting marks only as complete, uppercase tokens in other
    // records. This avoids UP in setup, SP in speed, and TRE in street.
    const marks = aliases.filter(a => /^[A-Za-z&.]{2,6}$/.test(a) && key(a).length <= 5 && (a.toUpperCase() === a || key(a) === key(code)));
    info.mentionMarks = [...new Set(marks.map(a => a.toUpperCase()))].map(a =>
      new RegExp('(?:^|[^A-Za-z0-9])' + a.replace(/[&.]/g, '[&.\\s-]*') + '(?=$|[^A-Za-z0-9])'));
    info.mentionPhrases = aliases.filter(a => words(a).length >= 2 && !marks.includes(a)).map(phrase);
    if (info.id === 'rhb') info.mentionPhrases.push('rhaetian');
    // Single-word Santa is a useful search shorthand, not a railroad mention.
  }
  aliasPatterns.sort((a,b) => b.tokens.length-a.tokens.length || b.tokens.join('').length-a.tokens.join('').length);
  function roadInfo(value) { return byRoad.get(key(value)) || null; }
  function roadOptionMatches(option, query) {
    const tokens=words(query); if (!tokens.length) return !String(query).trim();
    const exact = byAlias.get(tokens.join(''));
    if (exact) return option.railroadId === exact.id;
    const terms = (option.aliases || [option.label]).flatMap(words);
    return tokens.every(t => terms.some(w => w.startsWith(t)));
  }
  function parseQuery(query) {
    const terms=words(query), remainder=[], groups=[];
    for (let i=0;i<terms.length;) {
      const match=aliasPatterns.find(a=>a.tokens.every((t,j)=>t===terms[i+j]));
      if (match) {
        if(!groups.includes(match.info)) groups.push(match.info);
        i+=match.tokens.length;
      } else remainder.push(terms[i++]);
    }
    return {groups,remainder};
  }
  const join = (row, keys) => keys.map(k=>row[k]??'').join(' ');
  let cache;
  function build(rows, facts, hasPhoto, photoVersion) {
    const docs = rows.map((row,id)=>{
      const group=roadInfo(row.road);
      const description=join(row,['desc','length','lighting','interior','qty']);
      const research=(facts[id]||[]).map(x=>[x[0],x[1],x[2]].join(' ')).join(' ');
      const comments=join(row,['comments','searchAliases']);
      const model=join(row,['model','kind']);
      const railroad=[row.road, ...(group ? group.aliases : [])].join(' ');
      const original=[row.road, model, description, comments, research].join(' ');
      return {id,roadGroup:group,railroad,identity:join(row,['number','catalog']),model,
        maker:join(row,['section','scale','mfg','power','decoderMfg','decoderModel']),
        description:description+(hasPhoto(row)?'':' Images Unavailable'),comments,research,
        original,normalized:' '+phrase(original)+' '};
    });
    const index = new MiniSearch({
      fields:['railroad','identity','model','maker','description','comments','research'],
      tokenize:words, processTerm:term=>term,
      searchOptions:{combineWith:'AND',boost:{railroad:6,identity:8,model:5,maker:3,description:2,comments:1,research:0.25}}
    });
    index.addAll(docs);
    return {rows,count:rows.length,photoVersion,docs,index};
  }
  function match(rows,query,facts,hasPhoto,photoVersion) {
    if (!cache || cache.rows!==rows || cache.count!==rows.length || cache.photoVersion!==photoVersion)
      cache=build(rows,facts,hasPhoto,photoVersion);
    const {docs,index}=cache, {groups,remainder}=parseQuery(query);
    const scores=new Map();
    if (!words(query).length) return scores;
    function eligible(doc) {
      let direct=0;
      for (const g of groups) {
        if (doc.roadGroup===g) {direct++;continue;}
        if (!g.mentionMarks.some(re=>re.test(doc.original)) && !g.mentionPhrases.some(p=>doc.normalized.includes(' '+p+' '))) return -1;
      }
      return direct;
    }
    const prefix=(term,i,terms)=>i===terms.length-1 && term.length>=3;
    function collect(hits) {
      for (const hit of hits) {
        const doc=docs[hit.id], direct=eligible(doc);
        if (direct<0) continue;
        const row=rows[hit.id];
        const identity=remainder.join('');
        const exact=identity && (identity===key(row.number)||identity===key(row.catalog));
        scores.set(row,direct*1000000+(exact?10000:0)+hit.score);
      }
    }
    if (!remainder.length) collect(docs.map(doc=>({id:doc.id,score:0})));
    else {
      const q=remainder.join(' ');
      collect(index.search(q,{prefix}));
      // Typo tolerance is a fallback, never applied to reporting marks,
      // short words, or numeric identifiers.
      if (!scores.size) collect(index.search(q,{prefix,fuzzy:term=>/^[a-z]{5,}$/.test(term)?1:false}));
    }
    return scores;
  }
  window.rosterSearch = {roadInfo,roadOptionMatches,match};
})();
