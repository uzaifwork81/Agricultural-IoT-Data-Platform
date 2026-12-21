'use strict';
const $=id=>document.getElementById(id);
const demoId='KIO-7KQ3MP', demoCode='123456';
const stage={welcome:1,identify:1,verify:1,consent:2,register:2,tests:3,devices:4,symptoms:5,medicines:5,measurements:6,results:7,report:7};
let state, devices;
const initialDevices=()=>[
 {name:'Height device',test:'height',status:'Connected'},
 {name:'Weighing scale',test:'weight',status:'Connected'},
 {name:'Thermometer',test:'temperature',status:'Connecting...'},
 {name:'Pulse oximeter',test:'spo2',status:'Connected'},
 {name:'BP monitor',test:'bp',status:'Disconnected'}
];
const boxes=[...document.querySelectorAll('[name=test]')];
function reset(){
 state={id:'',isNew:false,verified:false,consent:false,tests:[],devicesReady:false,symptoms:null,medicines:null,readings:null};
 devices=initialDevices();
 document.querySelectorAll('form:not([method=dialog])').forEach(f=>f.reset());
 document.querySelectorAll('.error').forEach(e=>e.textContent='');
 updateCount();
 $('medicineDetails').hidden=true; $('medicineNames').required=false;
}
function show(id){
 if(!stage[id])return;
 document.querySelectorAll('.page').forEach(e=>e.hidden=e.id!==id);
 document.querySelectorAll('[data-stage]').forEach(e=>{
  const active=Number(e.dataset.stage)===stage[id];
  e.classList.toggle('active',active);
  if(active)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current');
 });
 if(id==='verify'){$('verifiedId').value=state.id;$('otp').value='';$('otpError').textContent='';}
 if(id==='devices')renderDevices();
 if(id==='measurements')renderMeasurements();
 if(id==='results')renderResults();
 if(id==='report')renderReport();
 document.title=$(id).querySelector('h1').textContent+' | NexVitals';
 window.scrollTo(0,0);
}
function modal(title,body){$('dialogTitle').textContent=title;$('dialogText').textContent=body;$('dialog').showModal();}
function goStage(n){
 if(n===1)show('identify');
 else if(n===2&&(state.verified||state.isNew))show('consent');
 else if(n===3&&state.verified&&state.consent)show('tests');
 else if(n===4&&state.verified&&state.consent&&state.tests.length)show('devices');
 else if(n===5&&state.devicesReady)show('symptoms');
 else if(n===6&&state.devicesReady&&state.symptoms!==null&&state.medicines!==null)show('measurements');
 else if(n===7&&state.readings!==null)show('results');
 else modal('Complete the previous step','Please complete the required steps before continuing.');
}
document.querySelectorAll('[data-stage]').forEach(e=>e.addEventListener('click',()=>goStage(Number(e.dataset.stage))));
$('home').onclick=()=>{reset();show('welcome');};
$('help').onclick=()=>modal('NexVitals Help','This is a frontend demonstration. Use fictional patient information only.\n\nDemo Patient ID: KIO-7KQ3MP\nVerification code: 123456\n\nRegister to try the new-patient workflow.');
$('start').onclick=()=>show('identify');
$('newPatient').onclick=()=>{reset();state.isNew=true;show('consent');};
$('identifyForm').onsubmit=e=>{
 e.preventDefault();
 const id=$('patientId').value.trim().toUpperCase();
 if(id!==demoId){$('identifyError').textContent='Patient not found. Use demo ID KIO-7KQ3MP or register.';return;}
 reset();state.id=id;show('verify');
};
$('verifyBack').onclick=()=>show(state.isNew?'register':'identify');
$('verifyForm').onsubmit=e=>{
 e.preventDefault();
 if($('otp').value.trim()!==demoCode){$('otpError').textContent='Enter the correct six-digit demonstration code.';return;}
 state.verified=true;show(state.consent?'tests':'consent');
};
$('decline').onclick=()=>{reset();show('welcome');modal('Checkup stopped','Consent was declined. The demonstration session has been cleared.');};
$('agree').onclick=()=>{state.consent=true;show(state.verified?'tests':state.isNew?'register':'identify');};
$('registerBack').onclick=()=>show('consent');
function age(){
 $('age').value='';
 const m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec($('dob').value.trim());
 if(!m)return null;
 const d=Number(m[1]),mo=Number(m[2]),y=Number(m[3]);
 const birth=new Date(y,mo-1,d),now=new Date();
 if(y<1900||birth.getFullYear()!==y||birth.getMonth()!==mo-1||birth.getDate()!==d||birth>now)return null;
 let a=now.getFullYear()-y;
 if(now.getMonth()<mo-1||(now.getMonth()===mo-1&&now.getDate()<d))a--;
 $('age').value=a;return a;
}
$('dob').oninput=age;
$('registerForm').onsubmit=e=>{
 e.preventDefault();
 if(age()===null){$('registerError').textContent='Enter a valid date of birth in DD/MM/YYYY format.';return;}
 if(!$('firstName').value.trim()||!$('lastName').value.trim()){$('registerError').textContent='Enter a first and last name.';return;}
 if(!state.consent){show('consent');return;}
 $('registerError').textContent='';state.id='KIO-DEMO01';state.verified=false;show('verify');
};
function updateCount(){
 const count=boxes.filter(b=>b.checked).length;
 $('selectAll').checked=count===boxes.length;
 $('selectAll').indeterminate=count>0&&count<boxes.length;
 $('testCount').textContent=count+' of 5 selected • Unchecked tests are not performed • Select at least one to continue.';
 if(count)$('testError').textContent='';
}
$('selectAll').onchange=()=>{boxes.forEach(b=>b.checked=$('selectAll').checked);updateCount();};
boxes.forEach(b=>b.onchange=updateCount);
$('testsBack').onclick=()=>show('consent');
$('testForm').onsubmit=e=>{
 e.preventDefault();
 const selected=boxes.filter(b=>b.checked).map(b=>b.value);
 if(selected.join()!==state.tests.join()){state.devicesReady=false;state.readings=null;}
 state.tests=selected;
 if(!state.tests.length){$('testError').textContent='Select at least one health test.';return;}
 show('devices');
};
function renderDevices(){
 $('deviceList').replaceChildren();
 devices.forEach(d=>{
  const row=document.createElement('div'),name=document.createElement('span'),status=document.createElement('span');
  row.className='device-row';name.textContent=d.name;
  status.className='status '+(d.status==='Connecting...'?'connecting':d.status.toLowerCase());status.textContent=d.status;row.append(name,status);$('deviceList').append(row);
 });
 const count=s=>devices.filter(d=>d.status===s).length;
 $('deviceSummary').textContent='Connected: '+count('Connected')+' of 5 | Connecting: '+count('Connecting...')+' | Disconnected: '+count('Disconnected');
}
$('refresh').onclick=()=>{devices.forEach(d=>d.status='Connected');renderDevices();};
$('finish').onclick=()=>{
 if(devices.some(d=>state.tests.includes(d.test)&&d.status!=='Connected'))modal('Devices not ready','Refresh the simulated connection status before continuing.');
 else {state.devicesReady=true;show('symptoms');}
};

