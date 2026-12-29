(() => {
'use strict';
const preview= new URLSearchParams(location.search).get('rsvp')==='preview';
const endpoint=preview?'':'https://script.google.com/macros/s/AKfycbwVl3ClYk2Fe2GVAoNlbi_ip9VRjFP4wJEbAxdRUVYUqMfRPbdjvkIwNJmewIGinmjb/exec';
const area = document.querySelector('#rsvp .rsvp');
if (!area) return;
const css = document.createElement('style');
css.textContent = `
html:has(#pn-reply[open]){overflow:hidden;scroll-snap-type:none}
#rsvp .rsvp{padding:14px 0;margin:16px auto 5px}
#rsvp .rsvp .action{margin:0;min-height:50px;padding:10px 24px;font-size:16px;gap:11px}
#rsvp .rsvp p{margin:9px 0 0;font-size:14px;color:var(--umber)}
#pn-reply{--wine:#743f39;--line:#ddccb5;--soft:#7b614e;--gutter:clamp(17px,5.3vw,27px);--room:calc(100vh - 24px);--room:min(calc(100dvh - 24px),var(--avail,100dvh));color:var(--ink);background:linear-gradient(#f7efdf,#fffaf2 116px);padding:0;border:1px solid #d3bd9e;border-radius:22px;width:min(480px,calc(100% - 16px));max-width:none;max-height:none;margin:auto;font:400 16px/1.5 var(--body);box-shadow:0 14px 70px #40241545,inset 0 0 0 4px #fff9ed,inset 0 0 0 5px #eadcc9;overscroll-behavior:contain}
#pn-reply::backdrop{background:#35221980;backdrop-filter:blur(6px)}
#pn-reply [hidden]{display:none!important}
#pn-reply *{box-sizing:border-box}
#pn-reply form{margin:auto;max-height:var(--room);display:flex;flex-direction:column}
#pn-reply button{color:inherit;min-height:44px;border:0;background:transparent;touch-action:manipulation;padding:0}
#pn-reply header{display:grid;grid-template-columns:52px 1fr 52px;text-align:center;align-items:center;margin:7px 8px 0;flex:none}
#pn-reply header i{font:italic 600 25px/1.15 var(--display);color:var(--umber)}
#pn-reply .lang{font-size:14px;color:var(--soft);text-decoration:underline;text-underline-offset:4px}
#pn-reply .x{font:27px Georgia;color:var(--umber)}
#pn-reply .meter{display:flex;gap:5px;margin:4px var(--gutter) 0}
#pn-reply .meter b{flex:1;height:3px;border-radius:4px;background:#eadfce}
#pn-reply .meter b.on{background:#a77b51}
#pn-reply.details form{height:min(752px,var(--room))}
#pn-reply .pages{flex:1 1 auto;min-height:0;padding:14px var(--gutter) 15px;overflow:auto;overflow-anchor:none;overscroll-behavior:contain;scroll-padding-block:10px;scrollbar-width:thin;scrollbar-gutter:stable;padding-right:calc(var(--gutter) - 5px)}
#pn-reply header,#pn-reply footer,#pn-reply .meter{flex-shrink:0}
#pn-reply .pages>div{margin:0}
#pn-reply h2{margin:0;font:500 clamp(20px,5.45vw,23px)/1.4 var(--body);letter-spacing:0;outline:none}
#pn-reply .intro,#pn-reply .thanks{text-align:center;padding:0 0 7px}
#pn-reply .art{width:155px;height:103px;display:block;margin:0 auto 13px;overflow:visible}
#pn-reply .date{font:italic 500 23px/1.25 var(--display);color:var(--wine);margin:4px 0 0}
#pn-reply .pn-place{font-size:14px;color:var(--soft);margin:2px 0 20px}
#pn-reply .choose{width:100%;min-height:53px;border:1px solid #be9e79;border-radius:13px;display:flex;align-items:center;gap:9px;padding:10px 14px;font-weight:500;line-height:1.35;text-align:left;background:#fffdf8;color:var(--umber)}
#pn-reply .choose+.choose{margin-top:10px}
#pn-reply svg.icon{flex:none;width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
#pn-reply .choose svg:last-child{margin-left:auto;width:17px}
#pn-reply .sub{font-size:14px;color:var(--soft);margin:3px 0 0}
#pn-reply label,#pn-reply legend{display:block;font-weight:500;font-size:16px;padding:0}
#pn-reply .field,#pn-reply fieldset{margin:14px 0 0}
#pn-reply small{font-weight:400;font-size:13px;color:var(--soft);margin-inline-start:5px}
#pn-reply input,#pn-reply textarea{display:block;width:100%;min-height:49px;border-radius:10px;border:1px solid #cdb89d;background:#fffefa;color:var(--ink);font:400 16px/1.45 var(--body);padding:10px 12px;margin-top:5px;resize:vertical}
#pn-reply input::placeholder,#pn-reply textarea::placeholder{color:#8c7c6a;font-weight:400}
#pn-reply :is(input,textarea):focus{outline:2px solid #9b734f;outline-offset:0}
#pn-reply fieldset{padding:0;border:0;min-width:0}
#pn-reply .row{display:flex;gap:9px;margin-top:7px}
#pn-reply .row label{position:relative;flex:1;min-width:0;margin:0;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-tap-highlight-color:transparent}
#pn-reply .row input{position:absolute;inset:0;appearance:none;-webkit-appearance:none;opacity:0;width:100%;height:100%;padding:0;margin:0;border:0;min-height:0;cursor:pointer;touch-action:manipulation;z-index:1}
#pn-reply .row span{display:flex;justify-content:center;align-items:center;gap:7px;min-height:50px;height:100%;padding:7px 3px;border-radius:13px;background:#f8eddb;color:#593d29;border:1px solid #c9ac85;box-shadow:0 2px 0 #bba17f55;font-size:16px;line-height:1.3;text-align:center;pointer-events:none}
#pn-reply .row:not(.sizes) span:before{content:"";width:14px;height:14px;border:1.5px solid #ad8a61;border-radius:50%;background:#fffdf8;flex:none}
#pn-reply .sizes span{font-size:19px;font-weight:600}
#pn-reply .row input:checked+span{background:var(--wine);border-color:var(--wine);color:white;box-shadow:0 2px 0 #4b2925}
#pn-reply .row input:checked+span:before{background:var(--wine);border-color:white;box-shadow:inset 0 0 0 3px white}
#pn-reply .row input:focus-visible+span{outline:3px solid var(--umber);outline-offset:2px}
#pn-reply .row label:active span,#pn-reply button:active:not(:disabled){transform:translateY(1px);box-shadow:none;filter:brightness(.91)}
@media(hover:hover){#pn-reply .row label:hover input:not(:checked)+span,#pn-reply .back:hover,#pn-reply .foodToggle:hover{background:#f1dfc2;border-color:#926842}
#pn-reply .send:hover,#pn-reply .accept:hover{background:#5a2e2a}}
@media(max-width:410px){#pn-reply .row{gap:7px}#pn-reply .row span{font-size:15px;gap:5px}#pn-reply .row:not(.sizes) span:before{width:12px;height:12px}}
@media(max-width:360px){#pn-reply .row{gap:6px}#pn-reply .row span{gap:4px}#pn-reply .row:not(.sizes) span:before{width:10px;height:10px}}
#pn-reply .plus{margin-top:12px;padding-inline-start:13px;border-left:2px solid #d5b791}
#pn-reply .plus label+label{margin-top:9px}
#pn-reply .foodToggle{margin-top:16px;min-height:48px;padding:6px 12px;border-radius:12px;border:1px solid #d9c4a6;background:#fff9ef;display:flex;align-items:center;gap:7px;font-weight:500;font-size:15px;color:var(--wine);text-align:left;width:100%}
#pn-reply .foodToggle b{font:23px Georgia;margin-left:auto;text-align:center;width:28px;border-radius:50%;background:#f2e4d1;flex:none}
#pn-reply .foodBox textarea{margin-top:8px}
#pn-reply button:disabled{opacity:.64;cursor:default}
#pn-reply footer{padding:12px calc(var(--gutter) - 5px) max(17px,env(safe-area-inset-bottom));margin:0 5px;box-shadow:0 -5px 20px #55362107;border-top:1px solid #ebdfce}
#pn-reply .controls{display:flex;gap:16px;align-items:center}
#pn-reply .back{font-size:15px;min-height:49px;min-width:88px;border-radius:12px;border:1px solid #bb9e7a;background:#fff9ef}
#pn-reply .send,#pn-reply .accept{background:var(--wine);color:#fffaf0;border-color:var(--wine)}
#pn-reply .send{font-weight:500;flex:1;border-radius:12px;min-height:49px;padding:6px}
#pn-reply .notice{color:#962d28;font-size:14px;text-align:center;margin:0 0 8px}
#pn-reply .summary{margin:14px 0 18px;padding:14px 15px;background:#f6ecdd;border:1px solid #e7d8c4;border-radius:13px;overflow-wrap:anywhere}
#pn-reply .summary strong{display:block;font-size:18px;font-weight:600;color:#653e32;border-bottom:1px dashed #cdb493;margin-bottom:10px;padding-bottom:9px}
#pn-reply .summary div{display:flex;justify-content:space-between;gap:9px;font-size:15px;margin:6px 0 0}
#pn-reply .summary span{color:var(--soft);flex:none}
#pn-reply .summary b{text-align:right;font-weight:500;white-space:pre-line}
#pn-reply .note{font-size:13px;line-height:1.55;color:#785c49;margin:12px 0 0;text-align:center}
#pn-reply .thanks{padding-block:18px;overflow-wrap:anywhere}
#pn-reply .thanks p{margin:10px 0 0;white-space:pre-line}
#pn-reply .thanks svg{width:68px;stroke:var(--wine);fill:none;stroke-width:2;stroke-linecap:round;stroke-dasharray:250}
@media(prefers-reduced-motion:no-preference){
 #pn-reply[open],#pn-reply .pages>div:not([hidden]){animation:pn-in .24s ease-out}
 #pn-reply .thanks:not([hidden]) svg{animation:pn-ink 1.4s ease-out}
 #pn-reply .art .note-paper{animation:pn-lift .8s ease-out both}
 @keyframes pn-in{from{opacity:0;transform:translateY(6px)}}
 @keyframes pn-ink{from{stroke-dashoffset:250}}
 @keyframes pn-lift{from{transform:translateY(18px)}}
}
@media(max-width:360px){#pn-reply .controls{gap:8px}#pn-reply .row span{font-size:14px}#pn-reply .choose{padding:10px;gap:7px;font-size:15px}#pn-reply .art{width:126px;height:85px}#pn-reply .summary div{font-size:14px}}
@media(max-height:620px){#pn-reply .pages{padding-block:10px}#pn-reply footer{padding-block:9px}#pn-reply .field,#pn-reply fieldset{margin-top:10px}}
#pn-reply.tight header,#pn-reply.tight .meter{display:none}
#pn-reply.tight footer{padding-block:7px}
#pn-reply .row.times span{display:grid;grid-template-columns:auto auto;justify-content:center;align-content:center;gap:3px 5px;min-height:67px}
#pn-reply .times strong{font-weight:500}
#pn-reply .times time{grid-column:1/-1;font:500 15px/1.3 var(--body);font-variant-numeric:tabular-nums;white-space:nowrap;color:#775338}
#pn-reply .times input:checked+span time{color:#ffecd0}
#pn-reply .times time{font-size:clamp(13px,3.55vw,15px)}
#pn-reply .wish-paper{padding:14px 15px 12px;text-align:center;background:linear-gradient(155deg,#fff6ea,#f8e6dc 85%);border:1px solid #d2af92;border-radius:14px;box-shadow:inset 0 0 0 4px #fffbf1,0 3px 9px #7c43270c}
#pn-reply .wish-paper svg{display:block;width:136px;height:27px;margin:0 auto 6px;fill:none;stroke:var(--wine);stroke-linecap:round;stroke-linejoin:round;stroke-width:1.7}
#pn-reply .wish-paper h2{color:var(--wine);font-size:clamp(17px,4.8vw,21px);font-weight:600;line-height:1.5;text-wrap:balance}
#pn-reply .wish-paper p{margin:3px 0 12px;font-size:14px;color:#775544;text-wrap:balance}
#pn-reply .wish-paper textarea{margin:0;padding:7px 13px 11px;line-height:32px;min-height:115px;border:1px solid #d9bd9d;border-radius:9px;background:repeating-linear-gradient(to bottom,transparent 0 31px,#eedfcd 31px 32px) 0 5px / 100% 32px,#fffef9;box-shadow:0 2px 4px #63472f08}
#pn-reply .wish-paper textarea:focus{outline-color:var(--wine)}
#pn-reply .wish-paper textarea::placeholder{color:#977865}
#pn-reply .wish-paper small{display:block;margin:7px 0 0;font-size:12px}
#pn-reply .review-title{margin:18px 0 7px;font-size:17px;font-weight:600;color:var(--umber)}
#pn-reply .summary{margin:0;border:1px solid #e4d5bf;background:#fffcf6;padding:12px 14px}
#pn-reply .summary strong{font-size:16px;margin-bottom:8px;padding-bottom:7px}
#pn-reply .summary div{margin-top:4px}
#pn-reply .thanks .edit-note{margin:18px auto 0;padding:12px 4px 0;border-top:1px solid #e7d5bc;color:var(--soft);font-size:14px;text-wrap:balance}
#pn-reply .thanks .date{margin:16px 0 0}
@media(max-width:380px){
 #pn-reply .times time{font-size:13px}
 #pn-reply .row.times span{gap:4px 3px}
 #pn-reply .wish-paper{padding:12px}
 #pn-reply .wish-paper p{font-size:13px}
}
@media(max-width:350px){
 #pn-reply .row.times span{display:flex;flex-direction:column}
 #pn-reply .row.times span:before{display:none}
 #pn-reply .times time{font-size:12px;letter-spacing:-.2px}
}
@media(prefers-reduced-motion:no-preference){
 #pn-reply .wish-paper path{stroke-dasharray:1;animation:pn-wish-ink 1.1s ease-in-out both}
 @keyframes pn-wish-ink{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
}
`;
document.head.append(css);
area.innerHTML = '<button type="button" class="action solid" aria-haspopup="dialog">ตอบรับคำเชิญ <span lang="en">RSVP</span></button><p>กรุณาตอบภายใน 1 กุมภาพันธ์ 2570</p>';
if(!endpoint)area.querySelector('p').textContent='ตัวอย่างเท่านั้น · ยังไม่เปิดรับคำตอบ';
const modal = document.createElement('dialog');
modal.id='pn-reply';
modal.setAttribute('aria-label','ตอบรับคำเชิญ Pin & Ninja');
modal.innerHTML=`
<form novalidate>
 <header><button type="button" class="lang">EN</button><i>Pin &amp; Ninja</i><button type="button" class="x" aria-label="ปิด">×</button></header>
 <div class="meter" aria-hidden="true"><b></b><b></b><b></b></div>
 <div class="pages">
  <div class="intro">
   <svg class="art" viewBox="0 0 170 110" aria-hidden="true">
    <ellipse cx="85" cy="103" rx="55" ry="4" fill="#e9ddca" opacity=".65"/>
    <g stroke="#a67b52" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round">
     <path d="M29 44 81 6Q85 3 89 6L141 44V98H29Z" fill="#e4ca9f"/>
     <g class="note-paper"><rect x="42" y="12" width="86" height="74" rx="2" fill="#fffcf5"/><rect x="46" y="16" width="78" height="66" fill="none" stroke="#e3ccaa"/><svg x="60" y="20" width="50" height="33" viewBox="54 70 876 576"><use href="#pn-original"/></svg></g>
     <path d="M29 44 85 74 141 44V99H29Z" fill="#f4dfbd"/>
     <path d="M29 99 81 65Q85 62 89 65L141 99Z" fill="#fbead1"/>
     <path d="M16 37 13 31M12 43 4 41M151 36l5-8M155 43l9-3" fill="none"/>
    </g>
    <circle cx="85" cy="69" r="11" fill="#85453b"/><circle cx="85" cy="69" r="8.8" fill="none" stroke="#bf8b72"/>
    <path d="M85 74C72 65 84 63 85 68C88 61 96 67 85 74Z" fill="#fff0da"/>
   </svg>
   <h2 tabindex="-1" data-en="Will you join us?">มาฉลองด้วยกันไหมคะ</h2>
   <p class="date">Sunday, 28 March 2027</p>
   <p class="pn-place">Eastin Grand Hotel Phayathai</p>
   <button class="choose accept" type="button" data-answer="yes"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21C-8 7 7-2 12 8 17-2 32 7 12 21Z"/></svg><span data-en="I’ll be there">ยินดีไปร่วมงาน</span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
   <button class="choose" type="button" data-answer="no"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m2 10 19-7-6 18-4-8Zm9 3L21 3"/></svg><span data-en="Sending my love from afar">ส่งความยินดีจากทางไกล</span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
  </div>
  <div hidden>
   <h2 tabindex="-1" data-en="Your details">ข้อมูลของคุณ</h2>
   <input hidden tabindex="-1" name="website" autocomplete="off">
   <label class="field"><span data-en="Nickname">ชื่อเล่น</span><input name="guest" maxlength="100" autocomplete="nickname" placeholder="ชื่อที่ปิ่นหรือนินจาใช้เรียกคุณ" data-hint="What do Ninja and Pin call you?" enterkeyhint="next" required></label>
   <label class="phone field"><span data-en="Mobile number">เบอร์โทรศัพท์</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="22" enterkeyhint="done" required></label>
   <div class="party">
   <fieldset><legend data-en="Number of guests, including you">จำนวนคนที่มา (รวมคุณด้วย)</legend>
   <div class="row sizes"><label><input name="party" type="radio" value="1" checked><span>1</span></label><label><input name="party" type="radio" value="2"><span>2</span></label><label><input name="party" type="radio" value="3"><span>3</span></label><label><input name="party" type="radio" value="4"><span>4</span></label></div></fieldset>
   <div class="plus" hidden></div>
   </div>
   <fieldset><legend data-en="Guest of">คุณเป็นแขกของใคร</legend>
   <div class="row">
   <label><input type="radio" name="side" value="ปิ่น"><span data-en="Pin">ปิ่น</span></label>
   <label><input type="radio" name="side" value="นินจา"><span data-en="Ninja">นินจา</span></label>
   <label><input type="radio" name="side" value="ทั้งคู่"><span data-en="Both">ทั้งคู่</span></label>
   </div></fieldset>
   <div class="joining">
   <fieldset><legend data-en="When will you join us?">สะดวกมาช่วงไหน</legend>
   <div class="row times">
   <label><input type="radio" name="slot" value="เช้า"><span><strong data-en="Morning">พิธีเช้า</strong><time></time></span></label>
   <label><input type="radio" name="slot" value="กลางวัน"><span><strong data-en="Lunch">กลางวัน</strong><time></time></span></label>
   <label><input type="radio" name="slot" value="ทั้งสองช่วง"><span><strong data-en="Both">ทั้งสองช่วง</strong><time></time></span></label>
   </div></fieldset>
   <button class="foodToggle" aria-expanded="false" type="button" aria-controls="pn-food"><span data-en="Allergies or dietary needs (optional)">อาหารที่แพ้หรือทานไม่ได้ (ถ้ามี)</span><b aria-hidden="true">+</b></button>
   <div class="foodBox" hidden><textarea id="pn-food" aria-label="อาหารที่แพ้หรือทานไม่ได้" name="food" rows="2" maxlength="300" placeholder="เช่น แพ้ถั่ว 1 คน" data-hint="e.g. One guest has a nut allergy"></textarea></div>
   </div>
  </div>
  <div hidden>
    <div class="wish-paper">
      <svg viewBox="0 0 160 32" aria-hidden="true"><path pathLength="1" d="M2 20C18 18 40 14 54 17S73 26 81 22C99 14 94 1 86 5C82 7 80 10 79 14C77 4 67 2 66 10C65 17 77 24 84 27C79 22 105 13 122 16S144 20 158 17"/></svg>
      <h2 id="pn-wish-title" tabindex="-1" data-en="Will you write us a little wish?">เขียนคำอวยพรให้เราหน่อยนะ</h2>
      <p data-en="We’d love to keep your words and read them together.">ปิ่นกับนินจาอยากเก็บไว้อ่านด้วยกัน</p>
      <textarea name="wish" aria-labelledby="pn-wish-title" aria-describedby="pn-wish-optional" maxlength="800" rows="3" placeholder="ถึงปิ่นกับนินจา…" data-hint="Dear Pin &amp; Ninja…"></textarea>
      <small id="pn-wish-optional" data-en="Optional">ไม่บังคับ</small>
    </div>
    <h3 class="review-title" data-en="Check your reply">ตรวจคำตอบก่อนส่ง</h3>
    <div class="summary"></div>
    <p class="note" data-en="We’ll only use your details to plan the wedding and contact you about the day.">เราใช้ข้อมูลนี้เพื่อจัดงานและติดต่อเรื่องงานแต่งเท่านั้น</p>
  </div>
  <div hidden class="thanks">
    <svg viewBox="0 0 80 70" aria-hidden="true"><path d="M41 60C28 50 2 33 10 16S38 9 40 24C46 5 67 3 71 18S58 48 34 64"/></svg>
    <h2 tabindex="-1"></h2><p></p>
    <div class="date">With love, Pin &amp; Ninja</div>
    <p class="edit-note" data-en="Need to change your reply? Please message Pin or Ninja directly.">ถ้าอยากแก้คำตอบ ทักปิ่นหรือนินจาได้เลยครับ/ค่ะ</p>
  </div>
 </div>
 <footer hidden><p class="notice" hidden role="alert"></p><div class="controls"><button type="button" class="back" data-en="Back">ย้อนกลับ</button><button type="submit" class="send">ถัดไป</button></div></footer>
</form>`;
document.body.append(modal);

const $=s=>modal.querySelector(s), f=$('form'), fields=f.elements;
const pages=$('.pages'), send=$('.send'), back=$('.back'), close=$('.x'), notice=$('.notice');
const open=area.querySelector('button');
let step=0,count=1,pending=false,attempt='',requestId='',yes=false,en=false,receipt;
const t=(th,english)=>en?english:th;
const joining=()=>yes;
const error=(msg,field)=>{
  notice.textContent=msg;
  notice.hidden=!msg;
  modal.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
  if(field){
    field.setAttribute('aria-invalid','true');
    field.focus({preventScroll:true});
    field.scrollIntoView({block:'center',behavior:'instant'});
  }
};
for(let i=1;i<4;i++){
 const label=document.createElement('label');
 label.innerHTML='<span data-en="Guest '+i+'’s nickname">ชื่อเล่นผู้ติดตามคนที่ '+i+'</span><input name="extra'+i+'" maxlength="100" autocomplete="off" required>';
 $('.plus').append(label);
}
function quantity(){
  count=Number(fields.party.value);
  $('.plus').hidden=count===1;
  [...$('.plus').children].forEach((label,i)=>{
    label.hidden=i>=count-1;
    label.querySelector('input').disabled=label.hidden;
  });
}
$('.sizes').onchange=quantity;
function showFood(visible){
  $('.foodToggle').setAttribute('aria-expanded',String(visible));
  $('.foodToggle b').textContent=visible?'−':'+';
  $('.foodBox').hidden=!visible;
  if(visible)fields.food.focus();
  else if(fields.food.value.trim()) $('.foodToggle b').textContent='✓';
}
$('.foodToggle').onclick=()=>showFood($('.foodBox').hidden);
const translate={'นินจา':'Ninja','ปิ่น':'Pin','ทั้งคู่':'Both','เช้า':'Morning','กลางวัน':'Lunch','ทั้งสองช่วง':'Morning & lunch'};
// Read the programme from the invitation. Keep the saved slot keys unchanged.
const eventTime=(icon,fallback)=>{
  const value=document.querySelector('.schedule-list img[src$="/'+icon+'.webp"]')?.closest('li')?.querySelector('time')?.textContent.trim();
  return /^\d{2}:\d{2}$/.test(value)?value:fallback;
};
const morning=eventTime('procession','08:00'), lunch=eventTime('lunch','11:30');
const morningEnd=lunch;
const finish=eventTime('farewell','14:00');
const range=(from,to)=>from+'–'+to;
const slotTimes={'เช้า':range(morning,morningEnd),'กลางวัน':range(lunch,finish),'ทั้งสองช่วง':range(morning,finish)};
modal.querySelectorAll('.times label').forEach(label=>{
  label.querySelector('time').textContent=slotTimes[label.querySelector('input').value];
});
const slotName=v=>t({'เช้า':'พิธีเช้า','กลางวัน':'เลี้ยงกลางวัน','ทั้งสองช่วง':'ทั้งสองช่วง'}[v],translate[v]);
function summary(p){
  const box=$('.summary');
  box.replaceChildren();
  const title=document.createElement('strong');
  title.textContent=p.yes?slotName(p.slot)+t(' · '+p.count+' คน',' · '+p.count+(p.count===1?' guest':' guests')):t('ไม่สะดวกมาร่วมงาน','Sending love from afar');
  box.append(title);
  const line=(label,value)=>{
    if(!value)return;
    const row=document.createElement('div'),key=document.createElement('span'),val=document.createElement('b');
    key.textContent=label;val.textContent=value;
    row.append(key,val);box.append(row);
  };
  if(p.yes)line(t('เวลา','Time'),slotTimes[p.slot]+t(' น.',''));
  line(t('ชื่อเล่น','Nickname'),p.name);
  line(t('แขกของ','Guest of'),t(p.side,translate[p.side]));
  line(t('เบอร์โทร','Mobile'),p.phone);
  line(t('ผู้ติดตาม','Guests'),p.guests.join(', '));
  line(t('อาหาร','Dietary needs'),p.food);
}
function page(index){
  step=index;
  [...pages.children].forEach((node,i)=>node.hidden=i!==index);
  modal.querySelectorAll('.meter b').forEach((bar,i)=>bar.classList.toggle('on',i<=index));
  $('.meter').hidden=index===3;
  $('footer').hidden=index===0;
  modal.classList.toggle('details',index===1&&yes);
  $('.party').hidden=$('.joining').hidden=$('.phone').hidden=!yes;
  send.disabled=!endpoint&&index===2;
  back.hidden=index===3;
  send.textContent=['',t('ตรวจคำตอบ','Review'),endpoint?t('ยืนยันคำตอบ','Confirm RSVP'):t('ตัวอย่างเท่านั้น','Preview only'),t('กลับไปที่การ์ด','Back to invitation')][index];
  if(index===2)summary(data());
  if(index===3){
    $('.thanks h2').textContent=t('ขอบคุณนะครับ/ค่ะ','Thank you, '+receipt.name);
    $('.thanks p').textContent=receipt.yes
      ?t('คุณ'+receipt.name+' · '+receipt.count+' คน\n'+slotName(receipt.slot)+' '+slotTimes[receipt.slot]+' น.\nแล้วเจอกันวันที่ 28 มีนาคมนะครับ/ค่ะ','RSVP saved · '+slotName(receipt.slot)+' × '+receipt.count+'\n'+slotTimes[receipt.slot]+'\nSee you on 28 March!')
      :t('ได้รับคำตอบแล้ว ขอบคุณที่ส่งความยินดีมาให้เราครับ/ค่ะ','Reply saved. Thank you for thinking of us!');
  }
  pages.scrollTop=0;
  error('');
  pages.children[index].querySelector('h2').focus({preventScroll:true});
}
const lang=$('.lang');
lang.onclick=()=>{
  en=!en;
  modal.lang=t('th','en');
  modal.setAttribute('aria-label',t('ตอบรับคำเชิญ Pin & Ninja','Pin & Ninja RSVP'));
  lang.textContent=t('EN','ไทย');
  close.setAttribute('aria-label',t('ปิด','Close'));
  fields.food.setAttribute('aria-label',t('อาหารที่แพ้หรือทานไม่ได้','Allergies or dietary needs'));
  modal.querySelectorAll('[data-en]').forEach(el=>{
    if(!el.dataset.th)el.dataset.th=el.textContent;
    el.textContent=t(el.dataset.th,el.dataset.en);
  });
  modal.querySelectorAll('[data-hint]').forEach(el=>{
    if(!el.dataset.th)el.dataset.th=el.placeholder;
    el.placeholder=t(el.dataset.th,el.dataset.hint);
  });
  page(step);
};
modal.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{
  yes=btn.dataset.answer==='yes';
  
  page(1);
});
function fitKeyboard(){
  const view=window.visualViewport;
  if(!modal.open||!view||view.scale!==1)return;
  const keyboard=window.innerHeight-view.height>130;
  modal.classList.toggle('tight',keyboard);
  modal.style.setProperty('--avail',Math.max(155,view.height-18)+'px');
  modal.style.top=keyboard?(2*view.offsetTop+view.height-window.innerHeight)+'px':'';
  const active=document.activeElement;
  if(keyboard&&active?.matches('textarea,input:not([type=radio])')){
    const frame=pages.getBoundingClientRect(),rect=active.getBoundingClientRect();
    if(rect.bottom>frame.bottom)pages.scrollTop+=rect.bottom-frame.bottom+8;
    else if(rect.top<frame.top)pages.scrollTop-=frame.top-rect.top+8;
  }
}
window.visualViewport?.addEventListener('resize',fitKeyboard);
window.visualViewport?.addEventListener('scroll',fitKeyboard);
fields.guest.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.isComposing&&yes){e.preventDefault();fields.phone.focus();}
});
function data(){
 const yes=joining();
 return {yes,name:fields.guest.value.trim(),phone:yes?fields.phone.value.replace(/[\s().-]/g,''):'',
 side:fields.side.value,slot:yes?fields.slot.value:'',count:yes?count:0,
 guests:yes?Array.from({length:count-1},(_,i)=>fields['extra'+(i+1)].value.trim()):[],
 food:yes?fields.food.value.trim():'',wish:fields.wish.value.trim(),website:fields.website.value};
}
function check(p){
 if(!p.name)return error(t('กรุณาใส่ชื่อเล่น','Please enter your nickname.'),fields.guest);
 if(p.yes&&!/^\+?\d{8,15}$/.test(p.phone))return error(t('กรุณาตรวจเบอร์โทรศัพท์อีกครั้ง','Please check your phone number.'),fields.phone);
 const i=p.guests.indexOf('');
 if(i>=0)return error(t('ใส่ชื่อเล่นผู้ติดตามคนที่ '+(i+1),'Please enter guest '+(i+1)+'’s nickname.'),fields['extra'+(i+1)]);
 if(!p.side)return error(t('เลือกว่าคุณเป็นแขกของใคร','Please choose who invited you.'),fields.side[0]);
 if(p.yes&&!p.slot)return error(t('เลือกช่วงที่สะดวกมาร่วมงาน','Please choose when you’ll join us.'),fields.slot[0]);
 return true;
}
open.onclick=()=>{modal.showModal();fitKeyboard();page(step);};
close.onclick=()=>modal.close();
modal.addEventListener('cancel',e=>{if(pending)e.preventDefault();});
back.onclick=()=>page(step-1);
f.oninput=()=>error('');
f.onsubmit=async e=>{
 e.preventDefault();
 if(pending||step===0)return;
 if(step===3){modal.close();return;}
 const p=data();
 if(step===1){if(check(p))page(2);return;}
 if(!endpoint)return;
 if(!check(p))return page(1);
 const serialized=JSON.stringify(p);
 if(attempt!==serialized){
    requestId=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
    attempt=serialized;
 }
 pending=true;
 lang.disabled=send.disabled=back.disabled=close.disabled=fields.wish.disabled=true;
 send.textContent=t('กำลังบันทึก…','Saving…');
 error('');
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),30000);
 try{
   const res=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...p,id:requestId}),signal:controller.signal});
   const r=await res.json();
   if(!res.ok||r.status!=='saved'||r.id!==requestId)throw Error('no confirmation');
   receipt={yes:p.yes,slot:p.slot,count:p.count,name:p.name};
   f.reset();quantity();showFood(false);attempt=requestId='';
   $('.summary').replaceChildren();
   open.textContent=t('บันทึกคำตอบแล้ว ♡','RSVP saved ♡');
   page(3);
 }catch(err){
   error(t('ยังยืนยันการบันทึกไม่ได้ ลองส่งอีกครั้งได้เลย ข้อมูลยังอยู่ครบค่ะ','Could not confirm your reply. Your details are still here. Please retry.'));
   send.textContent=t('ลองส่งอีกครั้ง','Try again');
 }finally{
   clearTimeout(timer);pending=false;
   lang.disabled=send.disabled=back.disabled=close.disabled=fields.wish.disabled=false;
 }
};
quantity();
if(preview)open.click();
})();
