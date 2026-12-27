/* Printable DCC quick reference. Data: roster inventory + verified JMRI snapshot + optional STT file. */
(function () {
  "use strict";
  const source = window.rosterJmriFunctions || {source:"No JMRI snapshot loaded", signatureKeys:[],links:{},records:{},roadAbbreviations:{}};
  const stt = window.rosterSttData?.byRosterId || {};
  const drafts = Object.create(null);
  const decoderAbbrev = {"Broadway Limited Imports":"BLI","Digitrax":"DX","SoundTraxx":"STX","Bachmann (OEM)":"Bach","ESU":"ESU","TCS":"TCS","Kato":"Kato","MRC":"MRC"};
  const fields = ["Road / No.","DCC Addr","Model","Decoder Mfg","STT Consist"];
  const fnNumbers = Array.from({length:32},(_,i)=>i);
  const columns = [...fields,...fnNumbers.map(i=>"F"+i)];
  const $ = id => document.getElementById(id);
  const h = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const cmp = (a,b)=>String(a).localeCompare(String(b),undefined,{numeric:true,sensitivity:"base"});
  const safeString = v => v == null ? "" : String(v);
  function modelLabel(d) {
    const m=d.model;
    if (m==="N700S Shinkansen") {
      const set=/Set\s+(\d+)/i.exec(d.desc)?.[1] || "";
      const role=d.modelMotor==="present"?"Motor":/car 1\)/i.test(d.desc)?"Lead":"End";
      return "N700S S"+set+" "+role;
    }
    if (m==="E001 Train Suite Shiki-Shima") return "E001 Shiki-Shima "+(d.modelMotor==="present"?"Motor":d.number==="E001-1"?"Lead":"End");
    if (m==="TGV Sud-Est") return m+(d.modelMotor==="present"?" Motor":" Sound end");
    if (d.road==="Southern Pacific" && d.scale==="N" && d.number==="4449") return m+(/Silver Railing/i.test(d.desc)?" Silver":" Black");
    return m;
  }
  function resolve(d,k) {
    // Only use identity-checked legacy links, or an explicit JMRI roster ID.
    const link=source.links[String(k)];
    const exact=d.jmriRosterId || (link && source.signatureKeys.every((key,i)=>safeString(d[key])===link.signature[i]) ? link.id : "");
    return {id:exact, record:exact ? source.records[exact] : null};
  }
  function getRows() {
    return (window.data || []).flatMap((d,k)=>{
      if(!(d.dccEquipment || d.power==="DCC")) return [];
      const {id,record}=resolve(d,k);
      const road=(source.roadAbbreviations[d.road]||d.road)+" "+d.number;
      const consist=id ? (Object.prototype.hasOwnProperty.call(drafts,id)?drafts[id]:safeString(stt[id]?.consistNumber)) : "";
      // Never assume an address from a road number. Blank labels mean no saved JMRI label.
      const fn=fnNumbers.map(i=>safeString(record?.labels?.[i] ?? record?.reference?.[i]));
      return [{k,scale:d.scale,road,model:modelLabel(d),fullModel:d.model,decoder:decoderAbbrev[d.decoderMfg]||d.decoderMfg||"",address:safeString(record?.address ?? d.dccAddress),longAddress:record?.longAddress,consist,fn,id,matched:!!record,hasSaved:!!record&&Object.keys(record.labels).length>0,decoderModel:d.decoderModel||"",ultimateRoad:d.road}];
    }).sort((a,b)=>cmp(a.scale,b.scale)||cmp(a.road,b.road)||cmp(a.address,b.address)||cmp(a.model,b.model));
  }
  const STATE={scale:"All",search:"",printMode:"split",edit:false};
  function visibleRows() {
    const terms=STATE.search.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return getRows().filter(r=>(STATE.scale==="All"||r.scale===STATE.scale) && terms.every(t=>[r.road,r.ultimateRoad,r.address,r.model,r.fullModel,r.decoder,r.decoderModel,r.id,r.consist,...r.fn].join(" ").toLowerCase().includes(t)));
  }
  // Print-only shortening: preserve the full saved text in the grid, tooltips and CSV.
  const replacements=[
    [/\bDirectional\b/gi,"Dir"],[/\bHeadlight\b/gi,"Headlt"],[/\bHeadlights\b/gi,"Headlts"],[/\bDitchlights\b/gi,"Ditch"],[/\bDitch Lights?\b/gi,"Ditch"],
    [/\bEmergency\b/gi,"Emerg"],[/\bIndependent\b/gi,"Ind"],[/\bDynamic\b/gi,"Dyn"],[/\bBrake\b/gi,"Brk"],[/\bBrakes\b/gi,"Brks"],
    [/\bCompressor\b/gi,"Comp"],[/\bCoupler\b/gi,"Cplr"],[/\bVolume\b/gi,"Vol"],[/\bWhistle\b/gi,"Whstl"],[/\bCrossing\b/gi,"Xing"],
    [/\bInterior\b/gi,"Int"],[/\bLighting\b/gi,"Ltg"],[/\bRelease\b/gi,"Rel"],[/\bFlange\b/gi,"Flng"],[/\bSqueal\b/gi,"Sql"],
    [/\bShunting\b/gi,"Shunt"],[/\bIsolation\b/gi,"Isol"],[/\bNotching\b/gi,"Notch"],[/\bReverser\b/gi,"Rev"],[/\bInjector\b/gi,"Inj"],
    [/\bAutomatic\b/gi,"Auto"],[/\bWater\b/gi,"Wtr"],[/\bStation\b/gi,"Stn"],[/\bPassenger\b/gi,"Pass"],[/\bMaint(?:enance)?\b/gi,"Maint"],
    [/\bNumber\b/gi,"Num"],[/\bNumbers\b/gi,"Nums"],[/\bEngine\b/gi,"Eng"],[/\bShutters\b/gi,"Shut"],[/\bSteam\b/gi,"Stm"],[/\bGenerator\b/gi,"Gen"]
  ];
  function shortFn(value) {return replacements.reduce((s,[re,rep])=>s.replace(re,rep),value);}
  function shortModel(m) {return m.replace(/^(EMD|ALCO|GE|Siemens|Budd|BLW)\s+/i,"").replace("Class ","").replace("Gallery Bi-Level Cab-Coach","BiLevel Cab").replace("Pacific Surfliner Cab Coach","Surfliner Cab").replace("BiLevel Commuter Cab Car","BiLevel Cab").replace("Corrugated baggage car (F7 sound)","F7 sound baggage").replace("USRA Heavy ","").replace("USRA Light ","");}
  const headerLabels=["Road / No.","DCC Addr","Model","Dec. Mfg","STT Consist"];
  function table(rows,nums,printing=false) {
    const headers=[...headerLabels,...nums.map(i=>"F"+i)];
    const colgroup='<colgroup>'+["road","addr","model","dec","stt",...nums.map(()=>"function")].map(c=>'<col class="fr-col-'+c+'">').join("")+'</colgroup>';
    const body=rows.map(r=>{
      const addressTitle=r.matched?"JMRI "+r.id+"; "+(r.longAddress?"long":"short")+" address":"Address not reconciled against JMRI";
      const consist=STATE.edit&&!printing&&r.id&&r.matched?'<input class="fr-consist-input" aria-label="STT consist for '+h(r.road)+'" data-res-id="'+h(r.id)+'" value="'+h(r.consist)+'" maxlength="32" spellcheck="false">':h(r.consist);
      return '<tr class="'+(r.matched?"":"fr-unmatched")+'"><th scope="row" title="'+h(r.id||"No verified JMRI identity")+'">'+h(r.road)+'</th><td class="fr-address" title="'+h(addressTitle)+'">'+h(r.address)+'</td><td title="'+h(r.fullModel+" | "+r.decoderModel)+'">'+h(printing?shortModel(r.model):r.model)+'</td><td title="'+h(r.decoderModel)+'">'+h(r.decoder)+'</td><td class="fr-consist">'+consist+'</td>'+nums.map(i=>'<td class="fr-fn'+(r.fn[i]?"":" fr-empty")+'" title="'+h(r.fn[i])+'">'+h(printing?shortFn(r.fn[i]):r.fn[i])+'</td>').join("")+'</tr>';
    }).join("");
    return '<table class="fr-table '+(printing?"fr-print-table":"")+'">'+colgroup+'<thead><tr>'+headers.map(t=>'<th scope="col">'+h(t)+'</th>').join("")+'</tr></thead><tbody>'+body+'</tbody></table>';
  }
  const scalesOf=rows=>["N","HO",...new Set(rows.map(r=>r.scale).filter(s=>s!=="N"&&s!=="HO"))].filter(s=>rows.some(r=>r.scale===s));
  function renderGrid() {
    const rows=visibleRows();
    $("fr-count").textContent=rows.length+" DCC roster entries"+(STATE.scale==="All"?" (N / HO)":" ("+STATE.scale+")");
    const blanks=rows.filter(r=>!r.hasSaved).length, unchecked=rows.filter(r=>!r.matched).length;
    $("fr-note").textContent=source.source+" · Saved JMRI labels: "+(rows.length-blanks)+" of "+rows.length+" entries. Blank = no saved label; * = published FL12 F0 default. Blank STT = not supplied."+ (unchecked?" "+unchecked+" entries lack a reconciled JMRI identity.":"");
    $("fr-tables").innerHTML=scalesOf(rows).map(s=>'<section class="fr-scale"><h2>'+h(s)+' scale</h2><div class="fr-scroll" tabindex="0" aria-label="'+h(s)+' scale function spreadsheet">'+table(rows.filter(r=>r.scale===s),fnNumbers)+'</div></section>').join("")||'<p>No matching DCC entries.</p>';
    $("fr-edit-consists").setAttribute("aria-pressed",String(STATE.edit));
    $("fr-edit-consists").textContent=STATE.edit?"Done editing":"Edit STT consists";
    $("fr-save-stt").hidden=!STATE.edit&&!Object.keys(drafts).length;
    $("fr-edit-hint").hidden=!STATE.edit;
    $("fr-print").disabled=!rows.length;
    $("fr-csv").disabled=!rows.length;
  }
  function renderPrint() {
    const rows=visibleRows();
    const mode=STATE.printMode;
    const bands=mode==="all"?[fnNumbers]:mode==="low"?[fnNumbers.slice(0,16)]:mode==="high"?[fnNumbers.slice(16)]:[fnNumbers.slice(0,16),fnNumbers.slice(16)];
    const note="* = FL12 factory F0 default (no saved label). Blank = no saved label / STT consist not supplied. DX=Digitrax; STX=SoundTraxx; BLI=Broadway Limited; Bach=Bachmann OEM.";
    $("fr-print-document").innerHTML=scalesOf(rows).map(s=>bands.map(nums=>{
      const group=rows.filter(r=>r.scale===s);
      return '<section class="fr-print-band '+(nums.length===32?"fr-dense":"")+'"><h1>MAAz28 DCC Functions — '+h(s)+' scale · F'+nums[0]+'–F'+nums[nums.length-1]+'</h1><p class="fr-print-notes">'+h(group.length+" entries · "+source.source+" · "+note)+'</p>'+table(group,nums,true)+'</section>';
    }).join("")).join("");
  }
  const csvCell=v=>{const text=String(v??""); const safe=/^[=+@-](?=\S)/.test(text)?"'"+text:text; return '"'+safe.replace(/"/g,'""')+'"';};
  function csvText(rows) {
    // Scale is included in the first field (not an extra column) to disambiguate HO/N when combined.
    return "\uFEFF"+[columns,...rows.map(r=>[(STATE.scale==="All"?r.scale+" ":"")+r.road,r.address,r.model,r.decoder,r.consist,...r.fn])].map(row=>row.map(v=>csvCell(v)).join(",")).join("\r\n")+"\r\n";
  }
  function download(name,content,type) {
    const url=URL.createObjectURL(new Blob([content],{type}));
    const a=document.createElement("a"); a.href=url; a.download=name; document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function exportStt() {
    const out={...(window.rosterSttData||{}),schemaVersion:1,byRosterId:{...stt}};
    for(const [id,value] of Object.entries(drafts)) {
      out.byRosterId[id]={...(out.byRosterId[id]||{}),consistNumber:value};
    }
    download("roster_stt_data.js","// Replaceable STT data; keys are exact JMRI roster IDs.\nwindow.rosterSttData = "+JSON.stringify(out,null,2)+";\n","text/javascript;charset=utf-8");
    $("fr-status").textContent="Downloaded roster_stt_data.js. Replace that file in your Google Roster Project to retain the edits.";
  }
  function openReference() {
    $("dcc-functions").hidden=false;
    document.body.classList.add("fr-open");
    renderGrid();
    $("fr-back").focus();
  }
  function closeReference() {
    $("dcc-functions").hidden=true;
    document.body.classList.remove("fr-open");
    $("open-dcc-functions").focus();
  }
  function init() {
    const anchor=document.querySelector(".view-switch");
    if(!anchor || $("open-dcc-functions"))return;
    const btn=document.createElement("button");
    btn.type="button";btn.id="open-dcc-functions";btn.textContent="DCC Function Sheet";btn.className="fr-open-button";btn.addEventListener("click",openReference);anchor.appendChild(btn);
    const page=document.createElement("section"); page.id="dcc-functions";page.hidden=true;
    page.innerHTML='<header class="fr-head"><button id="fr-back" type="button">← Back to roster</button><div><h1>DCC Function Quick Reference</h1><p id="fr-note"></p></div></header>'+
      '<div class="fr-toolbar"><label>Scale <select id="fr-scale"><option value="All">All scales</option><option value="N">N scale</option><option value="HO">HO scale</option></select></label>'+
      '<label class="fr-search">Find <input id="fr-search" type="search" placeholder="Road / number / address / model / key"></label>'+
      '<label>Print layout <select id="fr-print-mode"><option value="split">Readable — F0–15 + F16–31</option><option value="all">Compact — F0–31 on one sheet width</option><option value="low">F0–15 only</option><option value="high">F16–31 only</option></select></label>'+
      '<button id="fr-print" type="button">Print / PDF</button><button id="fr-csv" type="button">Export CSV</button>'+
      '<button id="fr-edit-consists" type="button" aria-pressed="false">Edit STT consists</button><button id="fr-save-stt" type="button" hidden>Download STT data file</button></div>'+
      '<p id="fr-edit-hint" hidden>Edit STT cells, then download roster_stt_data.js and replace it in your Google Roster Project. Edits are not written to disk automatically.</p>'+
      '<div class="fr-meta"><strong id="fr-count"></strong><span>DX = Digitrax · STX = SoundTraxx · BLI = Broadway Limited · Bach = Bachmann OEM</span></div><p id="fr-status" role="status"></p>'+
      '<div id="fr-tables"></div><div id="fr-print-document" aria-hidden="true"></div>';
    document.body.appendChild(page);
    $("fr-back").addEventListener("click",closeReference);
    $("fr-scale").addEventListener("change",e=>{STATE.scale=e.target.value;renderGrid();});
    $("fr-search").addEventListener("input",e=>{STATE.search=e.target.value;renderGrid();});
    $("fr-print-mode").addEventListener("change",e=>{STATE.printMode=e.target.value;});
    $("fr-print").addEventListener("click",()=>{renderPrint();window.print();});
    $("fr-csv").addEventListener("click",()=>download("DCC_Function_Quick_Reference_"+STATE.scale+".csv",csvText(visibleRows()),"text/csv;charset=utf-8"));
    $("fr-edit-consists").addEventListener("click",()=>{STATE.edit=!STATE.edit;renderGrid();});
    $("fr-save-stt").addEventListener("click",exportStt);
    $("fr-tables").addEventListener("input",e=>{if(e.target.classList.contains("fr-consist-input")){drafts[e.target.dataset.resId]=e.target.value.trim();$("fr-save-stt").hidden=false;}});
    window.addEventListener("beforeprint",()=>{if(document.body.classList.contains("fr-open"))renderPrint();});
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("fr-open"))closeReference();});
  }
  window.rosterDccReference={getRows,visibleRows,csvText,renderPrint};
  // Static index loads this after all roster records; initialize once.
  if(document.readyState==="loading")window.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
