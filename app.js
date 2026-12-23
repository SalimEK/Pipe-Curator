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
add('<button class="wide primary">License, privacy and receipt</button>',()=>licenseScreen(true))}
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

const terms=[["Personal use license · Your agreement", "This agreement is between Salim El Khoury and you. Read these terms and the accompanying notices before deciding. You must be an adult with legal capacity and meet local age requirements. Selecting “I agree and continue” accepts this license and its brand rules for this release. Declining keeps the app closed without deleting your records. Keep your own copy."], ["Personal use license · What you may do", "From acceptance until termination, you have a worldwide, personal, non-exclusive, non-transferable license to install and use Pipe Curator II on your devices for non-commercial collection management. Keep private backup copies with notices intact. Share the official link and your own reports and books, including their incidental branding, respecting other people’s rights. You retain your rights in your entries and photographs."], ["Personal use license · What requires prior written permission", "Unless an exception below applies, do not republish, host for others, sell, rent, sublicense, distribute or commercially exploit the app or its protected materials. Do not reproduce them beyond the permitted copies, adapt or translate the software, distribute modified builds, rebrand it or copy protected expression into a competing app. Do not reverse engineer, decompile or disassemble it or bypass access controls. Reading the public source is permitted."], ["Personal use license · Automated use", "Subject to the exceptions below, the license does not permit extracting protected code, text or assets for training, fine-tuning or evaluating machine learning models, or including them in training datasets. This restriction does not cover your own records or independently created material."], ["Personal use license · Rights and exceptions", "Salim El Khoury reserves all rights he holds and has not granted, including separate commercial licensing. No assignment or exclusivity is granted. Do not strip notices or falsely claim authorship. Nothing here limits mandatory rights, lawful exceptions including interoperability where protected, independent development, or permissions under third-party licenses or GitHub’s terms for content on its service, including public viewing and forking."], ["Personal use license · Responsible use", "This is a private inventory and journal for adults. It does not sell tobacco or recommend consumption. Follow local law. No entry, goal, chart or recommendation is medical, safety, valuation or purchasing advice. Verify records independently. Keep backups before updates, migration or restoration."], ["Personal use license · Service and liability", "The app is provided as available and as is. No uninterrupted operation, continuing hosting, updates or data recovery is promised. To the extent permitted by law, implied warranties including fitness, merchantability and non-infringement and liability for indirect loss, lost data and lost profits are excluded. No exclusion applies to fraud, intentional misconduct, gross negligence or non-waivable rights."], ["Personal use license · Third-party claims", "Where lawful, you are responsible for reasonable costs and damages finally awarded against the licensor on third-party claims directly caused by your unlawful use or infringement. This excludes losses caused by the licensor. You must receive prompt notice and a reasonable opportunity to participate in the defense."], ["Personal use license · Changes and termination", "New terms require a new affirmative acceptance for the updated release. Earlier grants are not retroactively rewritten. You may end this agreement by stopping use. Material breach ends permission subject to required notice and opportunities to cure. On termination cease use and delete unauthorized software copies. Your records remain yours. Ownership, accrued claims and applicable liability limits survive."], ["Personal use license · Disputes and remedies", "Lebanese law governs subject to mandatory local protections. Competent Lebanese courts have non-exclusive jurisdiction without depriving you of any mandatory forum. Either party may seek remedies available under applicable law, including orders to stop infringement and compensation for proven loss. If a term is unenforceable the others remain effective to the extent permitted. No specific remedy is guaranteed."], ["Privacy policy · Your device", "Pipe Curator II stores your records, photos and attachments in this browser or installed app. Preferences, goals, reminder settings and choices are also stored locally. The test collection uses separate record storage. The offline cache stores app files. The app has no collector account, advertising tracker or collection server."], ["Privacy policy · Acceptance", "The app stores the accepted version, document fingerprint, action, device-reported time and a random receipt number locally. A prior receipt may remain in local history. The receipt is shared across collections in that installation. It is not sent to Salim El Khoury. It does not verify identity or prove the clock was correct."], ["Privacy policy · Website requests", "GitHub Pages receives ordinary requests for the site, including IP addresses logged for security. Its own privacy terms apply. See https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement. Apps under the same web origin can share browser storage. Use a trusted device and browser profile."], ["Privacy policy · Device lock", "Optional passkey checks are handled by your platform. The app retains a credential reference rather than a fingerprint or face scan. Your provider may sync passkeys. This interface lock does not encrypt your collection or exports."], ["Privacy policy · Control and retention", "You can inspect, edit, export or delete your entries. Local data persists until changed, deleted or removed by browser or device cleanup. Clearing site data can erase other apps on the same origin. Save a backup first. Use separate browser profiles on shared devices. The publisher cannot retrieve deleted local records."], ["Privacy policy · Sharing and backups", "Files, printouts, spreadsheets and backups may contain personal information. Backups are unencrypted. Restoring replaces current records after confirmation. Your chosen services, device backups and cloud folders may transfer files. Protect them and only add material you have permission to use."], ["Privacy policy · Questions", "The publisher is Salim El Khoury, GitHub account SalimEK. For general questions use the contact options at https://github.com/SalimEK. Never publish records, receipts or backup files in a public issue. For hosting data contact GitHub directly."], ["Copyright and intellectual property · Scope", "© 2019–2026 Salim El Khoury. All rights reserved. This notice covers rights held in original software, documentation, creative selection and arrangement, and branding. The dates reflect the project history. No exclusive claim is made to ideas, methods, public facts, third-party works or unprotectable AI outputs."], ["Copyright and intellectual property · Public repository", "Public visibility does not by itself make the application open source. See LICENSE for permissions. GitHub platform rights remain intact. Prior versions remain subject to their own terms."], ["Copyright and intellectual property · Rights requests", "For other uses obtain written authorization identifying the material, territory, duration and intended use. Direct inquiries to Salim El Khoury through the contact options on github.com/SalimEK. Preserve the relevant release and source links when reporting a concern."], ["Brand use policy · Permitted references", "You may name Pipe Curator accurately, link to the official app, and share unaltered screenshots or your own books for personal, non-commercial use. Redact private details. Truthful reviews and lawful references remain protected."], ["Brand use policy · Identity", "The name, PC monogram, gold wreath, burgundy medallion and slogan identify the project. Do not use them to imply sponsorship or pass another release off as official. Written permission is required for promotional logo use, altered badges, merchandise or confusingly branded copies except where the law permits otherwise. No registration is claimed."], ["Third-party notices · Scope", "The following notices reproduce the licenses supplied with the bundled ExcelJS spreadsheet library and map data. Their terms control those components. Preserve any additional embedded notices."], ["Third-party notices · ExcelJS · exceljs.min.js", "The MIT License (MIT)\n\nCopyright (c) 2014-2019 Guyon Roche\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."], ["Third-party notices · Map · atlas.js", "Copyright 2013-2019 Michael Bostock\n\nPermission to use, copy, modify, and/or distribute this software for any purpose\nwith or without fee is hereby granted, provided that the above copyright notice\nand this permission notice appear in all copies.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH\nREGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND\nFITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,\nINDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS\nOF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER\nTORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF\nTHIS SOFTWARE."]]
const licensePDF="JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgMTMgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMTIgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL0NvbnRlbnRzIDE0IDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDEyIDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago2IDAgb2JqCjw8Ci9Db250ZW50cyAxNSAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAxMiAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNyAwIG9iago8PAovQ29udGVudHMgMTYgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMTIgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0NvbnRlbnRzIDE3IDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDEyIDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago5IDAgb2JqCjw8Ci9Db250ZW50cyAxOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAxMiAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKMTAgMCBvYmoKPDwKL1BhZ2VNb2RlIC9Vc2VOb25lIC9QYWdlcyAxMiAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjExIDAgb2JqCjw8Ci9BdXRob3IgKFNhbGltIEVsIEtob3VyeSkgL0NyZWF0aW9uRGF0ZSAoRDoyMDI2MTIyMzA5NDAxMiswMicwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDI2MTIyMzA5NDAxMiswMicwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoUGlwZSBDdXJhdG9yIElJIHwgVGVybXMgYW5kIG5vdGljZXMgMi4wKSAvVHJhcHBlZCAvRmFsc2UKPj4KZW5kb2JqCjEyIDAgb2JqCjw8Ci9Db3VudCA2IC9LaWRzIFsgNCAwIFIgNSAwIFIgNiAwIFIgNyAwIFIgOCAwIFIgOSAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjEzIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDIzMDYKPj4Kc3RyZWFtCkdhdG08aGZJUGwmVXNJXVomYGRYTCdgczdVclRqIScyTFpbMWZFKW1OKmhVXEpOVzdLNmdiRnBwdHQ4aDRWMzlXUV5WbylidCcrIVttLlkrRzFTYCtuV1YvYldbN01yIjI0X3I7ZFJnPDZocmNJZSYrRTZMUEloS28zNlprUVllP05vMjM9IlEzdDlBbDBVLiRmQ1xnUlg2O1pvcigtVldTcHFMLlA1aW4scjhwSTRrZStFQmV1TVxjRkw+dG9xLVdARTFIa1svUkdgLCFiZls0Tjk6cWpRbUVPYChoOyRkclwkcFJqRSElYlpvInNrWFAqVChPI2s7Z15yWT1lPyhDJVdlO2VLa0VLcUc5Q2ImWEAvPk1VJD5Hc2c4aj5pSm5QUWM3Y0FzJEhIQGtxNEJOKztVXDUwQHM/UExGOT0oTCpiT1lmLXM/W2N0I2tJXTpkSyldUit0dVgqMVZaMiRCUC8xOGVUTGhnSHUzOXNINi1GS19jW2ttJ2pHbihsbnQpMT8tTEgqYzhHNVtGXV8mJV4maCMmL0FTQjdkSytsWWFcUXMxbmI3NDBOZS1dNkknN0F0P1tSSlRDUTsiSm1NbGZVSGhXNk1SazpuWWdVKTQ7PVUmUlNJYkFrWj1tJE1MLmFEVUByR2MydSQuSldhKztabVVXbUxGWTRsJS8/V3VBOSc9cjQ9L08iN044UGJiNlxtXSYkKUhrJjdRUiFKLWBfRms2YCMqL1JAIlx0PiI+bSRfSzMtNjhCI00iblI/T1trWyVKITc5NTouWSErMVZwdERPT0VaTyFJKVhsOW9WWEJTbWFLQ1NDJy4haG5cIjVoW184OjoyU2RwI286ZEphZF1ybkkkPU9YJXJJN1JdPTRdVSY6PyZTQW5MYmlcRyg7IT4zOSE5Yy5DWThNP21cV01CZk1VYyxkb0FxVW8pLG08cCMhSD9YSTM3N1U9cm8lPi0/JWVgUkcuXWcrZ2FNWCMoN2teKG1gOjouPTNTTCJOVjIjPU9XNWNKLzIvQzskOWgsXz8zSGUlTzVGPSo9bDNUW1ZNS2JfL0g0W0MkWkA6bjJvWENVdCZsV2czMXI3LlFsKj5hSm8rbFtvMiRaY2RCP2ZpSiFtMF1cYD0saU5GOzNXUC0/MldoKDdrK0xdO2FCTVktJVIiSU41YV5MJyUhZztqPFQyZzU/P24rPkVEOXEyIjQ2WGFZLCU7MllDI0dCLlxhJWRPKCFWOkUxRGk+bWkiRl4mQERVdStAZmdzJys4RUtJUkxyZ0VLOzZSaEQzTjswSlpfMDI2V2MxQGdrZ3I0K0RyWGNYKmdiclNCdVBvO15dJ1gvSVRANUxnNFc1aWwrckpITG5VKjUuMUAvQ1pJajY5bi9HKTcqWU8/TmZcbHIka2hLaDRgP09GVFVFTT1BSmlyPkJmL0ZbWVcnLUt1MGhOOUZZM0FfTD1kdCNNcm5pOF1ZbHNCUFRVRT8sVUE+LTFKaVEnK2ltYiY6ampIVVNCWCtsajdFUmxWKmhZIkIoWURITEUnSyQ8Q2pBNC0tX2hqN2VgYGhVT3Q+aStjXWdhYy11Y2lKTiI1IUhVIVs8NDIhOSReV29bTz06dXRDWjVwW0k6P3NXQz09IipmYWMkUUpLN0NyQkxEblhmJCQ8O0pAb2xaKSM5M0Fnczgucis8NmtSSW1ENDc6cSY2T2VmTGhLVC87amRgLS8nakZOXDZlb1BJQztpWTZyQG47IlIwNCxzTShVOVI8O1EnLmpLREBJWkchSSU8T1xWZlBCRXJCMFRyYmRPUDteTyY7OiQ4Tl1dYTM/QmYwT2FKQ2QwMD5US2MkLUtcVlpeXTkmcSdOaVg4JE0/Qko7Sl5dLTdAWjNxbS8mcWM0blciaj4kJkNwMTtkYVQ4M28+Ti1BRjNZQlVeYz1iNHQmS0AmX0YkdE8tYVA8YjArUSM4UigsLjBnLW5sUURzJHVPX1BVR2xjWSpeT1wkY18iW0ZDcVNwW0lWXmJdViFsKUA2P1hhQWtZNikoQS9ZTFU6MVklRS9gWEJtRlNeRiFSU0BfJCUyUmRPV2pIbjA+JlQ/dFJZKCJ0PC4ucl9fOlcqdXJFWT5Qb3RtaUAhOW1rZD8pYXRrS2pnMGsmRSR1Pm1Vb04+Uz5sb0xPTTNXITxNayE5SSwyRzBRVVNNU25vTj1rPW1uPGlBOT05W0kwSjpZZ3ReJC9aJ0FoQCpkNj1vS2JXPj90VSlxV2xjOlNWLCVaS2cnTkcpbEtZMDQ1c2o/LWY5dFojJiZpQTU2Tj5iZCMlViEsQUJMS3RDdUpeTj8mdCQpWjkvJGk5XT9pV1BCUkVKW0lVUmVZQDk5Y1ovZWAvVXVIYmhzVWRfV1JGLWdtUTMxakptals3c3F1UShuI3UrN2g1R3NqUSs6XFRiXXV1ciV1WC4wPGVLa0gkUyQ6NUhIMEMjLVQhL0AxJzghK0BMLCYvajlCVl1FV0VLQS90WHBJI09FR2s5XlNaZ1teclBFVGM8ZD0/Qyx1L2UiaV4rZW9SOGluU01cQkErOFMoUFw8OTNpPC9LKilEdDsjLjQublApUTtUQSNqQkRuWDYkZypIPlMiM1A8Pywqby4iPSxiOygiWnRBcVBjcUpNTE9dTmEoLWBmLmJQJWYjI1k9OkFAOnMzb0xDSlszLSghTStaSUQoTWlJLl83L18wcHA2ak1JQGpHY2twMjEnNjxLXjFtJTBkdUtQXmtDQytPN2I4Zis6cl5ZMmNVSz07TWtsP0UlOCtlUzRkM0osRyQ2MDJidGEmczZeXWQwMHFeOXFUWD9vKCQrZS9rPC9Uc1FWS3Q1cjpvVyRoITQ9c0VCTWJsYU8rQ0YkUFw1Im1IOzY+V00maDxgakElS1QwVW4sZjFaKEJBYjptNV5FP1QyUDpCRShkIz4/aUw8a1JJdTFzPko6Z1JhR3IyXTE9KE83NWFiVWcoMXFOOUozcTVnOzltY0JrOUZYJFFOQFNNVGkvLzh1T29fdDQ1R2dOZmBtOkBHOjtCalQ/MFNgbSJLVDpDVVRKVHFBI0hMaEBbO1VqNH4+ZW5kc3RyZWFtCmVuZG9iagoxNCAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAxMTM2Cj4+CnN0cmVhbQpHYXRtOD8jU0lVJ1JlPDJcPCM9KS5bIjhbcD9UIiIjZ2ZzdUAlXEBAKFJocUBSN1gzcyYlZ10laG1wKyhYKGRbczZaJ1dFOGMjJCo0dFw/OG5aTUdcKmYsOEpkSSJRJ1dnWnMvPE82LihYN3U3MEZgZ2twYVJaWEheVDpKNiFqYCdcZkgnMlBHO0QhOyxkM3M2b186dCVoOSY1blBrKEteV3FlYyxpTXA0K1piJl1fWlgua0FsNmZhdWRIXW0yS3B1NEoxZW1wUl1xMWJqSSElRztvNkY9ZSg8WmtwQCYoNTllbD1OKFUyM0gnJ2llMGNCLDE2ZVp1ZWtxV0huQkQjMVpDbCtpTE5iPk49SHNVW21xP1xsV0pMJ0A4dTVyWWk6IS1iczxNR19wTG4qLmFjIVI9VWU4b1ApTD9XRThzTG9mJHUzTSVrRGMlXHBBSFhGJGZTKUw+SCM9WD87PyRTZGFLL1tdPWkpXDFAOFg4O2ZcQzlOJC4vWkZeYjJGTkYsJ0syQ3M1UXRlbSQhYk1oXDVAJChsXEhIX1YxOTNFSz0nVmVmamVaSjxDLkYxNClhSj8jSV5sW0xfUFpba1daQ2ZVTlttPkVOJnM5MVppYSMib1NhYjZVSCxiQUAjYmFdYzRzXmVqWitOYDcxJFQpYjkoJFozSyxTOCgraW5BbE9vPzokMSlLTFk/IkdrMFgoNHIpKGpkZklBRFc5O2RwTiE7Myt0YVNUOThITTQhLEJaZmYraXJlYSs4cTg3XCc1VzddKDJLcjlOJCFRWSJkUlkkN1YyNkkvPj5dUz46QSJcOkhiTjdLJi8hNyl0cFovYiJAK1ojYDwrVkhEZS03a21xRjk0Ul10P09tVTdDRldfSS5paltXZGNNaWFAK2k1OSc2TG4iI0RoLklMb3NCSSdIN1QiJTFsPVtFNVRwSktySWdQcE5ALUxLKTAwM2RgR2whSkVFRlRMbDYjQ21EVVFCUGs7KD9iR1RtYUFXWURxZlJ0JjQ6XDFbMydXLTBDOEFNL0dLOyozWm1YOTZIZ2B1Ulo2bU9lPT8yPDBbcGw0Xz0xN08vNFsqImg2T2JNSzIqa3A7Uy0pJTcyZ2FtWW5eWCFxa05aUUdJTD9WTUE5NE4uak9cLTlpUVowVEMvYy88cVQvJ0IpQzttXk8rcCw1VWgqNzA9Q3AhQ1FpZlQxbExmUmNhbW9FIURNQ1FPbSgpJUVeQWZOLkJhaWtLbypZRUMjYklTL0lNZiZSYVYybT4sLUdXXjtZUEkvRmhrck1YKjlYIy0tMWEpIUFOTFYpbzJiQG1wcnFkWGdZMTY6ODUhLDBLTXQ5a19lYyNic01kMSQhTDZOZW5fR2VuXmVKNElqZjBbaT1AayknaDVfJGc0aGhNQHVVPFVtK011NDMiLXM8dTxNJE9LXGJjP3IpY1hHbjtqI2lOVy5iamtJLyFzclVGNGg/JCFVWWlJOWtYKlxnZCk5Y1AqNVdRUzlVLyJdKSE0QiJgKEx+PmVuZHN0cmVhbQplbmRvYmoKMTUgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMTg5OQo+PgpzdHJlYW0KR2F0bTs/I1NJVSdSZkdSXDwjPiRhSENBbWNKSTlYaDE/REhccD4xdG9TJy9VUnU5XDcsYUhVUkljalRORzE0WT1kX3BcZzktaXVYM1RqXl1QaUB0SUc/R1RtPjE8K1w3VGlMUC9TNE5hOkAlWkhCKVNJPV5aKyFMYWw3UChsT1RBZC4qJ2YqL29HZCtrXVEyWllgPmxpJCVHbSZiRUovVGtZbm9wYFhBJ25YNms6OExrViJdbTNfXl1mKU8rbmBzMmhjby8lblJIb1FPdFpLaCU+aiElWVpRY1d1Yls2Yl5UT04lTkNHQyEuWjM/SmpuOTROPzBhNzVHNDtnLmlQYlFrZXAxZlk1O1ZOVFY0U2VYbWpkTlpaRCxWL0dkSDFtTmpIIlQ0Oi8xKio0W140TDhhalNpTGNkc0kqRVZgR08iI1tPOG5oQFJtcTtuVkg0ZG5Na3BlUTB0OzRfQiRUQ1JBbFZ0a3AuTUZ1TG1WUDg5XWdVXWE9MDw5dSNoWCxxQ1ZuQCVvV19DXjgtWEQwc0hLTlZlPFY1XXRHWC8rOmRvKWFDXDByLU0lIkQ7P0xxZTJBcGA/J01kdCVyaS0qOF1yS1VUUmBlcnFkNk0lRz9xZj8sM1RnLy1GOzpFKnM4T1Zia0BnQHVlajhtdS9XLF1yKHI8XU9gZW5yazVJTWsoUnQlWCJmJlZTa0JyNkk5PnJTTTBeUV87YS90X0Q5ays8KVI5UmM6J1ZBSFVVNnI1Z21OMCUsKVY3NGEpKSMjX1xtdFwpVHJfO2UpZFpHYzBBOC5yPnRsIkpMUVhpQDhcZVYwbUpKSikoSy5gWFhtPFIjb2IpLTs2c3BHS0wqVmlAdEtgakQ+Xy5NKVEiam1PVWFBcTtTcS1ua3IqMSJDXVMjVWZcQy43RUNSUjUkPEhPN1twPWBpcSpNJTZEXXIhSyokPFQ0NjdCWUEkMDktLTlacjZTU0c3ZEQqY2RSNlBESi1mVT9UUUY7KVl0UkM6cnBaIik8ayZycz46PUBdYlkwUnM5S00jWHVEIShGRU02WSc6KUdsIypdIjo9PW9wRXRbWyFBJzczSGg3WW9SYT8zNEQvO0krJlF1PkY5KjpLRTxjcz1eJGJcXWIwIVNONiIsIT1mcC5pU2M4W3MiPHBPX2NvcF9NL2xVUjZPdF5uL0YnMD1DPTJQMl5OamYoYTt1a0tCb0VKdHRwWiJqJkRZcjdaJlAjKSlTUm1kRylxKUpVTVBAQy9kNkE7MFdrNSMlLGc9Z11QM2wxdFYmLlkwNmJFYjBHVidUQ1hpLSFRLkBFaU8tOV1idFY5b1h1RnM9JTxUUjlLb0o9IlcuJUkpWlM5LiQ+QjlIVm8tNyksZ3Q3QkFZcztCWj4yNUVyZ2BEVzxkcmFTXiJiJzNTPlwmcWs8TUw1JHVwZyZCZnJlI100Kj1jNSRHWCQpaGI+O0o8Z25IX3FsZidLLVxqOipyKE08WyU/Ty9kM0I5NT06KyZtLCtWMEVJIihgbi4vQ0ZGSjNlTSxpcDpGUTwjLDVCQDhfWlFOVVpwSio/YXVIaEtDcnA4KiZHXDJNXEkoMWdoR2A/UVxDXlc7cnIuMiteVzQkJjRZYGg/IjlUKk9scy1cLzdrWSwiNTJGWGhbUGlVKkxILS5bKmVQJTlaQCVfOHNJI2ZFTzE1IjBgTWE3SWxJLExJbF0/WnBcOF5FXGNAJi9iTGJJU05nPm1mamFWWmphMWk9RTQxVzA2RTMiMDd0MlNmU1VHaWtxT14odUc3aUxWN3RcVClVZThvIzBrL0ZMV0BHRilBSSJlZGMkZjg1PDlSM181bjNQc2VjTjNXPmxiMDNBTF0pK142NTU1Zis6W11gMGYmPCk1RipmWEhZQ2pMNWFgb0UlRTIxa2I4TjAmRjlTRENkYSJjYGBiMUhbQVBEVTZlakMwMnNCOVIlZnNydFEyLSM3M19nRCNRbDF0TjQlbmE1NTxVampWVUQmcV8/a3IpJEEnODViUmUxNlhucSNBLzRCJ1paVj9UKXBLYGZSYU1fYzxbWHJvI2pHRUZaQjRqUG5HSUBzam9TbGVENnIkX05WW2MsVzhSUm4+MzVacElLSnEnUV4nREY8PTBiTixWSiJjLXItYXRXKW1hZ0U/WSZuUW5WOlMtalkvRSg8LmE6KFprKDQ1XTIoQUJEO2BpRUszQWRUVSlbUzE3JTk3VCldKlE0PiIybFpFKkNxXHFiZFVOKHQ0Z0BkaThfNzYwIlkxX18/QXJDXUhtQEZgbEpYOW0sQVhMVlZqUENEXi5UcSNgU2ZJXVlhRDtgbmAkVEtOZ0VvXCZCSSYpPE90KUVNTGEvJiNlSDRFOk0vcUkjLEo6ZDcmNic2YS1KYytBWWNLJ1JoJFZVJ21dUz00PmlAYmAqOltkITRQTixfNUo1QUJ1U1R0Yy84REsraDckYD4nX0giOHBtIU9FY2UnXSFkOWtDJ0JsXkFvJktibkFRPVpvYmVJIz81RlpvSXVSbmE9UCUiJiFRPiZqVH4+ZW5kc3RyZWFtCmVuZG9iagoxNiAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAxMDI2Cj4+CnN0cmVhbQpHYXRtOTlsbmM7JkFAZz5tJy82MVB1UUxwTyYsbiJAJGo5JWxwXEE3Wit1WjE4UFRRK1NzQGEyVihjPF5MaEA/R3AkcG8sSGBJRzFvU0UtRiVmaWU2RTp1Yk9PS2BJY0ExV0FgIz9cLShtYyctQS9tN11VJ21CbW4kXW0yLF8hLisqJk0+RS5Kb3UkWCQxcDY5P11zc1MiI2pbUTpCTTtPZDpWUlAuXjYpMDhqJWFWKEtgaE1FY0BVaVFLUmdYSE0yJSZtRSo2aVIqWHIzWXBeRVEjIzRTRGlSWCZjaVpSN24uNmpFcFA7LywqI2JPUGNPJ2swIW8uc0A7NUQhQS1WJWlfRihzYjRdUilpaixNLW1LbjRna0tVTUM5LV1SNSNqNTVdZG8oXXMtUEJsI2RlLVIwTCMpZl84TCc4YkZidTQvKitwIjBFQShtSkpRWG89cUVKTlFfUHMwJDUrXiRjdXJcZjtkRikvOjJYIWZ1YFV1XV4wdTk5S2JCLWtWaCh0VUQ7aFxKI1FQOWZJW2BKbF5CO0MlJy5JLTU6MWlONUtRJWZRY3JtZ0JiLzJmPnBJakJLP2JSaUZQJykwXzojcVIsYyVuZGZJRFpfNk9LYE5YZXUxbzpkSjtBS0ElSy4yQChBIXBfNkE9OnNMTXJgamZ1UiFZckMtZzhsTVs2REZUTzdXJG9fSktqMEIwNidcOGFPZUIuVVYySCREZm47PyNaQ0RTbmchalxDKFB0I2g0WDxwKGJnJz9UdHJdZ11ybiYvRmVINGpDIkwhNydmY2w3ZXBbNFUoZWZbZyFiJiguN3NLOmNGcGQ3RHIpI3J1Wk03ZGVcQ3NsJzMqTkxxWS9iTVFQNWknRXBpInUuTFU1Qjc9MVshX0sjVjlKKk5DLkQ1Xz9DQ2EwMWxxWUp1XSotVyxGN0NJbjlDZV0/WWUmTydIKy8zZEdvVHIlPFc/T3RrOz4zP2Q5ZWAjPWBoJForNi5hWFhDXy9iL1AycHAvQEg4KWpMUkxZLiZNbjlNK0ldQVMlVWE/XSQlZF9iMytJKG9Eajk+UWpNTDdVbF1xKkxUSWhcMDdKKHEpRC4hSjwlT29tbDNAJmpqRmhgO2JaUSE2dURAJkxkLidkLV9NVFxDSkU5TiNNcklXOFFhWldKJzI+VmghWnJXYURdL21jO2lfJ1U1S2kzZGAtZGVoZGMxTDpEQDkzPyZpPDFEVzY0JiRFZmlfTTA4IWNyTmdHNnRYYjhOM3FCODl0bHI+KS4hcT1EYGkiWnVjJSxXayxySWROMW9mXmRhYFIjMFBpXEhvc1xiVTNnNjVZNzdvIltcTT5eLWInXmQ8PXVRLEI6XlJgLVUuUzhta2hXfj5lbmRzdHJlYW0KZW5kb2JqCjE3IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDg3OQo+PgpzdHJlYW0KR2F0bThiQVEmZyZBNzBWcDZaVlUsMTw/KSsuRyhqSmVnZi8kN0g4QjY7KlFdS0ZgZDRpcC0hRVYhWmZbKzlDMWdKNHFRWlNfOUY5JDA2PnBvVzBtYj1VRCF1I1M3PlMiKFtfQlRfbmotampDTk5MdWkyS20mT1tPQCgkJm1dLEheNUExdWtnRScuNS1RXjw2U0JtZThZTnVyPThrND5xa0tKJl9IUGpxKD5YKEZmVzYkV1JvcV43QlYvQywwLl1DLCVEZUQ4T08mQnM+L0NwQChwRSIoT0NkdFZXSzQ2OF87TV9uZTRrK2NwVkI3cyYqZUg7MVdHWCRwbGxpOE4pL2goNE1hRSFTVi9MLTMsQkIwcyhDa0dINSxTPWItLT9HPV5fQTlYZ2VvNiQhXD5gcCshZF5uWDI9PSMqND9pS2BWczMqIUluXmRdUlpsaGpWJDUrWCFDKylXKUQyX09tZC9sTyRwSCdDOjo9SHRpLk1wNz9JW1ovIXAwJCcmU1JLXy9OMl9zVmUkLi43Y1sjdUA0TDVDSy5eOXJWQEhQdTZqVCpPSWI9YFkrMk1uSmkpKG5JPFExNSJpcmtUJ1toKCpEOjRSMSI9XDVjSHBcYjVoR0o8KjReZ09ZWjgvQyk1LVxWI1w3SHEmKExqRllZUykiNGYucjAmZDFxOydEazpNLiQhbGdbbWIlYE01bEFdZilpNEdxNSdxZmRBKmRMIiYhZ2gmQjpxQGZsYyUsTURIUltOME9cZ0c9LklAOFVWPDJmWmcsZzZBKCNFbzdUWi1xT25aaW9XYT10PTRhLDlkaGs/Ll9YRiFaLEU/KDhYWzNHPDJFbGFXTk9DSzFnWi1bPWklWVNwYi5SIUptcDtDV3VwZmJnVCZiNzJOXFlTaVksLippQEZQSktiSUFxXWYvYDRDRUUmKyxecD0hUkxzKUsyMjhBMDo0K1xXNzUmNFI+bWMtK0hfbyFVXyY4UC8wcDEiKVhkbT4nXzlZYUNydVcrQ2VxWyhuQiw3YUkhMnRLKF0zX1dGNCldaUVHY18nbi0zPS4zL21DLEZYOC1SViknO1pxLC1OcyYmOSFBVUI3byZBS2FDIz9XNGMxZkI6VEwuQkkjVXFOJ0tESTwtbzo6L0ZTOWBMRGtWNz4lJFA2ND0pITRFaVdqb34+ZW5kc3RyZWFtCmVuZG9iagoxOCAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAxNzY2Cj4+CnN0cmVhbQpHYXRtOj8hI2M/JjpPI05SKyFHOFA4YDM6Ijg5dGIkTHVdUDtxaWJFM0krSjxLbnNrJllOOyMxaHNYKlpZUUhgPE8tVWhQLE8qTEUpO1E1XzBfKj83aGlmKHI5YWhoOiRTMzdWJTlTJVImJFo/YnJtOFRlPDs+L2FbU2EoK2tbL24jXS9xdVZuOkpLJD9kX1EyaTQ9ST0wJTtpNzBcJFw5PWVoLFlLaiItIlZMTFYhNl5GZjRDWzJ1Ijd1Mlk/IlspIjxgYUUwcmQiZS9qSXN1JkFfLllZXFktK3EyWVJLO0BvZ1xjKDc1RFxbJkB0JihmNFYtRmhAUkN0PCcrZy5pN0R0S180WyI3XEBmOFBfJENIaj90Lj9hIzUzMnNIQllzSmtJLzRUOXNmJVxDTTRaUU5QLlxDLkBlQF0/RGE+JT4jcnQyTWkmbFUqZEUmbjU1SG42YlEkOklQcylAZTJRYzsxRCVDTDQqXlc3Tl4mc1A3a0gzQydjTlpAMyJzbmNPPFlBIk89byImUmBsVDlpVV04ZjxeMU1TY2ZnVWBHZlZyLG5PbkliT2J1Xi9AMWo2TkNZUnQiYlNwOjZSa1cpW0dQVG5wMiRuQyZZMFU+Pz9iQyo1dVM+R19uWDAoNV5uKy9CUiE7Uy1SZmwlSkRVMT8qRz5LLy8qW091Omkkb0NhZzd1S184Qi45c10hTFQ3QDpwRyRnK1ZCISJNQDopTkFAVT4uLCVsMEklOVBJIzdNI1xwO2RPSStkZ1hsSGMtZDo+MmlMT21AYkEvPWVnTSNOWTNiKlFRcylVRUEmaVpOOzRfNjlCcSQrSTdzUWAzSl1eclFVRS5aaE0iUUdgREBCaTciXiU+U0MzP10uV0kyOlRAbzVBU2Y4ODgobDxNJGFyWzdCM2lIRzVQRVg1Kz5BXUlqZmZRby5ycChPcmgvTSNOTiknMkQ9PSJOYVRWSVUrUiMqTFBpKyc5JSdUZ3FxYDtXN2tiWHNoV0hNa04sNWlxV2NSJSdOVzdgMDRZLzRqZkdXa3UwJCJfQzVPUi5bJ2A/QjFwYnRARGFtSzxpXCVMUFdoUl1RJmh0ZVNNK1AyQ09wYzYrNUdoOklZKSQ5LjU9akw6REAlRUdiL0lDPDpOImNVUGE+XDlPNGg6Z25KOEhddTlKQCZPImQnUF0sJklWSkBnWGxccyMoJW9UUU5YUzNHNlYkY0tab01mWkRCVVAjcCpNTmhZWXBlRmFRRU5LUldbXyEmWC87Ilc3QHBxc0c/YypVMFxsJDwqKF9pNDM+TDFLYy9GZDJRJjhPMnFGKVJYJnM5cE0lcE0xQFxlYTFqWS1gWCxbPC0uaUMxS2QxK0lYbW1WPEU1QGYoOVw7aSJZQyVgS2xDRlhSUGIhPCtkQEg6I146L04pdWZlIkpUOUJoYDJoXDJoRkk4SSEkZkkhWyFzPWYsbz9Za0pqaTkpJD9IOSpDJThuP2pfcEQmImQtV2RLQig7K3NeImc2LmNmams2b1ReXEVXaiJEYE1oOT5JWnMhNTxvN1stbGJYOSImUEMpOVVBLVNGXF1nRCUlIzghbGFjUDZZPTR0bVoqMUgsSytLIykzKzswNlFfImwtQE1wZU1MYGlBdGlxb2xDJTVBbGsnMGVCLzRpVyMiYDxBWGNhN0U5VSg9WkpyQEEwRCpqJ1pqS10hbyFfQXE7bGEocV8kNWVbYjNAU0oxPDBIXUMyVl84TWEnW21dKlwmP1xzPzNhV1BVXSw9SW1NTGdFW2EwP1RZV2tyYzZhISEnXmZSUFopXzc0UDJkSzprPSxMcmkvKHNHKExYNTttZTViZktROk1NakgoSDw8VCpgOzY3NnNic2A2NiRNJSxCYGdccVNURyFZJi5PODVLZ0l0WyY+Ijc8Wi4vZW5FTmtYViZeJCZuUzZmODpPQDUiX3MiZSNbL25UNkg3NnRwN2BcMUlJc2ZrJGhtXT8iQFRqIl9BWm0nLmVBZi1TJGlLTDFIYFRIK0VWIVJrKW9nYitIMk8zNGBnKmoxL1psQl5obVxGWHBrMyMkVTB0P0U5RUpzSXBtN0gkQy9UaCVLdHRXZG9dKHV0QnJJZTBvYFNKcytoO2E0N2JXW1BBcEE6ckZoS01iZSdfOytoUGdIOUpqLURkWDRWKU9gaWU/cUImKyJlZSdTazU8dW48W21tbEheJmpjJiw9NU9BRlllNkdjRT4yZ0cmQ0JtMz9ANVQ3YkZfYT8mNElWaTo2YzxTPyxWYz9fQioyKWQ2Rmw/VEE0YlwvYi1tQipLc0A3aTxJSyhcXzRSNiVySiZHS2BxZGY1QkI/NDpIUUFKUkN0S15xIV40SkRTVmh+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDE5CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTAyIDAwMDAwIG4gCjAwMDAwMDAyMDkgMDAwMDAgbiAKMDAwMDAwMDMyMSAwMDAwMCBuIAowMDAwMDAwNTI2IDAwMDAwIG4gCjAwMDAwMDA3MzEgMDAwMDAgbiAKMDAwMDAwMDkzNiAwMDAwMCBuIAowMDAwMDAxMTQxIDAwMDAwIG4gCjAwMDAwMDEzNDYgMDAwMDAgbiAKMDAwMDAwMTU1MSAwMDAwMCBuIAowMDAwMDAxNjIxIDAwMDAwIG4gCjAwMDAwMDE5MzAgMDAwMDAgbiAKMDAwMDAwMjAyMCAwMDAwMCBuIAowMDAwMDA0NDE4IDAwMDAwIG4gCjAwMDAwMDU2NDYgMDAwMDAgbiAKMDAwMDAwNzYzNyAwMDAwMCBuIAowMDAwMDA4NzU1IDAwMDAwIG4gCjAwMDAwMDk3MjUgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8MDY4NDczMTBkNjJkY2RiNjk5YWJjY2Y3Nzk4YzViYTE+PDA2ODQ3MzEwZDYyZGNkYjY5OWFiY2NmNzc5OGM1YmExPl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyAxMSAwIFIKL1Jvb3QgMTAgMCBSCi9TaXplIDE5Cj4+CnN0YXJ0eHJlZgoxMTU4MwolJUVPRgo="
const documentId='e128f435a6ecbfb1f1fd7e4306e1aa080334d747e54ae6813d4517076d086327',licenseVersion='2.0',licenseKey='pipe-curator-license'
function acceptance(){
 try{
 const r=JSON.parse(localStorage.getItem(licenseKey))
 return r?.version===licenseVersion&&r.documents===documentId&&r.action==='I agree and continue'&&/^[0-9a-f]{32}$/.test(r.id)&&typeof r.time==='string'&&Number.isFinite(Date.parse(r.time))?r:null
 }catch{return null}
}
function licenseScreen(review=false){
 const receipt=acceptance()
 window.scrollTo(0,0)
 if(!review){$('nav').style.display='none';$('stats').style.display='none'}
 m.innerHTML='<h2>License agreement</h2><p>Version '+licenseVersion+' · © 2019–2026 Salim El Khoury</p>'+
 (review?'<button id="returnSettings">‹ Settings</button><p>Accepted here on '+(receipt?esc(new Date(receipt.time).toLocaleString()):'an earlier visit')+'</p>':'<p>Review the license, privacy policy, copyright, brand rules and third-party notices before opening your collection. Acceptance is saved on this device.</p>')+
 '<a class="wide btn" style="display:block;text-align:center" download="Pipe-Curator-License.pdf" id="licenseCopy">Save license and notices PDF</a>'+
 terms.map(([title,body],i)=>'<section class="paper" style="overflow-wrap:anywhere"><h3 style="margin-top:0">'+(i+1)+'. '+esc(title)+'</h3>'+esc(body)+'</section>').join('')
 $('licenseCopy').href='data:application/pdf;base64,'+licensePDF
 if(review&&receipt){
 const copy=document.createElement('a')
 copy.className='wide btn';copy.style.display='block';copy.style.textAlign='center'
 copy.download='Pipe-Curator-Receipt-2.0.json'
 copy.textContent='Save acceptance receipt'
 const {app,version,documents,action,id,time}=receipt
 copy.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({app,version,documents,action,id,time},null,2))
 $('licenseCopy').after(copy)
 }
 if(review){$('returnSettings').onclick=settings;add('<button class="wide">‹ Settings</button>',settings);return}
 m.insertAdjacentHTML('beforeend','<label style="display:flex;align-items:center;gap:12px"><input type="checkbox" autocomplete="off" id="agreement" style="flex:none;width:23px;min-height:23px;height:23px;margin:0;accent-color:var(--enamel)">I have reviewed the notices and agree to the brand rules and Pipe Curator license, version '+licenseVersion+'.</label><button class="wide primary" id="agree" disabled>I agree and continue</button><button class="wide" id="decline">I decline</button><p role="status" id="decision"></p>')
 const check=$('agreement'),ok=$('agree'),message=$('decision')
 check.checked=false
 check.onchange=()=>{ok.disabled=!check.checked;message.textContent=''}
 $('decline').onclick=()=>{check.checked=false;ok.disabled=true;message.textContent='You declined. Your collection remains closed and unchanged. You can close the app or reconsider here.'}
 ok.onclick=()=>{
 if(!check.checked||ok.disabled)return
 ok.disabled=true
 try{const old=localStorage.getItem(licenseKey)
 if(old)localStorage.setItem(licenseKey+'-previous',old)
 const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
 localStorage.setItem(licenseKey,JSON.stringify({app:'Pipe Curator II',version:licenseVersion,documents:documentId,action:'I agree and continue',id,time:new Date().toISOString()}))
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
