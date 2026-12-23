// © 2019–2026 Salim El Khoury. All rights reserved. See LICENSE. Third-party rights reserved.
const $=id=>document.getElementById(id), m=$('main'), d=$('modal'), esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const sections=['Pipes','Tobaccos','Accessories','Journal','Profile']
const oldFields=['Pipe name|Maker|Series|Shape|Country|Year made|Bowl material|Finish|Stem material|Filter|Assigned tobacco|Acquired|Price','Blend name|Manufacturer|Style|Cut|Base|Strength|Aroma|Taste|Packaging|Sealed tins|Open tins|Cellared since|Storage|Price','Accessory name|Type|Maker|Country|Storage|Acquired|Price','Session title|Date|Time|Pipe|Tobacco|Minutes|Place|Company','Name|First smoking date|Favourite pipe|Favourite tobacco|Club memberships|Competitions|Currency'].map((s,i)=>(s+(i<4?'|Rating':'')+'|Notes').split('|'))
const fields=[["Maker","Country","Series","Sub-series/Shape number","Year of manufacture","Shape","Profile","Bowl size","Bowl quality","Bowl thickness","Bowl Texture","Bowl colour","Shank shape","Stem material","Stem colour","Stem shape and additions","Filter","Tobacco assigned","Place of purchase/acquisition","Date of purchase/acquisition","Means of acquisition","Status when acquired","Price","Storage","Rating","Notes"],["Manufacturer","Brand","Country","Style","Base","Cut","Odour when opened","Moisture when opened","Odour when smoked","Taste","Aroma","Strength","Easiness of smoke","Bite","Bowl heating","Combustion","Preferred smoking time","Packaging","Country/place of purchase","Price","Date of oldest item","Number of open items","Sealed tins","Storage","Rating","Notes"],["Maker","Accessory type","Series","Material","Country","Place of acquisition","Means of acquisition","Status when acquired","Date of acquisition","Price","Storage","Rating","Notes"],["Date","Time","Pipe Maker","Series","Sub-series","Tobacco manufacturer","Brand","Place","Company","Session length","Experience notes"],["Username","Favorite pipe","Favorite tobacco","First smoking date","Bio","Quotation","Club memberships","Competitions","Currency","Notes"]],lookup=[{"Country":253,"Bowl colour":416,"Bowl quality":422,"Bowl size":427,"Bowl Texture":432,"Bowl thickness":437,"Filter":442,"Means of acquisition":447,"Profile":452,"Rating":458,"Shank shape":463,"Shape":468,"Status when acquired":473,"Stem colour":478,"Stem material":483,"Stem shape and additions":488},{"Country":263,"Aroma":512,"Base":517,"Bite":522,"Bowl heating":527,"Combustion":532,"Cut":537,"Easiness of smoke":542,"Moisture when opened":547,"Odour when opened":552,"Odour when smoked":557,"Packaging":562,"Preferred smoking time":567,"Rating":572,"Strength":577,"Style":582,"Taste":587},{"Country":273,"Material":41,"Means of acquisition":47,"Rating":52,"Status when acquired":57,"Accessory type":62},{},{"Currency":493}],choices={"41":["Gold","Silver","Metal","Wood","Plastic","Resin","Titanium","Copper","Other","Vulcanite","Lucite","Bamboo"],"47":["Bought","Gift","Inherited","Crafted","Found","Traded","Other","Won"],"52":["Excellent","Very good","Good","Average","Below average"],"57":["New","Estate/Used"],"62":["Ashtrays","Cleaning material","Humidors","Jars","Lighters","Pouches and bags","Stands/racks/cabinets","Tampers","Other"],"253":["Afghanistan","Aland Islands","Albania","American Samoa","Andorra","Angolas","Anguilla","Antarctica","Antigua and Barbuda","Argentina","Armenia","Aruba","Ascension Island","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Bouvet Island","Brazil","British Indian Ocean","British Virgin Islands","Brunei Darussalam","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Canada","Cape Verde","Cayman Islands","Central African Republic","Chad","Chile","China","Christmas Island","Cocos (Keeling) Islands","Colombia","Comoros","Congo","Cook Islands","Costa Rica","Cote D'Ivoire","Croatia (Hrvatska)","Cuba","Cyprus","Czech Republic","Czechoslovakia","Denmark","Djibouti","Dominica","Dominican Republic","East Timor","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Ethiopia","European Union","F.Y.R.O.M. (Macedonia)","Falkland Islands (Malvinas)","Faroe Islands","Fiji","Finland","France","France, Metropolitan","French Guiana","French Polynesia","French Southern Territories","Gabon","Gambia","Georgia","Germany","Ghana","Gibraltar","Great Britain (UK)","Greece","Greenland","Grenada","Guadeloupe","Guam","Guatemala","Guernsey","Guinea","Guinea-Bissau","Guyana","Haiti","Heard and McDonald Islands","Honduras","Hong Kong","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Isle of Man","Italy","Jamaica","Japan","Jersey","Jordan","Kazakhstan","Kenya","Kiribati","Korea (North)","Korea (South)","Kosovo","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Macau","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Martinique","Mauritania","Mauritius","Mayotte","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Montserrat","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","Netherlands Antilles","Neutral Zone","New Caledonia","New Zealand (Aotearoa)","Nicaragua","Niger","Nigeria","Niue","Norfolk Island","Northern Mariana Islands","Norway","Oman","Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Pitcairn","Poland","Portugal","Puerto Rico","Qatar","Reunion","Romania","Russian Federation","Rwanda","S. Georgia, S. Sandwich Isls.","Saint Kitts and Nevis","Saint Lucia","Saint Vincent & the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia","Senegal","Serbia","Serbia and Montenegro","Seychelles","Sierra Leone","Singapore","Slovak Republic","Slovenia","Solomon Islands","Somalia","South Africa","Spain","Sri Lanka","St. Helena","St. Pierre and Miquelon","Sudan","Suriname","Svalbard & Jan Mayen Islands","Swaziland","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Togo","Tokelau","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Turks and Caicos Islands","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","US Minor Outlying Islands","USSR (former)","Uzbekistan","Vanuatu","Vatican City State","Venezuela","Viet Nam","Virgin Islands (U.S.)","Wallis and Futuna Islands","Western Sahara","Yemen","Zaire","Zambia","Zimbabwe","Algeria"],"263":["Afghanistan","Aland Islands","Albania","Algeria","American Samoa","Andorra","Angolas","Anguilla","Antarctica","Antigua and Barbuda","Argentina","Armenia","Aruba","Ascension Island","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Bouvet Island","Brazil","British Indian Ocean","British Virgin Islands","Brunei Darussalam","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Canada","Cape Verde","Cayman Islands","Central African Republic","Chad","Chile","China","Christmas Island","Cocos (Keeling) Islands","Colombia","Comoros","Congo","Cook Islands","Costa Rica","Cote D'Ivoire","Croatia (Hrvatska)","Cuba","Cyprus","Czech Republic","Czechoslovakia","Denmark","Djibouti","Dominica","Dominican Republic","East Timor","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Ethiopia","European Union","F.Y.R.O.M. (Macedonia)","Falkland Islands (Malvinas)","Faroe Islands","Fiji","Finland","France","France, Metropolitan","French Guiana","French Polynesia","French Southern Territories","Gabon","Gambia","Georgia","Germany","Ghana","Gibraltar","Great Britain (UK)","Greece","Greenland","Grenada","Guadeloupe","Guam","Guatemala","Guernsey","Guinea","Guinea-Bissau","Guyana","Haiti","Heard and McDonald Islands","Honduras","Hong Kong","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Isle of Man","Italy","Jamaica","Japan","Jersey","Jordan","Kazakhstan","Kenya","Kiribati","Korea (North)","Korea (South)","Kosovo","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Macau","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Martinique","Mauritania","Mauritius","Mayotte","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Montserrat","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","Netherlands Antilles","Neutral Zone","New Caledonia","New Zealand (Aotearoa)","Nicaragua","Niger","Nigeria","Niue","Norfolk Island","Northern Mariana Islands","Norway","Oman","Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Pitcairn","Poland","Portugal","Puerto Rico","Qatar","Reunion","Romania","Russian Federation","Rwanda","S. Georgia, S. Sandwich Isls.","Saint Kitts and Nevis","Saint Lucia","Saint Vincent & the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia","Senegal","Serbia","Serbia and Montenegro","Seychelles","Sierra Leone","Singapore","Slovak Republic","Slovenia","Solomon Islands","Somalia","South Africa","Spain","Sri Lanka","St. Helena","St. Pierre and Miquelon","Sudan","Suriname","Svalbard & Jan Mayen Islands","Swaziland","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Togo","Tokelau","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Turks and Caicos Islands","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","US Minor Outlying Islands","USSR (former)","Uzbekistan","Vanuatu","Vatican City State","Venezuela","Viet Nam","Virgin Islands (U.S.)","Wallis and Futuna Islands","Western Sahara","Yemen","Zaire","Zambia","Zimbabwe"],"273":["Afghanistan","Aland Islands","Albania","Algeria","Andorra","Angolas","Anguilla","Antarctica","Antigua and Barbuda","Argentina","Armenia","Aruba","Ascension Island","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Bouvet Island","Brazil","British Indian Ocean","British Virgin Islands","Brunei Darussalam","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Canada","Cape Verde","Cayman Islands","Central African Republic","Chad","Chile","China","Christmas Island","Cocos (Keeling) Islands","Colombia","Comoros","Congo","Cook Islands","Costa Rica","Cote D'Ivoire","Croatia (Hrvatska)","Cuba","Cyprus","Czech Republic","Czechoslovakia","Denmark","Djibouti","Dominica","Dominican Republic","East Timor","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Ethiopia","European Union","F.Y.R.O.M. (Macedonia)","Falkland Islands (Malvinas)","Faroe Islands","Fiji","Finland","France","France, Metropolitan","French Guiana","French Polynesia","French Southern Territories","Gabon","Gambia","Georgia","Germany","Ghana","Gibraltar","Great Britain (UK)","Greece","Greenland","Grenada","Guadeloupe","Guam","Guatemala","Guernsey","Guinea","Guinea-Bissau","Guyana","Haiti","Heard and McDonald Islands","Honduras","Hong Kong","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Isle of Man","Italy","Jamaica","Japan","Jersey","Jordan","Kazakhstan","Kenya","Kiribati","Korea (North)","Korea (South)","Kosovo","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Macau","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Martinique","Mauritania","Mauritius","Mayotte","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Montserrat","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","Netherlands Antilles","Neutral Zone","New Caledonia","New Zealand (Aotearoa)","Nicaragua","Niger","Nigeria","Niue","Norfolk Island","Northern Mariana Islands","Norway","Oman","Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Pitcairn","Poland","Portugal","Puerto Rico","Qatar","Reunion","Romania","Russian Federation","Rwanda","S. Georgia, S. Sandwich Isls.","Saint Kitts and Nevis","Saint Lucia","Saint Vincent & the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia","Senegal","Serbia","Serbia and Montenegro","Seychelles","Sierra Leone","Singapore","Slovak Republic","Slovenia","Solomon Islands","Somalia","South Africa","Spain","Sri Lanka","St. Helena","St. Pierre and Miquelon","Sudan","Suriname","Svalbard & Jan Mayen Islands","Swaziland","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Togo","Tokelau","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Turks and Caicos Islands","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","US Minor Outlying Islands","USSR (former)","Uzbekistan","Vanuatu","Vatican City State","Venezuela","Viet Nam","Virgin Islands (U.S.)","Wallis and Futuna Islands","Western Sahara","Yemen","Zaire","Zambia","Zimbabwe"],"416":["Black","Brown","Corn","Light brown","Light reddish","Meerschaum colour","Natural","Reddish","Reddish brown","White"],"422":["First grade","Good grade","Average grade","Below average grade"],"427":["Extra-small","Small","Average","Above average","King size","Exceptionally big"],"432":["Carved","Cherrywood","Clay","Corn","Glass","Meerschaum carved","Meerschaum sandblasted","Meerschaum smooth","Metal","Morta","Porcelain","Rusticated","Sandblasted","Semi","Smooth"],"437":["Thin","Medium","Thick","Extra thick"],"442":["No","3mm paper","6mm adaptor","6mm balsa","6mm coal/charcoal","6mm meerschaum","6mm paper","6mm silica","6mm wood","9mm adaptor","9mm balsa","9mm coal/charcoal","9mm meerschaum","9mm paper","9mm silica","9mm wood","3mm stinger","6mm stinger","Ring/disk","Gauzes","Chalk","Clay","Crystal","Meerschaum","Rock"],"447":["Bought","Crafted","Found","Gift","Inherited","Other","Traded","Won"],"452":["Straight","Quarter bent","Half bent","Three quarter bent"],"458":["Excellent","Very good","Good","Average","Below average"],"463":["Diamond","Hexagonal","Oval","Round","Square"],"468":["Acorn","Apple","Author","Barrel","Billiard","Brandy","Bulldog","Calabash","Canadian","Carved","Chimney","Cutty","Dublin","Duke","Egg","Freehand","Liverpool","Lovat","Oom Paul","Other","Pear","Poker","Pot","Prince","Rhodesian","Square Panel","Square rhodesian","Tankard","Tomato","Vest pocket","Zulu"],"473":["New","Estate/Used"],"478":["Black","Blue","Brown","Green","Orange","Red","Transparent","White","Yellow","Cumberland colour"],"483":["Vulcanite","Lucite","Acrylic","Horn","Cumberland","Amber"],"488":["Tapered","Saddle","Lovat saddle","Army/military bit","Spigot"],"493":["USD"],"512":["Mild","Neutral","Heavy"],"517":["Cavendish","Burley","Virginia","Latakia","Perique"],"522":["None","Limited","Definite"],"527":["Minimal","Normal","Excessive"],"532":["Fast","Normal","Slow"],"537":["Fine","Flake","Twist","Ribbon","Broken","Slice","Chop","Rough","Roll","Mixed","Cube","Other"],"542":["Easy","Normal","Difficult"],"547":["Dry","Moist","Wet"],"552":["Minimal","Normal","Strong"],"557":["Unpleasant","Neutral","Pleasant"],"562":["Tin","Pouch","Loose"],"567":["Morning","Midday","Afternoon","Night"],"572":["Excellent","Very good","Good","Average","Below average","Bad","Very bad"],"577":["Light","Medium","Strong","Very strong"],"582":["Aromatic","English","Flake","Oriental"],"587":["Mellow","Smoky","Pungent","Subtle","Spicy","Piquant","Bland","Sour","Woody","Fruity","Sugary","Liquory","Sweet","Undefinable"]}
const aliases=[{'Year of manufacture':'Year made','Bowl Texture':'Finish','Tobacco assigned':'Assigned tobacco','Date of purchase/acquisition':'Acquired'},{Brand:'Blend name','Date of oldest item':'Cellared since','Number of open items':'Open tins'},{'Accessory type':'Type','Date of acquisition':'Acquired'},{'Pipe Maker':'Pipe','Tobacco manufacturer':'Tobacco','Session length':'Minutes','Experience notes':'Notes'},{Username:'Name','Favorite pipe':'Favourite pipe','Favorite tobacco':'Favourite tobacco'}]
function normalize(r){
let i=r.type,v=r.values
if(!fields[i]||!v)throw Error()
if(!r.version&&oldFields[i].every(k=>typeof v[k]==='string')){
for(let [key,old] of Object.entries(aliases[i]))v[key]??=v[old]
if(!v[fields[i][0]]&&i<3)v[fields[i][0]]=v[oldFields[i][0]]
if(i<3&&/^[1-5]$/.test(v.Rating))v.Rating=choices[lookup[i].Rating][5-Number(v.Rating)]
for(let k of fields[i])v[k]??=''
r.version=2}
return r}
function display(r){let v=r.values;return [name(r),...(r.type===0?[v.Series,v['Sub-series/Shape number']]:r.type===1?[v.Brand]:r.type===2?[v['Accessory type']]:[])].filter(Boolean).join(' · ')}
const testing=sessionStorage.getItem('pc-sample-mode')==='yes'
const collectionKey=k=>testing?'test-'+k:k
function switchCollection(test){
 if(test)sessionStorage.setItem('pc-sample-mode','yes')
 else sessionStorage.removeItem('pc-sample-mode')
 location.reload()
}
function seedSampleLists(){
 if(!testing)return
 for(const value of ['Travel case','Pouch','Pipe rack','Pipe tool'])rememberChoice(2,'Accessory type',value)
 for(const value of ['Amber','Chestnut'])rememberChoice(0,'Bowl colour',value)
 for(const value of ['Old town','Lakeside'])rememberChoice(3,'Series',value)
}
function sampleControls(){
 const p=grp('Test collection')
 info(testing?'You are editing sample data. Your personal collection stays separate.':'Explore a collector profile and 20 sample records with generated photos. Your own records stay separate. Test edits are saved on this device.',p)
 btn(testing?'Return to my collection':'Load test collection',()=>switchCollection(!testing),p,'primary wide')
 if(testing)btn('Reset sample records',()=>{
  if(db.name!=='pc2-samples'||!confirm('Replace all records in the test collection with the original 20 samples, profile and annual goals? Test edits will be lost.'))return
  save(sampleRecords(),()=>{sampleGoals(true);seedSampleLists();localStorage[collectionKey('pcExport')]=Date.now()})
 },p)
}
let extras=JSON.parse(localStorage.getItem(collectionKey('psa-extras'))||'{}')
function options(i,f){
let key=lookup[i][f],a=key?choices[key]:null
if(f==='Currency')a=[...a,money()];if(f==='Tobacco assigned'||f==='Favorite tobacco')a=list(1).map(display)
if(f==='Favorite pipe')a=list(0).map(display)
if(i===3&&['Pipe Maker','Series','Sub-series','Tobacco manufacturer','Brand'].includes(f))a=list(['Brand','Tobacco manufacturer'].includes(f)?1:0).map(r=>r.values[({'Pipe Maker':'Maker','Sub-series':'Sub-series/Shape number','Tobacco manufacturer':'Manufacturer'})[f]||f])
return a?[...new Set([...a,...(extras[i+"-"+f]||[]),...list(i).map(r=>r.values[f])].filter(Boolean))]:null}
function rank(r){let a=choices[lookup[r.type].Rating]||[],n=a.indexOf(r.values.Rating);return n<0?0:a.length-n}
const icons=['M2 9h10l-1 5q6 0 11-7l1 2q-4 7-12 8Q4 24 3 15Z','M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12h16','M3 8h18v12H3zM8 8V5h8v3M3 13h18M12 12v3','M5 3h15v18H5zM8 3v18M11 8h6M11 12h5','M12 3a4 4 0 1 0 .1 0M4 21v-2a8 6 0 0 1 16 0v2','M3 10l9-7 9 7v11h-7v-7h-4v7H3Z','M3 6h4m4 0h10M3 12h11m4 0h3M3 18h4m4 0h10M7 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M14 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0']
const pipeIcon='<svg width="23" height="23" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 26C6 33 3 38 6 46C10 57 25 58 33 46L44 33C49 27 54 24 61 23L60 18C49 18 43 22 36 29L29 35L28 26Z" fill="currentColor" fill-opacity=".1"/><ellipse cx="16.5" cy="26" rx="11.5" ry="3.8" fill="var(--rim)" fill-opacity=".9"/><path d="M35 30L42 36M11 38Q10 45 16 48M15 16C7 9 24 10 17 3" stroke-width="2.6"/></svg>'
const tinIcon='<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="23" height="23" viewBox="0 0 64 64" stroke="var(--outline,var(--ink))" stroke-width="2" stroke-linejoin="round" fill="var(--metal)"><path fill="var(--tin,var(--enamel))" d="M2 27C2 48 12 61 32 61S62 48 62 27Z"/><ellipse cx="32" cy="27" rx="30" ry="24"/><ellipse fill="#471b10" stroke="none" cx="32" cy="27" rx="26.5" ry="20.5"/><g fill="none" stroke-width="4.5" stroke-linecap="round"><path stroke="#9d4619" d="M11 20q4 6 9-2t11-2t11 0t10 4M9 30q5-7 11 0t12-1t11 0t11-2M16 39q6-7 12-1t12 0t10-2"/><path stroke="#e59535" d="M17 14q5-5 9 1M32 10q4 6 11 1M12 34q4 2 9-5t10-6M35 34q4-10 10-9t7-4M24 42q5 3 10-1t9-1"/><path stroke="var(--metal)" d="M10 25q6 2 10-5M26 32q5 1 9-7t6-5M45 32q4 3 9-2"/></g></svg>'
const toolIcon='<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="23" height="23" viewBox="0 0 64 64" stroke="var(--outline,var(--ink))" stroke-width="2" stroke-linejoin="round" fill="var(--metal)"><path d="M30 54 6 12Q6 18 28 56ZM30 54V6H34V54ZM32 56 49 27C51 24 56 26 60 19C67 6 51 8 48 20L46 25 29 52Z"/><path fill="var(--rim)" stroke="none" d="M51 22Q50 14 59 13Q59 20 51 22"/><path d="M24 5v3a8 3 0 0 0 16 0V5Z"/><ellipse cx="32" cy="5" rx="8" ry="3"/><circle cx="32" cy="55" r="7"/><circle cx="32" cy="55" r="3" fill="var(--rim)"/></svg>'
const marks={
 add:'M12 3v18M3 12h18',close:'M5 5l14 14M19 5 5 19',clear:'M3 15 15 3q1-1 2 0l4 4q1 1 0 2L10 20H7l-4-4zM9 9l7 7M9 21h13',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7'}
const mark=k=>'<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+marks[k]+'"/></svg>'
function circle(k,label,id=''){
 return '<button type="button" class="orb '+(k==='close'?'pale':'primary')+'" '+(id?'id="'+id+'" ':'')+'title="'+label+'" aria-label="'+label+'">'+mark(k)+'</button>'
}
function finder(i,id){
 const label='Search '+sections[i].toLowerCase()
 return '<div class="finder">'+mark('search')+'<input autocomplete="off" type="search" id="'+id+'" aria-label="'+label+'" placeholder="'+label+'"></div>'
}
const icon=i=>i===1?tinIcon:i===2?toolIcon:i===0?pipeIcon:'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>'
let rows=[],page=5,db,offline='Checking offline availability…'
const list=i=>rows.filter(r=>r.type===i), name=r=>r.values[fields[r.type][0]], count=i=>list(i).length
function error(){alert('Could not complete this action. Check local storage space or the selected file.')}
function startCollection(){
 if(testing){
  const banner=document.createElement('button')
  banner.className='primary wide'
  banner.style.cssText='display:block;width:calc(100% - 38px);margin:0 auto 12px'
  banner.textContent='Test collection  ·  Return to my collection'
  banner.onclick=()=>switchCollection(false)
  document.querySelector('header').before(banner)
  if(!localStorage[collectionKey('pcExport')])localStorage[collectionKey('pcExport')]=Date.now()
 }

const openDB=indexedDB.open(testing?'pc2-samples':'pc2-local',1)
openDB.onupgradeneeded=()=>{
 const store=openDB.result.createObjectStore('records',{keyPath:'id'})
 if(testing){seedSampleLists();for(const row of sampleRecords())store.add(row)}
}
openDB.onerror=()=>$('err').textContent='Local storage unavailable. Open in Safari and enable website data.'
openDB.onsuccess=()=>{db=openDB.result;let q=db.transaction('records').objectStore('records').getAll();q.onsuccess=()=>{rows=q.result.map(normalize).sort((a,b)=>b.updated-a.updated);const ready=()=>{show();if(!localStorage.pc2TourSeen)collectionTour()}
 if(testing&&!localStorage.getItem('pc-sample-profile-v1')){
  const complete=()=>{sampleGoals();localStorage.setItem('pc-sample-profile-v1','1');ready()}
  if(!list(4).length){
   const profile=sampleRecords(rows).find(r=>r.type===4)
   const tx=db.transaction('records','readwrite')
   tx.objectStore('records').add(profile)
   tx.oncomplete=()=>{rows.push(profile);complete()}
   tx.onabort=()=>{ready();error()}
  }else complete()
 }else ready()};q.onerror=error}
}
function save(next,done){let tx=db.transaction('records','readwrite'),s=tx.objectStore('records');s.clear();next.forEach(r=>s.add(r));tx.oncomplete=()=>{rows=next;d.close();if(done)done();show(page)};tx.onabort=error}
function card(i,title,sub,photo=''){return '<button class=row>'+(photo?'<img alt="" src="'+esc(photo)+'">':icon(i))+'<span><b>'+esc(title)+'</b><em>'+esc(sub)+'</em></span>›</button>'}
function add(html,fn,parent=m){parent.insertAdjacentHTML('beforeend',html);parent.lastElementChild.onclick=fn}
function show(i=5){
page=i;window.scrollTo(0,0);$('stats').innerHTML=[0,1,3].map(k=>'<div><strong>'+count(k)+'</strong>'+sections[k]+'</div>').join('')
$('nav').innerHTML='';[5,0,1,3,6].forEach(k=>add('<button class="'+(i===k?'on':'')+'">'+icon(k)+(sections[k]||(['Home','Settings'][k-5]))+'</button>',()=>k===6?settings():show(k),$('nav')))
m.innerHTML=''
if(i===5){
m.innerHTML='<h2>My collection</h2><div id=collectionTiles></div>'
let tins=sum(list(1),r=>r.batches?.length?sum(r.batches,b=>b[7]?0:b[1]):Number(r.values['Sealed tins']||0)+Number(r.values['Number of open items']||0))
hub()
sections.forEach((s,k)=>add(card(k,s,['Makers, shapes & finishes',tins+' tins in the cellar',count(2)+' items · Tools & storage','Sessions & tasting notes',list(4)[0]?name(list(4)[0]):'Details & club memberships'][k]),()=>k===4?editor(4,list(4)[0]):show(k),$('collectionTiles')))
m.insertAdjacentHTML('afterbegin','<div id=status role=status>'+offline+'</div>')
if(rows.length){m.insertAdjacentHTML('beforeend','<h2>Recently updated</h2>');rows.slice(0,3).forEach(r=>record(r,m))}
}else if(i===6)settings()
else{
m.innerHTML='<div class=bar><h2>'+sections[i]+' ('+count(i)+')</h2>'+circle('add','New','new')+'</div>'+finder(i,'q')+'<select id=sort aria-label="Sort"><option>Recently updated</option><option>Name</option><option>Highest rated</option>'+(i===3?'<option>Session date</option>':'')+'</select><div id=results></div>'
toolsBar(i);if(i===1){m.querySelector('#results').insertAdjacentHTML('beforebegin','<button class="wide primary" id=cellarNav>My Cellar</button>');$('cellarNav').onclick=cellarView};$('new').onclick=()=>editor(i)
function filter(){let a=searchRecords(i,$('q').value)
let sort=$('sort').selectedIndex
if(sort)a.sort((a,b)=>sort===1?name(a).localeCompare(name(b)):sort===2?rank(b)-rank(a):String(b.values.Date).localeCompare(a.values.Date))
$('results').innerHTML=a.length?'':count(i)?'<p>No matches.</p>':'<p>No entries yet. Tap + to create your first one.</p>'
a.forEach(r=>record(r,$('results')))}
$('q').oninput=$('sort').onchange=filter;filter()}}
function record(r,p){add(card(r.type,name(r),[...fields[r.type].slice(1,4).map(k=>r.values[k]),r.values.Rating].filter(Boolean).join(' · ')||sections[r.type],r.photo),()=>editor(r.type,r),p)}
function fieldGroups(i,parts){
const groups=[[
['Details',[0,1,2,3,4,24,23]],
['Shaping',[5,6,12,15]],
['Description',[7,8,9,10,11,13,14,16]],
['Acquisition',[18,19,20,21,22]],
['Tobacco assigned',[17]],
['Notes',[25]]],
[['Details',[0,1,2,17,18,19,24]],['Description',[3,4,5,6,7]],['Tasting',[8,9,10,11,12,13,14,15,16]],['Cellaring',[20,21,22,23]],['Notes',[25]]],
[['Details',[0,1,2,3,4,10,11]],['Acquisition',[5,6,7,8,9]],['Notes',[12]]],
[['Session details',[0,1,7,8,9]],['Pipe',[2,3,4]],['Tobacco',[5,6]],['Experience notes',[10]]],
[['My details',[0,3,4,5]],['Favourites',[1,2]],['Pipe club memberships',[6]],['Competitions',[7]],['Preferences',[8]],['Notes',[9]]]
][i]
if(parts.length>fields[i].length)groups.push(['Additional details',parts.slice(fields[i].length).map((_,n)=>fields[i].length+n)])
return groups}
function groupedFields(i,parts){
return fieldGroups(i,parts).map(([heading,indices])=>'<fieldset class="recordGroup"><legend>'+heading+'</legend>'+indices.map(j=>parts[j]).join('')+(heading==='Cellaring'?'<div id=batches></div>':'')+'</fieldset>').join('')
}
function searchRecords(i,text){
 const words=text.toLowerCase().trim().split(/\s+/)
 return list(i).filter(r=>{
  const contents=[...Object.values(r.values),...(r.batches||[]).flat(),...(i===3?tasteWords(r):i===1?linkedSessions(r).flatMap(tasteWords):[])].join(' ').toLowerCase()
  return words.every(word=>contents.includes(word))
 })
}
function editor(i,r){
let photo=r?.photo||'',v=r?.values||{},today=new Date()
let legacy=oldFields[i].filter(f=>v[f]&&!fields[i].includes(f)&&!Object.values(aliases[i]).includes(f)),keys=[...fields[i],...legacy]
let batches=structuredClone(r?.batches||[]),index=list(i).indexOf(r)
const formHeading='<div class=bar><h2>My '+(i===3?'Smoking Journal':sections[i])+'</h2>'+circle('close','Close','close')+'</div><div class=bar id=tools></div><fieldset class="recordGroup"><legend>Photo</legend><img id=pic alt="Record photo"><input type=file id=file accept="image/*" aria-label="Add photo"><button id=remove>Delete photo</button></fieldset><form autocomplete=off id=form>'
const parts=keys.map((f,j)=>{
let raw=(f==="Currency"?money():v[f])??(f==='Date'?new Date(Date.now()-today.getTimezoneOffset()*60000).toISOString().slice(0,10):''),x=esc(raw),t=/^Date|^First smoking date/.test(f)?'date':f==='Time'?'time':/tins|Number of open/.test(f)?'number':'text',opts=options(i,f)
let attrs=' id="field'+j+'" '+(j?'':'required ')
let control=/notes|^Bio$/i.test(f)?'<textarea'+attrs+'>'+x+'</textarea>':'<input'+attrs+' type="'+t+'" '+(t==='number'?'min="0"':'')+' value="'+x+'">'
if(i===0&&f==='Date of purchase/acquisition'){
 const yearly=/^[1-9][0-9]{3}$/.test(raw)
 return '<label>Purchase / acquisition date<select id="acqMode"><option value="date">Full date</option><option value="year" '+(yearly?'selected':'')+'>Year only</option></select></label><label id="acqLabel"><span></span><input'+attrs+' type="'+(yearly?'text':'date')+'" value="'+x+'"></label>'
}
if(opts){if(raw&&!opts.includes(raw))opts.push(raw)
control='<select'+attrs+'><option value="">Choose…</option>'+opts.map(o=>'<option '+(o===raw?'selected':'')+' value="'+esc(o)+'">'+esc(o)+'</option>').join('')+(!['Tobacco assigned','Favorite pipe','Favorite tobacco'].includes(f)?'<option value="__add__">＋ Add a choice…</option>':'')+'</select>'}
return '<label>'+esc(f)+(f==='Price'?' ('+esc(money())+')':'')+(j?'':' *')+control+'</label>'+(f==='Tobacco assigned'?'<button type=button id=addT>Add tobacco</button><p>Save your pipe first, then add a tobacco to the list.</p>':'')
})
d.innerHTML=formHeading+groupedFields(i,parts)+'<button class="primary wide" id=save>Save</button></form>'
let dirty=false
if(i===0){
 const mode=$('acqMode'),field=$('acqLabel').querySelector('input')
 let pendingYear='',full=field.type==='date'?field.value:''
 function switchDate(initial){
  const year=mode.value==='year'
  const previous=field.value
  if(!initial&&year&&previous)full=previous
  if(!initial&&!year)pendingYear=previous
  field.type=year?'text':'date'
  field.inputMode=year?'numeric':'text'
  field.placeholder=year?'YYYY':''
  field.title=year?'Enter a four-digit year':''
  if(year)field.pattern='[1-9][0-9]{3}'
  else field.removeAttribute('pattern')
  field.value=initial?previous:year?(previous.slice(0,4)||(field.required?pendingYear:'')):previous&&full.startsWith(previous+'-')?full:''
  field.required=!initial&&!year&&!!previous&&!field.value
  $('acqLabel').querySelector('span').textContent=year?'Year acquired':field.required?'Full date for '+previous+' (or return to Year only)':'Date acquired'
 }
 switchDate(true)
 mode.onchange=()=>{dirty=true;switchDate(false)}
}
$('form').oninput=()=>dirty=true
function leave(fn){if(!dirty||confirm('Discard unsaved changes?')){d.close();fn()}}
$('close').onclick=()=>leave(()=>{})
d.oncancel=e=>{e.preventDefault();$('close').click()}
const tools=$('tools')
function tool(k,label,fn,parent=tools){add(circle(k,label),()=>leave(fn),parent)}
if(i!==4&&!r){
 tool('add','New',()=>editor(i))
}
if(i!==4&&r){
 if(index>0)tool('prev','Previous',()=>editor(i,list(i)[index-1]))
 tool('add','New',()=>editor(i))
 if(index>=0&&index+1<count(i))tool('next','Next',()=>editor(i,list(i)[index+1]))
}
if(!r||i===4)tool('clear',r?'Reset changes':'Clear',()=>editor(i,r))
if(!i)$('addT').onclick=()=>leave(()=>{show(1);editor(1)})
keys.forEach((f,j)=>{let el=$('field'+j);if(el.tagName!=='SELECT')return
let prev=el.value
el.onchange=()=>{if(el.value==='__add__'){let s=prompt('New choice for '+f)?.trim()
const existing=s&&options(i,f)?.find(o=>choiceKey(o)===choiceKey(s))
if(existing){el.value=existing;prev=existing;dirty=true;return}
if(s&&s!=='__add__'&&confirm('Save “'+s+'” in this list on this device?')){
if(!Array.from(el.options).some(o=>o.value===s))el.add(new Option(s,s),el.length-1)
try{rememberChoice(i,f,s);el.value=s;dirty=true}catch{el.remove(el.length-2);el.value=prev;error()}
}else el.value=prev}prev=el.value}})
const detail=extendEditor(i,r,()=>dirty=true)
function cellar(){lotEditor($('batches'),batches,()=>dirty=true)}
if(i===1){
 cellar()
 const section=$('batches').closest('fieldset')
 const jumpCellar=document.createElement('button')
 jumpCellar.type='button';jumpCellar.className='wide primary';jumpCellar.textContent='Cellaring · '+batches.length+' lots'
 jumpCellar.onclick=()=>section.scrollIntoView({block:'start'})
 $('tools').after(jumpCellar)
 new MutationObserver(()=>jumpCellar.textContent='Cellaring · '+batches.length+' lots').observe($('batches'),{childList:true})
}
function preview(){if(photo)$('pic').src=photo;else $('pic').removeAttribute('src');$('remove').hidden=!photo}
preview();$('remove').onclick=()=>{dirty=true;photo='';$('file').value='';preview()}
$('file').onchange=async e=>{let file=e.target.files[0];if(!file)return
let url=URL.createObjectURL(file),img=new Image(),button=$('save');button.disabled=true
try{img.src=url;await img.decode();let c=document.createElement('canvas'),scale=Math.min(1,1200/Math.max(img.width,img.height));c.width=img.width*scale;c.height=img.height*scale;c.getContext('2d').drawImage(img,0,0,c.width,c.height);dirty=true;photo=c.toDataURL('image/jpeg',.8);preview()}catch{error()}finally{URL.revokeObjectURL(url);button.disabled=false}}
$('form').onsubmit=e=>{e.preventDefault();let values={...v,...Object.fromEntries(keys.map((k,j)=>[k,$('field'+j).value.trim()]))};if(!values[fields[i][0]])return;if(i===4){prefs.currency=values.Currency||"USD";commitPrefs()}if(batches.some(b=>b[8]&&weight(b)&&+b[8]>weight(b)||b[6]&&b[7]&&b[7]<b[6]))return alert('Check remaining weight and opening or finish dates.')
if(i===1&&(batches.length||r?.batches?.length)){
 values['Sealed tins']=String(sum(batches,b=>state(b)==='Sealed'?b[1]:0))
 values['Number of open items']=String(sum(batches,b=>state(b)==='Open'?b[1]:0))
 let oldest=batches.filter(b=>!b[7]).map(b=>b[4]||b[2]||b[5]).filter(Boolean).sort()[0];values['Date of oldest item']=oldest||''
}
if(i<4&&rows.some(x=>x!==r&&keyOf(x)===keyOf({type:i,values}))&&!confirm('A similar record exists. Save this separate item anyway?'))return
save([{version:2,detail,batches,id:r?.id||crypto.randomUUID(),type:i,values,photo,updated:Date.now()},...rows.filter(a=>a!==r)])}
if(r)add('<button class="danger wide">Delete entry</button>',()=>{if(confirm('Delete this entry and its attached photo?'))save(rows.filter(a=>a!==r))},d)
if(r)add('<button class=wide>Print / Save PDF</button>',()=>{
let report=document.createElement('section');report.id='report'
report.innerHTML='<h1>'+esc(display(r))+'</h1>'+(photo?'<img width=150 src="'+esc(photo)+'">':'')+keys.map(f=>'<p><strong>'+esc(f)+'</strong> '+esc(v[f])+'</p>').join('')+batches.map(b=>'<p>Batch · '+esc(b.join(' · '))+'</p>').join('')
report.layout={entries:[['',r]],photos:true,summary:'Individual record'};exportReport(report,i)},d)
d.showModal();d.scrollTop=0}
function backup(){
workspace('Local backup',settings);backupOptions()
m.insertAdjacentHTML('beforeend','<p>'+rows.length+' entries, including attached photos. Your collection stays in this app on this device. Removing the app or clearing website data can erase it.</p><p>Save the unencrypted backup in Files → On My iPhone. Avoid iCloud Drive if you want it kept offline.</p><button class="wide primary" id=export>Save backup</button><label class=btn>Restore from file<input hidden type=file id=restore accept=".json,application/json"></label><p>Restoring replaces all entries after confirmation. Save a backup first.</p><div id=status>'+offline+'</div>')
$('export').onclick=async()=>{let file=new File([JSON.stringify({psa:2,sample:testing,rows,extras,prefs,reminders:localStorage[collectionKey('pcDays')]||'30'})],(testing?'Test-Collection-':'Collection-')+Date.now()+'.json',{type:'application/json'})
try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});localStorage[collectionKey('pcExport')]=Date.now();return}localStorage[collectionKey('pcExport')]=Date.now();let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}catch(e){if(e.name!=='AbortError')error()}}
$('restore').onchange=async e=>{try{let b=JSON.parse(await e.target.files[0].text());e.target.value=''
if(b.sample&&!testing)return alert('Open the test collection to restore this sample backup.');b.rows.forEach(normalize);if(![1,2].includes(b.psa)||!Array.isArray(b.rows)||new Set(b.rows.map(r=>r.id)).size!==b.rows.length||!b.rows.every(r=>typeof r.id==='string'&&Number.isInteger(r.type)&&fields[r.type]&&fields[r.type].every(f=>typeof r.values[f]==='string')&&name(r).trim()&&(r.photo===''||/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(r.photo))))throw Error()
if(b.extras&&!Object.values(b.extras).every(a=>Array.isArray(a)&&a.every(s=>typeof s==='string')))throw Error();if(b.rows.some(r=>r.batches&&(!Array.isArray(r.batches)||!r.batches.every(a=>Array.isArray(a)&&[4,13].includes(a.length)&&a.every(s=>typeof s==='string')))))throw Error();if(!b.rows.every(r=>validDetail(r.detail))||b.prefs?.valuations&&(!Array.isArray(b.prefs.valuations)||!b.prefs.valuations.every(v=>typeof v.date==='string'&&Number.isFinite(v.value))))throw Error()
if(confirm('Replace '+rows.length+' records in Version 2 with '+b.rows.length+' from this backup? Version 1 is unaffected.'))save(b.rows,()=>{
extras=b.extras||{};localStorage.setItem(collectionKey('psa-extras'),JSON.stringify(extras));localStorage[collectionKey('pcDays')]=b.reminders||30
if(b.prefs&&typeof b.prefs==='object'&&!Array.isArray(b.prefs)){prefs=cleanSettings(b.prefs);commitPrefs()}})
}catch{alert('Unable to read this backup. Your existing entries are unchanged.')}}}
function offlineStatus(message){
 offline=message
 if($('status'))$('status').textContent=message
}
let attempt=0
async function cacheApp(){
 const current=++attempt
 const fail='Offline setup incomplete. Reconnect and reopen this app.'
 try{
 let sw=navigator.serviceWorker
 if(!sw)throw Error()
 let ok=await Promise.race([new Promise(resolve=>setTimeout(()=>resolve(false),15000)),(async()=>{
 let registration=sw.register('./sw.js',{updateViaCache:'none'})
 if(sw.controller)registration.catch(()=>{})
 else{
 await registration
 await sw.ready
 }
 let worker=sw.controller
 if(!worker)return false
 return new Promise(resolve=>{
 const channel=new MessageChannel()
 channel.port1.onmessage=e=>{channel.port1.close();resolve(e.data===true)}
 worker.postMessage('psa-check',[channel.port2])
 })
 })()])
 if(current===attempt)offlineStatus(ok?'Offline files ready':fail)
 }catch{if(current===attempt)offlineStatus(fail)}
}
navigator.serviceWorker?.addEventListener('controllerchange',cacheApp)
window.addEventListener('online',cacheApp)
cacheApp()

