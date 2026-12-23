(() => {
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('#nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
 document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
  const target=document.getElementById(button.dataset.copy);
  if(!target)return;
  const text=target.innerText;
  try{await navigator.clipboard.writeText(text);button.textContent='Đã sao chép';}
  catch(e){const range=document.createRange();range.selectNodeContents(target);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);button.textContent='Đã chọn nội dung — nhấn Ctrl/Cmd+C';}
  setTimeout(()=>button.textContent='Sao chép bài Facebook',2600);
 }));
})();