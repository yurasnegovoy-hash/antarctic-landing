
(function(){
  // Сюда вставить трекинговую ссылку AppMetrica, когда её создадим
  var TRACK = '';
  var IOS = 'https://apps.apple.com/app/id6755539152', AND = 'https://play.google.com/store/apps/details?id=com.antarcticwallet.wallet';
  var ua = navigator.userAgent || '';
  function link(){
    if (TRACK) return TRACK;
    if (/android/i.test(ua)) return AND;
    if (/iPhone|iPad|iPod|Macintosh/i.test(ua) && 'ontouchend' in document) return IOS;
    if (/iPhone|iPad|iPod/i.test(ua)) return IOS;
    return null;
  }
  if (/[?&]dl=1/.test(location.search) && link()) { location.href = link(); }
  document.querySelectorAll('[data-store]').forEach(function(a){ a.addEventListener('click', function(){ if (window.ym) try{ ym(window.YM_ID,'reachGoal','download_click'); }catch(_){} if (TRACK) a.href = TRACK; }); });
  document.querySelectorAll('[data-dl]').forEach(function(a){
    a.addEventListener('click', function(e){
      var u = link();
      if (window.ym) try{ ym(window.YM_ID, 'reachGoal', 'download_click'); }catch(_){}
      if (u){ a.href = u; return; }
      e.preventDefault();
      var q = document.getElementById('final');
      if (q) q.scrollIntoView({behavior:'smooth'});
    });
  });
  var inp = document.getElementById('svc');
  if (inp){
    var ok = ['chatgpt','openai','claude','anthropic','cursor','midjourney','perplexity','gemini','grok','steam','playstation','xbox','nintendo','epic','apple','app store','icloud','google','google play','youtube','spotify','netflix','disney','hbo','twitch','discord','patreon','onlyfans','canva','figma','notion','adobe','github','copilot','aws','digitalocean','booking','airbnb','agoda','trip.com','aliexpress','amazon','ebay','tinder','duolingo','linkedin','zoom','dropbox','microsoft','office','telegram','x premium','suno','runway','eleven','heygen','kling','capcut'];
    var r = document.getElementById('svcres');
    inp.addEventListener('input', function(){
      var v = inp.value.trim().toLowerCase();
      if (v.length < 2){ r.textContent=''; r.className='res'; return; }
      var hit = ok.some(function(s){ return s.indexOf(v)===0 || v.indexOf(s)===0; });
      if (hit){ r.textContent = '✓ ' + inp.value.trim() + ' оплачивается картой Antarctic'; r.className='res ok'; }
      else { r.textContent = 'Напишите в поддержку в приложении, проверим ' + inp.value.trim() + ' за пару минут'; r.className='res no'; }
    });
  }
})();

(function(){var v=document.getElementById('vs');if(!v)return;
var set=function(on){v.classList.toggle('on',!!on)};
v.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.v==='1');v.dataset.manual=1})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();setTimeout(function(){if(!v.dataset.manual)set(1)},1300)}},{threshold:.45});io.observe(v)}else set(1);})();

(function(){document.querySelectorAll('video[data-once]').forEach(function(v){var box=v.parentNode;var done=function(){box.classList.add('done')};v.addEventListener('ended',done);var end=function(){v.poster=v.poster.replace('card-ice-start','card-ice-end');done()};var go=function(){var p=v.play();if(p&&p.catch)p.catch(end)};if(!box.offsetParent)return;if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();go()}},{threshold:.4});io.observe(v)}else go();setTimeout(function(){if(v.paused&&!box.classList.contains('done'))end()},12000)})})();

(function(){document.querySelectorAll('.pipe').forEach(function(p){if(!('IntersectionObserver' in window))return;p.classList.add('anim');var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){p.classList.add('go');io.disconnect()}},{threshold:.25});io.observe(p)})})();
