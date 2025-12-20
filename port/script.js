// Basic interactivity: nav toggle, smooth scroll, contact form demo
document.addEventListener('DOMContentLoaded',function(){
  const nav = document.getElementById('siteNav');
  const toggle = document.getElementById('navToggle');
  toggle.addEventListener('click',()=>{
    const isHidden = getComputedStyle(nav).display === 'none' || nav.style.display === 'none';
    nav.style.display = isHidden ? 'flex' : 'none';
  });

  // set year
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  // smooth link behavior for on-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        const el = document.querySelector(href);
        if(el){
          e.preventDefault();
          el.scrollIntoView({behavior:'smooth',block:'start'});
          if(getComputedStyle(nav).display==='flex' && window.innerWidth<=640){
            nav.style.display='none';
          }
        }
      }
    });
  });

  // demo contact form: prevent actual submission and show friendly message
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      alert('Thanks! This demo form is disabled. Email jane@example.com to reach me.');
      form.reset();
    });
  }
});