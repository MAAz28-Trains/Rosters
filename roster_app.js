

let section='All',page=0,view='cards';try{if(localStorage.getItem('maaz28CollectionView')==='list')view='list'}catch(e){}const DISPLAY_DEFAULTS={section:false,photo:true,avatar:true,scale:true,kind:true,road:true,number:true,model:true,mfg:true,catalog:true,desc:true,power:true,length:true,lighting:true,interior:true,decoderMfg:true,decoderModel:true,qty:true,photoReference:true,comments:false};let display={...DISPLAY_DEFAULTS};try{const saved=JSON.parse(localStorage.getItem('maaz28CollectionDisplay')||'null');if(saved&&typeof saved==='object')display={...DISPLAY_DEFAULTS,...saved}}catch(e){}const per=30,$=id=>document.getElementById(id);const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const tabs=[['All','All Equip'],['HO','HO'],['N','N'],['Rolling stock','Rolling Stock'],['DC','DC'],['DCC','DCC']];const selected=new Set(tabs.slice(1).map(x=>x[0]));function base(){const scales=selected.has('HO')||selected.has('N'),dc=selected.has('DC'),dcc=selected.has('DCC'),stock=selected.has('Rolling stock'),power=dc||dcc;return data.filter(d=>{if(!selected.size)return false;if(scales&&!selected.has(d.scale))return false;if(stock&&d.rollingStock)return true;if(dcc&&d.dccEquipment)return true;if(dc&&d.power==='DC'&&!d.rollingStock)return true;if(dc&&dcc&&d.power==='Battery-powered')return true;if(!power&&!stock&&scales)return d.section!=='Rolling stock'&&(!d.rollingStock||d.modelMotor==='present');return false;})}const filterDefs={road:'Road names',model:'Locomotive models',kind:'Equipment types',mfg:'Model manufacturers',decoderMfg:'Decoder manufacturers',decoderModel:'Decoder models'};
const filterKeys=Object.keys(filterDefs), chosen=Object.fromEntries(filterKeys.map(k=>[k,new Set()]));
const filterOptions=Object.fromEntries(filterKeys.map(k=>[k,[]]));let openFilter=null;
// Group equivalent road-name spellings for filtering only, without altering the source records.
function roadGroup(v){return window.rosterSearch.roadInfo(v)?.label||null;}
// A/B variant groups are derived generically from actual model values, not hardcoded family buttons.
function modelGroup(v){const m=v.match(/^(.*\b[A-Z]+[0-9]+)[AB]$/i);return m?m[1]:null;}
function optionList(k){const vals=[...new Set(base().filter(d=>k!=='model'||d.section!=='Rolling stock').map(d=>String(d[k]??'')).filter(Boolean))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'}));const groups=new Map();if(k==='road'||k==='model')for(const v of vals){const g=k==='road'?roadGroup(v):modelGroup(v);if(g){if(!groups.has(g))groups.set(g,[]);groups.get(g).push(v);}}if(k==='model')for(const [g,vs] of groups){const exact=vals.find(v=>v.toLowerCase()===g.toLowerCase());if(exact&&!vs.includes(exact))vs.unshift(exact);}
const grouped=new Set(),out=[];for(const [g,vs] of groups){if(k==='model'&&vs.length<2)continue;vs.forEach(v=>grouped.add(v));out.push({label:g,values:vs,group:k==='model',children:k==='model'?vs:[],...(k==='road'?{road:true,railroadId:window.rosterSearch.roadInfo(vs[0]).id,aliases:window.rosterSearch.roadInfo(vs[0]).aliases}:{})});}for(const v of vals)if(!grouped.has(v))out.push({label:v,values:[v],group:false,children:[],...(k==='road'?{road:true,aliases:[v]}:{})});return out.sort((a,b)=>a.label.localeCompare(b.label,undefined,{numeric:true,sensitivity:'base'}));}
function filterSummary(k){const sel=chosen[k],opts=filterOptions[k];if(!sel.size)return 'All '+filterDefs[k].toLowerCase();const labels=[];for(const o of opts){const n=o.values.filter(v=>sel.has(v));if(n.length===o.values.length)labels.push(o.label);else labels.push(...n);}return labels.length<=2?labels.join(' + '):`${labels.length} selected`;}
function updateFilterButton(k){const btn=$(k+'Filter').querySelector('.filter-toggle'),label=filterSummary(k);btn.firstElementChild.textContent=label;btn.title=filterDefs[k]+': '+label;btn.classList.toggle('has-selection',chosen[k].size>0);btn.setAttribute('aria-label',filterDefs[k]+': '+label);$('clearFilters').disabled=!filterKeys.some(key=>chosen[key].size);}
function closeFilter(focus=false){if(!openFilter)return;const slot=$(openFilter+'Filter'),btn=slot.querySelector('.filter-toggle');slot.querySelector('.filter-pop').hidden=true;btn.setAttribute('aria-expanded','false');openFilter=null;if(focus)btn.focus();}
function optionMatches(o,q){if(o.road)return window.rosterSearch.roadOptionMatches(o,q);const norm=v=>v.toLowerCase().replace(/[^a-z0-9]/g,'');return !q||[o.label,...o.values].some(v=>v.toLowerCase().includes(q)||(norm(q)&&norm(v).includes(norm(q))));}
function paintOptions(k){const slot=$(k+'Filter'),area=slot.querySelector('.filter-options'),q=slot.querySelector('.filter-search').value.toLowerCase().trim();const opts=filterOptions[k].filter(o=>optionMatches(o,q));area.replaceChildren();function add(label,values,cls){const row=document.createElement('label');row.className='filter-option '+cls;const cb=document.createElement('input');cb.type='checkbox';const n=values.filter(v=>chosen[k].has(v)).length;cb.checked=n===values.length;cb.indeterminate=n>0&&n<values.length;cb.addEventListener('change',()=>{values.forEach(v=>cb.checked?chosen[k].add(v):chosen[k].delete(v));changedFilter(k);});const span=document.createElement('span');span.textContent=label;row.append(cb,span);area.append(row);}for(const o of opts){add(o.label+(o.group?' (all variants)':''),o.values,o.group?'group':'');if(o.group)for(const v of o.children)if(!q||o.label.toLowerCase().includes(q)||v.toLowerCase().includes(q))add(v,[v],'child');}if(!opts.length){const e=document.createElement('div');e.className='filter-empty';e.textContent='No matching options';area.append(e);}slot.querySelector('.filter-count').textContent=chosen[k].size?`${chosen[k].size} value${chosen[k].size===1?'':'s'} selected`:'All included';}
function changedFilter(k){const area=$(k+'Filter').querySelector('.filter-options'),top=area.scrollTop;paintOptions(k);area.scrollTop=top;updateFilterButton(k);page=0;render();}
function initFilter(k){const slot=$(k+'Filter');slot.innerHTML=`<button type="button" class="filter-toggle" aria-expanded="false" aria-controls="${k}Options"><span></span><span aria-hidden="true">▾</span></button><div class="filter-pop" id="${k}Options" hidden><input type="search" class="filter-search" placeholder="Find ${filterDefs[k].toLowerCase()}…" aria-label="Find ${filterDefs[k].toLowerCase()}"><div class="filter-tools"><button type="button" data-filter-all>Select matching</button><button type="button" data-filter-clear>Clear selections</button></div><div class="filter-options" role="group" aria-label="${filterDefs[k]}"></div><div class="filter-foot"><span class="filter-count" aria-live="polite"></span><button type="button" data-filter-done>Done</button></div></div>`;const btn=slot.querySelector('.filter-toggle'),pop=slot.querySelector('.filter-pop'),search=slot.querySelector('.filter-search');btn.onclick=()=>{if(openFilter===k){closeFilter();return;}closeFilter();openFilter=k;pop.hidden=false;btn.setAttribute('aria-expanded','true');search.value='';paintOptions(k);search.focus();};search.oninput=()=>paintOptions(k);slot.querySelector('[data-filter-all]').onclick=()=>{const q=search.value.toLowerCase().trim();for(const o of filterOptions[k])if(optionMatches(o,q))o.values.forEach(v=>chosen[k].add(v));changedFilter(k);};slot.querySelector('[data-filter-clear]').onclick=()=>{chosen[k].clear();changedFilter(k);};slot.querySelector('[data-filter-done]').onclick=()=>closeFilter(true);}
function filters(){closeFilter();for(const k of filterKeys){if(!$(k+'Filter').firstElementChild)initFilter(k);filterOptions[k]=optionList(k);const valid=new Set(filterOptions[k].flatMap(o=>o.values));for(const v of chosen[k])if(!valid.has(v))chosen[k].delete(v);updateFilterButton(k);}}
function matchesFilters(d){return filterKeys.every(k=>!chosen[k].size||((k!=='model'||d.section!=='Rolling stock')&&chosen[k].has(String(d[k]??''))));}
$('clearFilters').onclick=()=>{closeFilter();for(const k of filterKeys){chosen[k].clear();updateFilterButton(k);}page=0;render();};
document.addEventListener('click',e=>{if(openFilter&&!e.target.closest('.filter-slot'))closeFilter();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openFilter){e.preventDefault();closeFilter(true);}});
function nav(){ $('nav').innerHTML=tabs.map(([v,l])=>{const on=v==='All'?selected.size===5:selected.has(v);return `<button data-tab="${v}" class="${on?'active':''}" aria-pressed="${on}">${l}</button>`}).join('');$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{const v=b.dataset.tab;if(v==='All'){if(selected.size===5)return;tabs.slice(1).forEach(x=>selected.add(x[0]));}else if(selected.has(v))selected.delete(v);else selected.add(v);page=0;nav();filters();render()})}const MISSING_PHOTO="Images Unavailable";const failedPhotos=new Set();function hasPhoto(d){return !!((window.collectionMedia||{})[d.mediaKey]||{}).photo&&!failedPhotos.has(d.mediaKey)}function missingPhoto(){return `<span class="photo-unavailable">${MISSING_PHOTO}</span>`}function extraRosterPhoto(d){if(d.mediaKey!=='n-0123')return '';const k='stock-image17.png',m=window.collectionMedia[k];if(!m||!m.photo||failedPhotos.has(k))return '';return `<a class="media-link" href="#" data-photo="${k}" aria-label="Enlarge additional roster photograph"><img class="photo" loading="lazy" referrerpolicy="no-referrer" src="${esc(m.photo)}" alt="Amtrak 6907 additional original roster photo"></a>`;}function media(d){const m=(window.collectionMedia||{})[d.mediaKey]||{};const photo=(display.photo&&hasPhoto(d))?`<a class="media-link" href="#" data-photo="${esc(d.mediaKey)}" aria-label="Enlarge photograph"><img class="photo" loading="lazy" referrerpolicy="no-referrer" src="${esc(m.photo)}" alt="${esc([d.road,d.number,d.model].join(' '))}"></a>`:'';const avatar=(display.avatar&&m.avatar)?`<img class="avatar" loading="lazy" referrerpolicy="no-referrer" src="${esc(m.avatar)}" alt="Roster avatar">`:'';const note=(m.imageNote&&(photo||avatar))?`<span class="image-note">${m.reviewOnly?"Online reference · ":"Roster reference · "}${esc(m.imageNote)} · <a href="${m.reviewOnly?esc(m.source):'#'}" ${m.reviewOnly?'target="_blank" rel="noopener noreferrer"':'hidden'}>Source</a></span>`:"";const ref=(display.photo&&d.section==='N'&&['DC','Battery-powered'].includes(d.power)&&d.photoReference&&/^https:\/\//i.test(d.photoReference))?`<a class="photo-reference" href="${esc(d.photoReference)}" target="_blank" rel="noopener noreferrer">Model reference (external)</a>`:'';return photo+(display.photo?extraRosterPhoto(d):'')+note+(display.photo&&!hasPhoto(d)?missingPhoto():'')+ref;}const listFields=[['section','Collection'],['scale','Scale'],['kind','Equipment type'],['road','Railroad'],['number','Road number'],['model','Model'],['mfg','Model manufacturer'],['catalog','Catalog number'],['desc','Description / livery'],['comments','Comments'],['power','DC / DCC'],['length','Length'],['lighting','Lighting'],['interior','Interior'],['decoderMfg','Decoder manufacturer'],['decoderModel','Decoder model'],['qty','Quantity'],['photo','Photo'],['avatar','Avatar']];const cardFieldLabels={section:'Collection (List only)',photo:'Photos',avatar:'Avatars',scale:'Scale',kind:'Equipment type',road:'Railroad',number:'Road number',model:'Model',mfg:'Manufacturer',catalog:'Catalog',desc:'Description / livery',power:'DC / DCC',length:'Length',lighting:'Lighting',interior:'Interior',decoderMfg:'Decoder manufacturer',decoderModel:'Decoder model',qty:'Quantity',comments:'Comments'};const displayFieldOrder=['section','photo','avatar','scale','kind','road','number','model','mfg','catalog','desc','power','length','lighting','interior','decoderMfg','decoderModel','qty','comments'];function persistDisplay(){try{localStorage.setItem('maaz28CollectionDisplay',JSON.stringify(display))}catch(e){}}function shown(key){return !!display[key]}function setDisplayMode(mode){if(mode==='all'){displayFieldOrder.forEach(k=>display[k]=true)}else if(mode==='compact'){display={...display,section:false,avatar:false,catalog:false,desc:false,length:false,lighting:false,interior:false,decoderMfg:false,decoderModel:false,qty:false,photoReference:false,comments:false}}else{display={...DISPLAY_DEFAULTS}}persistDisplay();render()}function displaySummary(){const count=displayFieldOrder.filter(k=>display[k]).length;return `${count} fields shown`}function renderDisplayPanel(){const panel=$('displayPanel');if(!panel)return;panel.innerHTML=`<div class="display-actions"><button type="button" data-display-preset="compact">Compact</button><button type="button" data-display-preset="all">Select all</button><button type="button" data-display-preset="default">Reset default</button></div><div class="display-grid">${displayFieldOrder.map(key=>`<label><input type="checkbox" data-display-field="${key}" ${display[key]?'checked':''}> <span>${esc(cardFieldLabels[key])}</span></label>`).join('')}</div><div class="display-footer"><p class="display-note">Hidden fields stay searchable and sortable.</p><button type="button" data-display-done>Done</button></div>`;$('displaySummary').textContent=displaySummary()}
let sortDir=1,previousSearchSort=null;const collator=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'});const sortLabels={road:'Railroad / road number',photo:'Photo availability',avatar:'Avatar availability'};
$('sort').innerHTML=[['relevance','Search relevance'],...listFields].map(([k,label])=>`<option value="${k}">${esc(sortLabels[k]||label)}</option>`).join('');$('sort').value='road';
function sortValue(d,k){if(k==='photo')return hasPhoto(d)?1:0;if(k==='avatar')return (window.collectionMedia[d.mediaKey]||{}).avatar?1:0;if(k==='model')return d.model||d.kind;return d[k]??'';}
function compareRows(a,b,k){let x=sortValue(a,k),y=sortValue(b,k);const empty=v=>v===''||v==null;if(empty(x)!==empty(y))return empty(x)?1:-1;let n=typeof x==='number'&&typeof y==='number'?x-y:collator.compare(String(x),String(y));if(n)return n*sortDir;if(k==='road')return collator.compare(a.number,b.number)*sortDir;return collator.compare(a.road,b.road)||collator.compare(a.number,b.number);}
function changeSort(k,reverseIfSame){if($('sort').value===k&&reverseIfSame)sortDir*=-1;else if($('sort').value!==k){$('sort').value=k;sortDir=1;}page=0;render();}
function listTable(rows){if(!rows.length)return '<p>No matching entries.</p>';const fields=listFields.filter(([key])=>shown(key));const actionIndex=fields.findIndex(([key])=>key==='model');const hasActions=rows.some(d=>d.section!=='Rolling stock');const labels={section:'Collection',scale:'Scale',kind:'Type',road:'Railroad',number:'Road #',model:'Model',mfg:'Maker',catalog:'Catalog #',desc:'Description / livery',power:'Power',decoderMfg:'Decoder mfr.',decoderModel:'Decoder',qty:'Qty'};const actionHead=hasActions?'<th scope="col" class="action-head">Reference</th>':'';const wide=new Set(['section','road','model','catalog','desc','decoderModel','comments']);const short=new Set(['scale','number','qty','power','length']);if(!fields.length)return '<p>No visible columns selected. Use Display ▾ to choose columns.</p>';return `<div class="table-wrap" tabindex="0" role="region" aria-label="Collection roster table, scroll for more columns"><table class="roster-table" aria-label="Collection roster"><thead><tr>${actionIndex<0?actionHead:''}${fields.map(([key,label],i)=>`<th scope="col" title="${esc(label)}"${$('sort').value===key?` aria-sort="${sortDir===1?'ascending':'descending'}"`:''}><button type="button" data-sort="${key}">${esc(labels[key]||label)}<span class="sort-indicator" aria-hidden="true">${$('sort').value===key?(sortDir===1?'↑':'↓'):'↕'}</span></button></th>${i===actionIndex?actionHead:''}`).join('')}</tr></thead><tbody>${rows.map(d=>{const action=hasActions?`<td class="train-details-cell">${trainDetailsButton(d).replace('>Train Details<',' title="Train Details">Details<').replace('>Decoder Setup<',' title="Decoder Setup">Setup<')}</td>`:'';return `<tr>${actionIndex<0?action:''}${fields.map(([key],i)=>{let value=d[key];let html='';let classes=key==='comments'?'comment-cell':wide.has(key)?'wide':short.has(key)?'short':'';if(key==='model')value=d.model||d.kind;if(key==='photo'||key==='avatar'){const m=(window.collectionMedia||{})[d.mediaKey]||{};value=key==='photo'&&!hasPhoto(d)?'':m[key];classes='media-cell';if(value)html=key==='photo'?`<a href="#" data-photo="${esc(d.mediaKey)}" aria-label="Enlarge photograph"><img class="photo" loading="lazy" referrerpolicy="no-referrer" src="${esc(value)}" alt="${esc([d.road,d.number,d.model].join(' '))}"></a>`:`<img class="avatar" loading="lazy" referrerpolicy="no-referrer" src="${esc(value)}" alt="Roster avatar">`;else if(key==='photo')html=missingPhoto();if(key==='photo')html+=extraRosterPhoto(d);}else if(value!==undefined&&value!==null&&value!==''){html=esc(value);}if(key==='photo'&&hasPhoto(d)){const note=(window.collectionMedia[d.mediaKey]||{});if(note.imageNote)html+=`<details class="image-note"><summary>Image note</summary>${note.reviewOnly?"Online reference · ":"Roster reference · "}${esc(note.imageNote)}</details>`;}return `<td data-field="${key}" class="${classes}${html?'':' empty'}">${html||'—'}</td>${i===actionIndex?action:''}`;}).join('')}</tr>`;}).join('')}</tbody></table></div>`;}function setView(next){view=next;try{localStorage.setItem('maaz28CollectionView',view)}catch(e){}render()}
function searchScores(q){return window.rosterSearch.match(data,q,stage2Facts,hasPhoto,failedPhotos.size);}
function render(){refreshRosterStats();const q=$('q').value.trim();if(q&&!previousSearchSort){previousSearchSort={key:$('sort').value,dir:sortDir};$('sort').value='relevance';sortDir=1;}else if(!q&&previousSearchSort){if($('sort').value==='relevance'){$('sort').value=previousSearchSort.key;sortDir=previousSearchSort.dir;}previousSearchSort=null;}$('sort').querySelector('option[value="relevance"]').disabled=!q;const scores=q?searchScores(q):null;let rows=base().filter(d=>matchesFilters(d)&&(!scores||scores.has(d)));let k=$('sort').value;rows.sort((a,b)=>k==='relevance'&&scores?((scores.get(b)-scores.get(a))*sortDir||compareRows(a,b,'road')):compareRows(a,b,k==='relevance'?'road':k));$('sortDirection').textContent=k==='relevance'?(sortDir===1?'Best matches first':'Least relevant first'):(sortDir===1?'↑ Ascending':'↓ Descending');$('sortDirection').setAttribute('aria-label',k==='relevance'?(sortDir===1?'Best matches first. Reverse relevance order':'Least relevant first. Restore best matches first'):(sortDir===1?'Ascending. Switch to descending':'Descending. Switch to ascending'));$('displaySummary').textContent=displaySummary();let pages=Math.max(1,Math.ceil(rows.length/per));page=Math.min(page,pages-1);$('count').textContent=`${rows.length} catalog entries · ${rows.reduce((s,d)=>s+d.qty,0)} roster items`; $('viewCards').setAttribute('aria-pressed',String(view==='cards'));$('viewList').setAttribute('aria-pressed',String(view==='list'));$('listHint').hidden=view!=='list';$('cards').className=view==='list'?'':'cards';document.querySelector('main').classList.toggle('list-mode',view==='list');const visible=rows.slice(page*per,(page+1)*per);$('cards').innerHTML=view==='list'?listTable(visible):visible.map(d=>{const tagBits=[display.scale?d.scale:'',display.power?d.power:'',display.kind?d.kind:''].filter(Boolean);const roadBits=[display.road?d.road:'',display.number&&d.number?'#'+d.number:''].filter(Boolean);const makerBits=[display.mfg?d.mfg:'',display.catalog?(d.catalog||((d.road==='Western Pacific'&&d.number==='1776'&&d.scale==='HO')?'Catalog unconfirmed':'')):''].filter(Boolean);const maker=makerBits.length===2&&makerBits[1].toLowerCase().startsWith(makerBits[0].toLowerCase())?makerBits[1]:makerBits.join(' · ');const specs=[display.length&&d.length?'Length: '+d.length:'',display.lighting&&d.lighting?'Lighting: '+d.lighting:'',display.interior&&d.interior?'Interior: '+d.interior:'',display.qty&&d.qty>1?'Qty: '+d.qty:''].filter(Boolean);const dm=[display.decoderMfg?d.decoderMfg:'',display.decoderModel?d.decoderModel:''].filter(Boolean);const dec=dm.length===2&&dm[1].toLowerCase().startsWith(dm[0].toLowerCase())?dm[1]:dm.join(' · ');const m=(window.collectionMedia||{})[d.mediaKey]||{};const av=display.avatar&&m.avatar?`<img class="avatar" loading="lazy" referrerpolicy="no-referrer" src="${esc(m.avatar)}" alt="Roster avatar">`:'';const title=roadBits.join(' ')||(display.model?d.model:'')|| (display.kind?d.kind:'');const model=display.model&&d.model&&d.model!==title?d.model:'';return `<article class="card">${media(d)}${tagBits.length?`<span class="tag">${esc(tagBits.join(' · '))}</span>`:''}${title?`<span class="model">${esc(title)}</span>`:''}${model?`<span class="road">${esc(model)}</span>`:''}${maker?`<span class="meta">${esc(maker)}</span>`:''}${display.desc&&d.desc?`<span class="details">${esc(d.desc)}</span>`:''}${specs.length?`<span class="meta">${esc(specs.join(' · '))}</span>`:''}${dec?`<div class="decoder"><span>${esc(dec)}</span></div>`:''}${display.comments&&d.comments?`<details class="comment-box" open><summary>Comments</summary><div class="comment-text">${esc(d.comments)}</div></details>`:''}${av||trainDetailData[data.indexOf(d)]?`<div class="card-actions">${trainDetailsButton(d)}${av}</div>`:''}</article>`}).join('')||'<p>No matching entries.</p>'; $('page').textContent=`Page ${page+1} of ${pages}`;$('prev').disabled=page===0;$('next').disabled=page>=pages-1} function refreshRosterStats(){$('stats').innerHTML=[['HO Locomotive Roster',data.filter(d=>d.section==='HO')],['N Locomotive Roster',data.filter(d=>d.section==='N')],['Rolling stock',data.filter(d=>d.section==='Rolling stock')]].map(([l,r])=>`<div class="stat"><b>${r.reduce((s,d)=>s+d.qty,0)}</b><span>${l} roster items</span></div>`).join('');} refreshRosterStats();$('q').addEventListener('input',()=>{page=0;render()});$('sort').addEventListener('change',()=>{sortDir=1;page=0;render()});$('sortDirection').onclick=()=>{sortDir*=-1;page=0;render()};$('viewCards').onclick=()=>setView('cards');$('viewList').onclick=()=>setView('list');$('prev').onclick=()=>{page--;render()};$('next').onclick=()=>{page++;render()};$('displayToggle').onclick=(e)=>{e.stopPropagation();const hidden=$('displayPanel').hidden;$('displayPanel').hidden=!hidden;$('displayToggle').setAttribute('aria-expanded',String(hidden));if(hidden)renderDisplayPanel()};document.addEventListener('click',e=>{const menu=e.target.closest('.display-menu');if(!menu&&!$('displayPanel').hidden){$('displayPanel').hidden=true;$('displayToggle').setAttribute('aria-expanded','false')}});$('displayPanel').addEventListener('click',e=>{if(e.target.closest('[data-display-done]')){$('displayPanel').hidden=true;$('displayToggle').setAttribute('aria-expanded','false');$('displayToggle').focus();return;}const preset=e.target.closest('[data-display-preset]');if(preset){setDisplayMode(preset.dataset.displayPreset);window.b2Profile = b2Profile; window.data = data; window.operatingExamples = operatingExamples; window.fullRosterAdded = fullRosterAdded;
renderDisplayPanel();}});$('displayPanel').addEventListener('change',e=>{const box=e.target.closest('[data-display-field]');if(box){display[box.dataset.displayField]=box.checked;persistDisplay();render();window.b2Profile = b2Profile; window.data = data; window.operatingExamples = operatingExamples; window.fullRosterAdded = fullRosterAdded;
renderDisplayPanel();}});$('cards').addEventListener('click',e=>{const h=e.target.closest('[data-sort]');if(h){const x=$('cards').querySelector('.table-wrap');const left=x?x.scrollLeft:0;changeSort(h.dataset.sort,true);const next=$('cards').querySelector('.table-wrap');if(next)next.scrollLeft=left;const button=$('cards').querySelector(`[data-sort="${h.dataset.sort}"]`);if(button)button.focus({preventScroll:true});return;}const a=e.target.closest('[data-photo]');if(!a)return;e.preventDefault();const m=window.collectionMedia[a.dataset.photo];if(m&&m.photo){$('largePhoto').src=m.photo;$('photoDialog').showModal()}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('displayPanel').hidden){$('displayPanel').hidden=true;$('displayToggle').setAttribute('aria-expanded','false');$('displayToggle').focus();}});document.addEventListener('error',e=>{const im=e.target;if(im.tagName==='IMG'&&im.src.startsWith('https://')&&(im.classList.contains('photo')||im.classList.contains('avatar'))){if(im.classList.contains('photo')){const link=im.closest('[data-photo]');if(link){failedPhotos.add(link.dataset.photo);const msg=document.createElement('span');msg.className='photo-unavailable';msg.textContent=MISSING_PHOTO;link.replaceWith(msg);}}else{im.hidden=true;}}},true);$('closePhoto').onclick=()=>$('photoDialog').close();



let activeTrain=null,activeSection=0;
function trainDetailsButton(d){const k=data.indexOf(d);return trainDetailData[k]?`<span class="detail-actions"><button type="button" class="train-details-button" data-train-details="${k}">Train Details</button>${d.power==='DCC'?`<button type="button" class="train-details-button setup-link" data-train-details="${k}" data-setup="1">Decoder Setup</button>`:''}</span>`:''}
const tdSection=(title,rows,id='')=>rows?.length?`<section ${id?`id="${id}"`:''} class="spec-group"><h3>${esc(title)}</h3><dl>${rows.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></section>`:'';
const tdNote=v=>v?`<p class="review-note">${esc(v)}</p>`:'';
function tdLinks(urls){return [...new Set(urls.filter(Boolean))].map(u=>/^https?:\/\//.test(u)?`<p><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u)}</a></p>`:`<p>${esc(u)}</p>`).join('')}
function tableOf(head,rows){return `<div class="speed-scroll"><table class="train-speed-table"><thead><tr>${head.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x??'—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function is4449(d){return String(d.number)==='4449'&&/southern pacific/i.test(d.road)}
function speedProfile(d,t,f){const wp=t.setupKey==='wp1776',gs=is4449(d);let v={};for(const [a,b] of t.speeds||[])v[a]=b;const get=k=>v[k];let rows=[['Manufacturer design / rated maximum',gs?'110 vs 120 MPH — conflicting imported records; verification required':wp?'65 MPH with 62:15 (class reference; unit gearing unconfirmed)':get('Rated/design top speed (MPH)')?get('Rated/design top speed (MPH)')+' mph (historical gearing reference)':'—'],['Railroad-authorized maximum',get('Railroad-authorized maximum (MPH)')?get('Railroad-authorized maximum (MPH)')+' MPH (imported; verify route and era)':'—'],['Recommended model operating maximum','— — must reflect documented unit, service and era'],['Normal cruising speed / range',wp?'40–60 MPH on mainline (my research estimate)':'—'],['Freight service speed / range',wp?'40–65 MPH (imported class guidance); exact railroad limits not verified':'—'],['Passenger service speed / range','—'],['Average running / schedule speed',wp?'25–45 MPH overall in road freight (my planning estimate)':gs?'60–70 MPH (imported HO notes; basis and era unverified)':'—'],['Restricted / yard / grade speeds','—'],['Minimum continuous speed under load','—'],['Highest documented speed','—']];if(wp)rows=rows.filter(x=>x[0]!=='Passenger service speed / range');if(t.classKey==='emd_f3')rows=rows.map(x=>x[0]==='Minimum continuous speed under load'?[x[0],'12–24.5 MPH at continuous tonnage rating (varies by gearing; see table below)']:x);if(t.operatingProfile)rows=rows.map(([label,value])=>[label,t.operatingProfile[label]??value]);const sourced=(stage2Facts[data.indexOf(d)]||[]).filter(x=>x[0]==='Operating speeds');let h='<div id="td-speed">'+(sourced.length?'<section class="spec-group"><h3>Operating speeds — sourced evidence</h3><dl>'+sourced.map(x=>`<dt>${esc(x[1])}</dt><dd>${esc(x[2])}<span class="evidence">${esc(x[4])} · ${esc(x[5])}</span>${x[3].split(' | ').filter(u=>/^https?:\/\//.test(u)).map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">Source</a>`).join(' · ')}</dd>`).join('')+'</dl></section>':'')+tdSection('Operating speed reference — additional context',rows)+'</div>';if(t.speeds?.length)h+=tdSection('My earlier speed reference',t.speeds);if(get('Typical operating speeds'))h+=tdSection('Operating context',[['Service notes',get('Typical operating speeds')]]);if(get('Documented railroad class design rating'))h+=tdSection('Railroad class rating',[['Class rating',get('Documented railroad class design rating')]]);let gear=f.filter(x=>/gearing|gear ratio|design \/ maximum speed/i.test(x[1]));if(t.classKey==='emd_f3'){h+=`<section class="spec-group"><h3>EMD F3 gearing and continuous-load speed</h3>${tableOf(['Gear ratio','Maximum MPH','Minimum continuous MPH'],[['65:12',50,12],['62:15',65,15.5],['61:16',71,17],['60:17',77,18.5],['59:18',83,19.5],['58:19',89,21],['57:20',95,22.5],['56:21',102,24.5]])}<p class="review-note">Class ratings from EMD F3 manual, 40-inch wheels; minimum values apply at continuous tonnage rating, not a minimum driving speed. Exact unit gearing must be verified. <a href="${f3Manual}" target="_blank" rel="noopener noreferrer">Operating manual</a></p></section>`}else if(gear.length)h+=tdSection('Gearing and class limits',gear.map(x=>[x[1],x[2]]));return h}
function equipment(d,t,g){let clean=g.filter(r=>!['Not applicable'].includes(r[3])&&!/^(HEP|Ditch lights \/ Mars light|Emergency light \/ cab \/ walkway lights)$/.test(r[1]));let out='';if(is4449(d))out+=tdSection('Audible signals and steam auxiliaries',[['Whistle','Steam whistle; several historical types recorded in my notes; the appropriate recording varies by era.'],['Air horn','Separate air horn documented on GS-series locomotives, including 4449.'],['Bell','ESU project documents a recording of 4449’s bell; physical type/era pending.'],['Dynamo and air pumps','ESU S0737 documents SP triple-dynamo and cross-compound pump recordings; verify physical configuration for represented era.']],'td-equipment');if(clean.length){out+=`<div id="td-equipment" class="spec-grid">${['Sound','Lighting'].map(cat=>tdSection(cat==='Sound'?'Audible signals, power and auxiliaries':'Lighting and visual signals',clean.filter(r=>r[0]===cat).map(r=>[r[1],r[2]+'\n'+r[3]]))).join('')}</div>`}return out}
function evidenceSections(k,decoder){const rows=(stage2Facts[k]||[]).filter(x=>x[0]!=='Operating speeds'&&(x[0]==='Decoder setup')===decoder);return [...new Set(rows.map(x=>x[0]))].map(cat=>{const rs=rows.filter(x=>x[0]===cat);return `<section class="spec-group"><h3>${esc(cat)} — sourced research</h3><dl>${rs.map(x=>`<dt>${esc(x[1])}</dt><dd>${esc(x[2])}<span class="evidence">${esc(x[4])} · ${esc(x[5])}</span>${x[3].split(' | ').filter(u=>/^https?:\/\//.test(u)).map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">Source</a>`).join(' · ')}</dd>`).join('')}</dl></section>`}).join('');}


function repairTable(title,head,rows){return rows.length?`<section class="spec-group"><h3>${esc(title)}${title.startsWith("Recommended decoder setup")?r7Count(rows.length+" setup recommendations"):""}</h3>${tableOf(head,rows)}</section>`:''}
function repairGuide(k,d,t,g,compact=false){const m=d.decoderModel||'',maker=d.decoderMfg||'',R=repairSources,srcs=[],sound=[],light=[],set=[],fx=[],cv=[],limits=[],notes=[];const add=(a,b,c)=>sound.push([a,b,c]);const l=(a,b,c)=>light.push([a,b,c]);const setting=(a,b,c)=>set.push([a,b,c]);const c=(a,b,c)=>cv.push([a,b,c]);const ref=(...a)=>srcs.push(...a);const steam=/steam|shay|mikado|pacific|challenger|big boy|4-8-4|4-8-8-4|4-6-2|4-6-6-4/i.test(d.kind+' '+d.model)&&!/southern pacific|western pacific/i.test(d.model);const fl=/FL12/i.test(m),em=/EM13/i.test(m),isB=/\bF[37]B\b|\bE8B\b/i.test(d.model),nonmotor=fl||/caboose|baggage|cab.coach/i.test(d.kind+' '+d.model),silent=fl||em||/lokpilot|\bD[HZ]126|DN1[2346]|K0D8|CN-GP|DCC On Board/i.test(m);const f=classResearch[t.classKey]||[],facts=stage2Facts[k]||[];const old=(t.class||[]).find(x=>/prime mover|power plant/i.test(x[0]));const engine=facts.find(x=>x[0]==='Specifications'&&/prime mover|power plant/i.test(x[1]));
if(!nonmotor){if(engine){add('Prime mover / power',engine[2],engine[4]);ref(...engine[3].split(' | '))}else if(old)add('Prime mover / power',old[1],'Imported class reference');}
for(const x of f){if(/air brakes|dynamic brakes|compressor|steam generator|HEP/i.test(x[1])){add(x[1],x[2],'Existing class research');ref(...x[3].split(' | '))}}
for(const x of facts){if(x[0]!=='Decoder setup'&&/air brakes|dynamic brakes|compressor|head.end power|HEP|steam generator|horn|whistle|bell|gyralight|gyralite|mars light|ditch lights/i.test(x[1])&&!sound.some(y=>y[0]===x[1])){(/light/i.test(x[1])?l:add)(x[1],x[2],x[4]);ref(...x[3].split(' | '))}}
if(g.length){sound.length=0;light.length=0;for(const x of g){if(x[3]==='Not applicable')continue;(x[0]==='Lighting'?l:add)(x[1],x[2],x[3]);ref(...x[4].split(' | '))}}
if(t.setupKey==='wp1776'){
ref(d.scale==='HO'?R.wpHO:R.wpN,R.wpManual,R.esu);if(d.scale==='HO'){const i=light.findIndex(x=>x[0]==='Class lights');if(i>=0)light[i]=['Class lights','HO Rivet Counter has operating tri-color class lights; use the color sequence appropriate to train status.','HO model specification'];l('Walkway / ground lighting','HO model provides these effects; use separately controlled outputs as wired.','HO model specification')}
setting('Prime mover','EMD 16-645E3 turbocharged','Use the roster-listed WP GP40 sound project for this scale; confirm loaded revision.');setting('Horn','Nathan M5R24','CV163 is the GP40 project horn selector. Exact M5R24 index not verified; retain correct factory selection or audition the loaded project.');setting('Bell','Frame-mounted railroad bell','CV164 selects bell in the GP40 project. Exact recording index unverified.');setting('Gyralite','Oscillating signal, low short hood','LokProgrammer output mode Gyra Light; choose the already wired signal output and preserve its color logic.');setting('Headlights / boards','Directional warm-white lights; independent boards','LokProgrammer Function mapping / Function outputs; preserve physical wiring.');setting('HEP','Off','Do not assign passenger HEP sound for this freight GP40.');if(d.scale==='N')setting('Class lights','Do not enable a nonexistent physical output','N model housings are non-operating per manufacturer.');notes.push('Road/era-specific equipment research restored. Selector numbers from the GP40 manual; not proof of the exact installed project mapping.');}
if(String(d.number)==='5334'&&/Norfolk Southern/i.test(d.road)){
sound.length=0;light.length=0;add('Prime mover','EMD 16-645E; 16-cylinder Roots-blown, 2,000 hp','EMD class specification; Athearn model reference');add('Horn','Leslie three-chime; exact three-chime subtype not established','Athearn NS road-specific description');add('Bell','12-inch pneumatic bell, underframe','EMD standard specification; confirm actual former CR unit');add('Air brakes','26L with self-lapping independent brake and 26F control valve','EMD standard specification');add('Compressor','Direct-coupled, water-cooled, two-stage three-cylinder; 254 cfm at 900 rpm','EMD standard specification, actual unit variant not established');add('Dynamic brakes','Available on class; confirm this unit and represented era before enabling','EMD optional equipment; no unit-specific proof');add('HEP','Not a passenger HEP locomotive; leave HEP mode off','Modeling recommendation for freight GP38-2');l('Front/rear headlights','Twin sealed beam; bright/dim capability','EMD class reference');l('Ditch lights','Front and rear pairs','Athearn NS model reference');l('Class lights','Retained on former Conrail units; both ends','Athearn NS model reference');l('Number boards','Lighted, both ends','Athearn NS model reference');l('Cab/ground lights','Class specification lists cab and ground lamps; model outputs unverified','EMD class reference');setting('Prime mover','EMD 645 16-cylinder non-turbo','CV123 = 2 in published 2020 GP38-2 Tsunami2 OEM chart; verify against your GN2208 revision before writing.');setting('Horn','Leslie 3-chime','CV120: related 2020 OEM chart offers RS3L=23, S3L=28, S3LR=38, RS3K=39. Exact NS subtype and your project index unresolved; audition, do not blindly write.');setting('Compressor','EMD shaft-driven','CV124 = 3 in referenced Tsunami2 EMD sound list; candidate, confirm OEM sound table.');setting('Bell','Pneumatic EMD bell','CV122 in Tsunami2; audition available mechanical bell variants.');setting('Headlights / ditch lights','Directional headlight; forward/rear ditch-light pairs, flash on horn only if appropriate','Tsunami2 Hyperlight output configuration; map physical left/right pairs separately.');setting('Class lights / boards','Independent on/off as wired','Flex-Map / Hyperlight output assignment; exact output wiring not established.');setting('HEP','Leave off','Do not enable HEP mode or assign generator sounds.');ref(R.ns,R.emd,R.nsOEM,R.nsOther,R.ts2,R.tsSound);notes.push('Athearn lists #5334 as ATHG71828; your roster has ATHG71929. The exact OEM table linked for #5334 could not be retrieved. Values below are explicitly conditional on the related OEM or EMD sound table, not confirmed GN2208 settings.');}
if(String(d.number)==='4501'&&/Southern/i.test(d.road)){
sound.length=0;light.length=0;add('Exhaust','Baldwin Ms 2-8-2, two cylinders; four exhaust beats per driver revolution','Prototype configuration; not the later USRA design');add('Whistle','Southern Princeton steptop three-chime; other whistles fitted during excursion years','Historical reference; choose represented era');add('Bell','Mechanical steam locomotive bell; exact recording and manufacturer not established','Unresolved physical variant');add('Air pump','8½-inch cross-compound compressor reported during 2013 restoration','Restoration report; earlier green era not confirmed');add('Auxiliaries','Dynamo, blower; stoker added during 2014 restoration','Restoration-era evidence; do not imply stoker was present in earlier green era');add('HEP','No onboard passenger HEP documented','Do not add diesel generator sound');l('Front headlight','Steady headlight; warm incandescent appearance recommended','Modeling recommendation; exact lamp and model wiring need confirmation');l('Signal lights','No Mars/Gyralite evidence established for represented model','Do not enable unverified oscillating effects');limits.push(['Railroad-authorized maximum','50 MPH — Southern Kentucky Division timetable, Sept. 4, 1983, printed p. 11']);limits.push(['Recommended model operating maximum','50 scale MPH for that excursion-era reference, lower where layout conditions require']);limits.push(['Recommended cruising range','25–35 scale MPH (modeling recommendation; not a railroad rule)']);setting('Whistle','Use factory locomotive-specific whistle as starting choice','CV224 = 0 is manual default; alternate recordings 1–2; exact BLI recording names not published in inspected manual.');setting('Bell','Use factory bell as starting choice','CV223 = 0 default; 1 selects alternate in technical manual.');setting('Chuff','Four beats per driver revolution','Retain synchronized factory chuff; check slowly before changing anything.');setting('Air pump','Cross-compound sound where available','BLI air-pump function; exact selectable recording not established. Do not substitute ESU project CVs.');setting('Headlight','Steady, directional where installed','Retain model-specific Pro Lighting control; verify output and brightness before changing.');ref(R.sou,R.souPump,R.souMuseum,R.souTimetable,R.bli,R.bliModel);notes.push('The BLI model is catalog 7862. Its commercial USRA label is retained; the prototype is a 1911 Baldwin Ms. Paragon4 steam manual includes N-scale exceptions.');}
if(fl){l('Directional head/tail lights','White at leading end, red at trailing end; reverse relative orientation for opposite cab','Kato FL12 function-only decoder');setting('F0','Head/tail lighting on/off','Test both travel directions with the actual set; preserve separate car identities.');c('CV29','Direction configuration','Change direction bit only if necessary; preserve other bits and current addressing.');ref(R.fl12);notes.push('Light-only decoder: no prime mover, motor or sound configuration.');}
else if(em){setting('Motor','Smooth coordinated acceleration with the trainset','EM13 motor-only decoder; tune on the complete trainset, not an end car.');c('CV29','Direction configuration','Preserve addressing bits; confirm motor direction matches end lights.');ref(R.em13);}
else if(/ESU/i.test(maker)&&/lok(sound|pilot)|nano|micro/i.test(m)){
if(!silent&&!t.setupKey&&old)setting('Engine sound',engine?.[2]||old[1],'Choose a compatible project for the actual prime mover; specific project selection is not yet established.');if(!nonmotor){c('CV3 / CV4','Acceleration / braking delay','Tune to train service and measured response; no universal value.');c('CV2 / CV5 / CV6','Start / maximum / mid speed','Use LokProgrammer motor/speed settings where supported; preserve existing speed curve until measured.');}c('Function outputs','Lamp effects','Select constant, dimming, Mars, Gyra or ditch-light mode only on the correct fitted output; adjust brightness to model.');c('Function mapping','Key, direction, conditions','Use LokProgrammer mapping; do not assign AUX numbers without wiring evidence.');if(!silent)c('Sound slots / volume','Project-specific sounds','Audition actual project; use its sound slot mapping. No universal horn index across all projects.');ref(R.esu);}
else if(/Broadway/i.test(maker)&&/paragon\s*4/i.test(m)&&steam&&!/Diesel/i.test(m)){
if(String(d.number)!=='4501'){setting('Whistle','Factory locomotive-specific recording','CV224 = 0 default; alternate 1–2 if appropriate.');setting('Bell','Factory locomotive-specific recording','CV223 = 0 default; 1 alternate.');}c('CV223 / CV224','Bell / whistle selection','0 is manual default for each; actual stored value not asserted.');c('CV3 / CV4','Acceleration / deceleration','Tune to measured model and train load, not an invented default.');c('CV225 / CV226','Lighting control bits','Retain factory model-specific values; do not set the entire CV without reading it. Some outputs are HO-only.');fx.push(['F0','Headlights','Published family function; confirm model chart'],['F1','Bell','Published family function'],['F2','Whistle','Published family function']);ref(R.bli);}
else if(/SoundTraxx/i.test(maker)&&/Tsunami\s*2|GN2208|TSU-1100/i.test(m)){
if(!nonmotor)c('CV3 / CV4','Acceleration / deceleration','Adjust to measured model response.');c('CV120 / CV122','Horn or whistle / bell','Select recording using exact OEM sound table; indexes vary.');c('CV124',steam?'Air pump':'Air compressor','Select physical type if supported by installed sound profile.');if(steam)c('CV125','Dynamo','Choose matching equipment if available.');else if(!nonmotor){c('CV123','Prime mover','Match engine family and aspiration; use exact OEM sound table.');c('CV125','Poppet valve / dryer','Use appropriate option for installed profile and actual equipment.');}c('Hyperlight / Flex-Map','Lighting and function mapping','Use appropriate effect and installed output; verify exact OEM mapping.');ref(steam?R.tsSteam:R.ts2);}
else if(/Digitrax/i.test(maker)){if(!nonmotor)c('CV2 / CV3 / CV4 / CV5 / CV6','Start speed, momentum, maximum/mid speed','Use supported CVs; tune after measuring, retain existing curve.');c('CV49 / CV50','Forward / reverse FX lighting','Set appropriate effects only if decoder supports FX/FX3; preserve existing direction and mapping.');if(!silent)c('Sound project','Project and sound selections','Digitrax sound project determines recordings; no universal horn selection assumed.');ref(R.digi,R.digiCV);}
else if(/TCS/i.test(maker)){if(/WOW/i.test(m)){setting('Sound selection','Use Audio Assist to select matching prime mover/horn/bell','WOWDiesel V4 indexed selection; CV201–204 programming depends on installed version.');c('Indexed 4:8','Horn rotation / horn set selection','CV204 value depends on actual V4 sound list; not a universal horn index.');ref(R.tcsWow,R.tcsAudio);}c('CV49 / CV50','Front and rear light effects','WOW V4 and recent non-sound decoders; choose actual fitted lamp effect and direction.');ref(R.tcs);}
if(!nonmotor&&!fl&&!em&&silent)notes.push('Motor/light decoder: no sound selection on this decoder. Prototype sound equipment is retained as reference for a possible future sound upgrade.');
if(!g.length&&String(d.number)!=='4501'&&String(d.number)!=='5334')notes.push('Manufacturer controls and model-specific operating references.');
if(!nonmotor&&!fl&&!em&&!isB&&light.length===0){const ml=(t.model||[]).filter(x=>/lighting/i.test(x[0]));ml.forEach(x=>l(x[0],x[1],'Previously supplied model evidence'));}
if(!nonmotor&&!fl&&!em&&limits.length===0){for(const x of facts.filter(x=>x[0]==='Operating speeds')){limits.push([x[1],x[2]+' — '+x[4]]);ref(...x[3].split(' | '))}if(!limits.length)limits.push(...(t.speeds||[]).map(x=>[x[0],x[1]+' — imported reference']));}
if(compact)return repairTable('Recommended setup',['Item','Target','Applicability'],set)+
 (cv.length?r5Matrix('Programming controls',['Control','Purpose','Guidance'],cv):'')+
 (fx.length?r5Matrix('Function keys · published reference',['Key','Assignment','Status'],fx):'')+
 (srcs.length?'<details class="full-roster-fold"><summary>Programming sources</summary>'+tdLinks(srcs)+'</details>':'');
let out=tdNote(notes.join(' '))+`<div class="spec-grid">${repairTable('Sound & operating equipment',['Item','Prototype / model evidence','Evidence scope'],sound)}${repairTable('Lighting & signal equipment',['Item','Equipment / location','Evidence scope'],light)}</div>`+repairTable('Recommended decoder setup',['Item','Target setting','How to configure / applicability'],set)+repairTable('Applicable programming controls',['Control','Purpose','Recommendation / qualification'],cv)+repairTable('Function assignments — published family reference',['Function','Assignment','Status'],fx)+tdSection('Operating speed reference',limits);if(srcs.length)out+=`<section class="spec-group source-list"><h3>Setup evidence and programming sources</h3>${tdLinks(srcs)}</section>`;return out;
}

function drawDetails(){const k=activeTrain,d=data[k],t=trainDetailData[k],f=classResearch[t.classKey]||[],g=setupResearch[t.setupKey]||[],model=t.model||[],body=$('trainDetailsBody');let html='';if(activeSection===0){const sources=[...(stage2Facts[k]||[]).flatMap(x=>x[3].split(' | ')),...(t.source||[]),...(t.unitSources||[]),...f.flatMap(x=>x[3].split(' | ')),...g.flatMap(x=>x[4].split(' | ')),...(t.classKey==='emd_f3'?[f3Manual]:[]),...(is4449(d)?['https://www.steamlocomotive.com/appliances/horn.php',esu4449]:[])];html=`<div class="td-jump"><a href="#td-speed">Operating speeds</a><a href="#td-spec">Specifications</a><a href="#td-history">History & service</a>${g.length||is4449(d)?'<a href="#td-equipment">Sound & lighting</a>':''}<a href="#td-model">My model</a><a href="#td-sources">Sources</a></div>`+tdNote('Prototype history, class specifications and my model-operation references.')+speedProfile(d,t,f)+`<div id="td-spec" class="spec-grid">`+(f.length?[...new Set(f.map(x=>x[0]))].map(group=>tdSection(group,f.filter(x=>x[0]===group&&!/gearing|gear ratio|design \/ maximum speed/i.test(x[1])).map(x=>[x[1],x[2]]))).join(''):tdSection('Class specifications',t.class))+'</div>'+(f.length?tdSection('Earlier collection specifications — imported reference',t.class):'')+equipment(d,t,g)+`<div id="td-history">`+tdNote(t.researchStatus)+tdSection('Individual history',t.unitChecked)+tdSection('History and service (imported reference; not independently verified)',t.history)+tdNote(t.researchNote)+tdSection('Additional collection research',t.research)+'</div>'+tdSection('My scale model',model,'td-model');if(t.anchors?.length)html+=`<section class="spec-group"><h3>My measured model scale mph</h3>${tableOf(['Speed step','Forward','Reverse'],t.anchors)}<p class="review-note">Recorded STT snapshot, December 1, 2026 Central; not a current readback.</p></section>`;html+=`<section id="td-sources" class="spec-group source-list"><h3>Research sources</h3>${tdLinks(sources)}</section>`+tdNote(t.notice)}else{const maker=model.find(x=>x[0]==='Decoder manufacturer')?.[1]||d.decoderMfg||'',refs=decoderRefs[maker]||decoderRefs[Object.keys(decoderRefs).find(x=>maker.toLowerCase().includes(x.toLowerCase()))]||[];html=tdSection('Roster-listed decoder identification',model.filter(x=>/decoder/i.test(x[0])))+(t.project?tdSection('Recorded sound project',[['Project ID',t.project[0]],['Full project name',t.project[1]],['Installed status',t.project[2]]]):'');html+=repairGuide(k,d,t,g);if(is4449(d)&&/esu/i.test(maker)){html+=tdSection('Manufacturer project reference',[['Project','ESU S0737 — SP 4449 GS-4 4-8-4, V5-R5'],['Applicability','Candidate / published reference; confirm installed project and revision before using these values.']]);html+=`<section class="spec-group"><h3>Sound selection — published project defaults</h3>${tableOf(['Sound','Selection','CV / value'],[['Whistle','SP 4449 Daylight','163 / 3'],['Bell','SP 4449 Bell','164 / 6'],['Dynamo','SP triple dynamo','165 / 2'],['Air pump','Cross-compound #3 SP 4449','166 / 2']])}</section><section class="spec-group"><h3>Function assignments — published defaults, not actual JMRI mapping</h3>${tableOf(['Function','Feature'],[['F0','Directional headlights'],['F1','Bell'],['F2','Whistle'],['F5','Mars light (Aux3)'],['F6','Cab light (Aux2)'],['F10','Independent brake'],['F13','Class lights (Aux4)'],['F21','Air horn']])}<p class="review-note">Whistle and horn both present; output wiring and function mapping must be verified for the actual model. <a href="${esu4449}" target="_blank" rel="noopener noreferrer">ESU project bulletin and full mapping</a></p></section>`}else{html+=tdNote('Recommendations and published settings are not decoder readbacks. Confirm installed project, firmware and output wiring before programming.');}const relevantRefs=refs.filter(([a,b])=>!(/steam/i.test(d.decoderModel||'')&&/diesel/i.test(a)));if(relevantRefs.length)html+=`<section class="spec-group source-list"><h3>Additional manufacturer references</h3>${relevantRefs.map(([a,b])=>`<p><a href="${esc(b)}" target="_blank" rel="noopener noreferrer">${esc(a)}</a></p>`).join('')}</section>`;html+=tdNote('Setup reference includes the relevant prototype equipment and operating speeds. No decoder writes are performed.');}body.innerHTML=(html+evidenceSections(k,activeSection!==0))||tdNote('No information available yet.');body.scrollTop=0;$('detailTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.section)===activeSection)));}
function openTrainDetails(k,setup=false){const d=data[k],t=trainDetailData[k];if(!d||!t)return;activeTrain=k;activeSection=setup&&d.power==='DCC'?1:0;$('trainDetailsTitle').textContent=[d.scale,d.road,d.number?'#'+d.number:''].filter(Boolean).join(' · ')||d.model;$('detailSubtitle').textContent=[d.model,t.prototype].filter(Boolean).join(' — ');$('detailTabs').innerHTML=`<button type="button" data-section="0">Prototype & Model Reference</button>${d.power==='DCC'?'<button type="button" data-section="1">Decoder Setup</button>':''}`;drawDetails();if(!$('trainDetailsDialog').open)$('trainDetailsDialog').showModal();$('closeTrainDetails').focus();}
$('detailTabs').onclick=e=>{const b=e.target.closest('[data-section]');if(b){activeSection=Number(b.dataset.section);drawDetails();}};$('closeTrainDetails').onclick=()=>$('trainDetailsDialog').close();$('cards').addEventListener('click',e=>{const b=e.target.closest('[data-train-details]');if(b)openTrainDetails(Number(b.dataset.trainDetails),b.dataset.setup==='1');});



const originalDrawDetailsReview=drawDetails;
function tdrDL(rows){return '<dl>'+rows.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')+'</dl>'}
function r8OwnedDL(rows){return '<dl class="r8-owned-rows">'+rows.map(([a,b])=>'<div class="r8-model-row"><dt>'+esc(a)+'</dt><dd>'+esc(b)+'</dd></div>').join('')+'</dl>'}
function tdrPanel(title,inner,id=''){return `<section class="tdr-panel" ${id?`id="${id}"`:''}><h3>${esc(title)}</h3>${inner}</section>`}
function tdrFormation(p,key){const make=(items,label,pass=false)=>`<div class="tdr-f-label">${esc(label)}</div><div class="tdr-f-scroll"><div class="tdr-f-train" aria-label="${esc(label)}">${items.map(([a,b],i)=>`<div class="tdr-f-car ${i===0?'tdr-f-lead':''} ${key==='atsf'&&i===3?'tdr-f-rear':''} ${key==='seven'?'tdr-f-seven':''}"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></div>`;let html=make(p.formation,key==='steam'?'Freight-era example (historical reference)':key==='seven'?'KATO 10-2168 · 8-car set · post-2022':key==='atsf'?'Super Chief · representative 1953 · A–B–B–A':'1976–79 · representative WP freight');if(key==='seven')html+='<div class="tdr-f-bracket">KATO 10-2168 — complete eight-unit set</div>';if(key==='steam')html+=make([['4501','Mikado'],['Tender','Coal + water'],['Support','Service car'],['Coach','Heritage passenger'],['Coach','Heritage passenger'],['Lounge','Optional']],'Recommended green excursion-era formation — illustrative, not a specific manifest',true);return '<div class="tdr-in">'+html+'<p class="tdr-caption">'+esc(p.formation_note)+'</p></div>'}
function renderTrainReview(k,d,t,p,key,legacy){const m=window.collectionMedia[d.mediaKey]||{},g=setupResearch[t.setupKey]||[];const title=p.title,imgs=`${key==='steam'?`<a href="#" class="tdr-photo" aria-label="Enlarge manufacturer model photograph"><img src="${esc(m.photo)}" alt="Broadway Limited 7862 model photograph" onerror="this.parentElement.hidden=true"></a><div class="tdr-caption"><a href="https://broadway-limited.com/products/7862-usra-light-mikado-sou-4501-paragon4-sound-dc-dcc-n" target="_blank" rel="noopener">BLI 7862 model photograph source</a></div>`:m.photo?`<a href="#" class="tdr-photo" aria-label="Enlarge model photograph"><img src="${esc(m.photo)}" alt="${esc(d.model)} model photo"></a>`:''}${m.avatar?`<img class="tdr-avatar" src="${esc(m.avatar)}" alt="Existing roster avatar">`:''}<div class="tdr-caption">${key==='steam'?'Manufacturer model photograph (online) and roster drawing':'Existing collection model photo &amp; avatar'}</div>`;let owned=(t.model||[]).filter(x=>x[1]);let specs=Object.entries(p.specs).map(([a,b])=>`<div class="tdr-sub">${esc(a)}</div>`+tdrDL(b)).join('');let html=`<div class="tdr"><div class="tdr-jump"><a href="#r-overview">Prototype</a><a href="#r-spec">Specifications</a><a href="#r-speed">Speeds</a><a href="#r-service">Primary service</a><a href="#r-ops">Operation &amp; consists</a><a href="#r-equip">Equipment</a><a href="#r-sources">Sources</a></div><div class="tdr-top"><div>${tdrPanel('Prototype history & development',`<div class="tdr-in"><div class="tdr-title">${esc(title)}</div>${p.intro.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`,'r-overview')}${tdrPanel('My scale model',`<div class="tdr-in tdr-owned"><div>${imgs}</div><div>${tdrDL(owned)}${t.project?tdrDL([['Recorded project',t.project[0]],['Status',t.project[2]]]):''}</div></div>`)}${tdrPanel('Prototype reference imagery',`<div class="tdr-in"><p class="tdr-caption">Reference photographs${key==='seven'?' and Japanese side views/formation diagrams':''}. </p>${key==='steam'?`<figure class="tdr-prototype-photo"><a href="https://commons.wikimedia.org/wiki/File:SOU_4501_at_East_Chattanooga_Yard_-_September_4,_2026.jpg" target="_blank" rel="noopener"><img loading="lazy" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/SOU_4501_at_East_Chattanooga_Yard_-_September_4%2C_2026.jpg/960px-SOU_4501_at_East_Chattanooga_Yard_-_September_4%2C_2026.jpg" alt="Full-size Southern 4501 in green livery, September 2026"></a><figcaption>Full-size #4501, 4 Sep 2026 — <a href="https://commons.wikimedia.org/wiki/File:SOU_4501_at_East_Chattanooga_Yard_-_September_4,_2026.jpg" target="_blank" rel="noopener">Trainsfan13, Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Original reference photograph, not the scale model.</figcaption></figure>`:''}${p.refs.filter((x,i)=>key==='seven'?[0,2,6].includes(i):key==='steam'?[0,4].includes(i):key==='atsf'?[2,4].includes(i):[1,2,4].includes(i)).map(([a,b])=>`<a href="${esc(b)}" target="_blank" rel="noopener noreferrer">${esc(a)}</a><br>`).join('')}</div>`)}</div><aside class="tdr-side">${tdrPanel('Technical specifications',specs,'r-spec')}</aside></div>`;
html+=tdrPanel('Operating speeds — prototype evidence and model recommendations',tdrDL(p.speeds)+`<div class="tdr-in tdr-caption">Model operating targets in scale mph; adjust for train, grade, curves and era.</div>`,'r-speed');
if(t.anchors?.length)html+=tdrPanel('My measured STT scale mph',tableOf(['Speed step','Forward','Reverse'],t.anchors)+`<p class="tdr-caption tdr-in">My December 1, 2026 STT data.</p>`);
html+=tdrPanel('Actual railroad service & primary assignments',tdrDL(p.primary_service),'r-service');html+=tdrPanel('Prototypical operation — formation and driving',tdrFormation(p,key)+tdrDL(p.ops),'r-ops');
html+=tdrPanel('Prototype mechanical, audible and visual equipment',tdrDL(p.equipment),'r-equip');
if(g.length){html+=tdrPanel('Road-number equipment research — retained from Decoder Setup',tdrDL(g.filter(x=>x[3]!=='Not applicable').map(x=>[x[1],x[2]+' — '+x[3]])))}
if(d.power==='DCC'){html+=`<details><summary>Decoder-specific implementation — approved setup information (same data as Decoder Setup tab)</summary><div class="tdr-in">${tdSection('Roster-listed decoder identification',owned.filter(x=>/decoder/i.test(x[0])))}${repairGuide(k,d,t,g)}</div></details>`}
html+=tdrPanel('Research sources',`<div class="tdr-in"><ol class="tdr-sources">${p.refs.map(([a,b])=>`<li><a href="${esc(b)}" target="_blank" rel="noopener noreferrer">${esc(a)}</a></li>`).join('')}</ol><p class="tdr-note"><b>Internal maintenance — research still open:</b> ${esc(p.gaps)}</p></div>`,'r-sources');
html+=`<details><summary>Retained V14.3 research and original data — expand to review</summary><div class="tdr-legacy">${legacy.replace(/\bid="td-/g,'id="legacy-td-')}</div></details></div>`;return html;}
drawDetails=function(){originalDrawDetailsReview();const key=trainReviewKeys[activeTrain];if(activeSection!==0||!key)return;const d=data[activeTrain],t=trainDetailData[activeTrain],body=$('trainDetailsBody'),legacy=body.innerHTML;body.innerHTML=renderTrainReview(activeTrain,d,t,trainReviewProfiles[key],key,legacy);const pic=body.querySelector('.tdr-photo');if(pic)pic.onclick=e=>{e.preventDefault();$('largePhoto').src=window.collectionMedia[d.mediaKey].photo;$('photoDialog').showModal()};body.scrollTop=0;};














function wpChoice(name,cv,list,selected,rationale){return repairTable(name+" — CV"+cv,["CV value","Available recording","Recommendation"],list.map((v,i)=>[String(i),v,i===selected?"RECOMMENDED — "+rationale:""]));}
function wpSetupContent(k,d,t){
 let h=tdSection("Exact decoder and OEM project", [["Manufacturer","ESU"],["Hardware","LokSound 5 DCC #58429, 21MTC"],["Model","ScaleTrains HO WP 1776"],["Sound project",wpFinalProject],["Application","Factory OEM reference; recommendations, not stored CV readback"]]);
 h+='<div class="spec-grid">'+repairTable("Sound & operating equipment",["Item","Prototype / model","Evidence"],wpFinalProfile.equipment.map(([a,b])=>[a,b,"WP / OEM reference"]))+repairTable("Lighting & signal equipment",["Item","Equipment / operation","Function"],[["Headlights","Directional, period warm white; dim when appropriate","F0 / F12"],["Gyralite","Pyle 20585 clear oscillating nose light","F6"],["Emergency indication","Red nose signal only during emergency","F15"],["Class lights","White extra, green following section, red marker as appropriate","F5"],["Numberboards","Lead on; trailing off","F14"],["Walkway / ground lights","Automated with startup/shutdown","F8"],["Ditch lights / beacon","Neither fitted for represented era; do not add.","—"]])+'</div>';
 h+=repairTable("Recommended decoder setup — exact OEM project",["Item","CV / value","Target selection","Reason / applicability"],wpSelectionRows);
 h+='<div id="wp-sound-choices" class="spec-grid"><div>'+wpChoice("Horn selection",163,wpHorns,19,"WP #1776 M5R24")+'</div><div>'+wpChoice("Bell selection",164,wpBells,1,"period EMD bronze")+wpChoice("Brake-shoe sound",165,["Composition","Cast iron"],0,"recommended 1976 operating sound")+wpChoice("Air-dryer recordings",166,["Air Dryer 1","Air Dryer 2","Air Dryer 3","Air Dryer 4"],0,"representative EMD recording")+'</div></div>';
 h+=repairTable("Additional sound controls",["Setting","CV / index","Recommendation"],[["Smart Start","CV168: 0 off; 1=3 min, 2=6 min, 3=9 min, etc.","0; use F8."],["Automatic bell off","CV31=16, CV32=8, CV311=4; then CV31=16, CV32=1, CV287=0","Recommended; manual pneumatic bell."],["Automatic bell on (alternative)","CV31=16, CV32=8, CV311=12; then CV31=16, CV32=1, CV287=1","Modern automatic operation; not recommended for 1976."],["Auto bell timer","CV169: quarter seconds; 4=1 s, 8=2 s, 12=3 s, 16=4 s, 20=5 s","Inactive with Auto Bell off."],["Air compressor","F20; slot 7, indexed CV307=60","Keep existing recording; project manual exposes a volume control rather than alternate compressor selections."],["Air dryer","CV166 selects sound; F13/F21; CV387 volume","Use choice above."]]);
 h+=repairTable("Sound-slot volume — CV31=16, CV32=1",["Sound","Volume CV","Published OEM manual value","Recommended"],wpVol.map(([a,b,c])=>[a,String(b),String(c),"Retain; adjust master CV63 first."]));
 h+=repairTable("Additional volume banks",["Sound","Index","CV / manual value"],[["Brake squeal","CV31=16, CV32=2","259 = 80"],["Gear shift sound","CV31=16, CV32=2","267 = 128"]]);
 h+=repairTable("Applicable programming controls",["Control","Purpose","Recommendation"],wpControl);
 h+=repairTable("Function assignments — published HO GP40 mapping",["Function","Assignment","Operating guidance"],wpFn.map((a,i)=>["F"+i,a,wpFnUse[i]||"OEM function; use as operationally appropriate."]));
 h+=tdSection("Operating speed reference",wpFinalProfile.speeds);
 h+=tdSection("Measured HO model scale MPH — December 1, 2026",[])+repairTable("STT snapshot — existing measured readings",["Speed step","Forward mph","Reverse mph"],t.anchors.map(r=>r.map(String)));
 h+='<section class="spec-group source-list"><h3>Setup sources and project download</h3><p><a href="'+wpOEMManual+'#page=14" target="_blank" rel="noopener">ScaleTrains HO GP40 manual — sound options (p. 14), function map (p. 8), volume chart (p. 7)</a></p><p><a href="'+wpOEMFile+'" target="_blank" rel="noopener">Download WP-specific OEM ESUX sound/control project 13424.6</a></p><p><a href="https://www.esu.eu/en/downloads/instruction-manuals/digital-decoders/" target="_blank" rel="noopener">ESU LokSound 5 manual 51989</a></p>'+wpFinalProfile.refs.slice(7).map(([a,b])=>'<p><a href="'+esc(b)+'" target="_blank" rel="noopener">'+esc(a)+'</a></p>').join('')+'</section>';
 return h;
}
function wpFinalTrainDetails(k,d,t){
 const p=wpFinalProfile,m=window.collectionMedia[d.mediaKey],panel=tdrPanel;
 const imgs='<a href="#" class="tdr-photo"><img src="'+esc(m.photo)+'" alt="ScaleTrains HO WP 1776 model photograph"></a><div class="tdr-caption">ScaleTrains HO model photograph</div><img class="tdr-avatar" src="'+esc(m.avatar)+'" alt="Approved WP 1776 side-profile roster avatar"><div class="tdr-caption">Roster avatar</div>';
 const spec=Object.entries(p.specs).map(([a,b])=>'<div class="tdr-sub">'+esc(a)+'</div>'+tdrDL(b)).join('');
 const formation=(label,items)=>{
 const sister=window.collectionMedia["n-0115"]?.avatar;
 // Authentic roster profiles retain lettering and orientation. The remaining
 // vehicles use abstract, labeled formation symbols, not invented artwork.
 const ordered=[...items].reverse();
 const widths={1776:132,1976:132,GP40:100,TOFC:94,Box:94,Tank:94,Caboose:84};
 const groups=[{count:1,label:""},{count:ordered.length-4,label:label.startsWith("TOF")?"TOFC block · repeat to suit":"Merchandise block · vary to suit"},{count:3,label:"Road power · additional GP40 as needed"}];
 const geometry=(a)=> {
 const shape=a==="1776"?'M1 1H85L99 15V53H1Z':a==="1976"?'M15 1H99V53H1V15Z':a==="GP40"?'M1 12H15V2H84V12H99V53H1Z':a==="Caboose"?'M1 53V13H35V2H65V13H99V53Z':a==="Tank"?'M13 3H87Q99 3 99 15V41Q99 53 87 53H13Q1 53 1 41V15Q1 3 13 3Z':a==="TOFC"?'M1 53V45H5V2H95V45H99V53Z':'M1 1H99V53H1Z';
 const fill=a==="1776"||a==="1976"?"#ffffff":a==="GP40"?"#e2eae7":a==="Caboose"?"#e9e4dc":"#f1f2ef";
 return '<svg viewBox="0 0 100 54" preserveAspectRatio="none" aria-hidden="true"><path d="'+shape+'" fill="'+fill+'" stroke="#52635f" stroke-width="1" vector-effect="non-scaling-stroke"/>'+(a==="TOFC"?'<path d="M5 45H95" stroke="#52635f" stroke-width="1" vector-effect="non-scaling-stroke"/>':'')+'</svg>';
 };
 let cursor=0;
 const bracket=groups.map(g=>{
 const units=ordered.slice(cursor,cursor+g.count);cursor+=g.count;
 const size=units.reduce((sum,[a])=>sum+(widths[a]||94),0)+Math.max(0,units.length-1)*5;
 return '<div style="width:'+size+'px;flex:none"'+(g.label?' class="wp-kato-bracket"><span>'+esc(g.label)+'</span>':'>')+'</div>';
 }).join('');
 return '<figure class="wp-kato"><figcaption><b>'+esc(label)+'</b><span class="wp-kato-direction">Direction of travel &#8594;</span></figcaption><div class="wp-kato-scroll"><div class="wp-kato-strip" role="img" aria-label="'+esc(label+'; rear caboose at left; locomotive 1776 leads to the right; additional power as needed')+'">'+ordered.map(([a,b])=>{
 const artwork=a==="1776"?'<img src="'+esc(m.avatar)+'" alt="">':a==="1976"&&sister?'<img src="'+esc(sister)+'" alt="">':'';
 const id=a==="1776"||a==="1976"?"#"+a:a==="Box"?"Boxcar":a==="Tank"?"Tank car":a;
 const role=a==="GP40"?"As needed":a==="1776"?"Lead GP40":a==="1976"?"GP40 · trailing":b;
 return '<div class="wp-kato-unit" style="--car-width:'+(widths[a]||94)+'px"><div class="wp-kato-body">'+geometry(a)+artwork+'<div class="wp-kato-id">'+esc(id)+'</div><div class="wp-kato-role">'+esc(role)+'</div></div></div>';
 }).join('')+'</div><div class="wp-kato-group-row">'+bracket+'</div></div><div class="wp-kato-note">Rear of train &#8592;<span>Lead unit &#8594;</span></div></figure>';
 };

 let html='<div class="tdr"><div class="tdr-jump">'+[['r-overview','Prototype'],['r-spec','Specifications'],['r-model','My model'],['r-run','Run by era'],['r-speed','Speeds'],['r-service','Primary service'],['r-ops','Operation & consists'],['r-equip','Equipment'],['r-decoder','Decoder reference'],['r-sources','Sources']].map(([a,b])=>'<a href="#'+a+'">'+b+'</a>').join('')+'</div><div class="r6-flow"><aside class="tdr-side">'+panel("Technical specifications",spec,'r-spec')+'</aside>'+
 panel("Prototype history & development",'<div class="tdr-in"><div class="tdr-title">'+esc(p.title)+'</div>'+p.intro.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div>','r-overview')+
 panel("My scale model",'<div class="tdr-in tdr-owned r8-owned"><div class="r8-owned-media">'+imgs+'</div>'+r8OwnedDL(wpOwned)+'</div>','r-model')+runByEraPanel(k);
 html+=panel("Operating speeds — prototype evidence and model recommendations",tdrDL(p.speeds.slice(0,5)),'r-speed');
 html+=panel("Additional operating-speed reference",tdrDL(p.speeds.slice(5)));
 html+=panel("My measured STT scale mph",tableOf(["Speed step","Forward","Reverse"],t.anchors)+'<p class="tdr-caption tdr-in">HO record · December 1, 2026. The reverse speed is materially higher than forward; Speed-match before MU operation.</p>');
 html+=panel("Actual railroad service & primary assignments",tdrDL(p.primary_service),'r-service');
 html+='<div class="r6-clear"></div></div>';
 html+=panel("Prototypical operation — formation and driving",'<div class="tdr-in">'+formation("TOF — expedited trailer-on-flatcar", [["1776","Lead GP40"],["1976","GP40"],["GP40","Additional power"],["TOFC","Trailer-on-flat"],["TOFC","Trailer-on-flat"],["TOFC","Trailer-on-flat"],["Caboose","Rear crew"]])+formation("GGM — general merchandise",p.formation.filter(x=>x[0]!=="TOF"))+'<p class="tdr-caption">'+esc(p.formation_note)+'</p></div>'+tdrDL(p.ops),'r-ops');
 html+=panel("Prototype mechanical, audible and visual equipment",tdrDL(p.equipment),'r-equip');
 html+=panel("Decoder-specific implementation — HO OEM project 13424.6",repairTable("Recommended sound selections",["Item","CV / value","Target selection"],wpSelectionRows.map(r=>r.slice(0,3)))+'<div class="tdr-in r6-image-links" id="r-photo-refs"><h4>Prototype reference imagery</h4><a href="https://www.wplives.org/collection_photo_albums/WP_1776.html" target="_blank" rel="noopener">Historic photographs of WP #1776 — Feather River Rail Society</a><p class="tdr-caption">Actual locomotive in Bicentennial colors, not model imagery.</p><a href="https://www.railpictures.net/photoexif/78402/" target="_blank" rel="noopener">August 1976: #1776 and #1976 leading eastbound freight into Feather River Canyon — Paul Greenfield</a></div>'+'<div class="tdr-in"><button type="button" class="train-details-button" id="wpGoSetup">Open full Decoder Setup</button></div>','r-decoder');
 html+=panel("Research sources",'<div class="tdr-in"><ol class="tdr-sources">'+p.refs.map(([a,b],i)=>'<li><a href="'+esc(b)+'" target="_blank" rel="noopener">'+esc((i<7?(i+1)+". ":"")+a)+'</a></li>').join('')+'</ol></div>','r-sources')+'</div>';
 return html;
}
const priorWPDraw=drawDetails;
drawDetails=function(){
 if(activeTrain!==15){priorWPDraw();return;}
 const d=data[15],t=trainDetailData[15],body=$("trainDetailsBody");
 body.innerHTML='<div class="r5-compact">'+(activeSection===0?r6WpLinks(wpFinalTrainDetails(15,d,t)):r6WpSetup(d,t))+'</div>';
 $("detailTabs").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.section)===activeSection)));
 const pic=body.querySelector(".tdr-photo");if(pic)pic.onclick=e=>{e.preventDefault();$("largePhoto").src=window.collectionMedia[d.mediaKey].photo;$("photoDialog").showModal()};
 const setup=body.querySelector("#wpGoSetup");if(setup)setup.onclick=()=>{activeSection=1;drawDetails()};
 body.scrollTop=0;
};















function r4Gear(k){
 const rows=k===3?[[65,12,50,12],[62,15,65,15.5],[61,16,71,17],[60,17,77,18.5],[59,18,83,19.5],[58,19,89,21],[57,20,95,22.5],[56,21,102,24.5]]:k===8?[[62,15,65,10.9],[61,16,70,11.6],[60,17,76,12.5]]:null;
 if(!rows)return '';
 return repairTable("Builder gearing alternatives — full-load reference (not route limits)",["Gear ratio","Maximum mph","Min. continuous full-load mph"],rows.map(([a,b,c,d])=>[a+":"+b,String(c),String(d)]))+'<p class="tdr-in tdr-caption">Source: '+(k===3?'EMD F3 operating manual, continuous-tonnage table; class gearing reference.':'EMD GP38-2 specification 8090, section 9; standard and optional class ratios.')+'</p>';
}
function r4RefRows(k,ids,advice){
 const R=r4Factory[k].rows;
 return ids.filter(cv=>R[cv]&&R[cv][1]&&!/not used/i.test(R[cv][1])).map(cv=>[String(cv),R[cv][1],String(R[cv][0]),advice[cv]||"Retain documented reference unless testing establishes a need; not installed readback."]);
}
function r4BliVolumes(k){
 let advice={133:"Start with master volume; reduce for room and speaker balance.",134:"Do not exceed the documented maximum.",135:"Balance warning sound; retain the selected prototype recording.",136:"Manual bell, adjust loudness to suit.",137:k===3?"Feb 2024 F-unit reference 200; newer September 2025 F3/F7 reference 128. Match installed revision, do not blindly write either.":k===5?"November 2025 ES44AC published value is 100; retain load-dependent GEVO sound.":k===6?"Keep distinctive geared Shay exhaust.":"Keep GS-4 exhaust and driver synchronization.",143:k===6||k===12?"Steam air pump; keep separate from diesel compressor.":"Keep the model-appropriate compressor recording.",150:k===3?"The 9960 passenger set did not have dynamic brakes; omit dynamic-brake simulation.":"Keep installed equipment effects.",152:k===12?"Oil-burning prototype: do not trigger coal fill.":k===6?"Coal-era refueling sound where appropriate.":"Use for refueling only.",198:"Rod knock: retain model-specific level.",214:"Only if Rolling Thunder subwoofer is used."};
 return repairTable("Sound volumes — "+r4Factory[k].label+" published defaults",["CV","Sound/control","Published value","Recommendation"],r4RefRows(k,[130,...Array.from({length:26},(_,i)=>133+i),...(k===6||k===12?[198]:[]),214],advice));
}
function r4BliFunctions(k,steam){
 const R=r4Factory[k].rows;
 const guides={0:"Directional lead and rear lighting; retain manufacturer output mapping.",1:"Manual bell; adjust CV180 cadence if appropriate.",2:"Primary model-specific warning sound (CV224).",3:"Coupling at very low speed.",4:k===3?"Compressor may be used; grid blower does not establish dynamic braking on original 9960.":steam?"Steam-driven pump, not diesel compressor.":"Dynamic-brake/grid blower or compressor as appropriate.",5:steam?"Blowdown / chuff intensity; preserve factory synchronization.":"Increase engine notch or load sound.",6:steam?"Water fill / chuff adjustment where mapped.":"Reduce revs or start sound.",7:k===3?"No smoke advertised for #8162; verify actual assignment.":"Verify actual smoke output, operate only when filled.",8:"Adjust or mute sound, depending mapping.",9:"Start/shutdown in station or yard.",10:k===12?"Do not use coal-shoveling on oil-fired GS-4.":steam?"Coal firing only when appropriate.":"Radiator cooling fan.",11:steam?"Water injector.":"Air release/filling.",12:"Brake set/release/squeal, use when slowing.",13:"Crossing warning sequence where appropriate.",14:"Station ambience only where appropriate.",15:"Yard ambience.",16:"Maintenance sounds during servicing.",17:"Radio/crew chatter only if era-appropriate.",18:"City ambience optional; not locomotive machinery.",19:"Farm ambience only if appropriate.",20:"Industrial sound or alternate output — verify numeric mapping.",21:k===6?"Logging ambience is appropriate to depicted service.":"Logging ambience not necessary.",22:"Toggle primary/secondary warning sound; exact physical recording must be confirmed by listening.",23:"Track/auxiliary effect; verify actual assignment.",24:"Auxiliary lighting/output effect according to actual configuration.",25:"Full warning sequence where appropriate.",26:"Playback recorded operation only deliberately.",27:"Records operation; avoid accidentally recording.",28:"Brake squeal for slowing."};
 return repairTable("Factory function mapping CVs — "+r4Factory[k].label,["Key / mapping CV","Manufacturer spreadsheet label","Published numeric mapping","Use / caveat"],Array.from({length:29},(_,i)=>["F"+i+" / CV"+(33+i),R[33+i][1].replace(/^F\d+ \(/,"").replace(/\)$/,""),String(R[33+i][0]),guides[i]]))+'<p class="tdr-in tdr-caption">Numeric mapping codes refer to the factory reference; saved labels identify the collection controls.</p>';
}
function r4BliControls(k){
 const steam=k===6||k===12, r=r4Factory[k], R=r.rows;
 const adr=Number({3:9960,5:9375,6:105,12:4449}[k]), long=adr>127;
 const adv={2:"Set only after slow-speed crawl test; preserve current.",3:k===6?"My setting: 10. Factory reference: 5.":"Use realistic train acceleration, retain running calibration.",4:k===6?"My setting: 0. Factory reference: 5.":"Increase only if braking distance is safe.",5:"Adjust only by actual bidirectional speed measurement, not inferred from scale MPH.",6:"Preserve my calibrated speed curve.",8:"Manufacturer ID 38; reset command is CV8=8, not a recommended setting.",10:"Preserve back-EMF feedback.",29:"Use address dialog; retain all other direction, speed-step and speed-table bits.",65:"Retain kick-start unless tested crawl requires change.",66:"Measure forward before changing.",95:"Measure reverse before changing.",128:"1/2 pro lighting on/off; 3/4 switcher on/off: mode commands can modify other CVs; back up before use.",180:"Retain cadence unless adjustment needed.",184:"DC brake behavior; do not change for DCC only.",185:"Keep existing brake threshold, test at low speed.",193:steam?k===6?"Shay reference 64; retain its factory specialized geared-exhaust setting.":"GS-4 reference 0; leave conventional simple-steam exhaust.":"Retain model-specific engine notch threshold.",198:steam?"Rod knock event volume differs by project; retain.":"Retain engine power threshold.",203:steam?"DC chuff threshold; retain.":"Load sensitivity differs by project; retain before testing.",218:steam?"Idle heater setpoint — keep; smoke fluid required.":"Not used in diesel table.",219:steam?"Chuff heat setpoint — do not increase blindly.":"Not used in diesel table.",220:steam?"Model-specific chuff adjustment — preserve.":"Not used in diesel table.",221:"Preserve this model-specific setting.",225:"Road-specific bit field, keep actual configuration; avoid overwriting lighting bits.",226:"Preserve OEM control field.",227:"Startup warning behavior; 2 reference, 6 warning enabled, 14 warning with motor wait per technical reference; retain 2 unless desired.",228:"Startup timer; retain default.",229:"Consist lighting; verify physical lead and trailing operation.",230:"0 standalone; 1 lead, 2 mid, 3 rear per technical reference; writes other settings; use preferred STT/JMRI consist method.",223:"Keep 0 (factory matched bell); alternate 1 not named.",224:"Keep 0 (factory matched warning sound); alternatives in selectable sound tables.",246:"Smoke power-up and other flags per manual; preserve unrelated bits."};
 let core=[1,2,3,4,5,6,8,9,10,11,17,18,19,21,22,29,65,66,95,112,113,114,115,116,117,118,119,120,121,122,128,159,160,161,162,163,164,165,166,168,170,172,174,176,178,179,180,184,185,186,187,189,190,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,246];
 return repairTable("Address and model-specific calibration reference",["Control","Recommendation"],[["Address "+adr,long?"Long address: CV17="+(192+Math.floor(adr/256))+", CV18="+(adr%256)+"; set CV29 bit 5 while preserving all other bits. Use JMRI address dialog.":"Short address CV1="+adr+" (CV29 bit 5 clear, retain other bits); use JMRI address dialog."],["Actual saved CVs","Published factory values below are not readback. Preserve existing speed calibration and my settings."],["Speed table","CV67–94 available in linked workbook; enable with CV29 bit4 only intentionally. Back up before changes."],["Program and verify","Read/save current CVs in DecoderPro, change one setting at a time on isolated model, test both directions. Do not reset or write entire workbook."]])+repairTable("Model-family programming values — "+r.label,["CV","Published description","Published value","Handling"],r4RefRows(k,core,adv))+'<p class="tdr-in tdr-caption">The manufacturer workbook includes internal CVs; only program controls explicitly exposed by the manual. Reference values are not a reset prescription. <a href="'+esc(r.url)+'" target="_blank" rel="noopener">Download factory-default workbook</a>.</p>';
}
function r4NSControls(){
 const rows=[[13,"Analog function mask",48],[21,"Consist function mask 1",136],[22,"Consist function mask 2",60],[25,"Speed table selection",16],[29,"Configuration",6],[37,"F3 output location",16],[49,"Headlight effect",143],[50,"Backup effect",143],[51,"FX3 on/off",128],[52,"FX4 on/off",128],[53,"FX5 beacon effect",135],[54,"FX6 strobe",133],[55,"FX7 on/off",128],[56,"FX8 on/off",128],[57,"Forward direction enable",125],[58,"Reverse direction enable",190],[59,"Lighting flash rate",7],[61,"Brightness 1",50],[62,"Brightness 2",70],[64,"Master brightness",192],[114,"Exhaust control",103],[120,"Horn select (P3, related SKU)",11],[122,"Bell select",12],[123,"Exhaust select",2],[125,"Poppet valve",0],[175,"Poppet reverb",0],[195,"Coach door count",0],[197,"Analog automatic sound",4],[200,"Poppet release rate",90],[218,"Analog motor start",25],[225,"EQ control",3],[233,"Reverb control",7],[234,"Reverb level",54],[235,"Reverb delay",255],[236,"Reverb feedback",128],[242,"Analog function enable 4",24],[243,"Analog function enable 5",15],[246,"Consist function mask 4",24],[247,"Consist function mask 5",31],["1.263","FX7 output",5],["1.264","FX8 output",5],["1.403","Independent/train brake",12],["2.504","DDE load slope",186]];
 const v=[9,17,25,32,40,48,55,62,71,78,86,93,99,104,110,116,122,129,135,141,148,157,166,184,202,220,238,255];
 return repairTable("Address and tuning — NS 5334",["Control","Recommended handling"],[["Long address","CV17=212, CV18=214; enable long address CV29 bit5 only while retaining all other bits. Use DecoderPro."],["Brake controls","Indexed CV1.403: select index with CV31=16/CV32=1 per Tsunami2 documentation, then use CV403=0 only when intentionally enabling manual braking. CV117/118 set rates, test F11."],["Ditch light mapping","Do not copy FX5/6 beacon/strobe defaults from related SKU into this NS model. Preserve actual setup."],["Engine and bell","Correct representative EMD non-turbo 16-645 (CV123=2), pneumatic EMD bell CV122=12; specific Leslie 3-chime subtype unconfirmed."],["Speed target","Preserve or adjust speed table from measured STT data; 60 mph recommended maximum, correct excessive reverse speed."]])+repairTable("Related Athearn GP38-2 OEM reference — PN ATH8T0203.023 Rev B (NOT exact #5334 readback)",["CV","Control","Published value"],rows.map(x=>x.map(String)))+repairTable("Related family speed-table reference (not my calibration)",["CV","Published value"],v.map((x,i)=>[String(67+i),String(x)]));
}

function r4NSVolumes(){
 const alt={129:80,130:33,131:78,132:15,133:75,134:37,135:7,137:64,138:64,139:50,140:35,143:11,144:0,145:64,147:64,148:35,149:75,150:96,153:75,154:5,155:25,156:10,157:25,158:20,159:10,160:7};
 return repairTable("Sound levels — published related GP38-2 OEM chart .023 p. 3",["Standard CV","Sound","Standard value","Alternate mixer (indexed page 2)"],nsVol.map(([cv,name,v])=>[String(cv),name,String(v),alt[cv]===undefined?"—":"CV"+(cv+160)+" = "+alt[cv]]))+'<p class="tdr-in tdr-caption">Alternate mixer settings use CV31=16, CV32=2, then the indicated indexed CV number. Reverb entries are not alternate mixer values. These are related-SKU reference values, not measured settings on #5334.</p>';
}

function batch1Selections(k,p){
 if(p.decoder==="tsunami")return [
 ["Primary horn","CV120 = 28","Leslie S3L","Representative Leslie three-chime, matching Athearn's described equipment; listen before committing."],
 ["Auxiliary horn","CV121 = 0 (disabled)","Optional alternate recording","Keep disabled unless a distinct alternate is wanted; CV121 is one-based. Verify installed project."],
 ["Bell","CV122 = 12","EMD 1, slowest ring rate","Mechanical EMD bell; starts with family manual default."],
 ["Prime mover","CV123 = 2","EMD 645, 16 cylinder non-turbo","Correct engine type in GP38-2 family project."],
 ["Compressor","CV124 = 3","EMD shaft-driven","Class-appropriate sound; retain OEM recording if it better matches."],
 ["Air release","CV125 = 0","Poppet valve","Family OEM value; appropriate to original air system."],
 ["Coupler","CV126 = 1 or 129","Heavy freight knuckle","Bit 7 reverses the couple/uncouple function behavior; preserve installed mapping and test."],
 ["Brake squeal","CV139 / CV196","Volume / sensitivity","Tune to low-speed switching; not a choice between recordings."],
 ["Auto bell","CV122 bit 7","Keep 12 for independent F1, or 140 if crossing automation desired","Bit 7 enables bell during the grade-crossing hold timer only; not every horn activation. Preserve other bell bits."]];
 let steam=p.decoder==="bli-steam", q=k===3?"BLI F3 567 passenger recording":k===5?"BLI GEVO-12 project":k===6?"BLI three-cylinder geared Shay recording":"BLI GS-4 steam whistle and exhaust";
 return [[steam?"Whistle":"Horn","CV224 = 0","Primary factory recording",q+"; manufacturer specifies default as prototype-matched."],["Bell","CV223 = 0","Factory Bell 1","Retain the model-specific bell recording."],["Alternate horn / whistle","F22 / CV55=19","Alternate recording toggle",steam&&k===12?"Compare alternate whistle/horn sound with SP A-200 and steam whistle evidence; exact slot name not published.":"Use primary for normal operation."],["Bell timing","CV180 = "+r4Factory[k].rows[180][0],"Published model-family interval","Adjust only if ring cadence needs correction."],[steam?"Air pump":"Air compressor","CV143","Volume; factory recording",steam?"Steam-driven air pump, not a diesel compressor.":"Use model-specific compressor; adjust relative loudness."],["Brake sound","CV146,147,151","Application, release, squeal volumes","Retain factory recordings; tune volumes to realistic operation."],steam?["Exhaust","CV199–205","Factory chuff / load response",k===6?"Preserve geared Shay timing and rapid exhaust.":"Preserve driver-synchronized simple steam exhaust."]:["Prime mover","CV137 / CV203","Factory exhaust; load response",k===3?"567B non-turbo; do not add dynamic braking.":"GEVO-12; maintain load-based revs and dynamic braking."],["Warning signals","F1 / F2 / F13","Bell; horn/whistle; crossing sequence",k===5?"Use bell and horn together at crossings as appropriate.":"Separate bell and horn/whistle for period operation."]];
}
function batch1Choice(title,cv,choices,rec){
 return repairTable(title+" — CV"+cv,["Value","Selection","Recommendation"],choices.map((a,i)=>[String(i),a,i===rec?"Recommended":""]));
}

function r5Fold(title,body,open=false){
 return '<details class="r5-fold"'+(open?' open':'')+'><summary>'+esc(title)+'</summary>'+body+'</details>';
}
function r5Sources(p){
 return r5Fold('Sources & technical documentation ('+p.refs.length+')','<ol class="r5-sources">'+p.refs.map(([a,b])=>'<li><a href="'+esc(b)+'" target="_blank" rel="noopener">'+esc(a)+'</a></li>').join('')+'</ol>');
}
function r5Links(h,p){
 // Source numbers in prose become clickable superscripts; never interpret HTML attributes or programming values as citations.
 return h.split(/(<[^>]+>)/g).map((part,i)=>i%2?part:part.replace(/\s*\[(\d+(?:\s*,\s*\d+)*)\]/g,(whole,nums)=>{
  const nn=nums.split(',').map(Number);
  if(nn.some(n=>n<1||n>p.refs.length))return whole;
  return '<sup class="r5-cite">'+nn.map(n=>'<a href="'+esc(p.refs[n-1][1])+'" target="_blank" rel="noopener" title="'+esc(p.refs[n-1][0])+'">'+n+'</a>').join(',')+'</sup>';
 })).join('');
}
function r5Matrix(title,head,rows,highlight=[]){
 return '<section class="spec-group r5-matrix"'+(title.startsWith('Function keys ·')?' id="r7-functions"':'')+'><h3>'+esc(title)+r7MatrixCount(title,head,rows,highlight)+'</h3><div class="speed-scroll"><table class="train-speed-table"><thead><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>'<tr'+(highlight.includes(i)?' class="r5-different"':'')+'>'+r.map(x=>'<td>'+esc(x??'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>';
}
function r5Functions(k,p){
 let saved=new Map(p.recordedFunctions), rows=[], changed=[], normalize=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
 for(const [i,row] of r5Rows[k].functions.entries()){
  const key='F'+i, code=String(row[2]), name=k===8?row[1]:code==="8"?(k===6||k===12?"Light effect (model wiring)":"Ditch / Mars lights"):code==="25"?"Light output L5":code==="91"?"Model-specific code 91":row[1], recorded=saved.get(key);
  let different=recorded!==undefined&&normalize(recorded)!==normalize(name)&&!((/^(horn|airhorn|whistle)$/.test(normalize(recorded))&&/^(horn|airhorn|whistle)$/.test(normalize(name)))||(/^(light|headlight|headlights|directionalheadlights)$/.test(normalize(recorded))&&/^(light|headlight|headlights|directionalheadlights)$/.test(normalize(name)))||(code==='8'&&/ditch|mars/i.test(recorded)));
  if(different)changed.push(i);
  let guide='';
  if(k===12&&i===10)guide='Oil-fired: omit coal sound.';
  if(k===3&&i===4)guide='No dynamic brake on passenger set.';
  if(i===7&&k===3)guide='Mars light; no smoke advertised.';
  if(k===6&&i===21)guide='Logging ambience.';
  if(k===8&&[20,23].includes(i))guide='Not typical freight service.';
  if(k!==8)rows.push([key,row[0].split(' / ')[1]+' = '+row[2],name,recorded===undefined?'—':different?recorded:'',guide]);
  else rows.push([key,name,recorded===undefined?'—':different?recorded:'',guide]);
 }
 return r5Matrix('Function keys · factory and saved roster',k===8?['Key','Family reference','Saved label if different','Note']:['Key','Mapping CV = default','Factory label','Saved label if different','Note'],rows,changed)+'<p class="r5-note">Shaded = saved label differs from published label; blank = matching label, — = no saved label. Labels do not establish a numeric CV change. '+(k===8?'Family reference: related GP38-2 OEM chart.':'Check installed operation if factory and saved labels differ.')+'</p>';
}
function r5Horns(){
 const rows=[['—','0','Alternate disabled',''],...nsHorns.map((name,i)=>[String(i),String(i+1),name,i===28?'Recommended':''])];
 return r5Fold('Horn recordings · 40 choices (CV120 / CV121)',r5Matrix('Shared horn selection matrix',['Primary CV120','Alternate CV121','Recording','Target'],rows,[29])+'<p class="r5-note">CV121 = CV120 + 1; 0 disables alternate. Related OEM chart.</p>');
}
function r5Useful(g){
 if(!g||/^(Retain documented reference|Retain actual OEM mapping|Retain model-specific|Retain installed|Keep installed equipment effects|Keep the model-appropriate|Retain factory|Preserve OEM control field|Retain kick-start|Retain cadence|Keep existing brake threshold|Retain engine power threshold|Retain default|Preserve back-EMF|Retain the factory)/i.test(g))return '';
 return g.replace(/; retain initially\.?$/i,'').replace(/; preserve current\.?$/i,'').replace(/; do not change for DCC only\.?$/i,' (DC only).');
}
function r5CVMatrix(k){
 const ns=k===8, ref=r5Rows[k], entries=new Map();
 const put=(cv,desc,def,note,cat,alt='')=>{
  const ex=entries.get(cv);
  if(ex){ if(ex.def!==def)ex.def+=' / '+def; if(!ex.desc.includes(desc)&&!desc.includes(ex.desc))ex.desc+=' / '+desc; if(note&&!ex.note.includes(note))ex.note+=(ex.note?' · ':'')+note; if(alt)ex.alt=alt; }
  else entries.set(cv,{cv,desc,def,note,cat,alt});
 };
 for(const [cv,desc,def,note] of ref.volume)put(cv,desc,def,ns?'':r5Useful(note),'Sound levels',ns&&note!=='—'?note:'');
 for(const [cv,desc,def,note] of ref.programming)put(cv,desc,def,r5Useful(note),'Programming');
 const targets=ns?{'120':'28 · Leslie S3L','122':'12 · EMD bell','123':'2 · EMD 645','125':'0 · poppet'}:{'223':'0 · primary bell','224':'0 · primary warning sound'};
 const sorted=[...entries.values()].sort((a,b)=>Number(a.cv)-Number(b.cv));
 const groups=[['Core tuning',sorted.filter(x=>x.cat!=='Sound levels'&&(Number(x.cv)<100||['120','121','122','123','125','128','223','224'].includes(x.cv)))],['Sound levels',sorted.filter(x=>x.cat==='Sound levels')],['Advanced controls',sorted.filter(x=>x.cat!=='Sound levels'&&!(Number(x.cv)<100||['120','121','122','123','125','128','223','224'].includes(x.cv)))]];
 let h='<p class="r5-note">Default = published '+(ns?'related GP38-2 OEM .023 reference':'model-family value')+'. — = no entry; blank = unchanged. Published defaults and my settings are listed separately.</p>';
 for(const [label,data] of groups){
  const rows=data.map(x=>[x.cv,x.desc,x.def,'—',k===6&&x.cv==='3'?'10 (my preference)':k===6&&x.cv==='4'?'0 (my preference)':targets[x.cv]||'',...(ns&&label==='Sound levels'?[x.alt]:[]),x.note]);
  const head=['CV','Control','Default', 'Saved / changed','Recommendation',...(ns&&label==='Sound levels'?['Alternate mixer CV/value']:[]),'Note'];
  const content=r5Matrix(label,head,rows,rows.map((r,i)=>r[4].includes('my preference')?i:-1).filter(i=>i>=0));
  h+=label==='Core tuning'?content:r5Fold(label+' ('+data.length+' CVs)',content);
 }
 const address={3:[9960,230,232],5:[9375,228,159],6:[105],8:[5334,212,214],12:[4449,209,97]}[k];
 h+='<p class="r5-note">DCC address '+address[0]+': '+(address.length===1?'CV1 = '+address[0]+'; CV29 bit 5 clear.':'CV17 = '+(192+Math.floor(address[0]/256))+', CV18 = '+address[0]%256+'; CV29 bit 5 set.')+' Use DecoderPro address dialog; back up before programming.</p>';
 if(ns)h+=r5Fold('Speed table · CV67–94',r5Matrix('Related family speed table',['CV','Default'],ref.speedTable)+'<p class="r5-note">Indexed alternate mixer: CV31=16, CV32=2. Brake index 1.403: CV31=16, CV32=1; CV403=0 enables manual braking. Preserve road-specific ditch-light output mapping.</p>');
 else h+='<p class="r5-note"><a href="'+esc(r4Factory[k].url)+'" target="_blank" rel="noopener">Full factory CV workbook</a> · Includes speed table and other technical registers.</p>';
 return h;
}

function batch1Setup(k,d,t,p){
 let steam=p.decoder==="bli-steam",ns=p.decoder==="tsunami",sel=batch1Selections(k,p);
 let h=tdSection("Decoder and model-specific sound reference",[["Manufacturer",d.decoderMfg],["Decoder",d.decoderModel],["My model",d.mfg+" "+d.catalog+" · "+d.road+" #"+d.number],["Application",ns?"Athearn GP38-2 Tsunami2 · related OEM project .023.":"Paragon4 factory-equipped model; "+r4Factory[k].label+" · published factory defaults."],["Settings","Factory reference, saved roster labels and recommendations are distinguished below."]]);
 h+='<div class="spec-grid">'+repairTable("Sound and operating equipment",["Item","Prototype / model"],p.equipment)+repairTable("Lighting and signal equipment",["Equipment","Control and operating guidance"],r4Lights[k])+'</div>';
 h+=repairTable("Recommended decoder setup",["Item","CV / control","Target","Reason"],sel);
 h+=r5Functions(k,p);
 if(ns){
  h+=r5Horns()+'<div class="spec-grid"><div>'+batch1Choice("Prime mover",123,nsPrime,2)+repairTable("Bell recordings — CV122",["Values","Sound","Use"],nsBells.map(([v,a])=>[v,a,v==="12–15"?"12 recommended":""]))+"</div><div>"+batch1Choice("Air compressor",124,["Engine driven","GE motor driven / whooping","GEVO motor driven","EMD shaft driven"],3)+batch1Choice("Air release / dryer",125,["Poppet valve","Electronic dryer (supported software)"],0)+repairTable("Coupler — CV126",["Values (bit 7 clear / set)","Choice"],[["0 / 128","Medium knuckle"],["1 / 129","Heavy knuckle — recommended"],["2 / 130","Link-and-pin"]])+'</div></div>';
  h+=repairTable("Additional operating controls",["Control","CV","Recommended use"],[["Crossing sequence","37 = 0","F3 crossing signal instead of short horn; optional."],["Brakes","Indexed 1.403 = 0; CV117/118","Optional functional braking; follow OEM instructions and use F11."],["Notching","CV114","Retain OEM auto-notching; manual notches F26/27."],["Bell automatic","CV122 add 128","Only if intentionally desired; e.g. 12 → 140 enables the bell during grade-crossing logic timer, not every horn blast."],["Ditch light timing","CV59/60","Retain OEM lighting; no arbitrary changes."],["Volume","CV128","Set master first; balance individual effects."],["Automatic sounds","CV193/194,197/198","Retain installed configuration; tune if appropriate."]]);
  
  
 }else{
  h+='<div class="spec-grid"><div>'+batch1Choice(steam?"Whistle / horn recordings":"Horn recordings",224,["Factory primary — model-matched recording","Alternate slot 1 (Horn 3; physical type not listed)","Alternate slot 2 (Horn 4; physical type not listed)","Complete warning sound (published table; prose range differs)"],0)+batch1Choice("Bell recordings",223,["Factory Bell 1 — model-matched recording","Bell 2 — alternate physical type not listed"],0)+'</div><div>'+repairTable("Sound controls",["Setting","CV","Use"],[["Secondary sound","55=19 / F22","Toggle secondary recording (distinct from CV224 primary choices)"],["Bell interval","180","Keep factory timing"],["Brake sensitivity / timing","184–186","Maintain realistic stopping sound"],["Automatic brake / startup signals","227 = 2, 6 or 14","2: startup warning off; 6: on; 14: on with motor wait. Retain 2 for manual signals."],["Light effects","159–164,225/226","Keep the road-specific assignment"],["Easy consist","230: 0/1/2/3","0 standalone, 1 lead, 2 intermediate, 3 rear; use carefully — modifies consist settings."]])+repairTable("Load and exhaust",["Control","CV","Use"],steam?[["Chuff magnitude","199–205","Factory load response"],["Steam cocks/rod knock","196–198","Retain period recording"],["Smoke","218–220","Preserve factory synchronized output; never operate dry"]]:[["Diesel load sensitivity","203","Smaller values increase load-driven response; retain initially"],["Initial rev increase","204","Keep factory response"],["Dynamic brake and grid blower","150, F4",k===3?"Passenger F3 set had no dynamic brakes; avoid this sound.":"Use as appropriate to modern freight."]])+'</div></div>';
  
 }
 let ctl=[["CV1,17,18,29","Short/long address; configuration","Use road address "+d.number.replace(/[^0-9]/g,"")+" if desired; preserve configured direction/speed-step bits."],["CV2,5,6","Start, maximum and middle voltage","Calibrate actual scale speed to model targets; use existing STT measurements."],["CV3,4","Acceleration/deceleration",k===6?"Collection prior preference CV3=10 / CV4=0; verify saved value.":"Adjust gradual acceleration/braking to train mass; preserve useful existing settings."],["CV19,21,22","Advanced consist","Lead warning functions only; trailing lights and sounds appropriate to position."],["CV66,95","Forward/reverse trim","Use my measured STT anchors for each motor."],["CV67–94 / CV29","Speed table","Use only if deliberately enabled; preserve existing table."],["CV8","Factory reset","Avoid unless necessary; save decoder settings first."]];
 h+=r5Fold("Programming guidance",repairTable("General programming",["CV","Purpose","Handling"],ctl));
 h+=r5CVMatrix(k);
 h+=tdSection("Operating speed reference",p.speeds)+r4Gear(k)+repairTable("Measured STT model scale MPH",["Speed step","Forward","Reverse"],(t.anchors||[]).map(x=>x.map(v=>v==null?"—":String(v))));
 h+=r5Sources(p);
 return h;
}
function batch1Formation(f){
 let right=f.direction==="right", units=right?[...f.units].reverse():f.units, groups=right?[...f.groups].reverse():f.groups;
 const width=u=>u[3]!=null?134:u[2]==="dome"||u[2]==="observation"?110:u[0].length>12?112:98;
 const shape=(type)=>{let shapes={lead:right?"M1 1H85L99 15V53H1Z":"M15 1H99V53H1V15Z",rear:right?"M15 1H99V53H1V15Z":"M1 1H85L99 15V53H1Z",dome:"M1 53V14H28V2H72V14H99V53Z",observation:"M1 53V14H25V2H67V14H89L99 26V53Z",caboose:"M1 53V14H34V2H66V14H99V53Z",tank:"M13 3H87Q99 3 99 15V41Q99 53 87 53H13Q1 53 1 41V15Q1 3 13 3Z",hopper:"M1 5H99V39L90 51H10L1 39Z",well:"M1 53V43H5V2H95V43H99V53Z",flat:"M1 22H99V53H1Z"};return shapes[type]||"M1 1H99V53H1Z"};
 let pos=0,brackets=groups.map(([count,label])=>{let part=units.slice(pos,pos+count);pos+=count;let w=part.reduce((n,u)=>n+width(u),0)+5*Math.max(0,part.length-1);return '<div style="width:'+w+'px;flex:none"'+(label?' class="wp-kato-bracket"><span>'+esc(label)+'</span>':'>')+'</div>'}).join('');
 let diagram='<figure class="wp-kato"><figcaption><b>'+esc(f.label)+'</b><span class="wp-kato-direction">'+(right?'Direction of travel →':'← Direction of travel')+'</span></figcaption><div class="wp-kato-scroll"><div class="wp-kato-strip" role="img" aria-label="'+esc(f.label)+'">'+units.map(u=>{let [a,b,type,idx]=u, pic=idx==null?'':window.collectionMedia[data[idx].mediaKey]?.avatar;let fill=idx!=null?"#fff":type==="caboose"?"#e9e4dc":type==="lead"||type==="rear"?"#e2eae7":"#f1f2ef";let path=shape(type);let artwork=pic?'<img src="'+esc(pic)+'" alt="">':'';return '<div class="wp-kato-unit" style="--car-width:'+width(u)+'px"><div class="wp-kato-body '+(type==="flat"?"batch-flat":"")+'"><svg viewBox="0 0 100 54" preserveAspectRatio="none" aria-hidden="true"><path d="'+path+'" fill="'+fill+'" stroke="#52635f" stroke-width="1" vector-effect="non-scaling-stroke"/>'+(type==="well"?'<path d="M5 24H95 M5 43H95" stroke="#52635f" stroke-width="1" vector-effect="non-scaling-stroke"/>':'')+'</svg>'+artwork+'<div class="wp-kato-id">'+esc(a)+'</div><div class="wp-kato-role">'+esc(b)+'</div></div></div>'}).join('')+'</div><div class="wp-kato-group-row">'+brackets+'</div></div><div class="wp-kato-note">'+(right?'Rear of train ←<span>Lead unit →</span>':'← Lead unit<span>Rear of train →</span>')+'</div><p class="tdr-caption">'+esc(f.note)+'</p></figure>';
 return diagram;
}
function batch1Detail(k,d,t,p){
 const m=window.collectionMedia[d.mediaKey],panel=tdrPanel,caption=operatingPhotoCaptions[k],imgs='<a href="#" class="tdr-photo"><img src="'+esc(m.photo)+'" alt="'+esc(caption)+'"></a><div class="tdr-caption">'+esc(caption)+'</div><img class="tdr-avatar" src="'+esc(m.avatar)+'" alt="Approved roster avatar"><div class="tdr-caption">Roster avatar</div>';
 const spec=Object.entries(p.specs).map(([a,b])=>'<div class="tdr-sub">'+esc(a)+'</div>'+tdrDL(b)).join('');
 let owned=[["Scale",d.scale+" (1:87)"],...t.model.filter(([a])=>a!=="Power type"),["Power / control",d.power]];
 owned.push(...r4Owned[k]);
 let h='<div class="tdr"><div class="tdr-jump">'+[['r-overview','Prototype'],['r-spec','Specifications'],['r-model','My model'],['r-run','Run by era'],['r-speed','Speeds'],['r-service','Primary service'],['r-ops','Operation & consists'],['r-equip','Equipment'],['r-decoder','Decoder reference'],['r-sources','Sources']].map(([a,b])=>'<a href="#'+a+'">'+b+'</a>').join('')+'</div><div class="r6-flow"><aside class="tdr-side">'+panel("Technical specifications",spec,'r-spec')+'</aside>'+panel("Prototype history & development",'<div class="tdr-in"><div class="tdr-title">'+esc(p.title)+'</div>'+p.intro.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div>','r-overview')+panel("My scale model",'<div class="tdr-in tdr-owned r8-owned"><div class="r8-owned-media">'+imgs+'</div>'+r8OwnedDL(owned)+'</div>','r-model')+runByEraPanel(k);
 h+=panel("Operating speeds — prototype evidence and model recommendations",tdrDL(p.speeds.slice(0,5)),'r-speed');
 h+=panel("Additional operating-speed reference",tdrDL(p.speeds.slice(5))+r4Gear(k));
 h+=panel("My measured STT scale mph",tableOf(["Speed step","Forward","Reverse"],(t.anchors||[]).map(r=>r.map(v=>v??"—")))+'<p class="tdr-in tdr-caption">'+esc(r4SpeedNotes[k])+'</p>');
 h+=panel("Actual railroad service & primary assignments",tdrDL(p.service),'r-service');
 h+='<div class="r6-clear"></div></div>';
 h+=panel("Prototypical operation — formation and driving",'<div class="tdr-in">'+operatingFormations(k,p.forms).map(batch1Formation).join('')+'</div>'+tdrDL(p.ops),'r-ops');
 h+=panel("Prototype mechanical, audible and visual equipment",tdrDL(p.equipment),'r-equip');
 h+=panel("Decoder-specific implementation",repairTable("Recommended sound selections",["Item","CV / control","Target"],batch1Selections(k,p).map(r=>r.slice(0,3)))+prototypeImageryLinks(k,p.refs)+'<div class="tdr-in"><button type="button" class="train-details-button" id="batch1GoSetup">Open full Decoder Setup</button></div>','r-decoder');
 h+='<div id="r-sources">'+r5Sources(p)+'</div></div>';
 return h;
}
const beforeFinalBatch1=drawDetails;
drawDetails=function(){
 let k=activeTrain,p=finalBatch1Profiles[k];if(!p){beforeFinalBatch1();return;}
 let d=data[k],t=trainDetailData[k],body=$("trainDetailsBody");
 body.innerHTML='<div class="r5-compact">'+r5Links(activeSection===0?batch1Detail(k,d,t,p):batch1Setup(k,d,t,p),p)+'</div>';
 $("detailTabs").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.section)===activeSection)));
 const pic=body.querySelector(".tdr-photo");if(pic)pic.onclick=e=>{e.preventDefault();$("largePhoto").src=window.collectionMedia[d.mediaKey].photo;$("photoDialog").showModal()};
 const setup=body.querySelector("#batch1GoSetup");if(setup)setup.onclick=()=>{activeSection=1;drawDetails()};body.scrollTop=0;
};

function r6WpLinks(h){
 const ref=Object.fromEntries(wpFinalProfile.refs.map(([a,b],i)=>[i<7?String(i+1):a.split('.')[0],[a,b]]));
 return h.split(/(<[^>]+>)/g).map((part,i)=>i%2?part:part.replace(/\s*\[([0-9a, ]+)\]/g,(all,ns)=>{
  const list=ns.split(',').map(x=>x.trim());if(list.some(n=>!ref[n]))return all;
  return '<sup class="r5-cite">'+list.map(n=>'<a href="'+esc(ref[n][1])+'" target="_blank" rel="noopener" title="'+esc(ref[n][0])+'">'+n+'</a>').join(',')+'</sup>';
 })).join('');
}
function r6WpSetup(d,t){
 let h=wpSetupContent(15,d,t);
 // replace the full duplicate setup speed tables and sound volume / function tables
 const replace=(title,body)=>{let a=h.indexOf('<h3>'+title+'</h3>');if(a<0)return;let start=h.lastIndexOf('<section',a),end=h.indexOf('</section>',a)+10;h=h.slice(0,start)+body+h.slice(end);};
 const saved={3:"Coupler",7:"Xing",13:"Vol",16:"Switch Mode",17:"Xing",21:"Air Dryer"};
 const rows=wpFn.map((a,i)=>['F'+i,a,i===3?'Coupler':i===21?'Handbrake':'',saved[i]||({29:"Load (short label)",30:"Flange Squeal (short label)",31:"Fader (short label)"}[i]||''),({7:'Factory beacon not fitted; saved Xing label indicates crossing signal. Verify installed action.',13:'Saved Vol label; OEM air-dryer mapping differs.',16:'Saved switching mode; OEM shutdown-dryer mapping differs.',17:'Saved Xing label; OEM brake sound mapping differs.',21:'Saved Air Dryer; R2 lists handbrake. Verify installed action.',30:'Saved short label: flange squeal; original OEM automatic brake. Verify installed action.'}[i]||wpFnUse[i]||'')]);
 replace('Function assignments — published HO GP40 mapping',r5Matrix('Function keys · OEM manual revisions and saved label',['Key','Original OEM','R2 if different','Saved label (selected differences)','Use'],rows,[3,7,13,16,17,21,30,31])+'<p class="r5-note">R2 (November 2025) is a later manual, not confirmed installed. Saved labels do not prove CV changes; F29–31 lack entries in the saved full function map; separate short labels are Load, Flange Squeal and Fader.</p>');
 replace('Sound-slot volume — CV31=16, CV32=1',r5Fold('Sound volumes · indexed CV31=16 / CV32=1',r5Matrix('Individual sound levels',['CV','Sound','Original OEM','R2 if different','Saved'],wpVol.map(([a,b,c])=>[b,a,c,b===299?140:b===307?75:'','—']))+'<p class="r5-note">Set index before accessing volume entries. Adjust master CV63 first.</p>'));
 replace('Additional volume banks',r5Fold('Additional sound levels · indexed CV31=16 / CV32=2',r5Matrix('Additional levels',['CV','Sound','Default','Saved'],[[259,'Brake squeal',80,'—'],[267,'Gear shift',128,'—']])));
 replace('Applicable programming controls',r5Matrix('Programming and operating controls',['CV / setting','Purpose','Guidance'],wpControl));
 let a=h.indexOf('<div id="wp-sound-choices"');let b=h.indexOf('<h3>Additional sound controls',a);
 if(a>=0&&b>=0){let end=h.lastIndexOf('<section',b);h=h.slice(0,a)+r5Fold('All selectable horns, bells, brake shoes and air dryers',h.slice(a,end))+h.slice(end);}
 h=h.replace('Setup sources and project download</h3>','Setup sources and project download</h3><p><a href="https://www.scaletrains.com/media/ey/downloads/SXT82079_HO_RC_GP40-LOCOMOTIVE-MANUAL-R2-_11-25-web.pdf" target="_blank" rel="noopener">Later GP40 manual R2 (November 2025) — revision comparison</a></p>');
 return h;
}

// A curated, concise projection of the qualified detailed operating references;
// do not reuse unqualified imported max-speed rows for the banner.


function r7Count(str){return ' <span class="r7-count">'+esc(str)+'</span>'}
function r7MatrixCount(title,head,rows,highlight){
 if(title.startsWith("Function keys ·"))return r7Count(rows.length+' documented keys · '+highlight.length+' label comparisons flagged');
 if(title==='Core tuning'){
  const di=head.indexOf('Default'),si=head.indexOf('Saved / changed'),ri=head.indexOf('Recommendation');
  // Only directly comparable numeric targets. Conditional/bitfield/indexed recommendations
  // must remain in their full tables rather than be counted as actual changes.
  if(di<0||si<0||ri<0)return r7Count(rows.length+' controls');
  const comparable=rows.filter(r=>/^\d+$/.test(String(r[di]))&&/^\d+(?:\s|$)/.test(String(r[ri]||'')));
  const changes=comparable.filter(r=>Number(r[di])!==Number(String(r[ri]).match(/^\d+/)[0])).length;
  const saved=rows.filter(r=>r[si]!==''&&r[si]!=='—'&&r[si]!=null);
  return r7Count(rows.length+' CVs'+(saved.length?' · '+saved.length+' saved values':'')+(comparable.length?' · '+changes+' of '+comparable.length+' numeric targets differ from reference':''));
 }
 if(['Sound levels','Advanced controls','Individual sound levels','Additional levels','Programming and operating controls'].includes(title))return r7Count(rows.length+' '+(title==='Programming and operating controls'?'controls':'entries'));
 return '';
}
function r7Summary(k,t){
 const q=r7Operating[k];if(!q)return {metrics:'',quick:''};
 const metric=(label,value,note='')=>'<div class="r7-metric"><small>'+esc(label)+'</small><b>'+esc(value)+'</b>'+(note?'<span>'+esc(note)+'</span>':'')+'</div>';
 const a=(t.anchors||[]).find(r=>Number(r[0])===126);
 const fmt=v=>v==null?'—':Number(v).toFixed(1);
 const metrics=metric('Prototype design',q.design,q.designNote)+metric('Model top (target)',q.max,q.maxNote)+metric('Model cruise (target)',q.cruise,q.cruiseNote)+(a?metric('STT measured · SS126',fmt(a[1])+' / '+fmt(a[2])+' mph','Forward / reverse'):'');
 const map=k===15?r7WpSaved:new Map(finalBatch1Profiles[k]?.recordedFunctions||[]);
 const total=k===15?wpFn.length:r5Rows[k]?.functions.length;
 const additional={3:['F7','F9'],5:['F9','F20'],6:['F9','F12'],8:['F5','F11'],12:['F3','F9'],15:['F6','F8']}[k]||[];
 const core=['F0','F1','F2',...additional].filter(key=>map.has(key)).map(key=>'<span class="r7-key"><b>'+esc(key)+'</b> '+esc(map.get(key))+'</span>').join('');
 const quick=map.size?'<b>Saved core keys</b> '+core+' <button type="button" id="r7AllFunctions">Full function list · '+total+'</button>':'';
 return {metrics,quick};
}
const r7PriorDraw=drawDetails;
drawDetails=function(){
 r7PriorDraw();
 const q=r7Summary(activeTrain,trainDetailData[activeTrain]),banner=$('r7Banner'),quick=$('r7Quick');
 banner.innerHTML=q.metrics;banner.hidden=!q.metrics;quick.innerHTML=q.quick;quick.hidden=!q.quick;

};


function b2Detail(k,d,p){
 const m=window.collectionMedia[d.mediaKey]||{},dc=d.power!=='DCC';
 const imgs=(m.photo?'<a href="#" class="tdr-photo"><img src="'+esc(m.photo)+'" alt="'+esc(d.road+' '+d.number+' model photograph')+'"></a><div class="tdr-caption">Reference photograph</div>':'')+(m.avatar?'<img class="tdr-avatar" src="'+esc(m.avatar)+'" alt="Approved roster avatar"><div class="tdr-caption">Roster avatar</div>':'');
 const spec=Object.entries(p.specs).map(([a,b])=>'<div class="tdr-sub">'+esc(a)+'</div>'+tdrDL(b)).join('');
 const nav=[['r-overview','Prototype'],['r-spec','Specifications'],['r-model','My model'],['r-run','Run by era'],['r-speed','Speeds'],['r-service','Primary service'],['r-ops','Operation & consists'],['r-equip','Equipment'],...(dc?[]:[['r-decoder','Decoder reference']]),['r-sources','Sources']];
 let h='<div class="tdr"><div class="tdr-jump">'+nav.map(([a,b])=>'<a href="#'+a+'">'+b+'</a>').join('')+'</div><div class="r6-flow"><aside class="tdr-side">'+tdrPanel('Technical specifications',spec,'r-spec')+'</aside>';
 h+=tdrPanel('Prototype history & development','<div class="tdr-in"><div class="tdr-title">'+esc(p.title)+'</div>'+p.intro.map(t=>'<p>'+esc(t)+'</p>').join('')+'</div>','r-overview');
 h+=tdrPanel('My scale model','<div class="tdr-in tdr-owned r8-owned"><div class="r8-owned-media">'+imgs+'</div>'+r8OwnedDL(p.owned)+'</div>','r-model')+runByEraPanel(k);
 h+=tdrPanel('Operating speeds — prototype evidence and model recommendations',tdrDL(p.speeds.slice(0,5)),'r-speed');
 h+=tdrPanel('Additional operating-speed reference',tdrDL(p.speeds.slice(5))+(k===4?r4Gear(3):''));
 h+=tdrPanel('Measured model scale MPH — STT snapshot',p.anchors.length?tableOf(['Speed step','Forward','Reverse'],p.anchors.map(row=>row.map(v=>v??'—')))+'<p class="tdr-in tdr-caption">'+esc(p.anchorNote)+'</p>':'<p class="tdr-in tdr-caption">'+esc(p.anchorNote)+'</p>');
 h+=tdrPanel('Actual railroad service & primary assignments',tdrDL(p.service),'r-service')+'<div class="r6-clear"></div></div>';
 h+=tdrPanel('Prototypical operation — formation and driving','<div class="tdr-in">'+operatingFormations(k,p.forms).map(batch1Formation).join('')+'</div>'+tdrDL(p.ops),'r-ops');
 h+=tdrPanel('Prototype mechanical, audible and visual equipment',tdrDL(p.equipment),'r-equip');
 const photoLinks=prototypeImageryLinks(k,p.refs);
 if(!dc)h+=tdrPanel('Decoder-specific implementation',repairTable('Recommended decoder setup',['Item','CV / control','Target'],p.rec.map(r=>r.slice(0,3)))+photoLinks+'<div class="tdr-in"><button type="button" class="train-details-button" id="batch1GoSetup">Open full Decoder Setup</button></div>','r-decoder');
 else h+=photoLinks;
 return h+'<div id="r-sources">'+r5Sources(p)+'</div></div>';
}
function b2Setup(k,d,p){
 const saved=new Map(p.saved), fn=p.fnFactory, keys=[...new Set([...fn.map((_,i)=>'F'+i),...saved.keys()])].sort((a,b)=>Number(a.slice(1))-Number(b.slice(1)));
 const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const changed=[], frows=keys.map((key,i)=>{
  const name=fn[Number(key.slice(1))],label=saved.get(key),same=name&&label&&norm(name)===norm(label),diff=name&&label&&!same;
  if(diff)changed.push(i);
  return [key,name||'—',label==null?'—':same?'':label,Number(key.slice(1))>0&&[0,2,7,10].includes(k)?'No factory sound hardware':k===4&&key==='F4'?'Candidate F4 differs from saved compressor':k===4&&key==='F13'?'Passenger set lacked dynamic brakes':k===9&&key==='F3'?'Off when dry':k===9&&key==='F10'?'Release can resume speed':''];
 });
 let h=tdSection('Decoder and model-specific sound reference',[['Manufacturer',d.decoderMfg],['Decoder',d.decoderModel],['Address',p.addressText],['Reference',p.decoderNote]]);
 h+=repairTable('Prototype equipment and operating guidance',['Item','Prototype / model'],p.equipment);
 h+=repairTable('Recommended decoder setup',['Item','CV / control','Target','Reason'],p.rec);
 h+=r5Matrix('Function keys · '+(k===4?'candidate project and saved roster':k===13?'saved roster / OEM assignment not established':'factory reference and saved roster'),['Key','Published reference','Saved label if different','Use'],frows,changed)+'<p class="r5-note">Saved JMRI labels (20 Nov 2026). Blank = matches reference; dash = absent. Highlights indicate label differences, not verified remapping. No saved CV changes recorded.</p>';
 const rows=p.cv.map(([n,a,b,c])=>[n,a,b,'—',c]);
 h+=r5Matrix('Core tuning',['CV','Control','Default','Saved / changed','Recommendation'],rows);
 if(p.choice.length)h+=r5Fold('Documented sound and control choices · '+p.choice.reduce((a,x)=>a+x.rows.length,0)+' entries',p.choice.map(x=>r5Matrix(x.title,['Value','Selection','Target'],x.rows,x.rows.map((r,i)=>r[2]?i:-1).filter(i=>i>=0))).join(''),true);
 if(p.volume.length)h+=r5Fold('Individual sound levels · '+p.volume.length+' indexed entries', '<p class="r5-note">CV31=16 / CV32=1; '+(k===4?'S0711 candidate only.':'Fox Valley J factory reference.')+' Adjust master CV63 first.</p>'+r5Matrix('Sound levels',['CV','Sound','Default','Saved / changed'],p.volume.map(r=>[...r,'—'])));
 if(k===4)h+=r5Fold('S0711 additional controls',repairTable('Project functions and selectors',['Item','Setting','Use'],[['Auto bell OFF','16/8 CV311=4; 16/1 CV287=0','Manual bell appropriate for era'],['Auto bell ON','16/8 CV311=12; 16/1 CV287=1','Modern variant only'],['Auto bell timer','CV169; 20=5 s','Quarter-second units'],['Load mode','F29; CV104','Disable F15/F24/F26–28 first'],['Manual notch','F28 then F26/27','Release all three for normal'],['Isolation / reverser','F15/F24','Locks motor until disabled']]));
 if([0,2,10].includes(k))h+=r5Fold('FX3 lighting-effect reference',r5Matrix('Low-nibble lighting effect',['Value (hex)','Effect','Use'],['Normal','Flicker','Mars','Flashing headlight','Single strobe','Double strobe','Rotary beacon','Gyralite','Rule 17 dim','FRED','Right ditch','Left ditch'].map((v,i)=>[i.toString(16).toUpperCase(),v,i===0?'Recommended normal lamps':'Only if wired and appropriate']))+'<p class="r5-note">High nibble defines direction/function/phase. Consult exact manual before programming; the two DZ126 outputs are front/rear lights.</p>');
 h+=r5Sources(p);
 return h;
}
const b2Prev=drawDetails;
drawDetails=function(){
 const k=activeTrain,p=b2Profile[k];if(!p){b2Prev();return}
 const d=data[k],body=$('trainDetailsBody'),dc=d.power!=='DCC';
 if(dc)activeSection=0;
 body.innerHTML='<div class="r5-compact">'+r5Links(activeSection===0?b2Detail(k,d,p):b2Setup(k,d,p),p)+'</div>';
 $('detailTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.section)===activeSection)));
 const pic=body.querySelector('.tdr-photo');if(pic)pic.onclick=e=>{e.preventDefault();$('largePhoto').src=window.collectionMedia[d.mediaKey].photo;$('photoDialog').showModal()};
 const setup=body.querySelector('#batch1GoSetup');if(setup)setup.onclick=()=>{activeSection=1;drawDetails()};
 const metric=(a,b,c='')=>'<div class="r7-metric"><small>'+esc(a)+'</small><b>'+esc(b)+'</b>'+(c?'<span>'+esc(c)+'</span>':'')+'</div>';
 const a=p.anchors.find(r=>r[0]===126),fmt=v=>v==null?'—':Number(v).toFixed(1),banner=$('r7Banner'),quick=$('r7Quick');
 banner.innerHTML=p.trainsetComponent?metric('Prototype design',p.design)+metric('RR-authorized max',p.authorized)+metric('Model cruise (target)',p.cruise):metric('Prototype design',p.design)+metric('Model top (target)',p.top)+metric('Model cruise (target)',p.cruise)+(a?metric('STT measured · SS126',fmt(a[1])+' / '+fmt(a[2])+' mph','Forward / reverse'):'');
 banner.hidden=false;const map=new Map(p.saved),core=(p.coreKeys||['F0','F1','F2',...(k===9?['F3','F8']:k===4?['F9']:k===13?['F8','F13']:['F8'])]).filter(f=>map.has(f)&&!(k===7&&f!=='F0')).map(f=>'<span class="r7-key"><b>'+esc(f)+'</b> '+esc(map.get(f))+'</span>').join('');
 const isP34 = p && (p.decType === "paragon4" || p.decType === "p4" || /paragon\s*[34]/i.test((d && d.decoderModel) || "")); const n=dc?0:(isP34 ? 29 : Math.max(p.fnFactory.length,...p.saved.map(x=>Number(x[0].slice(1))+1),0));
 quick.innerHTML=dc?'':(core?'<b>Saved core keys</b> '+core: (p.quickReference ? '<b>Factory reference</b> <span class="r7-key">'+esc(p.quickReference)+'</span> ' : '<b>Factory reference</b> <span class="r7-key"><b>F0</b> Directional lights</span> '))+' <button type="button" id="r7AllFunctions">Full function list · '+n+'</button>';quick.hidden=dc;
 body.scrollTop=0;
};



// Batch 02 content repair. Existing approved renderers remain active for other entries.
const previousBatch2Detail = b2Detail;
const previousBatch2Setup = b2Setup;
const previousBatch2Draw = drawDetails;

function auditedSources(profile) {
 const sources = new Map(profile.refs.map(([label, url]) => [url, label]));
 const list = [...sources].map(([url, label]) =>
   '<li><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + '</a></li>').join('');
 return r5Fold('Sources & technical documentation (' + sources.size + ')', '<ul class="r5-sources">' + list + '</ul>');
}

function auditedPhotograph(url, caption, cssClass) {
 if (!url) return '';
 return '<div class="' + cssClass + '"><a href="#" class="tdr-photo"><img src="' +
   esc(url) + '" alt="' + esc(caption) + '"></a><div class="tdr-caption">' + esc(caption) + '</div></div>';
}

function auditedSpeedPanel(profile, heading, id) {
 const measurement = profile.anchors.length ?
  tableOf(['Speed step','Forward (scale mph)','Reverse (scale mph)'],
          profile.anchors.map(row => row.map(v => v == null ? '—' : Number(v).toFixed(Number.isInteger(v) ? 0 : 1)))) : '';
 const remarks = profile.calibrationNote || profile.anchorNote;
 return tdrPanel(heading, measurement +
  (profile.anchors.length ? '<p class="tdr-in tdr-caption">' + esc(profile.anchorNote) + '</p>' : '') +
  '<p class="tdr-in">' + esc(remarks) + '</p>', id);
}

// The complete articulated trainset uses car-specific photos and links, not three
// copies of the shared full-set avatar. Other formation diagrams stay unchanged.
function linkedTrainsetFormation(f,k) {
 const right=f.direction==='right', units=right?[...f.units].reverse():f.units;
 const cards=units.map(([number,role,type,idx])=>{
  const d=data[idx], m=window.collectionMedia[d.mediaKey]||{}, current=idx===k;
  return '<button type="button" class="linked-trainset-car" data-trainset-detail="'+idx+'"'+
   (current?' aria-current="true" disabled':'')+' aria-label="View '+esc(role+' '+number)+' details">'+
   (m.photo?'<img src="'+esc(m.photo)+'" alt="">':'')+
   '<b>'+esc(number)+'</b><span>'+esc(role)+'</span></button>';
 }).join('');
 return '<figure class="wp-kato linked-trainset"><figcaption><b>'+esc(f.label)+'</b>'+
  '<span class="wp-kato-direction">'+(right?'Direction of travel &rarr;':'&larr; Direction of travel')+'</span></figcaption>'+
  '<div class="wp-kato-scroll"><div class="linked-trainset-units">'+cards+'</div></div>'+
  '<div class="linked-trainset-group">One articulated trainset</div>'+
  '<p class="tdr-caption">'+esc(f.note)+'</p></figure>';
}
$('trainDetailsBody').addEventListener('click',e=>{
 const btn=e.target.closest('button[data-trainset-detail]');
 if(!btn||btn.disabled)return;
 const idx=Number(btn.dataset.trainsetDetail), p=b2Profile[activeTrain];
 if(p?.trainsetComponent && p.forms.some(f=>f.linkedTrainset && f.units.some(u=>u[3]===idx))
     && trainDetailData[idx] && b2Profile[idx]?.trainsetComponent)openTrainDetails(idx);
});

function auditedFormation(f) {
 const markup = batch1Formation(f);
 // The inherited observation outline tapers at its right end. In a right-facing train
 // the observation is at the left of the strip and needs its tail turned that way.
 if (f.direction !== 'right') return markup;
 return markup.replaceAll('M1 53V14H25V2H67V14H89L99 26V53Z','M99 53V14H75V2H33V14H11L1 26V53Z');
}

b2Detail = function(k, d, p) {
 if (!p.auditedBatch02) return previousBatch2Detail(k, d, p);
 const media = window.collectionMedia[d.mediaKey] || {};
 const dc = d.power !== 'DCC';
 const links = [['r-overview','Prototype'],['r-spec','Specifications'],['r-model','My model'],['r-run','Run by era'],
  ['r-speed','Speeds'],['r-service','Primary service'],['r-ops','Operation & consists'],
  ['r-equip','Equipment'], ...(dc ? [] : [['r-decoder','Decoder reference']]), ['r-sources','Sources']];
 const nav = '<div class="tdr-jump">' + links.map(([id,label]) =>
  '<a href="#' + id + '">' + label + '</a>').join('') + '</div>';
 const spec = Object.entries(p.specs).map(([name, values]) =>
  '<div class="tdr-sub">' + esc(name) + '</div>' + tdrDL(values)).join('');
 const image = auditedPhotograph(media.photo, p.photoCaption, 'tdr-reference-image');
 const avatar = media.avatar ? '<img class="tdr-avatar" src="' + esc(media.avatar) +
  '" alt="' + esc(p.avatarCaption || (p.trainsetComponent?'Complete trainset roster avatar':'Roster avatar for '+d.number)) + '"><div class="tdr-caption">' + esc(p.avatarCaption || (p.trainsetComponent?'Complete trainset avatar':'Roster avatar')) + '</div>' : '';
 const ownedMedia = image + avatar;
 const owned = '<div class="tdr-in tdr-owned r8-owned">' +
  (ownedMedia ? '<div class="r8-owned-media'+(p.trainsetComponent?' trainset-media':'')+'">' + ownedMedia + '</div>' : '') +
  r8OwnedDL(p.owned) + '</div>';
 const prototype = '<div class="tdr-in"><div class="tdr-title">' + esc(p.title) + '</div>' +
  p.intro.map(t => '<p>' + esc(t) + '</p>').join('') + '</div>';
 const formations = '<div class="tdr-in">' + operatingFormations(k,p.forms).map(f=>f.linkedTrainset?linkedTrainsetFormation(f,k):auditedFormation(f)).join('') + '</div>';
 let body = '<div class="tdr">' + nav + '<div class="r6-flow"><aside class="tdr-side">' +
  tdrPanel('Technical specifications', spec, 'r-spec') + '</aside>' +
  tdrPanel('Prototype history & development', prototype, 'r-overview') +
  tdrPanel('My scale model', owned, 'r-model') + runByEraPanel(k) +
  tdrPanel('Operating speeds — prototype, railroad and model targets', tdrDL(p.speeds), 'r-speed');
 if (k === 4) body += tdrPanel('EMD F3 gearing alternatives', r4Gear(3));
 if(!p.trainsetComponent)body += auditedSpeedPanel(p, p.anchors.length ? 'Measured STT scale MPH' : 'Model speed check', 'r-measured');
 body += tdrPanel('Actual railroad service & primary assignments', tdrDL(p.service), 'r-service') +
  '<div class="r6-clear"></div></div>' +
  tdrPanel('Prototypical operation — formation and driving', formations + tdrDL(p.ops), 'r-ops') +
  tdrPanel('Prototype mechanical, audible and visual equipment', tdrDL(p.equipment), 'r-equip');
 const linkedPhotos = prototypeImageryLinks(k, p.refs);
 if (dc) body += linkedPhotos;
 else body += tdrPanel('Decoder-specific implementation',
    repairTable('Recommended decoder setup',['Item','CV / control','Target','Use or evidence'],p.rec) + linkedPhotos +
    '<div class="tdr-in"><button type="button" class="train-details-button" id="batch1GoSetup">Open full Decoder Setup</button></div>', 'r-decoder');
 return body + '<div id="r-sources">' + auditedSources(p) + '</div></div>';
};

b2Setup = function(k, d, p) {
 if (!p.auditedBatch02) return previousBatch2Setup(k, d, p);
 // Guard absent arrays without changing any roster data or known CV values.
 if (!Array.isArray(p.cv) || !Array.isArray(p.volume)) p = {...p, cv: Array.isArray(p.cv) ? p.cv : [], volume: Array.isArray(p.volume) ? p.volume : []};
 const factory = p.fnFactory;
 const saved = new Map(p.saved);
 const keys = [...new Set([...factory.map((_, i) => 'F' + i), ...saved.keys()])]
   .sort((a,b) => Number(a.slice(1)) - Number(b.slice(1)));
 const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
 const changed = [];
 const functionRows = keys.map((key, i) => {
   const name = factory[Number(key.slice(1))], label = saved.get(key);
   const same = name && label && norm(name) === norm(label);
   if (name && label && !same) changed.push(i);
   return [key, name || '—', label == null ? '—' : same ? '' : label, p.functionNotes[key] || ''];
 });
 const address = p.addressText + ' · roster reference';
 const notes = p.batch4 ? 'Saved JMRI labels (' + (p.savedDate || 'November 20, 2026') + '). Blank = matches the reference. Dash = no saved label. Highlights indicate label differences.' : 'My JMRI labels, November 20, 2026. Blank = factory match; — = no entry. Highlights show my different labels.';
 let body = tdSection(p.setupTitle || 'Decoder and model-specific sound reference',[
   ['Manufacturer',d.decoderMfg],['Decoder',d.decoderModel],['Address',address],['Reference',p.decoderNote]]);
 body += repairTable(p.setupEquipmentTitle || 'Sound and operating equipment',['Item','Prototype / model evidence'],p.equipment);
 body += repairTable('Lighting and signal equipment',['Item','Control or circuit','Application'],p.lights);
 body += repairTable('Recommended decoder setup',['Item','CV / control','Target','Use or evidence'],p.rec);
 body += r5Matrix('Function keys · ' + p.factoryScope,['Key','Published reference','Saved label if different','Use'],functionRows,changed) +
   '<p class="r5-note">' + esc(notes) + '</p>';
 if (p.choice.length) body += r5Fold('Documented sound and control choices · ' +
   p.choice.reduce((total,group) => total + group.rows.length,0) + ' options',
   p.choice.map(group => r5Matrix(group.title,['Value','Selection','Evidence / guidance'],group.rows,
     group.rows.flatMap((row,i) => row[2] ? [i] : []))).join(''),true);
 const cvRows = [...p.cv].sort((a,b) => parseInt(a[0],10) - parseInt(b[0],10)).map(([n,l,v,advice])=>[n,l,v,p.savedCvValues?.[n] ?? '—',advice]);
 body += r5Matrix('Core tuning',['CV','Control','Default','Saved / changed','Recommendation'],cvRows);
 if (p.cvSource) body += '<p class="r5-note">' + esc(p.cvSource) + '</p>';
 if (p.alternateMixer) body += r5Fold('SoundTraxx mixers · '+p.volume.length+' shared channels',
   '<p class="r5-note">'+esc(p.volumeScope)+'</p>'+
   r5Matrix('Channel volumes',['Primary CV','Sound','Primary default','Alt. CV','Alt. default','Saved / changed'],
      p.volume.map((row,i)=>[...row,...p.alternateMixer[i],'—'])));
 else if (p.volume.length) body += r5Fold('Individual sound levels · ' + p.volume.length + ' primary entries',
   '<p class="r5-note">' + esc(p.volumeScope) + '</p>' +
   r5Matrix('Sound levels',['CV','Sound','Published default','Saved / changed'],p.volume.map(r=>[...r,'—'])));
 else if (p.volumeScope) body += '<p class="r5-note">' + esc(p.volumeScope) + '</p>';
 if (p.volumeGroups) body += r5Fold('TCS volume groups · '+p.volumeGroups.length+' documented categories',
   '<p class="r5-note">V4 family reference. Use CV201=6, CV202=0–100%, CV203=0 and CV204=group code. Verify the loaded OEM revision first.</p>'+
   r5Matrix('Sound groups',['CV204 code','Effect','OEM individual level'], p.volumeGroups.map(r=>[...r,'—'])));
 if (p.volumeSecondary) body += r5Fold('Secondary brake volume bank · CV31=16 / CV32=2',
   r5Matrix('Additional levels',['CV','Sound','Published default','Evidence'],p.volumeSecondary));
 if (p.advanced) body += r5Fold(p.advancedTitle,
   repairTable('Advanced controls',['Control','CV or function','Procedure and scope'],p.advanced));
 if ([0,2,10].includes(k)) body += r5Fold('Digitrax FX3 wiring and configuration',
  repairTable('Lighting programming',['Control','Reference'],[
    ['F0 forward / reverse','CV49 white and CV50 yellow. Value 0 is the published normal directional example.'],
    ['FX3 tables','Use the Digitrax manual’s output-specific effect code and direction qualifiers. CV62 changes applicable rates. CV63 applies to ditch-light hold on configured outputs.'],
    ['Mapping','Record the existing effects and verify the fitted lamps before changing mapping. Two physical outputs only.']
  ]));
 body += repairTable('Bench programming and verification',['Step','What to check'],p.bench);
 body += repairTable('Operating speed reference',['Use','Scale-speed guidance'],p.speeds);
 body += auditedSpeedPanel(p, p.anchors.length ? 'Measured STT scale MPH' : 'Model speed check', 'r-setup-measured');
 if (p.tuningNotes.length) body += repairTable('Calibration and operating notes',['Check','Guidance'],p.tuningNotes);
 return body + auditedSources(p);
};

drawDetails = function() {
 previousBatch2Draw();
 const p = b2Profile[activeTrain];
 if (p?.auditedBatch02 && p.designLabel) {
   const label = $('r7Banner').querySelector('.r7-metric small');
   if (label) label.textContent = p.designLabel;
 }
};





function runByEraPanel(k) {
 const examples = operatingExamples[k];
 if (!examples) return '';
 const article = examples.map(({role,identity,cars,prototype,model,evidence}) => {
  const links = evidence.map((url,i) => '<a href="'+esc(url)+'" target="_blank" rel="noopener" aria-label="Source '+(i+1)+' for '+esc(role)+'">'+(i+1)+'</a>').join(', ');
  return '<article class="era-run"><h4>'+esc(role)+'</h4><p class="era-run-identity">'+esc(identity)+'</p>'+
   '<div class="era-run-columns"><p><strong>Consist</strong> '+esc(cars)+'</p>'+
   '<div><p><strong>Prototype speeds</strong> '+esc(prototype)+'</p><p><strong>Model operation</strong> '+esc(model)+'</p></div></div>'+
   (links ? '<p class="era-run-sources">References '+links+'</p>' : '')+'</article>';
 }).join('');
 return tdrPanel('Run by era — service, cars & speeds',article,'r-run');
}

function prototypeImageryLinks(k, refs) {
 const kept = refs.filter(([name])=>/photograph|photo|imagery|history and current/i.test(name));
 const links = [...new Map([...kept,...(extraPrototypeLinks[k]||[])].map(([name,url])=>[url,name]))];
 if (!links.length) return '';
 return '<div class="tdr-in r6-image-links" id="r-photo-refs"><h4>Prototype reference imagery</h4>'+
  links.map(([url,name])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(name)+'</a>').join(' · ')+'</div>';
}

function operatingFormations(k, base) {
 if (k === 32) {
  const documented = {
   label: 'Pacific Surfliner 768 — January 13, 2021',
   direction: 'left',
   groups: [[1,'Locomotive'],[5,'Passenger cars'],[1,'Control cab']],
   units: [['#2116','Lead CDTX SC-44','lead',32],
    ['#6807','Business · Frazier Park','box',null],
    ['#34951','Superliner · Redwood Grove','box',null],
    ['#6306','Coach-café · San Timoteo Canyon','box',null],
    ['#6410','Coach · Imperial Beach','box',null],
    ['#6462','Coach · Moss Beach','box',null],
    ['#6906','Cab-baggage · Point Dume','rear',null]],
   note: 'Craig Walker’s photo caption records the six cars in this order. #6462 still wore the northern California color scheme.'
  };
  return [documented,...base.slice(1)];
 }
 if (k !== 5) return base;
 const headEnd = [['#9375','Lead CP ES44AC','lead',5],['#4805','KCS ES44AC · back-to-back','rear',null]];
 return [...base,{
  label:'Train 100 — power photographed at Calgary, June 12, 2024',
  direction:'left',
  groups:[[2,'Documented power'],[3,'Layout container block']],
  units:[...headEnd,
   ['Well car','Double stack','well',null],['Well car','Double stack','well',null],['Well car','Double stack','well',null]],
  note:'Documented locomotive pair with three representative well-car platforms for layout operation.'
 },{
  label:'Train 401 — power photographed at Seebe, June 14, 2024',
  direction:'left',
  groups:[[2,'Documented power'],[5,'Illustrative manifest block']],
  units:[...headEnd,
   ['Boxcar','Merchandise','box',null],['Centerbeam','Lumber','flat',null],['Grain hopper','Covered bulk','hopper',null],
   ['Tank car','Liquids','tank',null],['Boxcar','With EOT device','box',null]],
  note:'The locomotives are documented on westbound 401. These cars illustrate mixed freight, rather than a list of the cars photographed.'
 }];
}

const fullRosterPreviousDraw = drawDetails;


function fullRosterDetails(k, d, t, facts, owned) {
 const media = window.collectionMedia[d.mediaKey] || {};
 const photo = media.photo
  ? '<button type="button" class="full-roster-photo" aria-label="Enlarge roster photograph"><img src="'+esc(media.photo)+'" alt="Roster photograph"></button>' : '';
 const avatar = media.avatar ? '<img class="tdr-avatar" src="'+esc(media.avatar)+'" alt="Roster avatar">' : '';
 const classRows = classResearch[t.classKey] || [];
 const specs = classRows.map(row => [row[1],row[2]]);
 const seen = new Set();
 const normalize = value => String(value).toLowerCase().replace(/[^a-z0-9]/g,'');
 const unique = rows => rows.filter(([label,value]) => {
  if (value == null || !String(value).trim() || /^unknown$|^not (?:recorded|established|available)\b/i.test(value)) return false;
  const key = normalize(value);
  if (!key || seen.has(key)) return false;
  seen.add(key);
  return true;
 });
 const panel = (title, rows, id) => {
  const available = unique(rows);
  return available.length ? tdrPanel(title,tdrDL(available),id) : '';
 };
 const fold = (title, content, id='') => content ? '<details class="full-roster-fold"'+(id?' id="'+id+'"':'')+'><summary>'+esc(title)+'</summary>'+content+'</details>' : '';
 const speedFacts = facts.filter(r => r[0] === 'Operating speeds');
 const speedRows = speedFacts.map(r => [r[1],r[2]]);
 const importedSpeeds = (t.speeds || []).filter(([label,value]) =>
  !speedFacts.some(r => /max|top|design/i.test(r[1]) && /max|top|design/i.test(label) && r[2].includes(value))
 ).map(([label,value]) => [label,/^\d+(?:\.\d+)?$/.test(value)&&/MPH/i.test(label)?value+' mph':value]);
 const operating = [...speedRows,...importedSpeeds,
  ...(t.class||[]).filter(([label])=>/service|formation|driving|consist/i.test(label)),
  ...facts.filter(r=>/consist|formation/i.test(r[1]) && r[0]!=='Decoder setup').map(r=>[r[1],r[2]])];
 const overview = panel('Operating speeds & service',operating,'full-roster-run');
 const identity = panel('Prototype & history',[
  ...(t.unitChecked||[]),...facts.filter(r=>/history|service|livery|career/i.test(r[0])).map(r=>[r[1],r[2]]),
  ...(t.history||[]),...(t.research||[])
 ],'full-roster-history');
 const specifications = panel('Technical specifications',[
  ...specs,...facts.filter(r=>r[0]==='Specifications').map(r=>[r[1],r[2]]),
  ...(t.class||[]).filter(([label])=>!specs.some(([name])=>normalize(name)===normalize(label)))
 ],'full-roster-spec');
 const equipmentReference = panel('Sound & lighting',[
  ...(setupResearch[t.setupKey]||[]).filter(r=>r[3]!=='Not applicable').map(r=>[r[1],r[2]]),
  ...facts.filter(r=>/equipment|lighting|sound/i.test(r[0])&&r[0]!=='Decoder setup').map(r=>[r[1],r[2]])
 ],'full-roster-equipment');
 const urls = [...new Set([
  ...facts.filter(r=>r[0]!=='Decoder setup').flatMap(r=>r[3].split(' | ')),
  ...(t.source||[]),...(t.unitSources||[]),
  ...classRows.flatMap(r=>r[3].split(' | ')),
  ...(setupResearch[t.setupKey]||[]).flatMap(r=>r[4].split(' | '))
 ].filter(url=>/^https?:\/\//.test(url)))];
 const photoSources = urls.filter(url=>/railpictures|rrpicturearchives|flickr|photo|commons\.wikimedia/i.test(url));
 const researchSources = urls.filter(url=>!photoSources.includes(url));
 const linkList = links => '<ul>'+links.map(url=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(new URL(url).hostname.replace(/^www\./,''))+'</a></li>').join('')+'</ul>';
 const sources = fold('Sources', (researchSources.length?linkList(researchSources):'')+
  (photoSources.length?'<h4>Prototype reference imagery</h4>'+linkList(photoSources):''),'full-roster-sources');
 const measured = t.anchors?.length ? fold('STT measured scale speeds',
  tableOf(['Speed step','Forward mph','Reverse mph'], t.anchors)) : '';
 const model = tdrPanel('My scale model','<div class="full-roster-media">'+photo+avatar+'</div>'+
  r8OwnedDL(owned),'full-roster-model');
 const setupButton = d.power==='DCC' ? '<button type="button" id="fullRosterGoSetup" class="full-roster-setup">Open full Decoder Setup</button>' : '';
 return '<div class="full-roster tdr"><div class="tdr-top"><div>'+model+'</div><div>'+
  overview+(identity?fold('Prototype history',identity):'')+'</div></div>'+
  fold('Technical specifications',specifications)+measured+
  fold('Sound & lighting',equipmentReference)+sources+setupButton+'</div>';
}

function fullRosterDecoder(k,d,t,facts) {
 const identity = [
  ['Manufacturer',d.decoderMfg],['Decoder',d.decoderModel],
  ...(t.project?[['Recorded project',t.project.slice(0,2).filter(Boolean).join(' · ')],['Project status',t.project[2]]]:[])
 ].filter(row=>row[1]);
 const existing = facts.filter(row=>row[0]==='Decoder setup');
 const sourceLinks = [...new Set(existing.flatMap(row=>row[3].split(' | ')))].filter(url=>/^https?:\/\//.test(url));
 const notes = existing.length ? tdrPanel('Model-specific setup notes',tdrDL(existing.map(row=>[row[1],row[2]]))) : '';
 const related = repairGuide(k,d,t,setupResearch[t.setupKey]||[],true);
 const maker = d.decoderMfg||'';
 const family = Object.keys(decoderRefs).find(name=>maker.toLowerCase().includes(name.toLowerCase()));
 const manual = family ? (decoderRefs[family]||[]).filter(([name])=>
  !(/steam/i.test(d.kind)&&/diesel/i.test(name))&&!(/diesel/i.test(d.kind)&&/steam/i.test(name))) : [];
 const references = [...new Map([...sourceLinks.map(url=>[new URL(url).hostname,url]),...manual].map(([name,url])=>[url,name]))];
 const links = references.length ? '<details class="full-roster-fold"><summary>Decoder references</summary><ul>'+
  references.map(([url,name])=>'<li><a href="'+esc(url)+'" rel="noopener noreferrer" target="_blank">'+esc(name)+'</a></li>').join('')+'</ul></details>' : '';
 return '<div class="full-roster r5-compact">'+
  tdrPanel('Installed decoder',tdrDL(identity.length?identity:[['Decoder','Model not recorded']]))+notes+related+links+'</div>';
}

drawDetails = function() {
 const k = activeTrain;
 if (!fullRosterAdded.has(k)) return fullRosterPreviousDraw();
 const d = data[k], t = trainDetailData[k], body = $('trainDetailsBody');
 const facts = stage2Facts[k] || [];
 const model = (t.model||[]).filter(row=>row[1]);
 const owned = [['Scale',d.scale],...model];
 if (!model.some(row=>/power/i.test(row[0]))&&d.power) owned.push(['Power',d.power]);
 if (d.desc) owned.push(['Model description',d.desc]);
 if (d.power!=='DCC') activeSection = 0;
 body.innerHTML = activeSection === 0 ? fullRosterDetails(k,d,t,facts,owned) : fullRosterDecoder(k,d,t,facts);
 const banner = $('r7Banner'), quick = $('r7Quick');
 const last = t.anchors?.find(row=>Number(row[0])===126);
 banner.innerHTML = last ? '<div class="r7-metric"><small>STT measured · SS126</small><b>'+
  esc((last[1]??'—')+' / '+(last[2]??'—')+' mph')+'</b><span>Forward / reverse</span></div>' : '';
 banner.hidden = !last;
 quick.hidden = true;
 quick.innerHTML = '';
 $('detailTabs').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.section)===activeSection)));
 body.scrollTop = 0;
 const zoom = body.querySelector('.full-roster-photo');
 if (zoom) zoom.onclick = () => {
  $('largePhoto').src = window.collectionMedia[d.mediaKey].photo;
  $('photoDialog').showModal();
 };
 const setup = body.querySelector('#fullRosterGoSetup');
 if (setup) setup.onclick = () => {activeSection = 1; drawDetails()};
};

window.b2Profile = b2Profile; window.data = data; window.operatingExamples = operatingExamples; window.fullRosterAdded = fullRosterAdded;
window.b2Profile=b2Profile;renderDisplayPanel();nav();filters();render();window.b2Profile=b2Profile;

/* ==========================================================================
   UNIFIED PARAGON 3 & PARAGON 4 PRESENTATION ALIGNMENT (NON-DESTRUCTIVE)
   - Preserves 100% of native batch1Setup (#9960A, #9375, #105, #4449) untouched.
   - Aligns b2Profile & fullRosterAdded Paragon 3/4 units (#344, #81L, #886,
     #3751, #3985, etc.) to the exact same section layout and table schema,
     populating ONLY each locomotive's own verified values (never copying
     another locomotive's factory defaults).
   ========================================================================== */
(function() {
  if (typeof b2Setup !== 'function' || b2Setup._alignedParagonV2) return;

  function isParagonUnit(d, p) {
    const decModel = String((d && d.decoderModel) || '');
    const decMfg = String((d && d.decoderMfg) || '');
    const pType = String((p && p.decType) || '');
    return pType === 'paragon4' || pType === 'p4' ||
      (/broadway|bli/i.test(decMfg) && /paragon\s*[34]/i.test(decModel)) ||
      /paragon\s*[34]/i.test(decModel);
  }

  function renderAlignedParagonSetup(k, d, p) {
    const isSteam = /steam|shay|mikado|pacific|challenger|big boy|4-8-4|4-8-8-4|4-6-2|4-6-6-4/i.test(
      String((d && d.kind) || '') + ' ' + String((d && d.model) || '')
    ) && !/southern pacific|western pacific/i.test(String((d && d.model) || ''));

    const numClean = String((d && d.number) || '').replace(/[^0-9]/g, '');
    const factory = Array.isArray(p.fnFactory) ? p.fnFactory : [];
    const saved = new Map(Array.isArray(p.saved) ? p.saved : []);
    const fnNotes = p.functionNotes || {};
    const keys = [...new Set([...factory.map((_, i) => 'F' + i), ...saved.keys()])]
      .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
    const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const changed = [];
    const fnRows = keys.map((key, i) => {
      const idx = Number(key.slice(1));
      const cvNum = idx <= 28 ? 'CV' + (33 + idx) : '—';
      const name = factory[idx] || '—';
      const label = saved.get(key);
      const same = name !== '—' && label && norm(name) === norm(label);
      if (name !== '—' && label && !same) changed.push(i);
      return [key, cvNum, name, label == null ? '—' : same ? '' : label, fnNotes[key] || ''];
    });

    // 1. Header identification (matches batch1Setup top section)
    let h = tdSection('Decoder and model-specific sound reference', [
      ['Manufacturer', d.decoderMfg || 'Broadway Limited Imports'],
      ['Decoder', d.decoderModel || 'Paragon 4'],
      ['My model', [d.mfg, d.catalog, (d.road || '') + (d.number ? ' #' + d.number : '')].filter(Boolean).join(' · ')],
      ['Address', p.addressText || (numClean ? numClean : '3')],
      ['Reference', p.decoderNote || 'Locomotive-specific reference; recommendations and recorded values are distinguished below.']
    ]);

    // 2. Equipment & Lighting side-by-side grid (matches batch1Setup)
    const equipRows = Array.isArray(p.equipment) ? p.equipment : [];
    const lightRows = Array.isArray(p.lights) ? p.lights : [];
    if (equipRows.length || lightRows.length) {
      h += '<div class="spec-grid">' +
        repairTable('Sound and operating equipment', ['Item', 'Prototype / model'], equipRows.map(r => [r[0], r[1]])) +
        repairTable('Lighting and signal equipment', ['Equipment', 'Control and operating guidance'], lightRows.map(r => [r[0], r.slice(1).filter(Boolean).join(' — ')])) +
        '</div>';
    }

    // 3. Recommended decoder setup (matches batch1Setup)
    if (Array.isArray(p.rec) && p.rec.length) {
      h += repairTable('Recommended decoder setup', ['Item', 'CV / control', 'Target', 'Reason'], p.rec);
    }

    // 4. Function keys matrix (matches batch1Setup r5Functions)
    if (fnRows.length) {
      h += r5Matrix(
        'Function keys · factory and saved roster',
        ['Key', 'Mapping CV', 'Published reference', 'Saved label if different', 'Use'],
        fnRows,
        changed
      ) + '<p class="r5-note">Blank = reference match; — = no entry. Highlights show different labels.</p>';
    }

    // 5. Sound & control choices (side-by-side grid matching batch1Setup)
    const choices = Array.isArray(p.choice) ? p.choice : [];
    if (choices.length) {
      const leftChoices = choices.filter((_, i) => i % 2 === 0);
      const rightChoices = choices.filter((_, i) => i % 2 === 1);
      const renderChoiceGroup = g => r5Matrix(
        g.title + (g.cv && !g.title.includes(g.cv) ? ' — ' + g.cv : ''),
        ['Value', 'Selection', 'Recommendation'],
        (g.rows || []).map(r => [r[0], r[1], r[2] || '']),
        (g.rows || []).flatMap((r, i) => r[2] ? [i] : [])
      );
      h += '<div class="spec-grid"><div>' + leftChoices.map(renderChoiceGroup).join('') + '</div><div>' +
        rightChoices.map(renderChoiceGroup).join('') + '</div></div>';
    }

    // 6. Programming guidance fold (matches batch1Setup)
    const ctl = [
      ['CV1, 17, 18, 29', 'Short / long address; configuration', 'Use road address ' + (numClean || 'as configured') + '; preserve direction and speed-step bits.'],
      ['CV2, 5, 6', 'Start, maximum and middle voltage', 'Calibrate actual scale speed to model targets using measured STT anchors.'],
      ['CV3, 4', 'Acceleration / deceleration', 'Adjust gradual acceleration/braking to train mass; preserve useful existing settings.'],
      ['CV19, 21, 22, 230', 'Advanced & easy consist', 'Lead warning functions only; trailing lights and sounds appropriate to consist position.'],
      ['CV66, 95', 'Forward / reverse trim', 'Use my measured forward and reverse STT anchors.'],
      ['CV8', 'Factory reset', 'Manufacturer ID 38 (BLI). Avoid CV8=8 reset unless intentional; back up first.']
    ];
    h += r5Fold('Programming guidance', repairTable('General programming', ['CV', 'Purpose', 'Handling'], ctl));

    // 7. CV Matrix & Individual Sound Levels (matches batch1Setup r5CVMatrix structure without inventing defaults)
    const cvList = Array.isArray(p.cv) ? p.cv : [];
    const volList = Array.isArray(p.volume) ? p.volume : [];
    const coreRows = cvList.map(([cv, ctrl, val, note]) => [String(cv), ctrl, String(val), '—', note || '']);
    h += '<p class="r5-note">Published values and my saved settings; — = no entry.</p>';
    h += r5Matrix('Core tuning', ['CV', 'Control', 'Default / Reference', 'Saved / changed', 'Recommendation'], coreRows);

    if (volList.length) {
      const volRows = volList.map(r => {
        // Handle both [cv, name, val, note] and [name, cv, val, note] formats safely
        const isCvFirst = /^d+$/.test(String(r[0]).trim());
        const cv = isCvFirst ? String(r[0]) : String(r[1]);
        const name = isCvFirst ? String(r[1]) : String(r[0]);
        const val = String(r[2] || '—');
        const note = String(r[3] || '');
        return [cv, name, val, '—', note];
      });
      h += r5Fold('Sound levels (' + volRows.length + ' CVs)',
        (p.volumeScope ? '<p class="r5-note">' + esc(p.volumeScope) + '</p>' : '') +
        r5Matrix('Sound levels', ['CV', 'Control', 'Default / Reference', 'Saved / changed', 'Note'], volRows)
      );
    }

    // 8. Bench verification, Operating speed reference, STT anchors, and Sources (matches batch1Setup bottom)
    if (Array.isArray(p.bench) && p.bench.length) {
      h += repairTable('Bench programming and verification', ['Step', 'What to check'], p.bench);
    }
    if (Array.isArray(p.speeds) && p.speeds.length) {
      h += tdSection('Operating speed reference', p.speeds);
    }
    if (Array.isArray(p.anchors) && p.anchors.length) {
      h += repairTable('Measured STT model scale MPH', ['Speed step', 'Forward', 'Reverse'],
        p.anchors.map(x => x.map(v => v == null ? '—' : String(v))));
    }
    if (Array.isArray(p.refs) && p.refs.length) {
      h += r5Sources(p);
    }
    return h;
  }

  const _origB2Setup = b2Setup;
  b2Setup = function(k, d, p) {
    if (p && isParagonUnit(d, p)) {
      return renderAlignedParagonSetup(k, d, p);
    }
    return _origB2Setup(k, d, p);
  };
  b2Setup._alignedParagonV2 = true;
})();
