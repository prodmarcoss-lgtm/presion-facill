const KEY='presion_facil';
const data=JSON.parse(localStorage.getItem(KEY)||'[]');
const tbody=document.querySelector('#t tbody');
function render(){
 tbody.innerHTML='';
 data.slice().reverse().forEach(r=>{
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${r.fecha}</td><td>${r.alta}</td><td>${r.baja}</td><td>${r.pulso}</td><td>${r.obs}</td>`;
  tbody.appendChild(tr);
 });
 localStorage.setItem(KEY,JSON.stringify(data));
}
document.getElementById('f').onsubmit=e=>{
 e.preventDefault();
 data.push({
  fecha:new Date().toLocaleString(),
  alta:alta.value,baja:baja.value,pulso:pulso.value,obs:obs.value
 });
 e.target.reset();
 render();
};
document.getElementById('pdf').onclick=()=>alert('Aquí luego integraremos exportación PDF.');
render();
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js');}