const themes=[
 ['Burgundy & Gold (Default)','#390613','#821735','#fbf6ed','#741029','#590b20','#c99b51','#ffe1a1','#fff5dc','#820e29','#500518','#31030e','#725342','#ba8391','#e6d6bd','#fffaf3','#edce90','#ffda8d'],
 ['Midnight Navy','#112540','#29517d','#f5f7fb','#19395e','#142d50','#9caec6','#e1eaf5','#f5f9ff','#294c77','#102747','#08172e','#455971','#829ab5','#c9d6e4','#fafcff','#c3d0df','#dbe6f7'],
 ['Heritage Green','#102f27','#24604e','#faf7eb','#144b39','#103b30','#ba9754','#f8d795','#fff9e7','#24614b','#0d3f31','#06261e','#516251','#8da896','#dad7bd','#fffdf5','#dfc489','#f2d498'],
 ['Riviera Blue','#163959','#2c5e88','#f6fbff','#37688f','#325d82','#95afc7','#edf7ff','#ffffff','#d3ebff','#a2cbee','#81b3dc','#435f79','#91b6d4','#cfdfed','#fcfeff','#c6deef','#21496c']
]
const themeKeys='ink accent sheet enamel band rim metal light glow mid deep muted line edge field shade subtitle'.split(' ')
function cleanSettings({images,hidden,colors,theme,styleId,...current}){
 let old=[0,2,7,9,12].includes(theme)?1:theme===6?2:[10,11].includes(theme)?3:0
 current.styleId=Number.isInteger(styleId)&&themes[styleId]?styleId:old
 return current
}
let savedSettings=JSON.parse(localStorage.getItem(collectionKey('psa-settings'))||'{}')
let prefs=cleanSettings(savedSettings)
if(['theme','colors','images','hidden'].some(k=>k in savedSettings)){
try{localStorage.setItem(collectionKey('psa-settings'),JSON.stringify(prefs))}catch{error()}}
savedSettings=null
const money=()=>prefs.currency||list(4)[0]?.values.Currency||'USD'
const titleOf=i=>['My Pipes','My Tobaccos','My Accessories','My Smoking Journal','My Profile'][i]
const reportNames=[['Pipe details','With tobacco assigned','Without tobacco assigned'],['Tobacco details','Opened packages','Cellaring'],['Accessory details'],['All journal entries'],['Profile and club details']]
const rankName=n=>['No pipes yet','Enthusiast','Hobbyist','Collector','Advisor','Ambassador','Lord','Legend'][[1,10,25,50,100,150,200].filter(x=>n>=x).length]
function toolsBar(i){
let wrap=document.createElement('div');wrap.className='actions'
add('<button>Reports</button>',()=>reports(i===5?0:i),wrap)
add('<button>Dashboards</button>',()=>dashboard(i<4?i:0),wrap)
m.prepend(wrap)
if(i===0&&prefs.ranking!==false)wrap.insertAdjacentHTML('afterend','<p>Pipe rank · '+rankName(count(0))+'</p>')
}
function workspace(title,back=()=>show(page)){
window.scrollTo(0,0);m.innerHTML='<div class="bar controls"><h2>'+title+'</h2><button id=back>‹ Back</button></div>'
$('back').onclick=back}
function pick(id,label,arr,selected=0){
return '<label>'+label+'<select id="'+id+'">'+arr.map((x,j)=>'<option value="'+j+'" '+(j===selected?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label>'}
function categoryValue(r,f){
if(f==='Year acquired')return (r.values[r.type===0?'Date of purchase/acquisition':'Date of acquisition']||'').slice(0,4)
return r.values[f]||''}
function statsFor(items,f){
let map=new Map()
for(let r of items){let v=categoryValue(r,f);map.set(v,(map.get(v)||0)+1)}
return [...map].sort((a,b)=>b[1]-a[1])}
function dashboard(i){
workspace('Dashboards')
let a=list(i),summaries=[['Maker','Country','Shape','Filter','Rating','Means of acquisition','Status when acquired','Tobacco assigned'],['Manufacturer','Country','Style','Cut','Rating','Packaging'],['Accessory type','Maker','Country','Material','Rating','Means of acquisition']][i]
function drill(section=i,mode=reportNames[section][0],value){
let y=window.scrollY
reports(section,{mode,value,back:()=>{dashboard(i);window.scrollTo(0,y)}})}
$('stats').innerHTML=''
for(let k of [0,1,3])add('<button class=statLink><strong>'+count(k)+'</strong>'+sections[k]+'</button>',()=>drill(k),$('stats'))
m.insertAdjacentHTML('beforeend',pick('category','Collection',sections.slice(0,4),i))
$('category').onchange=e=>dashboard(+e.target.value)
collectionChart(i)
if(i===3){
 if(!a.length)info('Add a session to see your journal charts.')
 btn('My Palate · tasting wheels',palate,m,'wide primary')
 btn('Journal reports',()=>drill())
 return
}
let totals=document.createElement('section');totals.className='paper dash';m.append(totals)
add('<button class=dashLink><span><small>'+titleOf(i)+'</small><b>'+a.length+(a.length===1?' record':' records')+'</b></span></button>',()=>drill(),totals)
if(i===1)add('<button class=dashLink><span><small>Cellaring</small>'+batchTotals(a).replace('<p>','').replace('</p>','')+'</span></button>',()=>drill(i,'Cellaring'),totals)
if(priced(a))add('<button class=dashLink><span>'+priced(a)+'</span></button>',()=>drill(i,'Price range'),totals)
$('category').onchange=e=>dashboard(+e.target.value)
if(!a.length)m.insertAdjacentHTML('beforeend','<p>Add your first record to see the breakdowns.</p>')
else for(let f of [...summaries,...(i===1?[]:['Year acquired'])]){
let box=document.createElement('section');box.className='paper dash';m.append(box)
add('<button class="dashLink dashTitle"><span>'+esc(f)+'</span>View all</button>',()=>drill(i,'By '+f),box)
for(let [v,n] of statsFor(a,f)){
add('<button class=dashLink><span><span class=bar><span>'+esc(v||'Unspecified')+'</span><strong>'+n+'</strong></span><progress aria-hidden=true value="'+n+'" max="'+a.length+'"></progress></span></button>',()=>drill(i,'By '+f,v),box)}}
add('<button class="primary wide">View reports</button>',()=>drill())}
function price(r){let v=r.values.Price?.trim();return v&&Number.isFinite(Number(v))?Number(v):null}
function priced(a){let p=a.map(price).filter(v=>v!==null);return p.length?'Total price · '+esc(money())+' '+p.reduce((a,b)=>a+b,0).toFixed(2)+' ('+p.length+' priced)':''}
function batchTotals(a){let b=a.flatMap(r=>r.batches||[]).filter(b=>!b[7]);return '<p>'+b.length+' active lots · '+sum(b,x=>x[1])+' items · '+fmt(sum(b,left))+' g remaining</p>'}
function reportRows(i,mode,field,value,lo,hi){
return list(i).filter(r=>{
if(mode==='With tobacco assigned')return !!r.values['Tobacco assigned']
if(mode==='Without tobacco assigned')return !r.values['Tobacco assigned']
if(mode==='Opened packages')return +r.values['Number of open items']>0
if(mode==='Cellaring')return r.batches?.length||+r.values['Sealed tins']>0||!!r.values['Date of oldest item']
if(mode==='Price range')return price(r)!==null&&(lo===''||price(r)>=+lo)&&(hi===''||price(r)<=+hi)
return !field||value===undefined||categoryValue(r,field)===value})}
function reports(i,from){
workspace('Reports',from?.back)
if(from){$('stats').innerHTML=''
for(let k of [0,1,3])add('<button class=statLink><strong>'+count(k)+'</strong>'+sections[k]+'</button>',()=>reports(k,{back:from.back}),$('stats'))}
if(from)$('back').textContent='‹ Dashboard'
let fs=fields[i],groupFields=fs.filter(f=>!['Notes','Experience notes','Bio','Quotation','Price'].includes(f))
if(i===0||i===2)groupFields.push('Year acquired')
let modes=[...reportNames[i],...(i<3?['Price range']:[])]
m.insertAdjacentHTML('beforeend','<section class="paper controls">'+pick('category','Section',sections.map((_,k)=>titleOf(k)),i)+'<label>Report<select id=mode><optgroup label="Main reports">'+modes.map(f=>'<option>'+f+'</option>').join('')+'</optgroup><optgroup label="Selective reports">'+groupFields.map(f=>'<option>By '+f+'</option>').join('')+'</optgroup></select></label><div id=criteria></div><details><summary>Sort and display</summary>'+[1,2].map(n=>pick('sort'+n,'Sort '+n,['None',...fs],n===1?1:0)+pick('dir'+n,'Order',['Ascending','Descending'])).join('')+pick('photos','Photos',['Show','Hide'])+'</details><button id=print class="wide primary">Print / Save PDF</button><p>Create a PDF on this device with all matching records.</p></section><section id=output></section>')
$('category').onchange=e=>reports(+e.target.value,from?{back:from.back}:undefined)
let mode,field,values
function criteria(initial){
mode=$('mode').value;field=mode.startsWith('By ')?mode.slice(3):null
values=field?[...new Set(list(i).map(r=>categoryValue(r,field)))].sort():[]
$('criteria').innerHTML=field?pick('match',field,['All groups',...values.map(v=>v||'Unspecified')]):mode==='Price range'?'<label>Minimum<input type=number step=any id=low></label><label>Maximum<input type=number step=any id=high></label>':''
if(field&&initial===true&&from?.value!==undefined)$('match').value=String(values.indexOf(from.value)+1)
render()}
function render(){
let value=values[Number($('match')?.value)-1],lo=$('low')?.value||'',hi=$('high')?.value||''
let a=reportRows(i,mode,field,value,lo,hi)
let sorts=[1,2].map(n=>[fs[+$('sort'+n).value-1],+$('dir'+n).value?-1:1])
a.sort((x,y)=>{for(let [f,dir] of sorts)if(f){let delta=f==='Rating'?rank(y)-rank(x):f==='Price'?(price(x)??0)-(price(y)??0):x.values[f].localeCompare(y.values[f],undefined,{numeric:true,sensitivity:'base'});if(delta)return delta*dir}return 0})
let groups=new Map()
for(let r of a){let key=field?categoryValue(r,field)||'Unspecified':'';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r)}
let html='<small>'+titleOf(i)+'</small><h2>'+esc(mode)+'</h2><p>'+a.length+' records · '+new Date().toLocaleDateString()+'</p>'
if(mode==='Price range')html+='<p>'+esc(money())+' · '+esc(lo||'Any')+' to '+esc(hi||'Any')+'</p>'
if(!a.length)html+='<p>No matching records on this device.</p>'
if(i<3)html+='<p>'+priced(a)+'</p>'
if(mode==='Cellaring')html+=batchTotals(a)
if(mode==='Opened packages')html+='<p>Open items · '+a.reduce((s,r)=>s+Number(r.values['Number of open items']),0)+'</p>'
for(let [g,items] of groups){
if(g)html+='<h2>'+esc(g)+' ('+items.length+')</h2>'
for(let r of items){
let v=r.values,brief=[[v.Series,v['Sub-series/Shape number'],v.Shape,v.Country],[v.Brand,v.Style,v.Cut],[v['Accessory type'],v.Series,v.Material],[v.Time,v['Pipe Maker'],v.Brand],[v['Favorite pipe'],v['Favorite tobacco']]][i].filter(Boolean).slice(0,2).join(' · ')
let target='result-'+a.indexOf(r)
let thumb=i<3&&!+$('photos').value?(r.photo?'<img class="resultThumb" width="46" height="46" loading="lazy" decoding="async" alt="" src="'+esc(r.photo)+'">':'<i class="resultThumb" aria-hidden="true">'+icon(i)+'</i>'):''
html+='<article class="paper result"><button type="button" aria-expanded="false" aria-controls="'+target+'"><span><strong>'+esc(name(r)||titleOf(i))+'</strong>'+(brief?'<em>'+esc(brief)+'</em>':'')+'</span>'+thumb+'</button><div class="reportBody" id="'+target+'"><b>'+esc(display(r))+'</b>'+(!+$('photos').value&&r.photo?'<img alt="" src="'+esc(r.photo)+'">':'')+sectionHTML(i,r)
if(i===1&&r.batches?.length)html+=batchTotals([r])+r.batches.map(b=>'<p>'+esc((b[0]||'Lot')+' · '+lotText(b))+'</p>').join('')
html+='</div></article>'}}
$('output').innerHTML=html
$('output').layout={entries:Array.from(groups).flatMap(([g,items])=>items.map(r=>[g,r])),photos:!+$('photos').value,summary:[mode,a.length+' records',...Array.from($('output').querySelectorAll(':scope > p')).slice(1).map(p=>p.textContent)].join(' · ')}
$('output').onclick=e=>{const button=e.target.closest('.result>button');if(button)button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded')!=='true'))}
$('print').disabled=!a.length}
$('mode').onchange=criteria;$('criteria').oninput=render;$('criteria').onchange=render
for(let id of ['sort1','dir1','sort2','dir2','photos'])$(id).onchange=render
$('print').onclick=()=>exportReport($('output'),i);if(from?.mode)$('mode').value=from.mode;criteria(true)}
const fonts=['System','Georgia','Verdana','Trebuchet MS']
function commitPrefs(){
try{localStorage.setItem(collectionKey('psa-settings'),JSON.stringify(prefs));applyPrefs();return true}catch{error();return false}}
function applyPrefs(){
const root=document.documentElement,s=root.style,colors=themes[prefs.styleId]
root.classList.add('signature')
root.dataset.theme=prefs.styleId
themeKeys.forEach((key,j)=>s.setProperty('--'+key,colors[j+1]))
document.querySelector('meta[name="theme-color"]').content=colors[3]
s.setProperty('--face',fonts[prefs.font]&&prefs.font?fonts[prefs.font]+',sans-serif':'-apple-system,Arial,sans-serif')
s.setProperty('--size',['16px','18px','20px'][prefs.size]||'16px')
}
function settings(){
workspace('Settings')
Array.from($('nav').children).forEach(b=>b.classList.toggle('on',b===$('nav').lastElementChild))
m.insertAdjacentHTML('beforeend','<section class=paper><small>Appearance</small>'+pick('theme','Theme',themes.map(t=>t[0]),prefs.styleId)+'<div id=swatches aria-label="Theme preview"></div>'+pick('font','Font',fonts,prefs.font)+pick('scale','Text size',['Standard','Large','Extra large'],prefs.size)+'</section><section class=paper><small>Collection</small><label>Currency<input id=currency maxlength=12 value="'+esc(money())+'"></label><p>Changes the label only. Prices are not converted.</p>'+pick('ranking','Pipe ranking',['Show','Hide'],prefs.ranking===false?1:0)+'<details><summary>Ranking levels</summary>'+[1,10,25,50,100,150,200].map(n=>'<p>'+n+'+ · '+rankName(n)+'</p>').join('')+'</details></section><button id=apply class="wide primary">Apply settings</button><p id=feedback role=status></p>')
function previewTheme(){
 const t=themes[+$('theme').value]
 $('swatches').innerHTML=[t[10],t[4],t[6],t[7],t[3]].map(c=>'<span style="background:'+c+'"></span>').join('')}
previewTheme();$('theme').onchange=previewTheme
$('apply').onclick=()=>{try{rememberChoice(4,'Currency',$('currency').value.trim())}catch{error();return}
Object.assign(prefs,{styleId:+$('theme').value,font:+$('font').value,size:+$('scale').value,ranking:$('ranking').value==='0',currency:$('currency').value.trim()||'USD'})
if(commitPrefs())$('feedback').textContent='Saved on this device.'}
add('<button class="wide primary" id="manageChoices">Edit Custom Lists</button>',()=>customLists())
add('<button class="wide primary">Backup and restore</button>',backup)
sampleControls();if(!testing)lockSettings()
add('<button id="replayTour" class="wide primary">Replay app tour</button>',collectionTour)
add('<button class="wide primary">License agreement</button>',()=>licenseScreen(true))}
applyPrefs()

function makeDocument(pages){
const parts=[],offsets=[0];let size=0
function put(x){parts.push(x);size+=x.length}
function obj(id){offsets[id]=size;put(id+' 0 obj\n')}
put('%PDF-1.4\n')
obj(1);put('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
obj(2);put('<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>\nendobj\n')
pages.forEach((bytes,n)=>{
let id=3+n*3
obj(id);put('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Photo '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>\nendobj\n')
obj(id+1);put('<< /Type /XObject /Subtype /Image /Width 1190 /Height 1684 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n')
put(bytes);put('\nendstream\nendobj\n')
let draw='q 595 0 0 842 0 0 cm /Photo Do Q\n'
obj(id+2);put('<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream\nendobj\n')
})
let x=size
put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
offsets.slice(1).forEach(o=>put(String(o).padStart(10,'0')+' 00000 n \n'))
put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF\n')
return new Blob(parts,{type:'application/pdf'})
}
function reportGroups(i,r){
let keys=[...fields[i],...Object.keys(r.values).filter(k=>!fields[i].includes(k)&&!Object.values(aliases[i]).includes(k))]
let groups=fieldGroups(i,keys).map(([heading,indices])=>[heading,indices.map(j=>keys[j]).filter(k=>r.values[k]).map(k=>[k,r.values[k]+(k==='Price'&&!r.values[k].trim().toUpperCase().endsWith(money().toUpperCase())?' '+money():'')])])
if(i===1&&r.batches?.length)groups.push(['Cellar batches',r.batches.map(b=>['Ref. '+(b[0]||'—'),lotText(b)])])
return groups.filter(g=>g[1].length)}
function sectionHTML(i,r){
return '<div class="reportGrid'+(i===0?' pipeSections':'')+'">'+reportGroups(i,r).map(([h,items])=>'<section><h3>'+esc(h)+'</h3><dl>'+items.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl></section>').join('')+'</div>'}
async function renderPDF(source,i){
const c=document.createElement('canvas');c.width=1190;c.height=1684
const ctx=c.getContext('2d'),pages=[],ink='#172d50',blue='#305882'
const {entries,photos,summary}=source.layout
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function font(sz,bold){ctx.font=(bold?'bold ':'')+sz+'px sans-serif'}
function text(t,x,y,size,width,bold=false,color=ink){font(size,bold);ctx.fillStyle=color;ctx.fillText(t,x,y,width)}
function wrap(str,width,sz,bold=false){
font(sz,bold);let lines=[]
for(let p of String(str).split('\n')){
let buf=''
for(let w of p.split(/\s+/)){
let next=buf?buf+' '+w:w
if(ctx.measureText(next).width<=width){buf=next;continue}
if(buf)lines.push(buf)
buf=''
for(let ch of w){if(ctx.measureText(buf+ch).width>width){lines.push(buf);buf=''}buf+=ch}}
lines.push(buf)}
return lines}
let slot=0
function page(){
rect(0,0,1190,1684,'white');rect(0,0,1190,86,ink)
text(titleOf(i),52,56,44,620,true,'white')
text('Pipe Curator',772,53,25,375,false,'white')
text(summary,52,156,29,1080,true)
text(new Date().toLocaleDateString(),52,1670,20,400)
text('Page '+(pages.length+1),1000,1670,20,140,true)}
function finish(){
let data=c.toDataURL('image/jpeg',.93).split(',')[1]
if(!data)throw Error()
pages.push(Uint8Array.from(atob(data),ch=>ch.charCodeAt(0)));slot=0}
for(let n=0;n<entries.length;n++){
let [group,r]=entries[n],cols=[[],[]],img=null
if(photos&&r.photo){img=new Image();img.src=r.photo;await img.decode()}
for(let [heading,items] of reportGroups(i,r)){
let col=cols[0].length<=cols[1].length?cols[0]:cols[1]
col.push({heading})
for(let [label,value] of items){
let caption=({'Status when acquired':'Condition','Sub-series/Shape number':'Sub-series / no.','Place of purchase/acquisition':'Place acquired','Date of purchase/acquisition':'Date acquired','Means of acquisition':'Acquired by','Stem shape and additions':'Stem style','Year of manufacture':'Year made'})[label]||label
let labels=wrap(caption,239,26,true),values=wrap(value,247,28)
for(let j=0;j<Math.max(labels.length,values.length);j++)col.push({label:labels[j]||'',value:values[j]||'',headingRef:heading})
}}
let continued=false
do{
let tall=(entries.length===1||n===entries.length-1&&!slot)||cols.some(col=>col.length>17)
if(tall&&slot)finish()
if(!slot)page()
let y=204+slot*(i===0?749:769),extra=tall?769:i===0?(slot?20:40):0
rect(50,y,1090,660+extra,'#c9d6e4');rect(52,y+2,1086,656+extra,'white')
rect(52,y+2,1086,108,'#edf3f9')
text(String(n+1).padStart(2,'0'),69,y+65,34,54,true,blue)
text(display(r),142,y+47,42,img?785:960,true)
text([group||titleOf(i),continued?'Continued':''].filter(Boolean).join(' · '),142,y+85,29,760,false,blue)
if(img){let ratio=Math.min(176/img.naturalWidth,96/img.naturalHeight);let w=img.naturalWidth*ratio,h=img.naturalHeight*ratio;ctx.drawImage(img,1120-w,y+56-h/2,w,h)}
rect(594,y+118,2,530+extra,'#dce4ef')
for(let k=0;k<2;k++){
let x=72+k*544,col=cols[k]
if(col[0]?.headingRef)col.unshift({heading:col[0].headingRef+' (continued)'})
let limit=tall?36:17
if(col[limit-1]?.heading)limit--
let lines=col.splice(0,limit)
let headings=lines.filter(row=>row.heading).length
let gap=i===0?Math.min(tall?30:20,Math.max(0,(530+extra-lines.length*30)/Math.max(1,headings))):0
let after=i===0?Math.min(10,(530+extra-gap*headings-lines.length*28)/Math.max(1,headings)):0
let step=Math.min(76,(530+(tall?(i===0?709:769):0)-(gap+after)*headings)/Math.max(1,lines.length)),offset=0
let spaces=lines.filter((row,j)=>j&&!row.heading&&!lines[j-1].heading).length
let rowGap=i===0?Math.min(after/2,Math.max(0,530+extra-(gap+after)*headings-step*lines.length)/Math.max(1,spaces)):0
lines.forEach((row,j)=>{
if(row.heading)offset+=gap;else if(j&&!lines[j-1].heading)offset+=rowGap
let top=y+118+offset+j*step,baseline=top+step/2+9
if(row.heading){rect(x,top,504,step-3,'#e5eef7');text(row.heading, x+7,baseline-1,29,485,true,blue);offset+=after}
else{text(row.label,x+4,baseline,26,239,true);text(row.value,x+253,baseline,28,247)}
})}
slot+=tall?2:1;continued=cols.some(col=>col.length)
if(slot===2||continued)finish()
}while(continued)
}
if(slot)finish()
c.width=c.height=1
return {blob:makeDocument(pages),count:pages.length,pages}
}
async function exportReport(source,i){
let panel=document.createElement('dialog')
panel.innerHTML='<h2>Print / Save PDF</h2><div role=status>Preparing your report on this device…</div>'+circle('close','Close')
document.body.append(panel);panel.showModal()
let printable=[];let status=panel.querySelector('div'),url
panel.querySelector('button').onclick=()=>panel.close()
panel.onclose=()=>{if(url)setTimeout(()=>URL.revokeObjectURL(url),60000);panel.remove()}
try{
let {blob,count,pages}=await renderPDF(source,i);printable=pages
if(!panel.open)return
let file=new File([blob],sections[i]+'-'+new Date().toISOString().slice(0,10)+'.pdf',{type:'application/pdf'})
url=URL.createObjectURL(file)
status.innerHTML='<p>'+count+' page'+(count===1?'':'s')+' · '+Math.ceil(file.size/1024)+' KB</p>'
if(navigator.share&&navigator.canShare?.({files:[file]})){
add('<button class="wide primary">Share / Save to Files</button>',async()=>{try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')alert('Try Download PDF or Open PDF below.')}},status)
status.insertAdjacentHTML('beforeend','<p>Choose Save to Files → On My iPhone, or choose Print.</p>')}
status.insertAdjacentHTML('beforeend','<a class="btn wide" download="'+file.name+'" href="'+url+'">Download PDF</a><a class="btn wide" target="_blank" rel="noopener" href="'+url+'">Open PDF</a>')
}catch{status.textContent='Could not create this PDF. Try fewer records or hide photos.'}
if(printable.length){
let sheets=printable.map(bytes=>{let img=new Image();img.src=URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}));return img})
panel.addEventListener('close',()=>setTimeout(()=>sheets.forEach(img=>URL.revokeObjectURL(img.src)),120000))
await Promise.all(sheets.map(img=>img.decode()))
add('<button class=wide>Print report</button>',()=>{

panel.close()
let copy=document.createElement('section');copy.append(...sheets)
copy.id='printCopy'
copy.querySelectorAll('button').forEach(el=>el.remove())
document.getElementById('printCopy')?.remove()
document.body.append(copy)
window.onafterprint=()=>copy.remove()
window.print()
},status)
}
}

const terms=[["Agreement and scope", "This agreement is between you and Salim El Khoury, the licensor of the Pipe Curator application and its accompanying materials. Review and save these terms before deciding. By selecting “I agree and continue” you accept version 1.2 for yourself and confirm you can legally enter this agreement. If you decline, do not use the application. Declining does not erase existing records."], ["Personal use", "Salim El Khoury grants you a personal, non-exclusive, non-transferable license to install and use Pipe Curator, including Pipe Curator II, on your devices for non-commercial purposes. You may keep private backup copies with the notices intact and share the official link. You may use and share your own collection reports and books, subject to the rights of others."], ["Source and redistribution", "Except as permitted by applicable law, third-party licenses or the GitHub Terms of Service (including viewing and forking a public repository on GitHub), you need prior written permission from Salim El Khoury to reproduce the software beyond the copies permitted above, redistribute it, publish modified versions, rebrand it, sell it, sublicense it, host a copy for others or exploit it commercially. Public access does not grant an open-source license. All rights not expressly granted are reserved."], ["Ownership and conduct", "Salim El Khoury retains his rights in the software, design, branding and original supplied content. Third-party materials remain subject to their owners’ rights. Do not remove attribution, imply endorsement, bypass access restrictions, introduce harmful code or infringe anyone’s rights. Use the application lawfully and comply with local age restrictions. It is a collection log and offers no medical, safety, valuation or purchasing advice. The notices in atlas-license.txt and excel-license.txt govern their respective components. No exclusive rights are claimed in material outside the licensor’s rights."], ["Your records and privacy", "You retain your rights in your entries and photos. Only add material you have permission to use. The application stores collection records, photos, preferences and the acceptance version and time locally in this browser or installation. It does not send your collection to the licensor. Hosting and sign-in services may process access information such as IP address and request times. Device backups, file sharing and cloud services you use may copy data elsewhere."], ["Device access and backups", "Protect your device. Anyone using the same browser profile may see your collection and saved acceptance. Use separate profiles for different users. Make regular backups through Settings, especially before replacing a device or clearing storage. Backup files are unencrypted. Keep them private and use local storage if you want to avoid cloud copies. Restoring a backup replaces current records. Storage cleanup, removal, device failure or loss can erase data. The licensor cannot recover your local collection."], ["Availability and warranties", "The application is provided “as is” and “as available”. Check reports and values against your own records. To the extent permitted by law, the licensor disclaims warranties including accuracy, uninterrupted service, fitness for purpose, merchantability and non-infringement. No ongoing hosting, support, updates or recovery service is promised. Features and distribution may change or end, subject to applicable law."], ["Liability and third-party claims", "To the extent permitted by law, the licensor excludes liability for indirect or consequential losses, lost profits, lost data and reliance on application output. Where lawful, you are responsible for reasonable costs and damages awarded on third-party claims caused by your unlawful use or infringement. This excludes loss caused by the licensor. Nothing limits mandatory consumer rights or liability that cannot lawfully be excluded, including for fraud or intentional misconduct."], ["Changes and termination", "This version applies from acceptance. Revised terms require fresh acceptance before using the updated application. You may end the agreement by stopping use. The license ends on material breach, subject to any notice and cure rights required by law. On termination stop using and distributing the application. You retain your rights to your own records. Ownership, liability provisions and accrued rights survive as applicable. If a term cannot be enforced, the remaining terms continue to the extent allowed by law."]]
const licensePDF="JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOSAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA4IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9Db250ZW50cyAxMCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA4IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago2IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgOCAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjcgMCBvYmoKPDwKL0F1dGhvciAoU2FsaW0gRWwgS2hvdXJ5KSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjIzMDkxMjU1KzAyJzAwJykgL0NyZWF0b3IgKFwodW5zcGVjaWZpZWRcKSkgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjIzMDkxMjU1KzAyJzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKFwodW5zcGVjaWZpZWRcKSkgL1RpdGxlIChQaXBlIEN1cmF0b3IgfCBQZXJzb25hbCBVc2UgTGljZW5zZSAxLjIpIC9UcmFwcGVkIC9GYWxzZQo+PgplbmRvYmoKOCAwIG9iago8PAovQ291bnQgMiAvS2lkcyBbIDQgMCBSIDUgMCBSIF0gL1R5cGUgL1BhZ2VzCj4+CmVuZG9iago5IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDIyMzEKPj4Kc3RyZWFtCkdhdG07OWxvJkkmQUBzQm0qWTRBV2xTO0pGQTFEcXAlMEpIVUUyMk4kVWZSWkM2MmcoO1IwcDJqODQhYztQS1hYM19kVU1RNylnSE1xdGwyL0o9TjIwOVE5OzhiP1VoaGdEJW1QMSRxN2pFPmlCbF8hRy9xV2I4YlVnJixSVXE9VG5cbTJEKGZSWGpmPTAiMEdocEhPKFRBZDduMS9DdVwkMk5zJ04kWCspPT1SYEBWLkBdVmUhKUgxQj1yIzpmQlxzMCsmJmckZ1hgRkZIMj0hT1prJzw7UU1xL1lJUSFVc248bHUhWUEha15YaFVhJmQ7QipfKXVkai5oVk9lLDNnMUA1aiU8ZmQzOmZoaC85K3JbVlhvSmg9Z0U/SWRtWjtqKFxEJDo7cG5sQzVPRF9BTyZMQEEvVT1cWTIxYENNZ0AnL0ptNmdiYTBaaS82QUYzRWw+PXMiQFtwSkF1PHQyLFlWaVxHbT9oMWpzLV9GKU1JLmVgcEY3SFdvUjZZTStMUExrLCVVKXFVRktLZTtPZD9BMzQmJmJVS2RzWiNTayMmR0ZjSC1xMHM5ZjpeMUwiQlI4ZD5PYiQlZTg7Zi9MNU5WNWlwMFchXCJoV1I8aFkxZFlMJDhDQ1xhVW85NUNXXmQzRWJxNW5Sai8pUkZrM2MvJ18nWk9hVV1JXmJbZGxucWM7YlVEKjFMWGwrM1FPOmwhKy9CRVlzRmIvN0UxRF5wXSFBVVVGKlo/aVJRNFZEZTE0Yj5GdG0icG9hVj5FUzsrQCddbDRlXlkualZobGRTRHVeUjt1MDYpRVQiQ1Y2LlRiUllZbV1UKzolSHVGJDoqTloqbTJlMDg2Zy0kUERlUVFoMSVOcys5U0BLUDlbTyJZPDJBVzonUlpPR2lCbjVBLkQ2QiE6NilLOWAscUppOiVCKkhMR2Q8MXVUZFVoNDdaTnUySlw8QTtGUyk8Oj5mSVI2ZDBtU1U7Ulg5THJsM3M3VDttNSc5VWxJT1E+QlJvW1YhXE1yQm5GRUF0OXNscCxpMFE+T0hZUj09VmAoYyMwWzNATU5sJFpeO2AtJmpxS1NvYzciZCZ0LDxjKl1WbnAoSSJxKFojRUopM28lTWA1TiFCam9kXG9zXCIkImMtQTRiWDJyRzRSKjxFZCQpKGEnQGgoTElaaDM6QG4rYSNsYmw+bWgnQ1A0NCo6NU9TMzs4U2w8SkdyODRCUDpMXCw4RUdXPTpRRUY4PkpRLyk4ZEUnRDZtbD5yWTNcWTdjVEFTL0Ayb2N0MDg8MCQ5ckV1JzlnQzo5PUNsa21xaS1IcGxiNCdZKCFZVmdSSitFRGNSNCVlP1csLGpAV1ksXl9HJT50aFpdQUhmIlIpKz9AKSoxdSpeIzNcYElMPDhWb2NmZm5nMz06NzpGbF1dWmhYSkpoKjhsNlh1bVAlWT0rZipXQWYqOmBJR1xGQi9NUiMrYzcrLGopPitkY0k+W2ZbKDQ/aSZyIyQkJSdOV0NaPzNrVUdPKVhtVGAkLmckTVkqLV9jUHVXaDQobSUoKWZKS0gqJWU9PiI0bVhVZk4lQywkKl1JPkZrNEVYcSdITSpfZnExLXRjOlJoLm05cSZgMjcmRW4wRUthdFAkKC1RY2Q5SDgpTXJmX3JLPi01TTwpblw3MzhCOSQqXXJbbE9icEQ5M0VyIWZtPU8kalpdbUFLXyYxIk5mRz9IXU8jV1JubypSKHNcTzssODJbKTZYcjtAbSNMKyEhZTctI1B1bXFRLF9ecTFjcCYqYV9hKiZfOThhVFlQN1gja1RjYixCYSdZVW1jaVY1aEJSYTpGKiFBZ2QuPDFAMWhZLDxbJSlgNXIjVz1RblU1OzJkTD9QMCRCdXNMY1guSDZyT2dBQjRFaGRUQz0rZkwqO1hDYz1Hc2g4aSglbyVlKDBqYSlPT1tbazokb2U1aFc+Xl1ZZFRQPCxVVGxhaWwtIlpKcDRjRltNUVZUREhHPWVcLDo8a2s6N2gtZG5MLykvJmxEdXNdTFtTb0khUFZYYV9CZyEoRkFDLj5xZHMiOlEqMk5pcFdwVFZjaixWYjlwVixwTUtUam4qbzNUVTtPZjQwL287ZVdQTi1jQ10tWTY8ciJPNFotITBDdWM/dWRFZytmRzlwMzZNKjolW1xvYTw7MWZLYW1BLjxhYlBbcEcuY20iXGJsIylAZSZzbUFHcU5fKFdINyNGUms2OEhLSmZHQUVPa2RtKFRNOz8kVW5BK2NGOiE4KUtMXUUkSmQ8MzpGUjk6JzdqLUwuP2xJKi4kJG5fUGMjJFQ8PklQIS5oXlRfQCIkZWUkLUpPPnUwUWxVYSY/OyVfYF4nRzYhPzpbWl1VTSllXTlOSltHVEsyUDBecVVpJT0+bk0kZF0+b1tyVlVDUHI/TCsrQl9EaWY1TVJPQSdqWzY8NnNxNkUpLVMqYT5NbWlPTkk/PDUxaG5RMVhnUGJUcWNrYEx0STslNilHJS1AVl9ZJ1Q2UlhEQEVrRjA1WldAaVUuTT5jbnU2ZycydFViMz1nPDoyW2khMiknZEIrKCZXbkdfMWlUSypBbSU+UG8hTzVCdGQ2SiJLSFRjcyNDJ1VrPF83LCwuW21eXT5hRUE5K1EhZilJNEtKIlxyKHE/MCJAQC1pSzZuMCRQVE1SLDlTJnFSMT9VK2o6LzBDIkJjR00/PF9xX1RFOG4oUi49JzNpQTEkRSosWDMpKWwkcnFfRV9iLFIjPENbbDUiamltIkchY0I9UjNcSGI9U3JdUiFpTydmSGJUQ1dFJ2lYc2M3dDUnQzRENDdjSEE/bChaMWFOOW1VIj8rNzsmKWBdSStiRlpwQGNsXWVfaERpcVVPZj9zWGhKbHUhUm5FLFA5dUYlNC9LaFZUKzVJSFE4Wjw0MkJFOGg7SmNHTTVBJGdOa2xmRmhlW0pEcl1CM2QyZHBQXENdYWUpWXNXX2tpczc/UyNdXX4+ZW5kc3RyZWFtCmVuZG9iagoxMCAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAxMTg3Cj4+CnN0cmVhbQpHYXRuJD5EcU4yJjtCJCk9NEg3V0dTU0QzY1pnTHAsbiM4TTk3ZThobyRWRUBYUFU9cTIxO2FdcyQhPmIoTWJkX1FcPD1jRktOX0g/XjQ1ZWomYkFtZmIrMFpkPEclUC5ROjxhPCxSVUc8P0xHRmxMK0pOKjFxVzZlKVRKY2ZeR0krR1FUblVxMV51ZmlTQU1hXCJmckI2RVA9LT5tZzVEWipZbSVGS3M1VVtTZ2UlPGJuIWU9XTldOGVMLkIyOiYwN1NtcSdmMzExdFYsWm1nM1s8MzE6Wj5WIXRRayVTJjYuVWtJUllzQmJKTGpebzhxaWFpWyowYUxfNkdoNW8oPSE0IidgMilMND9TajhtLyNcNWdURl4sZEokZzlPVyNQLVdIXCczQzlIZl5jL3I+Vz5mKzw4UVNWcVs2XmFDbE5JcCNwL0g3ITldbGgwU2s+Ij82YG8wY0NqMjdPaDRlJkYrL0BNVS02J1w5cyRNXFtNJzwjUXFXPVkwZkUkNmdZWCpiU2daMTZDQlhoPC5NRmFiSkEuM2l1OlByWSJoMS0tUjNYI1dtMmFvbGw/cCpsa09HPSY1QzIoQkk6U2Y1UTZVWywmJmBLJEwqJlRhcWNaMCYvRE5DLmdVOmdjUlI+SSpDKUVGRFZqPXMlXnQrczZdWF5rdVQuTWgnNGVJXGM2YSxwMmdJUGlvV05wRkpYUTREOUs7SmxAR2xEPFNvbDtFNzY6UFc5SkozaStpYSFnT0pkQS9wUCFDPkZSOGlQLDRuT0ZDIyFOQydbTnJPKkxQa0NZaypiMVErNHMtcU88SmRSISY8J1hTTChSczJcVkgsPStMTFklWGtOQFkvJEY/bjtwWyMqSWkmaTlfXmt1SnI1KGZnWVwqT3IvJUVzSyZiTHMtVG9GWzJfZiE8SloxZjpGaHIkNjRrVDZtQTVhZlQvYFdhayJpYVgwV1UpLj0pSTMkcD1FSDVdND9JazxLSyZjSkBmVCEybV9TOm1xOUNnSjtqWzomTCgmLEtWTj1jL1NbN29FJEg8bV1QJjhjb01SQk1SOE05Rk5xKENyPlc3KXAhPT80TD86VFpuWEl0QGQiMT9HZmdKW1lIc19CQnEwdTpBWEFTITpfXldPO05SdT8xPktmcFtvbjI0XVxoaFUpZixlOjE2XlAtUSRuUUJwYSlzN2xbUlUmRSElJnJXc0wsS0RRazs0M29gQ0xjM2pFNTpNRj4iSDk9YEVOa2NLbVojOkgpNiFXV3BZV2tcZC8kRmpiRGtxXE5DSSxdO2JkOyJCOkdHJDg4JnEkWyJHLi9tbW8oJ2JPZE1RQGk6T09XXVY4NDM3Vj5KOiE2TU5wXFkuLk05L05IYFFmUSk2anE0I1xNLnFESHFJbDE4azVyWHVuRVFQKVxnPCtJP2FvKVVpMlxZLWAwXnB0OVYzR3I1PFUrNyMtdF88P1g5KGplKVlGVG5tcFlZKVM6Zi9hKjlkV1JAZlNxMDMzJFg1O2FeLCVoblVCRm90QkpKaXNrN1wzayxWWUssUUwmNF0qTTtsLEJ1LWFePkZYJGhHKU9SRSlMTzAuOCx+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDExCjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTAyIDAwMDAwIG4gCjAwMDAwMDAyMDkgMDAwMDAgbiAKMDAwMDAwMDMyMSAwMDAwMCBuIAowMDAwMDAwNTI0IDAwMDAwIG4gCjAwMDAwMDA3MjggMDAwMDAgbiAKMDAwMDAwMDc5NiAwMDAwMCBuIAowMDAwMDAxMTA0IDAwMDAwIG4gCjAwMDAwMDExNjkgMDAwMDAgbiAKMDAwMDAwMzQ5MSAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzw5ZDZkOWQ5M2E1Y2QzM2ZjNTI0OGQ5MGViMTVkNzQ1ND48OWQ2ZDlkOTNhNWNkMzNmYzUyNDhkOTBlYjE1ZDc0NTQ+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDcgMCBSCi9Sb290IDYgMCBSCi9TaXplIDExCj4+CnN0YXJ0eHJlZgo0NzcwCiUlRU9GCg=="
const licenseVersion='1.2',licenseKey='pipe-curator-license'
function acceptance(){
 try{
 const r=JSON.parse(localStorage.getItem(licenseKey))
 return r?.version===licenseVersion&&typeof r.time==='string'&&Number.isFinite(Date.parse(r.time))?r:null
 }catch{return null}
}
function licenseScreen(review=false){
 const receipt=acceptance()
 window.scrollTo(0,0)
 if(!review){$('nav').style.display='none';$('stats').style.display='none'}
 m.innerHTML='<h2>License agreement</h2><p>Version '+licenseVersion+' · © 2019–2026 Salim El Khoury</p>'+
 (review?'<button id="returnSettings">‹ Settings</button><p>Accepted here on '+(receipt?esc(new Date(receipt.time).toLocaleString()):'an earlier visit')+'</p>':'<p>Read the terms below before opening your collection. Acceptance is saved on this device.</p>')+
 '<a class="wide btn" style="display:block;text-align:center" download="Pipe-Curator-License.pdf" id="licenseCopy">Save license PDF</a>'+
 terms.map(([title,body],i)=>'<section class="paper"><h3 style="margin-top:0">'+(i+1)+'. '+esc(title)+'</h3>'+esc(body)+'</section>').join('')
 $('licenseCopy').href='data:application/pdf;base64,'+licensePDF
 if(review){$('returnSettings').onclick=settings;add('<button class="wide">‹ Settings</button>',settings);return}
 m.insertAdjacentHTML('beforeend','<label style="display:flex;align-items:center;gap:12px"><input type="checkbox" autocomplete="off" id="agreement" style="flex:none;width:23px;min-height:23px;height:23px;margin:0;accent-color:var(--enamel)">I have read and agree to the Pipe Curator license, version '+licenseVersion+'.</label><button class="wide primary" id="agree" disabled>I agree and continue</button><button class="wide" id="decline">I decline</button><p role="status" id="decision"></p>')
 const check=$('agreement'),ok=$('agree'),message=$('decision')
 check.checked=false
 check.onchange=()=>{ok.disabled=!check.checked;message.textContent=''}
 $('decline').onclick=()=>{check.checked=false;ok.disabled=true;message.textContent='You declined. Your collection remains closed and unchanged. You can close the app or reconsider here.'}
 ok.onclick=()=>{
 if(!check.checked||ok.disabled)return
 ok.disabled=true
 try{localStorage.setItem(licenseKey,JSON.stringify({version:licenseVersion,time:new Date().toISOString()}))
 if(!acceptance())throw Error()
 }catch{message.textContent='Unable to save acceptance. Enable local storage and try again.';ok.disabled=false;return}
 $('nav').style.display='';$('stats').style.display='';m.textContent='Opening your collection…';window.scrollTo(0,0);protectedStart()
 }
}
if(acceptance())protectedStart()
else licenseScreen()

function collectionTour(){
 const cards=[
  ['Welcome to Pipe Curator','Tap + in any collection section to explore its detailed form. Start with the essentials and return to add photos, documents and notes. In Profile, record your favourites, clubs and competitions.'],
  ['My Pipes','Trace each pipe from its maker and year to the bowl texture, shape, shank, stem and filter. Add acquisition details, storage, ratings and more. Compare specifications side by side in Collector’s desk.'],
  ['My Tobaccos','Describe the blend, base and cut, then capture how it changes from the first aroma on opening to flavour, strength and combustion. You can also record packaging, purchases and storage.'],
  ['My Cellar','Keep several lots of one blend, each with its own dates, location and weight. Follow their age, filter sealed and open stock, and revisit finished lots in the archive.'],
  ['My Accessories','Catalogue everything from tampers to stands. Explore fields for maker, series, material and origin, then add the story of the purchase, condition, storage, photos and ratings.'],
  ['Smoking Journal','Link each session to a particular pipe and blend. Add the setting, company, duration, tastes and ratings. Revisit a pipe’s history to see how different pairings worked.'],
  ['My Palate','In Collector’s desk, explore tasting wheels, ratings and trends drawn from your journal. Choose a year to see which flavours stood out, then compare it with another.'],
  ['Dashboards','Explore your collection by maker, shape, material and more. Tap a wheel segment or bar to open its records. The collection map and maker directory offer other ways to browse.'],
  ['Reports & books','Filter reports, open individual results and save a PDF. In Collector’s desk, turn your photos and records into a personal catalogue or revisit a year in The Collector’s Annual.'],
  ['Settings & backups','Choose a theme, adjust type and replay this tour in Settings. Records stay on your device, so use Backup and restore regularly. Collector’s desk also offers spreadsheet tools.']
 ]
 const tour=document.createElement('dialog')
 tour.id='pcTour'
 tour.setAttribute('aria-labelledby','tourTitle')
 tour.innerHTML='<section aria-live="polite" aria-atomic="true"><strong></strong><h2 id="tourTitle"></h2><p></p></section><div class="steps" aria-hidden="true"></div><div class="tourActions"><button>Back</button><button class="primary" autofocus>Next</button></div><button class="skipTour">Skip tour</button>'
 document.body.append(tour)
 const [back,next,skip]=tour.querySelectorAll('button')
 let i=0
 function render(){
  tour.querySelector('strong').textContent='Pipe Curator  ·  '+(i+1)+' / '+cards.length
  $('tourTitle').textContent=cards[i][0]
  tour.querySelector('p').textContent=cards[i][1]
  tour.querySelector('.steps').innerHTML=cards.map((_,j)=>j===i?'<b></b>':'<i></i>').join('')
  back.hidden=i===0
  next.textContent=i===cards.length-1?'Finish':'Next'
  skip.hidden=i===cards.length-1
  tour.scrollTop=0
 }
 function finish(){localStorage.pc2TourSeen='1';tour.close();tour.remove()}
 back.onclick=()=>{i--;render();if(!i)next.focus()}
 next.onclick=()=>{if(i===cards.length-1)return finish();i++;render()}
 skip.onclick=finish
 tour.oncancel=e=>{e.preventDefault();finish()}
 render();tour.showModal()
}

function choiceKey(value){return value.trim().normalize('NFC').toLowerCase()}
function presetChoices(i,f){return choices[lookup[i][f]]||[]}
function rememberChoice(i,f,value){
 if(!value||value==='__add__'||presetChoices(i,f).includes(value))return
 const key=i+'-'+f
 const next={...extras,[key]:[...new Set([...(extras[key]||[]),value])]}
 localStorage.setItem(collectionKey('psa-extras'),JSON.stringify(next));extras=next
}
function customLists(selected='',feedback=''){
 workspace('Edit Custom Lists',settings)
 info('Only choices you added appear here. Presets are locked. Changes apply to the selected list only.')
 if(feedback)put('<p role="status">'+esc(feedback)+'</p>')
 const groups=[]
 fields.forEach((names,i)=>names.forEach(f=>{
  const key=i+'-'+f
  if(!extras[key]?.length||!options(i,f)||['Favorite pipe','Favorite tobacco','Tobacco assigned'].includes(f))return
  const items=[...new Set(extras[key])].filter(v=>v.trim()&&v!=='__add__'&&!presetChoices(i,f).includes(v)).sort((a,b)=>a.localeCompare(b))
  if(items.length)groups.push({i,f,key,items})
 }))
 if(!groups.length)return info('No custom choices yet. Use “Add a choice…” in a dropdown to create one.')
 const group=groups.find(g=>g.key===selected)
 if(!group){
  put(input('Find a list or choice','','search','placeholder="Section, list or choice"'))
  const filter=m.lastChild.querySelector('input'),directory=document.createElement('div')
  m.append(directory)
  function browse(){
   directory.replaceChildren()
   for(const [i,title] of sections.entries()){
    const visible=groups.filter(g=>g.i===i&&choiceKey([title,g.f,...g.items].join(' ')).includes(choiceKey(filter.value)))
    if(!visible.length)continue
    put('<h3>'+esc(title)+'</h3>',directory)
    for(const g of visible)jump(g.f,g.items.length+' custom '+(g.items.length===1?'choice':'choices'),()=>customLists(g.key),directory)
   }
   if(!directory.childElementCount)info('No matching lists.',directory)
  }
  filter.oninput=browse;browse();return
 }
 $('back').onclick=()=>customLists()
 $('back').textContent='‹ Lists'
 put('<h3>'+esc(sections[group.i]+' · '+group.f)+'</h3>')
 put(input('Search this list','','search'),m)
 const search=m.lastChild.querySelector('input'),out=document.createElement('div')
 m.append(out);search.oninput=render
 function render(){
  out.replaceChildren()
  const {i,f,key,items}=group
  if(i===3)info('Pipe and tobacco details can also supply journal choices. The original collection records and links stay intact.',out)
  for(const old of items.filter(x=>choiceKey(x).includes(choiceKey(search.value)))){
   const affected=list(i).filter(r=>r.values[f]===old)
   const currency=f==='Currency'&&money()===old
   const impact=affected.length+' record'+(affected.length===1?'':'s')+(currency?' and the active currency setting':'')
   const panel=grp(esc(old),out)
   panel.style.overflowWrap='anywhere'
   info(impact,panel)
   put(input('Name',old),panel)
   const box=panel.querySelector('input')
   put('<div class="actions"></div>',panel)
   const actions=panel.lastChild
   btn('Rename',()=>update(box.value.trim()),actions,'primary')
   actions.style.cssText='display:flex;flex-wrap:wrap;gap:6px'
   btn('Merge',()=>{
    if(panel.querySelector('select'))return
    const targets=options(i,f).filter(v=>v!==old&&v!=='__add__').sort((a,b)=>a.localeCompare(b))
    const area=document.createElement('div');panel.append(area)
    if(targets.length){
     const target=choose('Merge “'+old+'” into',['Choose the name to keep…',...targets],()=>{apply.disabled=!target.selectedIndex},area)
     btn('Confirm merge',()=>{if(target.selectedIndex)update(target.value,true)},area,'primary wide')
     const apply=area.lastChild;apply.disabled=true
    }else info('This list has no other choices to merge into.',area)
    btn('Cancel',()=>{area.remove();merge.disabled=false},area)
    merge.disabled=true
    area.scrollIntoView({block:'center'})
   },actions,'')
   const merge=actions.lastChild
   btn('Delete',()=>update(null),actions,'')
   for(const button of actions.children)button.style.cssText='flex:1 1 auto;padding-inline:8px'
   function update(value,explicit=false){
    const remove=value===null
    if(!remove&&(!value||value==='__add__'||value===old))return alert('Enter a different, non-empty name.')
    const match=remove?null:explicit?value:options(i,f).find(v=>v!==old&&choiceKey(v)===choiceKey(value))
    const replacement=match||value||''
    const action=remove?'Delete “'+old+'” and clear this field in '+impact+'?':(match?'Merge':'Rename')+' “'+old+'” '+(match?'into':'to')+' “'+replacement+'” in '+impact+'?'
    if(!confirm(action+(currency&&remove?' The app currency will return to USD.':'')+' No records will be deleted.'))return
    const next={...extras,[key]:extras[key].filter(v=>v!==old)}
    if(!remove&&!presetChoices(i,f).includes(replacement)&&!next[key].includes(replacement))next[key].push(replacement)
    if(!next[key].length)delete next[key]
    const updated=affected.map(r=>({...r,updated:Date.now(),values:{...r.values,[f]:replacement}}))
    const newPrefs=currency?{...prefs,currency:replacement||'USD'}:prefs
    const before=localStorage.getItem(collectionKey('psa-extras')),prior=localStorage.getItem(collectionKey('psa-settings'))
    if(JSON.stringify(JSON.parse(before||'{}'))!==JSON.stringify(extras))return alert('Lists changed elsewhere. Reopen the app before editing.')
    const tx=db.transaction('records','readwrite'),store=tx.objectStore('records')
    let staged=false
    document.body.inert=true
    tx.onabort=()=>{
     document.body.inert=false
     if(staged){
      localStorage.setItem(collectionKey('psa-extras'),before||'{}')
      if(currency)localStorage.setItem(collectionKey('psa-settings'),prior||'{}')
     }
     alert('Could not save the change. Reopen the app and try again.')
    }
    tx.oncomplete=()=>{
     document.body.inert=false
     extras=next;prefs=newPrefs
     const changed=new Map(updated.map(r=>[r.id,r]))
     rows=rows.map(r=>changed.get(r.id)||r)
     customLists(key,(remove?'Deleted':'Updated')+' “'+old+'”. '+affected.length+' records changed.')
    }
    const read=store.getAll()
    read.onsuccess=()=>{
     try{
      const current=read.result.filter(r=>r.type===i&&normalize(r).values[f]===old)
      const known=new Map(affected.map(r=>[r.id,r.updated]))
      if(current.length!==affected.length||current.some(r=>!known.has(r.id)||known.get(r.id)!==r.updated))return tx.abort()
      for(const r of updated)store.put(r)
      localStorage.setItem(collectionKey('psa-extras'),JSON.stringify(next));staged=true
      if(currency)localStorage.setItem(collectionKey('psa-settings'),JSON.stringify(newPrefs))
     }catch{tx.abort()}
    }
   }
  }
  if(!out.querySelector('section'))info('No matching choices.',out)
 }
 render()
}
