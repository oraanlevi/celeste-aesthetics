// Page fade-in on load
document.body.classList.add('page-in');

// Hide nav on scroll down, reveal on intentional scroll up
(function(){
  let lastY=window.scrollY;
  let accumulated=0;
  const nav=document.getElementById('nav');
  window.addEventListener('scroll',()=>{
    if(!nav)return;
    const y=window.scrollY;
    const delta=y-lastY;
    if(delta>0&&y>80){
      accumulated=0;
      nav.classList.add('nav-hidden');
    } else if(delta<0){
      accumulated+=Math.abs(delta);
      if(accumulated>40){
        nav.classList.remove('nav-hidden');
      }
    }
    lastY=y;
  },{passive:true});
})();

function toggleMenu(){
  document.getElementById('mobileMenu').classList.toggle('open');
}


const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')});
},{threshold:0.1});
document.querySelectorAll('.fade-up').forEach(el=>obs.observe(el));

function toggleFaq(btn){
  const item=btn.closest('.faq-item');
  const open=item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
  if(!open)item.classList.add('open');
}

document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
  });
});

const testimonials=[
  {body:"The results feel like the best version of me — not someone else.",name:"Alexandra Chen",treatment:"Botox & Lip Filler"},
  {body:"Gentle, thorough, and genuinely beautiful results. I couldn't be happier.",name:"Maya Rodriguez",treatment:"Dermal Fillers"},
  {body:"My skin is smoother than it's been in a decade. Truly in a class of their own.",name:"Jordan Park",treatment:"Microneedling Series"}
];
let testiIndex=0;
const testiBody=document.getElementById('testiBody');
const testiName=document.getElementById('testiName');
const testiTreatment=document.getElementById('testiTreatment');
const testiCurrent=document.getElementById('testiCurrent');
function setTesti(i){
  const els=[testiBody,testiName,testiTreatment];
  els.forEach(el=>{if(el)el.classList.add('testi-fade')});
  setTimeout(()=>{
    if(!testiBody)return;
    testiBody.textContent=testimonials[i].body;
    testiName.textContent=testimonials[i].name;
    testiTreatment.textContent=testimonials[i].treatment;
    testiCurrent.textContent=String(i+1).padStart(2,'0');
    els.forEach(el=>el.classList.remove('testi-fade'));
  },350);
}
const prevBtn=document.getElementById('testiPrev');
const nextBtn=document.getElementById('testiNext');
if(prevBtn){
  prevBtn.addEventListener('click',()=>{testiIndex=(testiIndex-1+testimonials.length)%testimonials.length;setTesti(testiIndex);});
  nextBtn.addEventListener('click',()=>{testiIndex=(testiIndex+1)%testimonials.length;setTesti(testiIndex);});
}

const bookingForm=document.getElementById('bookingForm');
if(bookingForm){
  bookingForm.addEventListener('submit',e=>{
    e.preventDefault();
    const btn=bookingForm.querySelector('.form-submit');
    btn.textContent='Request Received ✓';
    btn.style.background='#C8A97A';
    setTimeout(()=>{
      btn.textContent='Request My Consultation';
      btn.style.background='';
      bookingForm.reset();
    },3500);
  });
}
