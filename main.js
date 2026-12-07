// Monta o link do WhatsApp sem deixar o número escrito na página
(function(){
  var n=['55','27','99283','2260'].join('');
  var msg=encodeURIComponent('Olá! Vi o cartaz na UFES e quero saber sobre o site acadêmico.');
  var url='https://wa.me/'+n+'?text='+msg;
  ['whats-top','whats-bottom'].forEach(function(id){var a=document.getElementById(id);if(a)a.href=url;});
})();
