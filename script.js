// script.js - menu burger, ano atual e feedback de envio
(function(){
  // ano atual para todas as páginas
  var y = new Date().getFullYear();
  var e1 = document.getElementById('year-portfolio');
  var e2 = document.getElementById('year-contact');
  var e3 = document.getElementById('year');
  if(e1) e1.textContent = y;
  if(e2) e2.textContent = y;
  if(e3) e3.textContent = y;

  // burger menu simples
  var burger = document.getElementById('burger');
  if(burger){
    burger.addEventListener('click', function(){
      var nav = document.querySelector('.nav');
      if(!nav) return;
      if(getComputedStyle(nav).display === 'none' || nav.style.display === ''){
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.gap = '12px';
      } else {
        nav.style.display = 'none';
      }
    });
  }

  // feedback no submit do form
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      // deixa o Formspree processar, apenas mostra feedback
      setTimeout(function(){
        alert('Obrigado! A tua mensagem foi enviada. Vou responder em breve.');
      }, 200);
    });
  }
})();
