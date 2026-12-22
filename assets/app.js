document.querySelectorAll('[data-uz]').forEach(el=>el.textContent=t(el.dataset.uz,el.textContent));
document.title='Sardor Hoji — '+t('IT mutaxassisi','IT Specialist');
preferences(document.querySelector('.langs'));
const sections=[...document.querySelectorAll('.block')];
const observer=new IntersectionObserver(items=>{
 for(const entry of items)if(entry.isIntersecting){
  entry.target.classList.add('arrive');observer.unobserve(entry.target);
 }
},{threshold:.08});
sections.forEach(el=>observer.observe(el));
const progress=document.querySelector('.progress');
function track(){
 const extent=document.documentElement.scrollHeight-innerHeight;
 progress.style.transform='scaleX('+(extent?scrollY/extent:0)+')';
}
window.addEventListener('scroll',track,{passive:true});
track();
