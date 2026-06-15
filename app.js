(() => {
  const card = document.getElementById('card');
  const front = document.getElementById('card-front');
  const back = document.getElementById('card-back');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const randomBtn = document.getElementById('random');

  let words = JSON.parse(localStorage.getItem('vocabWords') || 'null');
  if(!Array.isArray(words) || words.length===0){
    words = [
      {english:'example',translation:'例子',pos:'noun',example:'This is an example sentence.',origin:'from Latin exemplar'},
      {english:'adapt',translation:'適應',pos:'verb',example:'He adapted to the new environment.',origin:'from Latin adaptare'}
    ];
    localStorage.setItem('vocabWords',JSON.stringify(words));
  }

  let idx = 0;

  function render(){
    const w = words[idx];
    front.textContent = w.english || '';
    back.innerHTML = `
      <strong>${w.translation||''}</strong>
      <div class="word-meta">${w.pos? ('詞性：'+w.pos):''}</div>
      <div style="margin-top:8px">例句：${w.example||''}</div>
      <div style="margin-top:8px;color:#444;opacity:.85">字根/來源：${w.origin||''}</div>
    `;
  }

  function prev(){ idx = (idx-1+words.length)%words.length; render(); }
  function next(){ idx = (idx+1)%words.length; render(); }
  function random(){ idx = Math.floor(Math.random()*words.length); render(); }

  card.addEventListener('click', ()=>{ card.classList.toggle('flipped'); });
  prevBtn.addEventListener('click', ()=>{ card.classList.remove('flipped'); prev(); });
  nextBtn.addEventListener('click', ()=>{ card.classList.remove('flipped'); next(); });
  randomBtn.addEventListener('click', ()=>{ card.classList.remove('flipped'); random(); });

  document.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowLeft') prevBtn.click();
    if(e.key === 'ArrowRight') nextBtn.click();
    if(e.key === ' ') { e.preventDefault(); card.click(); }
  });

  // re-load when storage changes (from manage page)
  window.addEventListener('storage', ()=>{ words = JSON.parse(localStorage.getItem('vocabWords')||'[]') || []; if(idx>=words.length) idx = 0; render(); });

  render();
})();
