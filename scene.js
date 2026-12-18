let design=0,recipient='',engine
function launchWorld(){
 const room=$('#room'),stage=$('#stage')
 room.hidden=false
 function read(){
  engine?.dispose();room.hidden=true;show(true)
 }
 $('#read').onclick=read
 function button(title,action){
  let b=document.createElement('button');b.textContent=title;b.onclick=action
  $('#actions').append(b)
 }
 function caption(c){
  $('#headline').textContent=c.headline||''
  $('#hint').textContent=c.hint||''
  $('#actions').replaceChildren()
  if(c.travel)button(c.paused?'Resume':'Pause',()=>engine.command('pause'))
  for(let [title,key] of [[c.alt,'alt'],[c.action,'next']]){
   if(!title)continue
   button(title,()=>{
    if(title==='Read your card')return read()
    if(title.startsWith('Make ')){
     engine.settings(reduced,true);$('#wish').showModal();return
    }
    engine.command(key)
   })
  }
 }
 $('#wish').onclose=()=>{
  engine.settings(reduced,false)
  if($('#wish').returnValue==='go'&&$('#wish input').value.trim())engine.command('wish',$('#wish input').value.trim())
  $('#wish input').value='';$('#wish').returnValue=''
 }
 if(design===1)for(const key of ['in','out']){
  const b=document.createElement('button');b.textContent=key==='in'?'+':'−'
  b.setAttribute('aria-label','Zoom '+key);b.onclick=()=>engine.command(key);$('#zoom').append(b)
 }
 try{
  engine=Worlds.start(stage,design-1,recipient||'Dear friends',reduced,caption,read,()=>{})
 }catch(error){console.error(error);read()}
}
function prepareDesign(id,name){
 design=id;recipient=name
 if(!design)return
 const script=document.createElement('script');script.src='worlds.js'
 document.head.append(script)
 $('#art').hidden=false;$('video').hidden=true
 $('#art').style.backgroundPosition=(design%2?'0.45%':'99.55%')+' '+(design<3?'0.45%':'99.55%')
 $('#cover small').textContent=['','The Enchanted Snow Globe','The Magical Christmas Delivery','The Christmas Train of Friendship','A Christmas Wish Among the Stars'][design]
}
