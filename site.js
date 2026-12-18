document.documentElement.classList.add('js');
const $ = selector => document.querySelector(selector);
const menu = $('#menu'), nav = $('nav');
function toggle(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggle(false); });
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); }
});
const form = $('form'), send = $('form button'), statusText = $('[role=status]');
const local = location.protocol === 'file:';
if(local) send.textContent='Ouvrir ma messagerie';
form.onsubmit = async e => {
  e.preventDefault();
  const data = new FormData(form);
  if(!data.get('nom').trim() || !data.get('message').trim()){
    statusText.textContent='Précisez votre nom et votre message.'; return;
  }
  if(local){
    statusText.textContent='Finalisez l’envoi dans votre messagerie.';
    location.href='mailto:stevenchauvets@gmail.com?subject=Globe%20Trotter&body='+encodeURIComponent(['message','nom','mail'].map(k=>data.get(k)).join('\n\n'));
    return;
  }
  send.disabled=true;
  statusText.textContent='Envoi en cours…';
  try {
    const response=await fetch(form.action,{method:'POST',body:data});
    if(!response.ok || (await response.text()).trim()!=='Message accepté pour envoi.') throw Error();
    statusText.textContent='Message accepté pour envoi.';
    form.reset();
  } catch {
    statusText.textContent='Envoi non confirmé. Contactez-nous à stevenchauvets@gmail.com.';
  } finally { send.disabled=false; }
};

const destinations = [
  [6,'Islande','Côte sud','Dans la brume de Skógafoss',
   'Le grondement de la cascade arrive avant la première goutte. Au pied de la falaise, le vent déplace un rideau de brume sur les galets noirs.',
   'Pour donner une idée de la hauteur de la chute, cadrez large. Attendez qu’une silhouette apparaisse dans le bas de l’image, puis laissez de la place au ciel.',
   'Un chiffon sec pour essuyer les embruns sur l’objectif.'],
  [0,'Maroc','Sahara','Sur la trace des caravanes',
   'Au bord des dunes, les traces sont une écriture éphémère. Le vent efface les pas les plus légers et creuse des vagues minuscules dans le sable.',
   'En fin de journée, cherchez la ligne où une dune éclairée rencontre son versant sombre. Suivez cette courbe du regard pour placer la caravane dans le cadre.',
   'Une pochette fermée pour protéger l’appareil du sable.'],
  [2,'Madère','Portugal','Au-dessus des nuages',
   'Sur les crêtes de Madère, le relief se révèle par fragments. Une trouée dans les nuages éclaire un sommet, puis la brume reprend sa place.',
   'Depuis un point de vue aménagé, choisissez un élément fixe au premier plan. Photographiez le même cadre à quelques minutes d’intervalle pour raconter le passage des nuages.',
   'Une veste légère contre le vent et un carnet pour dessiner les reliefs.'],
  [3,'Norvège','Ports du Nord','Les cabanes rouges du fjord',
   'Entre les montagnes grises et l’eau sombre, les maisons rouges attirent le regard. Le long du quai, leurs reflets se défont à chaque passage de bateau.',
   'Commencez par une vue du port, puis resserrez le cadre sur les détails du bois peint, les cordages et les pilotis. Trois images suffisent pour passer du paysage à la vie du quai.',
   'Une paire de gants fins pour garder les mains libres.']
];
let current=0;
function show(i){
  current=(i+destinations.length)%destinations.length;
  const [id,name,region,title]=destinations[current];
  $('#cover').src='img/'+id+'.webp';
  $('#tag').textContent='Carnet de voyage   /   '+region;
  $('h1').textContent=name;
  $('#lead').textContent=title;
  $('#count').textContent='0'+(current+1)+'   ━━━   04';
}
const modal=$('dialog');
function read(i){
  const [id,name,region,title,story,tip,item]=destinations[i];
  $('dialog img').src='img/'+id+'.webp';
  $('article').innerHTML=`<small>${name} / ${region}</small><h2 id="titre">${title}</h2><p>${story}</p><h3>Le conseil photo</h3><p>${tip}</p><h3>À glisser dans le sac</h3><p>${item}</p>`;
  modal.showModal();
  modal.scrollTop=0;
}
$('.close').onclick=()=>modal.close();
$('#read').onclick=()=>read(current);
document.querySelectorAll('.bar button').forEach((btn,i)=>btn.onclick=()=>show(current+(i?1:-1)));
destinations.forEach(([id,name,region,title],i)=>{
  const card=document.createElement('button');
  card.innerHTML=`<img src="img/${id}.webp" alt="" loading="lazy"><small>0${i+1} / ${region}</small><b>${name} →</b>${title}`;
  card.onclick=()=>read(i);
  $('.grid').append(card);
});
show(0);
const checks=[...document.querySelectorAll('[type=checkbox]')];
function score(){
  $('#score').textContent=checks.filter(c=>c.checked).length+' / '+checks.length+' préparatifs terminés';
}
checks.forEach((c,i)=>{
  try{c.checked=localStorage.getItem('globe-'+i)==='1'}catch{}
  c.onchange=()=>{try{localStorage.setItem('globe-'+i,c.checked?'1':'0')}catch{} score()};
});
score();
