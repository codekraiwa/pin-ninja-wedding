(() => {
'use strict';
const preview= new URLSearchParams(location.search).get('rsvp')==='preview';
const endpoint=preview?'':'https://script.google.com/macros/s/AKfycbwVl3ClYk2Fe2GVAoNlbi_ip9VRjFP4wJEbAxdRUVYUqMfRPbdjvkIwNJmewIGinmjb/exec';
const area = document.querySelector('#rsvp .rsvp');
if (!area) return;
const css = document.createElement('style');
css.textContent = `
html:has(#pn-reply[open]){overflow:hidden;scroll-snap-type:none}
#rsvp .rsvp{padding:16px 0;margin:18px auto 6px}
#rsvp .rsvp .action{margin:0;min-height:49px;padding-inline:30px;font-size:16px;gap:12px}
#rsvp .rsvp p{margin:10px 0 0;font-size:14px;color:var(--umber)}
#pn-reply{color:var(--ink);background:#fcf8f0;padding:0;border:1px solid #dbc9af;border-radius:22px;width:min(458px,calc(100% - 22px));max-width:none;max-height:calc(100dvh - 22px);margin:auto;font:400 16px/1.55 var(--body);box-shadow:0 12px 80px #3d271d42;overscroll-behavior:contain}
#pn-reply::backdrop{background:#37211370;backdrop-filter:blur(5px)}
#pn-reply [hidden]{display:none!important}
#pn-reply *{box-sizing:border-box}
#pn-reply form{margin:auto;max-height:calc(100dvh - 24px);display:flex;flex-direction:column}
#pn-reply header{background:linear-gradient(#f5ebda,#fcf8f0);text-align:center;padding:16px 0 10px;position:relative}
#pn-reply header i{font:italic 600 26px/1.15 var(--display);color:var(--umber)}
#pn-reply button{color:inherit;min-height:46px;border:0;background:transparent;touch-action:manipulation}
#pn-reply .x{position:absolute;top:5px;right:4px;width:46px;font:28px Georgia;color:#72513d}
#pn-reply .meter{display:flex;justify-content:center;gap:5px;margin-top:10px}
#pn-reply .meter b{width:34px;height:3px;border-radius:4px;background:#e7d9c5}
#pn-reply .meter b.on{background:#996b46}
#pn-reply .pages{padding:3px clamp(16px,5vw,28px) 16px;overflow:auto;overscroll-behavior:contain;scroll-padding-block:16px}
#pn-reply h2{margin:4px auto 14px;text-align:center;font:500 22px/1.35 var(--body);outline:0}
#pn-reply h2 em{display:block;font:italic 500 23px/1.3 var(--display);color:#855f42;margin-top:4px}
#pn-reply label,#pn-reply legend{display:block;font-weight:500;font-size:15px;padding:0}
#pn-reply label,#pn-reply fieldset{margin:14px 0 0}
#pn-reply small{font-weight:400;font-size:13px;color:#765e4f}
#pn-reply input,#pn-reply textarea{display:block;width:100%;min-height:46px;border-radius:10px;border:1px solid #cbb79c;background:#fffdf9;color:var(--ink);font:400 16px/1.45 var(--body);padding:10px 12px;margin-top:5px;resize:vertical}
#pn-reply :is(input,textarea):focus{outline:2px solid #99724e;outline-offset:0}
#pn-reply fieldset{padding:0;border:0;min-width:0}
#pn-reply .row{display:flex;gap:7px;margin-top:6px}
#pn-reply .row label{position:relative;flex:1;text-align:center;margin:0;cursor:pointer}
#pn-reply .row input{position:absolute;opacity:0;inset:0;margin:0;width:100%;height:100%;cursor:pointer}
#pn-reply .row span{display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fffcf6;min-height:54px;height:100%;border:1px solid #cfbc9f;border-radius:12px;font-size:15px;line-height:1.4;padding:7px 1px}
#pn-reply .row input:checked+span{background:#f0e0c8;color:#53351e;border-color:#815636;box-shadow:inset 0 0 0 1px #815636}
#pn-reply .row input:focus-visible+span{outline:3px solid var(--umber);outline-offset:2px}
#pn-reply .choice{flex-direction:column;margin:25px 0 10px;gap:12px}
#pn-reply .choice span{padding:13px 8px;font-size:17px}
#pn-reply .choice small{font:italic 500 20px var(--display)}
#pn-reply .count{display:flex;align-items:center;justify-content:space-between;gap:7px;margin-top:16px;font-size:15px;font-weight:500}
#pn-reply .count small{display:block}
#pn-reply .counter{display:flex;align-items:center;border:1px solid #cbb79c;border-radius:99px;background:#fffdf8}
#pn-reply .counter button{font-size:23px;width:44px}
#pn-reply output{width:26px;text-align:center;font-size:18px}
#pn-reply button:disabled{opacity:.4;cursor:default}
#pn-reply footer{padding:12px clamp(16px,5vw,28px) max(16px,env(safe-area-inset-bottom));box-shadow:0 -5px 20px #55362109;border-top:1px solid #e9ddca}
#pn-reply .controls{display:flex;gap:16px}
#pn-reply .send{background:var(--umber);color:#fffaf0;font-weight:500;flex:1;border-radius:40px;min-height:49px}
#pn-reply .notice{color:#963e32;font-size:14px;text-align:center;margin:0 0 8px}
#pn-reply .summary{padding:13px 14px;background:#f3eadc;text-align:center;border-radius:12px;overflow-wrap:anywhere;white-space:pre-line;font-size:15px}
#pn-reply .note{font-size:13px;line-height:1.6;color:#785c49;margin:16px 0 0;text-align:center}
#pn-reply .thanks{text-align:center;padding-block:18px}
#pn-reply svg{width:70px;stroke:#8b5547;fill:none;stroke-width:2;stroke-linecap:round;stroke-dasharray:250}
@media(prefers-reduced-motion:no-preference){
 #pn-reply[open],#pn-reply .pages>div:not([hidden]){animation:pn-in .3s ease-out}
 #pn-reply .thanks:not([hidden]) svg{animation:pn-ink 1.4s ease-out}
 @keyframes pn-in{from{opacity:0;transform:translateY(8px)}}
 @keyframes pn-ink{from{stroke-dashoffset:250}}
}
@media(max-width:360px){#pn-reply .controls{gap:8px}#pn-reply .controls button{font-size:14px}#pn-reply .row span{font-size:14px}#pn-reply .count{font-size:14px}#pn-reply .counter button{width:42px}#pn-reply .summary{font-size:14px}}
@media(max-height:550px){#pn-reply header{padding:6px 0}#pn-reply .meter{display:none}#pn-reply footer{padding-block:7px}}
`;
document.head.append(css);
area.innerHTML = '<button type="button" class="action solid" aria-haspopup="dialog">ตอบรับคำเชิญ <span lang="en">RSVP</span></button><p>กรุณาตอบภายใน 1 กุมภาพันธ์ 2570</p>';
if(!endpoint)area.querySelector('p').textContent='ตัวอย่างเท่านั้น · ยังไม่เปิดรับคำตอบ';
const modal = document.createElement('dialog');
modal.id='pn-reply';
modal.setAttribute('aria-label','ตอบรับคำเชิญ Pin & Ninja');
modal.innerHTML=`
<form novalidate>
 <header><i>Pin &amp; Ninja</i><button type="button" class="x" aria-label="ปิด">×</button><div class="meter" aria-hidden="true"><b></b><b></b><b></b></div></header>
 <div class="pages">
  <div>
   <h2 tabindex="-1">มาฉลองด้วยกันไหมคะ<em>Will you join us?</em></h2>
   <p class="note">28 มีนาคม 2570 · Eastin Grand Hotel Phayathai</p>
   <div class="row choice" role="radiogroup" aria-label="การเข้าร่วมงาน">
   <label><input type="radio" name="attendance" value="yes"><span>ยินดีไปร่วมงาน<small>Joyfully accept</small></span></label>
   <label><input type="radio" name="attendance" value="no"><span>ขอส่งความยินดีจากทางไกล<small>Regretfully decline</small></span></label>
   </div>
  </div>
  <div hidden>
   <h2 tabindex="-1">ข้อมูลของคุณ<em>Guest details</em></h2>
   <input hidden tabindex="-1" name="website" autocomplete="off">
   <label>ชื่อและนามสกุล <small>Full name</small><input name="guest" maxlength="100" autocomplete="name" enterkeyhint="next" required></label>
   <label class="phone">เบอร์โทรศัพท์ <small>Mobile</small><input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="22" required></label>
   <fieldset><legend>คุณเป็นแขกของใคร <small>Guest of</small></legend>
   <div class="row">
   <label><input type="radio" name="side" value="ปิ่น"><span>ปิ่น<small>Pin</small></span></label>
   <label><input type="radio" name="side" value="นินจา"><span>นินจา<small>Ninja</small></span></label>
   <label><input type="radio" name="side" value="ทั้งคู่"><span>ทั้งคู่<small>Both</small></span></label>
   </div></fieldset>
   <div class="joining">
   <fieldset><legend>สะดวกมาช่วงไหน <small>Attending</small></legend>
   <div class="row">
   <label><input type="radio" name="slot" value="เช้า"><span>พิธีเช้า<small>Morning</small></span></label>
   <label><input type="radio" name="slot" value="กลางวัน"><span>เลี้ยงกลางวัน<small>Lunch</small></span></label>
   <label><input type="radio" name="slot" value="ทั้งสองช่วง"><span>ทั้งสองช่วง<small>Both</small></span></label>
   </div></fieldset>
   <div class="count"><div>จำนวนคน<small>รวมคุณด้วย · Incl. you</small></div>
   <div class="counter"><button type="button" aria-label="ลดจำนวนคน">−</button><output aria-live="polite">1</output><button type="button" aria-label="เพิ่มจำนวนคน">+</button></div></div>
   <div class="plus"></div>
   <label>อาหารที่แพ้หรือทานไม่ได้ <small>ถ้ามี</small><textarea name="food" rows="2" maxlength="300" placeholder="Allergies or dietary needs"></textarea></label>
   </div>
  </div>
  <div hidden>
    <h2 tabindex="-1">ฝากข้อความถึงเราสองคน<em>A little wish, a forever memory</em></h2>
    <div class="summary"></div>
    <label>คำอวยพร <small>ไม่บังคับ · Optional</small><textarea name="wish" maxlength="800" rows="4"></textarea></label>
    <p class="note">ปิ่นกับนินจาจะใช้ข้อมูลนี้เพื่อจัดงานและติดต่อเรื่องงานเท่านั้น</p>
  </div>
  <div hidden class="thanks">
    <svg viewBox="0 0 80 70" aria-hidden="true"><path d="M41 60C28 50 2 33 10 16S38 9 40 24C46 5 67 3 71 18S58 48 34 64"/></svg>
    <h2 tabindex="-1">ขอบคุณที่ตอบกลับนะคะ<em>With love, Pin &amp; Ninja</em></h2>
    <p></p>
  </div>
 </div>
 <footer><p class="notice" hidden role="alert"></p><div class="controls"><button type="button" class="back" hidden>ย้อนกลับ</button><button type="submit" class="send">ถัดไป</button></div></footer>
</form>`;
document.body.append(modal);

const $=s=>modal.querySelector(s), f=$('form'), fields=f.elements;
const pages=$('.pages'), send=$('.send'), back=$('.back'), close=$('.x'), notice=$('.notice');
const open=area.querySelector('button');
const [minus,plus]=modal.querySelectorAll('.counter button');
let step=0,count=1,pending=false,attempt='',requestId='';
const joining=()=>fields.attendance.value==='yes';
const error=(msg,field)=>{
  notice.textContent=msg;
  notice.hidden=!msg;
  if(field){field.focus({preventScroll:true});field.scrollIntoView({block:'center',behavior:'instant'});}
};
function quantity(n){
  count=Math.max(1,Math.min(n,4));
  $('output').value=count;
  minus.disabled=count===1;
  plus.disabled=count===4;
  [...$('.plus').children].forEach((label,i)=>{
    label.hidden=i>=count-1;
    label.querySelector('input').disabled=label.hidden;
  });
  error('');
}
for(let i=1;i<4;i++){
 const label=document.createElement('label');
 label.innerHTML='ชื่อผู้ติดตามคนที่ '+i+' <small>Guest '+i+'</small><input name="extra'+i+'" maxlength="100" autocomplete="off" required>';
 $('.plus').append(label);
}
minus.onclick=()=>quantity(count-1);
plus.onclick=()=>{quantity(count+1);$('.plus').children[count-2].scrollIntoView({block:'nearest'});};
function page(index){
  step=index;
  [...pages.children].forEach((node,i)=>node.hidden=i!==index);
  modal.querySelectorAll('.meter b').forEach((bar,i)=>bar.classList.toggle('on',i<=index));
  $('.meter').hidden=index===3;
  $('.joining').hidden=$('.phone').hidden=!joining();
  send.disabled=!endpoint&&index===2;
  back.hidden=index===0||index===3;
  send.textContent=['ถัดไป · Next','ทบทวน · Review',endpoint?'ยืนยันคำตอบ · Confirm':'ตัวอย่าง · Preview','กลับไปที่การ์ด'][index];
  pages.scrollTop=0;
  error('');
  pages.children[index].querySelector('h2').focus({preventScroll:true});
}
function data(){
 const yes=joining();
 return {yes,name:fields.guest.value.trim(),phone:yes?fields.phone.value.replace(/[\s().-]/g,''):'',
 side:fields.side.value,slot:yes?fields.slot.value:'',count:yes?count:0,
 guests:yes?Array.from({length:count-1},(_,i)=>fields['extra'+(i+1)].value.trim()):[],
 food:yes?fields.food.value.trim():'',wish:fields.wish.value.trim(),website:fields.website.value};
}
function check(p){
 if(!p.name)return error('ขอชื่อและนามสกุลของคุณด้วยนะคะ',fields.guest);
 if(p.yes&&!/^\+?\d{8,15}$/.test(p.phone))return error('กรุณาตรวจเบอร์โทรศัพท์อีกครั้ง',fields.phone);
 if(!p.side)return error('กรุณาเลือกว่าคุณเป็นแขกของใคร',fields.side[0]);
 if(p.yes&&!p.slot)return error('เลือกช่วงที่สะดวกมาร่วมงานค่ะ',fields.slot[0]);
 const i=p.guests.indexOf('');
 if(i>=0)return error('กรุณาระบุชื่อผู้ติดตามคนที่ '+(i+1),fields['extra'+(i+1)]);
 return true;
}
open.onclick=()=>{modal.showModal();page(step);};
close.onclick=()=>modal.close();
modal.addEventListener('cancel',e=>{if(pending)e.preventDefault();});
back.onclick=()=>page(step-1);
f.oninput=()=>error('');
f.onsubmit=async e=>{
 e.preventDefault();
 if(pending)return;
 if(step===3){modal.close();return;}
 if(step===0){
   if(!fields.attendance.value)return error('กรุณาเลือกคำตอบก่อนค่ะ',fields.attendance[0]);
   return page(1);
 }
 const p=data();
 if(step===1){
   if(!check(p))return;
   $('.summary').textContent=[p.name+' · แขกของ'+p.side,p.yes?p.slot+' · รวม '+p.count+' คน':'ไม่สะดวกมาร่วมงาน',p.phone,...p.guests.map((name,i)=>'ผู้ติดตาม '+(i+1)+' · '+name),p.food?'อาหาร · '+p.food:''].filter(Boolean).join('\n');
   return page(2);
 }
 if(!endpoint){error('หน้านี้ใช้ดูตัวอย่างเท่านั้น ยังไม่ได้ส่งข้อมูล');return;}
 if(!check(p))return page(1);
 const serialized=JSON.stringify(p);
 if(attempt!==serialized){
    requestId=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
    attempt=serialized;
 }
 pending=true;
 send.disabled=back.disabled=close.disabled=fields.wish.disabled=true;
 send.textContent='กำลังบันทึก…';
 error('');
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),30000);
 try{
   const res=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...p,id:requestId}),signal:controller.signal});
   const r=await res.json();
   if(!res.ok||r.status!=='saved'||r.id!==requestId)throw Error('no confirmation');
   $('.thanks p').textContent=p.yes?'บันทึกแล้ว · '+p.slot+' รวม '+p.count+' คน\nแล้วพบกันวันที่ 28 มีนาคมนะคะ':'ได้รับคำตอบแล้ว ขอบคุณที่ส่งความยินดีมาให้เราค่ะ';
   f.reset();quantity(1);attempt=requestId='';
   open.textContent='บันทึกคำตอบแล้ว ♡';
   page(3);
 }catch(err){
   error('ยังยืนยันการบันทึกไม่ได้ กรุณาลองส่งอีกครั้ง ข้อมูลยังอยู่ครบค่ะ');
   send.textContent='ลองส่งอีกครั้ง';
 }finally{
   clearTimeout(timer);pending=false;
   send.disabled=back.disabled=close.disabled=fields.wish.disabled=false;
 }
};
quantity(1);
if(preview)open.click();
})();
