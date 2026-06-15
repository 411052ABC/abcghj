(function(){
  const form = document.getElementById('word-form');
  const englishEl = document.getElementById('english');
  const translationEl = document.getElementById('translation');
  const posEl = document.getElementById('pos');
  const exampleEl = document.getElementById('example');
  const originEl = document.getElementById('origin');
  const autoBtn = document.getElementById('auto-fill');
  const clearBtn = document.getElementById('clear');
  const listEl = document.getElementById('word-list');

  let editingIndex = -1;

  function loadWords(){
    return JSON.parse(localStorage.getItem('vocabWords')||'[]')||[];
  }
  function saveWords(arr){ localStorage.setItem('vocabWords', JSON.stringify(arr)); renderList(); }

  function renderList(){
    const words = loadWords();
    listEl.innerHTML = '';
    words.forEach((w,i)=>{
      const li = document.createElement('li'); li.className='word-item';
      li.innerHTML = `<div>
          <div><strong>${w.english}</strong></div>
          <div class="word-meta">${w.translation||''} ${w.pos? '/'+w.pos:''}</div>
        </div>
        <div class="word-actions">
          <button class="btn" data-edit="${i}">編輯</button>
          <button class="btn" data-delete="${i}">刪除</button>
        </div>`;
      listEl.appendChild(li);
    });
  }

  listEl.addEventListener('click', (e)=>{
    const edit = e.target.getAttribute('data-edit');
    const del = e.target.getAttribute('data-delete');
    let words = loadWords();
    if(edit!=null){
      const w = words[+edit];
      editingIndex = +edit;
      englishEl.value = w.english||'';
      translationEl.value = w.translation||'';
      posEl.value = w.pos||'';
      exampleEl.value = w.example||'';
      originEl.value = w.origin||'';
    }
    if(del!=null){
      if(confirm('確定刪除該單字？')){
        words.splice(+del,1); saveWords(words);
      }
    }
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const words = loadWords();
    const entry = {english:englishEl.value.trim(),translation:translationEl.value.trim(),pos:posEl.value.trim(),example:exampleEl.value.trim(),origin:originEl.value.trim()};
    if(!entry.english) return alert('請輸入英文單字');
    if(editingIndex>=0){ words[editingIndex]=entry; editingIndex=-1; }
    else words.push(entry);
    saveWords(words);
    form.reset();
  });

  clearBtn.addEventListener('click', ()=>{ if(confirm('清除表單內容？')) form.reset(); });

  autoBtn.addEventListener('click', async ()=>{
    const word = englishEl.value.trim();
    if(!word) return alert('請先輸入英文單字再自動填入');
    autoBtn.disabled = true; autoBtn.textContent='自動填入中...';
    try{
      const [dict,trans] = await Promise.all([fetchDictionary(word), fetchTranslation(word)]);
      if(trans) translationEl.value = trans;
      if(dict){
        if(dict.pos) posEl.value = dict.pos;
        if(dict.example) exampleEl.value = dict.example;
        if(dict.origin) originEl.value = dict.origin;
      }
    }catch(err){
      console.error(err); alert('自動填入失敗，請稍後再試');
    }finally{ autoBtn.disabled=false; autoBtn.textContent='自動填入'; }
  });

  // dictionaryapi.dev
  async function fetchDictionary(word){
    try{
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
      if(!res.ok) return null;
      const data = await res.json();
      const first = data && data[0];
      const meaning = first.meanings && first.meanings[0];
      const def = meaning && meaning.definitions && meaning.definitions[0];
      return {
        pos: meaning? meaning.partOfSpeech : '',
        example: def && def.example? def.example : (first && first.meanings && first.meanings.flatMap(m=>m.definitions.map(d=>d.example)).find(Boolean) || ''),
        origin: first.origin || ''
      };
    }catch(e){ console.warn('dict err',e); return null; }
  }

  // MyMemory free translate (no API key) to zh-TW
  async function fetchTranslation(word){
    try{
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=en|zh-TW`;
      const res = await fetch(url);
      if(!res.ok) return '';
      const data = await res.json();
      return (data && data.responseData && data.responseData.translatedText) || '';
    }catch(e){ console.warn('trans err',e); return ''; }
  }

  // init
  renderList();
})();
