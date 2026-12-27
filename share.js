// Adds an optional "made with" link to the message people copy, so friends can use the calculator too.
(function(){
  const msg=document.getElementById('msg'),btn=document.getElementById('copyMsg');
  if(!msg||!btn||!navigator.clipboard)return;
  const link=(document.querySelector('link[rel=canonical]')||location).href.split('?')[0]+'?ref=share';
  const line='\n\nSplit yours free: '+link;
  const label=document.createElement('label');
  label.style.cssText='display:flex;align-items:center;gap:10px;margin:14px 0 0;font-weight:400;font-size:14px;min-height:44px;cursor:pointer';
  const box=document.createElement('input');
  box.type='checkbox';box.checked=true;box.id='addLink';box.style.cssText='width:20px;height:20px;flex:none;padding:0';
  label.append(box,document.createTextNode('Add a link so friends can split theirs too'));
  btn.before(label);
  const clip=navigator.clipboard,write=clip.writeText.bind(clip);
  try{clip.writeText=t=>write(box.checked&&t&&t===msg.textContent?t+line:t)}catch(e){label.remove()}
})();
