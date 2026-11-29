function showPage(id,btn){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav button').forEach(b=>b.classList.remove('on'));
  if(btn) btn.classList.add('on');
  window.scrollTo(0,0);
}
function toggleDark(){
  document.body.classList.toggle('dark');
  localStorage.setItem('dark',document.body.classList.contains('dark'));
  alert('Dark Mode Changed!');
}
if(localStorage.getItem('dark')==='true') document.body.classList.add('dark');
function setBisaya(){document.getElementById('langText').textContent='Pinili: Bisaya - Maayong buntag bai!';alert('Bisaya na!');}
function setEnglish(){document.getElementById('langText').textContent='Language: English';alert('English!');}
function addFriend(btn){btn.textContent='✓ Friends';btn.style.background='#42b72a';alert('Friend Accepted!');}
function addPost(){
  let t=document.getElementById('postText').value;
  if(!t) return alert('Butangi sa og chika!');
  document.getElementById('feed').innerHTML='<div class="card"><b>Ikaw</b><p>'+t+'</p></div>'+document.getElementById('feed').innerHTML;
  document.getElementById('postText').value='';
  alert('Na-post na!');
}
function openModal(){document.getElementById('modal').classList.add('open');}
function closeModal(){document.getElementById('modal').classList.remove('open');}
function uploadReel(){
  if(!document.getElementById('consent').checked) return alert('Pislita sa Face Consent!');
  if(!document.getElementById('original').checked) return alert('Original Audio lang!');
  alert('Na-upload na! Safe sa copyright!');
  closeModal();
}
