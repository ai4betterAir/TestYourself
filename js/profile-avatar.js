const symbols = new Map([['α','Alpha'],['π','Pi'],['Σ','Sigma'],['Δ','Delta'],['θ','Theta'],['∞','Infinity'],['√','Square root']]);
const badges = new Map([
  ['α','alpha'],['π','pi'],['Σ','sigma'],['Δ','delta'],['θ','theta'],['∞','infinity'],['√','root'],
  ['a1','a1'],['thumbs-up','thumbs-up'],['star','star'],['bulb','bulb'],['rocket','rocket']
]);
const choicesByName = new Map([...symbols,['a1','A1'],['thumbs-up','Thumbs up'],['star','Star'],['bulb','Light bulb'],['rocket','Rocket']]);
for (const icon of ['sun','moon','planet','magnet']) {
  for (const colour of ['mint','blue','lilac','peach']) {
    const id = icon + '-' + colour;
    badges.set(id,id);
    choicesByName.set(id,icon + ', ' + colour);
  }
}
const photoPattern = /^data:image\/jpeg;base64,[A-Za-z0-9+/]{1,1600}={0,2}$/;

export function drawAvatar(host,value,name) {
  host.replaceChildren();
  if (badges.has(value) || (typeof value === 'string' && photoPattern.test(value))) {
    const image = document.createElement('img');
    image.alt = '';
    image.src = badges.has(value) ? new URL('../assets/avatars/' + badges.get(value) + '.webp', import.meta.url).href : value;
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
  let selected=user.user_metadata?.learner_avatar || '',busy=false,locked=false;
  const setBusy=value=>{busy=value;box.disabled=value||locked;};
  document.addEventListener('dashboard-access-invalidated',()=>{locked=true;box.disabled=true;preview.replaceChildren();file.value='';});
  function show(value) {
    selected=value;drawAvatar(preview,value,profile.full_name);
    for(const button of choices.children)button.setAttribute('aria-pressed',String(button.value===value));
  }
  for(const [value,label] of [['','Initials'],...choicesByName]) {
    const button=document.createElement('button');
    button.type='button';button.value=value;button.textContent=value||label;button.title=label;button.setAttribute('aria-label',label);
    if (value) drawAvatar(button,value,label);
    button.onclick=()=>{file.value='';show(value);status.textContent='';};
    choices.append(button);
  }
  show(selected);
  file.onchange=async()=>{
    if(!file.files[0]||busy||locked) return;
    setBusy(true);
    try {const image=await thumbnail(file.files[0]);if(!locked){show(image);status.textContent='Preview ready. Save your picture to apply it.';}}
    catch(error){status.textContent=error.message;}
    finally{setBusy(false);}
  };
  save.onclick=async()=>{
    if(busy||locked)return;setBusy(true);
    try {
      const auth=await client.auth.getUser();const role=await client.rpc('current_role');
      if(locked||auth.error||auth.data?.user?.id!==user.id||role.error||role.data!=='student')throw Error('Account changed');
      const {data,error}=await client.auth.updateUser({data:{learner_avatar:selected||null}});
      if(error||locked||data?.user?.id!==user.id||(data.user.user_metadata?.learner_avatar||null)!==(selected||null))throw Error('Picture save not confirmed');
      status.textContent='Profile picture saved.';
    }catch{status.textContent='Could not save your picture. Please try again.';}
    finally{setBusy(false);}
  };
}
