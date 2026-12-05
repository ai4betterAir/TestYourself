const symbols = new Map([['α','Alpha'],['π','Pi'],['Σ','Sigma'],['Δ','Delta'],['θ','Theta'],['∞','Infinity'],['√','Square root']]);
const photoPattern = /^data:image\/jpeg;base64,[A-Za-z0-9+/]{1,1600}={0,2}$/;

export function drawAvatar(host,value,name) {
  host.replaceChildren();
  if (typeof value === 'string' && photoPattern.test(value)) {
    const image = document.createElement('img');
    image.alt = '';
    image.src = value;
    host.append(image);
  } else {
    const words = (name || '').trim().split(/\s+/);
    host.textContent = symbols.has(value) ? value : [words[0],words.length>1 ? words.at(-1) : ''].map(word=>Array.from(word||'')[0]||'').join('').toUpperCase() || '•';
  }
}

async function thumbnail(file) {
  if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>5*1024*1024) throw Error('Choose a JPG, PNG or WebP image under 5 MB.');
  const image = await createImageBitmap(file);
  try {
    const side=Math.min(image.width,image.height);
    const canvas=document.createElement('canvas');
    for(const size of [72,56,40,32]) {
      canvas.width=canvas.height=size;
      const ctx=canvas.getContext('2d');
      ctx.fillStyle='white';ctx.fillRect(0,0,size,size);
      ctx.drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,size,size);
      for(const quality of [.72,.5,.32]) {
        const value=canvas.toDataURL('image/jpeg',quality);
        if(photoPattern.test(value)) return value;
      }
    }
    throw Error('Choose a simpler image for this small profile icon.');
  } finally {image.close();}
}

export function initAvatarEditor(user,profile,client) {
  const box=document.getElementById('avatarEditor');
  if (!box || profile.role!=='student') return;
  box.hidden=false;
  const preview=box.querySelector('.avatar-circle'), status=box.querySelector('[role=status]');
  const save=box.querySelector('[data-save]'), file=box.querySelector('input');
  const choices=box.querySelector('[data-choices]');
  let selected=user.user_metadata?.learner_avatar || '';
  function show(value) {
    selected=value;drawAvatar(preview,value,profile.full_name);
    for(const button of choices.children)button.setAttribute('aria-pressed',String(button.value===value));
  }
  for(const [value,label] of [['','Initials'],...symbols]) {
    const button=document.createElement('button');
    button.type='button';button.value=value;button.textContent=value||label;button.title=label;button.setAttribute('aria-label',label);
    button.onclick=()=>{file.value='';show(value);status.textContent='';};
    choices.append(button);
  }
  show(selected);
  file.onchange=async()=>{
    if(!file.files[0]) return;
    box.disabled=true;
    try {show(await thumbnail(file.files[0]));status.textContent='Preview ready. Save your picture to apply it.';}
    catch(error){status.textContent=error.message;}
    finally{box.disabled=false;}
  };
  save.onclick=async()=>{
    box.disabled=true;
    try {
      const {error}=await client.auth.updateUser({data:{learner_avatar:selected||null}});
      if(error) throw error;
      status.textContent='Profile picture saved.';
    }catch{status.textContent='Could not save your picture. Please try again.';}
    finally{box.disabled=false;}
  };
}
