/* client.js - production-ready UI logic (frontend-only). 
   NOTE: For best security, authentication should use session cookies or JWT; X-IDENT-PROMPT is demo-only. */

const $ = (sel) => document.querySelector(sel);
const escapeHtml = (s) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

function appendMessage(role, text){
  const el = document.createElement('div');
  el.className = 'msg ' + (role === 'user' ? 'user' : 'bot');
  el.innerHTML = '<div>' + escapeHtml(text).replace(/\n/g,'<br>') + '</div>';
  $('#chat-area').appendChild(el);
  $('#chat-area').scrollTop = $('#chat-area').scrollHeight;
}

function appendImage(src, alt){
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt || 'generated';
  document.getElementById('image-area').appendChild(img);
}

document.getElementById('load-demo').addEventListener('click', () => {
  $('#char-name').value = '아리';
  $('#char-traits').value = '차분하고 지적인 성격';
  $('#char-prompt').value = '당신은 20대 초반의 도서관 사서 같은 차분한 인물입니다. 친절하지만 직설적입니다.';
  $('#id-prompt').value = ''; // DON'T prefill secret in production
});

// Save character metadata (sends to server; server must validate identity)
document.getElementById('char-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: $('#char-name').value.trim(),
    traits: $('#char-traits').value.trim(),
    prompt: $('#char-prompt').value.trim()
  };
  const idPrompt = $('#id-prompt').value.trim();
  if(!payload.name){ alert('이름을 입력하세요'); return; }
  try{
    const res = await fetch('/api/save-character', {
      method:'POST',
      headers: {
        'Content-Type':'application/json',
        'X-IDENT-PROMPT': idPrompt ? btoa(idPrompt) : ''
      },
      body: JSON.stringify(payload)
    });
    if(!res.ok){ const txt = await res.text(); throw new Error(txt || res.status); }
    alert('캐릭터 저장 요청 완료');
  }catch(err){
    console.error(err);
    alert('저장 실패: ' + err.message);
  }
});

// Chat
document.getElementById('chat-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = $('#chat-input').value.trim();
  const idPrompt = $('#id-prompt').value.trim();
  if(!text){ return; }
  appendMessage('user', text);
  $('#chat-input').value = '';
  try{
    const res = await fetch('/api/chat', {
      method:'POST',
      headers: {
        'Content-Type':'application/json',
        'X-IDENT-PROMPT': idPrompt ? btoa(idPrompt) : ''
      },
      body: JSON.stringify({
        message: text,
        client_meta: {
          name: $('#char-name').value.trim(),
          traits: $('#char-traits').value.trim(),
          prompt: $('#char-prompt').value.trim()
        }
      })
    });
    if(res.status === 404){
      appendMessage('bot', '[서버] 식별 프롬포트가 올바르지 않습니다 (404).');
      return;
    }
    if(!res.ok){
      const txt = await res.text();
      appendMessage('bot', '[서버 오류] ' + res.status + '\n' + txt);
      return;
    }
    const data = await res.json();
    if(data.text) appendMessage('bot', data.text);
    if(Array.isArray(data.images)) data.images.forEach(u => appendImage(u));
  }catch(err){
    console.error(err);
    appendMessage('bot', '[네트워크 오류] ' + err.message);
  }
});
