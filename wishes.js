const wishes=[
['Timeless elegance','May Christmas bring you the quiet joys that matter most, and the New Year unfold with promise, purpose and possibility.'],
['Warm and meaningful','May your Christmas be filled with moments worth remembering, and the year ahead with reasons to celebrate.'],
['Sophisticated and poetic','May the warmth of Christmas linger long after the lights have faded, and the promise of a new year shine ever brighter.'],
['Personal and gracious',"As another year draws to a close, we wish you the luxury of time, the company of loved ones, and the joy of new beginnings."],
['Reflective and memorable',"May this season give you time to savour how far you've come, and the New Year bring excitement for all that lies ahead."],
['The things that truly count','May the year ahead be rich in the things that truly count — good health, meaningful moments and the company of those you love.'],
['Refined and heartfelt','Wishing you a Christmas of simple pleasures, a season of cherished company, and a New Year of extraordinary possibilities.'],
['Short and cinematic','A little more wonder.\nA little more joy.\nA year ahead filled with both.'],
['Write your own','']
]
const pack=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
const unpack=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
async function seal(data){
 const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt'])
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const bytes=new TextEncoder().encode(JSON.stringify(data))
 return ['v1',pack(await crypto.subtle.exportKey('raw',key)),pack(iv),pack(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes))].join('.')
}
async function readCard(hash){
 if(!hash)return ['',6,'']
 const [v,k,i,c,...rest]=hash.split('.')
 if(v!=='v1'||rest.length||hash.length>3000)throw Error()
 const key=await crypto.subtle.importKey('raw',unpack(k),'AES-GCM',false,['decrypt'])
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:unpack(i)},key,unpack(c))
 const [name,n,msg,d=0]=JSON.parse(new TextDecoder().decode(bytes))
 if(!Number.isInteger(d)||d<0||d>4||typeof name!=='string'||name.length>70||!Number.isInteger(n)||n<1||n>9||typeof msg!=='string'||msg.length>300||(n===9&&!msg.trim()))throw Error()
 return [name,n,msg,d]
}