const symptomBoxes=[...document.querySelectorAll('[name=symptom]')];
$('noSymptoms').onchange=()=>{if($('noSymptoms').checked)symptomBoxes.forEach(b=>b.checked=false);};
symptomBoxes.forEach(b=>b.onchange=()=>{if(b.checked)$('noSymptoms').checked=false;});
$('symptomsBack').onclick=()=>show('devices');
$('symptomForm').onsubmit=e=>{
 e.preventDefault();
 const selected=symptomBoxes.filter(b=>b.checked).map(b=>b.value);
 if(!selected.length&&!$('noSymptoms').checked){$('symptomError').textContent='Select a symptom or No symptoms.';return;}
 $('symptomError').textContent='';
 state.symptoms={selected:selected.length?selected:['None'],notes:$('symptomNotes').value.trim()};
 show('medicines');
};
const medicineChoices=[...document.querySelectorAll('[name=medicine]')];
medicineChoices.forEach(b=>b.onchange=()=>{
 const yes=b.value==='Yes'&&b.checked;
 $('medicineDetails').hidden=!yes;
 $('medicineNames').required=yes;
 if(!yes)$('medicineNames').value='';
});
$('medicinesBack').onclick=()=>show('symptoms');
$('medicineForm').onsubmit=e=>{
 e.preventDefault();
 const choice=medicineChoices.find(b=>b.checked);
 if(!choice)return;
 state.medicines={choice:choice.value,names:choice.value==='Yes'?$('medicineNames').value.trim():''};
 show('measurements');
};
const sampleReadings={
 height:['Height','170 cm'],weight:['Weight','65 kg'],temperature:['Body temperature','36.7 °C'],
 spo2:['SpO₂ / Pulse rate','98% / 76 bpm'],bp:['Blood pressure','118/76 mmHg']
};
function row(parent,label,value){
 const r=document.createElement('div'),l=document.createElement('span'),v=document.createElement('strong');
 r.className='device-row';l.textContent=label;v.textContent=value;r.append(l,v);parent.append(r);
}
function renderMeasurements(){
 const list=$('measureList');list.replaceChildren();
 state.tests.forEach(t=>row(list,sampleReadings[t][0],state.readings?sampleReadings[t][1]:'Pending'));
 $('viewResults').disabled=!state.readings;
}
$('measureBack').onclick=()=>show('medicines');
$('capture').onclick=()=>{
 state.readings=state.tests.map(t=>sampleReadings[t]);
 if(state.tests.includes('height')&&state.tests.includes('weight'))state.readings.push(['BMI',(65/(1.7**2)).toFixed(1)+' kg/m²']);
 renderMeasurements();
};
$('viewResults').onclick=()=>{if(state.readings)show('results');};
function renderResults(){
 const list=$('resultList');list.replaceChildren();
 (state.readings||[]).forEach(([k,v])=>row(list,k,v));
 if(state.symptoms)row(list,'Symptoms',state.symptoms.selected.join(', '));
 if(state.medicines)row(list,'Taking medicines',state.medicines.choice);
}
$('resultsBack').onclick=()=>show('measurements');
$('generateReport').onclick=()=>show('report');
function reportRows(){
 return [['Patient ID',state.id],['Date',new Date().toLocaleDateString()],...(state.readings||[]),
 ['Symptoms',state.symptoms?.selected.join(', ')||'Not recorded'],['Additional details',state.symptoms?.notes||'None'],
 ['Taking medicines',state.medicines?.choice||'Not recorded'],['Medicine names',state.medicines?.names||'None']];
}
function renderReport(){
 const list=$('reportDetails');list.replaceChildren();reportRows().forEach(([k,v])=>row(list,k,v));
}
$('reportBack').onclick=()=>show('results');
$('downloadReport').onclick=()=>{
 const contents='NexVitals – Demonstration health screening report\nSample data only; not for clinical use.\n\n'+reportRows().map(([k,v])=>k+': '+v).join('\n');
 const url=URL.createObjectURL(new Blob([contents],{type:'text/plain'}));
 const a=document.createElement('a');a.href=url;a.download='NexVitals-Demo-Report.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
$('printReport').onclick=()=>window.print();
$('restart').onclick=()=>{reset();$('medicineDetails').hidden=true;$('medicineNames').required=false;show('welcome');};
reset();show('welcome');
