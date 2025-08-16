
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.card,.panel,.menu .menu-btn,.hud,.playcard').forEach((el,i)=>{
    el.classList.add('ui-fade'); el.style.animationDelay=(i*40)+'ms';
  });
});
