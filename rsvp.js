(() => {
'use strict';
const mode=new URLSearchParams(location.search).get('rsvp'),guestDemo=mode==='progress-preview',preview=mode==='preview'||guestDemo;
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
#pn-reply.details form{height:min(836px,var(--room))}
#pn-reply.details :is(.field,fieldset){margin-top:10px}
#pn-reply.details .field input{min-height:45px;padding-block:8px;margin-top:3px}
#pn-reply.details .foodToggle{margin-top:11px;min-height:45px}
#pn-reply.details .pages{padding-block:10px}
#pn-reply.details footer{padding-block:9px max(12px,env(safe-area-inset-bottom))}
@media(max-height:810px){
 #pn-reply.details .pages>div>h2{font-size:18px}
 #pn-reply.details :is(.field,fieldset){margin-top:8px}
 #pn-reply.details footer{padding-block:7px}
}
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
#pn-reply .phone-note{display:block;margin:6px 0 0;color:var(--soft);font-size:14px;line-height:1.5}
#pn-reply .party{margin:11px 0 12px}
#pn-reply .party-line{font-weight:500;line-height:1.4}
#pn-reply .party-line small{margin-inline-start:8px;font-size:13px}
#pn-reply .guest-stepper{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;background:#fcf3e5;border:1px solid #d6bc98;border-radius:30px;padding:3px;margin-top:6px;color:var(--wine)}
#pn-reply .guest-preview{display:flex;align-items:center;justify-content:center;gap:clamp(6px,2vw,10px);padding:0 4px}
#pn-reply .guest-preview .guest-total{flex:none}
#pn-reply .guest-faces{display:flex;align-items:center;min-width:0;stroke:#5e3c2e;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}
#pn-reply .guest-faces svg{display:block;width:0;min-width:0;height:44px;opacity:0;transform-origin:50% 85%;transform:translateY(5px) scale(.55) rotate(8deg)}
#pn-reply .guest-faces .present{width:42px;opacity:1;transform:none}
@media(prefers-reduced-motion:no-preference){
 #pn-reply .guest-faces svg{transition:width .28s ease-in-out,opacity .16s ease,transform .22s ease-in}
 #pn-reply .guest-faces .present{transition:width .28s ease-in-out,opacity .22s .04s ease,transform .42s cubic-bezier(.26,1.62,.44,1)}
}
#pn-reply .guest-stepper button{border-radius:50%;display:grid;place-items:center;background:var(--wine);color:#fffaf1;cursor:pointer;box-shadow:inset 0 0 0 3px #fcf3e5;-webkit-tap-highlight-color:transparent}
#pn-reply .guest-stepper button:disabled{opacity:1;color:#a9947d;background:#eee2d1;cursor:default}
#pn-reply .guest-stepper button:focus-visible{outline:2px solid var(--wine);outline-offset:1px}
#pn-reply .guest-stepper button:active:not(:disabled){transform:scale(.91);box-shadow:inset 0 0 0 3px #fcf3e5}
#pn-reply .guest-stepper .guest-total{display:flex;align-items:center;justify-content:center;gap:4px;font-size:14px;white-space:nowrap}
#pn-reply .guest-stepper .guest-total b{font-size:21px;font-weight:600;line-height:1;font-variant-numeric:tabular-nums}
#pn-reply .plus{display:grid;gap:7px;margin-top:11px}
#pn-reply .plus label{position:relative}
#pn-reply .plus label b{display:grid;place-items:center;position:absolute;top:50%;left:10px;transform:translateY(-50%);width:25px;height:25px;border-radius:50%;font:500 14px/1 var(--body);color:var(--wine);background:#f6e9d7;pointer-events:none}
#pn-reply .plus input{margin:0;padding:8px 10px 8px 45px;min-height:45px}
@media(max-width:350px){
 #pn-reply .party-line{font-size:15px}
 #pn-reply .party-line small{font-size:12px}
 #pn-reply .guest-stepper .guest-total{gap:3px;font-size:13px}
}
@media(prefers-reduced-motion:no-preference){
 #pn-reply .plus label:not([hidden]){animation:pn-in .25s ease-out}
 #pn-reply .guest-stepper button{transition:transform .15s,background-color .2s}
}
#pn-reply button:active:not(:disabled){transform:translateY(1px);box-shadow:none;filter:brightness(.91)}
@media(hover:hover){#pn-reply .back:hover,#pn-reply .foodToggle:hover{background:#f1dfc2;border-color:#926842}
#pn-reply .send:hover,#pn-reply .accept:hover{background:#5a2e2a}}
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
@media(max-width:360px){#pn-reply .controls{gap:8px}#pn-reply .choose{padding:10px;gap:7px;font-size:15px}#pn-reply .art{width:126px;height:85px}#pn-reply .summary div{font-size:14px}}
@media(max-height:620px){#pn-reply .pages{padding-block:10px}#pn-reply footer{padding-block:9px}#pn-reply .field,#pn-reply fieldset{margin-top:10px}}
#pn-reply.tight header,#pn-reply.tight .meter{display:none}
#pn-reply.tight footer{padding-block:7px}
/* RSVP illustrations sit behind the native radio hit areas. */
#pn-reply :is(.hosts,.times){display:grid;position:relative;margin-top:7px;text-align:center;color:#694934}
#pn-reply :is(.hosts,.times) label{min-width:0;position:relative;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
#pn-reply :is(.hosts,.times) input{position:absolute;inset:0;opacity:0;margin:0;min-height:0;padding:0;height:100%;cursor:pointer;z-index:1;touch-action:manipulation}
#pn-reply :is(.hosts,.times) span{display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.35;height:100%}
#pn-reply :is(.hosts,.times) b{font-weight:500;font-size:clamp(14px,4vw,16px)}
#pn-reply :is(.hosts,.times) input:focus-visible+span{outline:2px solid var(--wine);outline-offset:-3px}
#pn-reply :is(.hosts,.times) input:checked+span{background:#fae9d6;color:var(--wine);box-shadow:inset 0 0 0 1.5px #975343}
#pn-reply :is(.hosts,.times) input:checked+span b{font-weight:600}
#pn-reply .hosts{grid-template-columns:repeat(3,1fr);gap:8px}
#pn-reply .hosts span{padding:4px 0 6px;border-radius:13px;background:#fffdf7;box-shadow:inset 0 0 0 1px #d5ba95}
#pn-reply .hosts span:after{content:"";position:absolute;top:6px;right:6px;width:14px;height:14px;border-radius:50%;background:var(--wine) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='m4 8 3 3 5-6' fill='none' stroke='white' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100%;transform:scale(0)}
#pn-reply .hosts input:checked+span:after{transform:scale(1)}
#pn-reply .hosts span svg{display:block;width:min(86%,81px);height:46px;overflow:visible}
#pn-reply .portrait,#pn-reply .little-love{transform-box:fill-box;transform-origin:50% 85%}
#pn-reply .hosts label:nth-of-type(2),#pn-reply .portrait+.portrait{--lean:-9deg}
#pn-reply .hosts input:checked+span .portrait{transform:rotate(var(--lean,9deg))}
#pn-reply .little-love{transform:scale(.72)}
#pn-reply input:checked+span .little-love{transform:translateY(-1px) scale(1.04)}
#pn-reply .times{grid-template-columns:1fr 1fr;border:1px solid #d6bc98;border-radius:14px;overflow:hidden;background:linear-gradient(#faf0df,#fffdf7 65%)}
#pn-reply .times span{padding:54px 0 8px;gap:1px}
#pn-reply .times label:first-child span{border-top-left-radius:13px}
#pn-reply .times label:nth-child(2) span{border-top-right-radius:13px}
#pn-reply .times label:nth-child(3) span{border-radius:0 0 13px 13px}
#pn-reply .times label:nth-child(2){border-left:1px solid #dfcbab}
#pn-reply .times label:nth-child(3){grid-column:1/-1;border-top:1px solid #dfcbab}
#pn-reply .times label:nth-child(3) span{flex-direction:row;gap:9px;padding:6px;min-height:44px}
#pn-reply .times time{font:500 clamp(13px,3.65vw,15px)/1.3 var(--body);font-variant-numeric:tabular-nums;color:#795439}
#pn-reply .times input:checked+span{background:linear-gradient(#ffedcd,#f9e6d1)}
#pn-reply .times small{margin:0;font-size:clamp(12px,3.35vw,13px);color:var(--soft)}
#pn-reply .times small+b{font-size:clamp(13px,3.85vw,16px);line-height:1.5;text-wrap:balance}
#pn-reply .times input:checked+span small{color:var(--wine);font-weight:500}
#pn-reply .times input:checked+span :is(small,b):first-child:before{content:"";display:inline-block;width:8px;height:4px;border:solid currentColor;border-width:0 0 2px 2px;transform:translateY(-4px) rotate(-45deg);margin-right:6px}
#pn-reply .sky{position:absolute;pointer-events:none;top:11px;left:8%;width:84%;height:42px}
#pn-reply .day-track{display:block;width:100%;height:100%}
#pn-reply .day-track g path{stroke-dasharray:1;stroke-dashoffset:1}
#pn-reply .sky i{position:absolute;left:0;top:39px;width:8px;height:8px;transform:translate(-50%,-50%);background:#fffaf0;border:1.5px solid #b48d60;border-radius:50%}
#pn-reply .sky i:nth-of-type(2){left:50%;top:10px}
#pn-reply .sky i:last-of-type{left:100%}
@property --pn-travel{syntax:"<number>";inherits:false;initial-value:0}
#pn-reply .sun{--pn-travel:0;position:absolute;width:38px;height:38px;top:calc(10px + 29px * var(--pn-travel) * var(--pn-travel));left:calc(50% + 50% * var(--pn-travel));transform:translate(-50%,-50%);filter:drop-shadow(0 0 4px #f4ba5499)}
#pn-reply .times label:first-child:has(:checked)~.sky .sun{--pn-travel:-.58}
#pn-reply .times label:nth-child(2):has(:checked)~.sky .sun{--pn-travel:.58}
#pn-reply .times label:first-child:has(:checked)~.sky g path:first-child,
#pn-reply .times label:nth-child(2):has(:checked)~.sky g path:last-child,
#pn-reply .times label:nth-child(3):has(:checked)~.sky g path{stroke-dashoffset:0}
#pn-reply .times label:nth-child(3):has(:checked)~.sky g path+path{transition-delay:.24s}
@media(hover:hover){
 #pn-reply :is(.hosts,.times) label:hover input:not(:checked)+span{background:#fcf0dc}
}
@media(prefers-reduced-motion:no-preference){
 #pn-reply .hosts span,#pn-reply .portrait,#pn-reply .hosts span:after,#pn-reply .little-love{transition:transform .44s cubic-bezier(.25,1.6,.46,1),background-color .24s,box-shadow .24s}
 #pn-reply .hosts input:active+span{transform:scale(.95)}
 #pn-reply .hosts input:checked+span .portrait{animation:pn-nod .58s ease-out}
 #pn-reply input:checked+span .little-love{animation:pn-heartbeat .64s ease-out}
 #pn-reply .sun{transition:--pn-travel .52s ease-in-out}
 #pn-reply .sun path{animation:pn-rays 28s linear infinite}
 #pn-reply .day-track g path{transition:stroke-dashoffset .42s ease-in-out}
 @keyframes pn-nod{0%{transform:none}44%{transform:translateY(-3px) rotate(var(--lean,9deg)) scale(1.05)}75%{transform:rotate(var(--lean,9deg)) scale(.97)}}
 @keyframes pn-heartbeat{0%{transform:scale(.4)}55%{transform:translateY(0) scale(1.23)}}
 @keyframes pn-rays{to{transform:rotate(360deg)}}
}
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
 #pn-reply .wish-paper{padding:12px}
 #pn-reply .wish-paper p{font-size:13px}
}
@media(prefers-reduced-motion:no-preference){
 #pn-reply .wish-paper path{stroke-dasharray:1;animation:pn-wish-ink 1.1s ease-in-out both}
 @keyframes pn-wish-ink{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
}
#pn-reply .thanks{padding-block:4px}
#pn-reply .thanks svg{width:53px}
#pn-reply .reply-actions{display:grid;gap:9px;margin-top:18px}
#pn-reply .reply-actions button,#pn-reply .loading-reply button,#pn-reply .reload-reply{border-radius:12px;border:1px solid #b08d6a;padding:9px 12px;font-weight:500;min-height:46px}
#pn-reply .reply-actions .modify,#pn-reply .retry-read,#pn-reply .reload-reply{color:#fffaf0;background:var(--wine);border-color:var(--wine);width:100%}
#pn-reply .reply-actions .forget,#pn-reply .cancel-remove{border:0;color:var(--soft);font-size:14px;text-decoration:underline;text-underline-offset:4px}
#pn-reply .reply-actions .edit-note{padding:2px 0 0;margin:0;border:0}
#pn-reply .forget-confirm{font-size:14px}
#pn-reply .forget-confirm button{margin:10px 4px 0}
#pn-reply .copy-info{font-size:14px;color:#466743}
#pn-reply .copy-info:empty{display:none}
#pn-reply .loading-reply{text-align:center;padding-block:22px}
#pn-reply .loading-reply p{margin:12px 0}
#pn-reply .loading-reply button{width:100%;margin-top:10px}
#pn-reply .change-choice{color:var(--wine);font-size:15px;text-decoration:underline;text-underline-offset:4px}
#pn-reply .reload-reply{margin:0 0 10px}
#pn-reply .note.saved-before{font-size:14px}
#pn-reply .guest-progress{position:relative;max-width:340px;margin:18px auto 6px;padding:12px 15px 16px;background:linear-gradient(115deg,#f7ebd9,#fcf5e8);border:1px solid #e7d3b8;border-radius:15px;color:#704a35;text-align:center}
#pn-reply .guest-position{font-size:16px;line-height:1.5;color:var(--wine);font-weight:500;text-wrap:balance}
#pn-reply .guest-progress .guest-position:empty{display:none}
#pn-reply .guest-position strong{font:italic 600 26px/1.2 Georgia,serif;display:inline-block;white-space:nowrap;margin-inline:3px}
#pn-reply .guest-stats{display:flex;align-items:baseline;justify-content:space-between;font-size:14px;line-height:1.45;gap:6px;margin:3px 0 10px}
#pn-reply .guest-stats b{font:500 19px/1.3 Georgia,serif;color:var(--wine);font-variant-numeric:tabular-nums}
#pn-reply .guest-rail{background:#e4d3bd;height:5px;border-radius:9px;margin-inline:5px}
#pn-reply .guest-rail i{display:block;border-radius:9px;position:relative;height:100%;background:linear-gradient(90deg,#c49661,#88483c);width:0;transition:width 1.1s cubic-bezier(.22,.75,.25,1)}
#pn-reply .guest-rail i:after{content:'♥';position:absolute;top:50%;right:0;transform:translate(50%,-50%);font:18px/1 Georgia,serif;color:#853e39;text-shadow:0 0 2px #fff8ed}
#pn-reply .guest-demo{font-size:13px;color:#86542e;margin:0 0 8px}
@media(prefers-reduced-motion:reduce){#pn-reply .guest-rail i{transition:none}}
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
   <button type="button" class="change-choice" hidden></button>
   <input hidden tabindex="-1" name="website" autocomplete="off">
   <label class="field"><span data-en="Nickname">ชื่อเล่น</span><input name="guest" maxlength="100" autocomplete="nickname" placeholder="ชื่อที่ปิ่นหรือนินจาใช้เรียกคุณ" data-hint="What do Ninja and Pin call you?" enterkeyhint="next" required></label>
   <label class="phone field"><span data-en="Mobile number">เบอร์โทรศัพท์</span><input name="phone" type="tel" inputmode="numeric" aria-describedby="pn-phone-note" autocomplete="tel-national" placeholder="เช่น 081-234-5678" data-hint="e.g. 081-234-5678" maxlength="10" pattern="[0-9]{8,10}" enterkeyhint="done" required></label>
   <small hidden class="phone-note" id="pn-phone-note" data-en="We use your number to prevent duplicate replies.">ใช้เบอร์โทรเพื่อป้องกันการตอบซ้ำ</small>
   <div class="party">
    <div class="party-line" role="group" aria-labelledby="pn-size-label">
     <div id="pn-size-label"><span data-en="Party size">มากันกี่คน</span><small data-en="Including you">นับรวมคุณด้วย</small></div>
     <div class="guest-stepper">
      <button class="fewer" type="button" aria-controls="pn-guests"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>
      <div class="guest-preview">
       <div class="guest-faces" aria-hidden="true">
        <svg viewBox="3 2 42 44">
         <path fill="#93a28a" d="M8 42Q11 34 24 34T40 42Q24 47 8 42Z"/>
         <path fill="#fffbef" d="m16 36 8 7 8-7"/>
         <path fill="#ffe7cd" d="M10 22C4 20 4 29 11 29C14 40 34 40 37 29C44 29 44 20 38 22V15H10Z"/>
         <path fill="#704934" d="M10 24Q5 18 10 12Q11 8 18 8Q24 3 32 8Q42 9 38 24L34 18Q29 19 25 15Q23 20 14 21L15 17Z"/>
         <path d="M14 13Q17 10 20 11M24 10Q28 9 30 11" fill="none" stroke="#b37b54"/>
         <use href="#pn-smile"/>
        </svg>
        <svg viewBox="3 2 42 44">
         <path fill="#905b41" d="M6 36Q9 31 8 22C6 0 41 0 40 22Q39 30 42 36Q37 41 24 40T6 36Z"/>
         <path fill="#d3978c" d="M10 42Q12 35 24 34Q36 35 38 42Q24 47 10 42Z"/>
         <path fill="#fff8e6" d="M17 36Q19 43 24 38Q29 43 31 36Z"/>
         <path fill="#ffebd6" d="M11 22Q20 21 24 14Q29 20 37 21C40 43 8 43 11 22Z"/>
         <use href="#pn-smile"/>
         <path fill="#fff5d5" stroke="#955d39" stroke-width="1" d="M35 13C32 8 29 13 33 15C28 17 33 21 35 17C37 21 42 17 37 15C41 13 37 9 35 13Z"/>
         <circle cx="35" cy="15" r="1.3" fill="#dca951" stroke="none"/>
        </svg>
        <svg viewBox="3 2 42 44">
         <path fill="#deb378" d="M9 42Q12 34 24 34T39 42Q24 47 9 42Z"/>
         <path fill="#fff9ee" d="m17 36 7 7 7-7Z"/>
         <path fill="#f6d2b0" d="M10 21C4 19 4 29 11 29Q13 37 24 37T37 29C44 29 44 19 38 21V15H10Z"/>
         <path fill="#513832" d="M10 23Q4 20 9 14Q8 8 15 9Q19 3 24 7Q30 3 34 9Q40 8 39 14Q44 21 38 23L35 18Q31 20 28 17Q24 21 20 17Q16 20 13 18Z"/>
         <use href="#pn-smile"/>
         <g fill="none" stroke-width="1.2"><circle cx="17" cy="25" r="5.3"/><circle cx="31" cy="25" r="5.3"/><path d="M22.3 25Q24 23 25.7 25"/></g>
        </svg>
        <svg viewBox="3 2 42 44">
         <path fill="#604233" d="M10 19C-2 17 6 4 14 12Q25 5 34 12C42 4 50 17 38 19Q41 32 33 33H15Q7 32 10 19Z"/>
         <path fill="#9e8ca2" d="M10 42Q13 34 24 34T38 42Q24 47 10 42Z"/>
         <path fill="#ffe8d0" d="M10 22Q17 23 19 17L21 21Q27 21 30 16Q32 22 38 22C39 42 9 42 10 22Z"/>
         <use href="#pn-smile"/>
         <path d="M12 16Q24 6 36 16" stroke="#e6bb8a" fill="none" stroke-width="2"/>
         <path fill="#f0beaa" stroke-width="1" d="M15 12Q7 4 9 14L15 13Q22 19 20 10Z"/>
        </svg>
       </div>
       <div class="guest-total" role="status" aria-atomic="true"><b></b> <span></span></div>
      </div>
      <button class="more" type="button" aria-controls="pn-guests"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button>
     </div>
    </div>
    <fieldset id="pn-guests" hidden>
     <legend data-en="Other guests’ nicknames">ชื่อเล่นคนที่มาด้วย</legend>
     <div class="plus"></div>
    </fieldset>
   </div>
   <fieldset><legend data-en="Guest of">คุณเป็นแขกของใคร</legend>
   <div class="hosts">
    <svg aria-hidden="true" width="0" height="0" style="position:absolute">
     <defs>
      <g id="pn-pin" stroke="#654030" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
       <path fill="#fffdf7" stroke="#b6946a" d="M12 18Q4 21 3 43L14 41 21 45 32 42 45 44Q43 20 35 17"/>
       <circle cx="24" cy="10" r="8" fill="#714939"/>
       <path d="M11 41Q13 34 24 34T37 41Q25 46 11 41Z" fill="#fffdf8"/>
       <path d="M10 23Q8 8 24 8T38 23V29Q38 36 24 37T10 23Z" fill="#ffebd6"/>
       <path d="M10 25C3 5 29 3 33 12Q43 14 38 26Q31 24 30 16Q26 23 10 25Z" fill="#714939"/>
       <path d="M13 15Q19 8 27 11" stroke="#c28c69" fill="none"/>
       <g fill="#fff8e9" stroke="#a7754e" stroke-width="1">
        <path d="M12 12C6 7 4 14 9 15C4 19 12 22 12 17C15 22 20 16 15 14C20 11 13 7 12 12Z"/>
        <circle cx="12" cy="14.5" r="1.6" fill="#e6b569"/>
        <circle cx="10" cy="31" r="1.9"/><circle cx="38" cy="31" r="1.9"/>
       </g>
       <use href="#pn-smile"/>
      </g>
      <g id="pn-ninja" stroke="#57382b" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
       <path d="M9 42Q12 34 24 34T39 42Q24 46 9 42Z" fill="#79513a"/>
       <path fill="#fff9ee" d="M16 36 24 44 32 36Z"/>
       <path fill="#ffe5cc" d="M10 21C3 19 5 30 11 29Q14 37 24 37T37 29C43 29 45 19 38 21V15H10Z"/>
       <path fill="#583a30" d="M10 24Q3 15 11 10Q10 6 16 7C22 2 32 6 33 9Q44 8 38 24L33 16Q31 20 24 21L26 17Q21 21 15 21L16 17Z"/>
       <path d="M15 12Q20 8 25 9M29 10Q33 11 34 14" stroke="#ac775a" fill="none"/>
       <path fill="#994c46" d="M24 40 19 37Q17 40 19 43L24 41 29 43Q31 40 29 37Z"/>
       <use href="#pn-smile"/>
      </g>
      <g id="pn-smile" fill="none">
       <path d="M15 29h2m14 0h2" stroke="#eeae97" stroke-width="2.8"/>
       <path d="M16 25q2 3 4 0m8 0q2 3 4 0M21 30q3 3 6 0"/>
      </g>
     </defs>
    </svg>
    <label><input type="radio" name="side" value="ปิ่น"><span>
      <svg viewBox="0 0 84 50" aria-hidden="true"><g class="portrait"><use href="#pn-pin" x="18" y="1"/></g></svg>
      <b data-en="Pin">ปิ่น</b></span></label>
    <label><input type="radio" name="side" value="นินจา"><span>
      <svg viewBox="0 0 84 50" aria-hidden="true"><g class="portrait"><use href="#pn-ninja" x="18" y="1"/></g></svg>
      <b data-en="Ninja">นินจา</b></span></label>
    <label><input type="radio" name="side" value="ทั้งคู่"><span>
      <svg viewBox="0 0 84 50" aria-hidden="true">
        <g class="portrait"><use href="#pn-pin" transform="translate(3 7) scale(.88)"/></g>
        <g class="portrait"><use href="#pn-ninja" transform="translate(39 7) scale(.88)"/></g>
        <path class="little-love" fill="#ad534d" d="M42 11C25 0 42-2 42 5C43-2 59 0 42 11Z"/>
      </svg>
      <b data-en="Both">ทั้งคู่</b></span></label>
   </div></fieldset>
   <div class="joining">
   <fieldset><legend data-en="When will you join us?">สะดวกมาช่วงไหน</legend>
   <div class="times">
    <label><input type="radio" name="slot" value="เช้า"><span><small data-en="Morning">ช่วงเช้า</small><b data-en="Engagement">งานหมั้น</b><time></time></span></label>
    <label><input type="radio" name="slot" value="กลางวัน"><span><small data-en="Lunchtime">ช่วงกลางวัน</small><b data-en="Wedding reception">งานฉลองมงคลสมรส</b><time></time></span></label>
    <label><input type="radio" name="slot" value="ทั้งสองช่วง"><span><b data-en="Both">ทั้งสองช่วง</b><time></time></span></label>
    <div class="sky" aria-hidden="true">
     <svg class="day-track" viewBox="0 0 300 42" preserveAspectRatio="none" fill="none" stroke-linecap="round">
      <path d="M1 39 Q150 -19 299 39" stroke="#bd9d75" stroke-width="1.6" stroke-dasharray="2 5"/>
      <g stroke="#c48433" stroke-width="3">
       <path pathLength="1" d="M1 39 Q75.5 10 150 10"/>
       <path pathLength="1" d="M150 10 Q224.5 10 299 39"/>
      </g>
     </svg>
     <i></i><i></i><i></i>
     <svg class="sun" viewBox="-20 -20 40 40">
      <circle r="12" fill="#fff7db"/><circle r="9" fill="#f5bf61" stroke="#c4873a" stroke-width="1.25"/>
      <path stroke="#c4873a" stroke-width="1.9" stroke-linecap="round" d="M0-13V-17M0 13V17M13 0H17M-13 0H-17M9.2 9.2l3 3M-9.2-9.2l-3-3M9.2-9.2l3-3M-9.2 9.2l-3 3"/>
     </svg>
    </div>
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
    <div class="reply-actions">
      <button class="modify" type="button" data-en="Edit my RSVP">แก้ไขคำตอบ</button>
      <button class="copy-reply" type="button" data-en="Copy private edit link">คัดลอกลิงก์แก้ไข</button>
      <input class="link-text" readonly hidden aria-label="ลิงก์แก้ไขส่วนตัว" autocomplete="off">
      <div class="copy-info" role="status"></div>
      <p class="edit-note" data-en="Keep this link private. Anyone with it can view and change your RSVP.">เก็บลิงก์ไว้ใช้กับเครื่องอื่น ใครที่มีลิงก์นี้จะดูและแก้คำตอบของคุณได้</p>
      <button class="forget" type="button" data-en="Remove edit link from this device">ลบลิงก์แก้ไขออกจากเครื่องนี้</button>
      <div hidden class="forget-confirm">
        <p data-en="Your reply stays saved. Copy the link first to edit it later.">คำตอบที่ส่งไว้จะยังอยู่ หากต้องการแก้ไขภายหลัง กรุณาคัดลอกลิงก์เก็บไว้ก่อน</p>
        <button class="remove" type="button" data-en="Remove link">ยืนยันลบลิงก์</button>
        <button class="cancel-remove" type="button" data-en="Cancel">ยกเลิก</button>
      </div>
    </div>
  </div>
  <div class="loading-reply" hidden>
    <h2 tabindex="-1" role="status"></h2>
    <p></p>
    <button type="button" hidden class="retry-read" data-en="Try again">ลองอีกครั้ง</button>
    <button type="button" hidden class="exit-read" data-en="Back to invitation">กลับไปที่การ์ด</button>
  </div>
 </div>
 <footer hidden><p class="notice" hidden role="alert"></p><button type="button" hidden class="reload-reply" data-en="Load latest reply">โหลดคำตอบล่าสุด</button><div class="controls"><button type="button" class="back" data-en="Back">ย้อนกลับ</button><button type="submit" class="send">ถัดไป</button></div></footer>
</form>`;
document.body.append(modal);

const $=s=>modal.querySelector(s), f=$('form'), fields=f.elements;
const pages=$('.pages'), send=$('.send'), back=$('.back'), close=$('.x'), notice=$('.notice');
const open=area.querySelector('button');
let step=0,count=1,pending=false,yes=false,en=false,receipt;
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
const guestFaces=[...$('.guest-faces').children];
const maxParty=4, fewer=$('.fewer'), more=$('.more'), total=$('.guest-stepper .guest-total');
const companions=Array.from({length:maxParty-1},(_,index)=>{
  const n=index+1;
  const label=document.createElement('label');
  label.innerHTML='<b aria-hidden="true">'+(index+2)+'</b><input name="extra'+n+'" maxlength="100" autocomplete="off" required>';
  $('.plus').append(label);
  const input=label.querySelector('input');
  input.addEventListener('keydown',event=>{
    if(event.key!=='Enter'||event.isComposing)return;
    event.preventDefault();
    if(n<count-1)fields['extra'+(n+1)].focus();
    else input.blur();
  });
  return input;
});
function quantity(next=count){
  const previous=count;
  count=Math.min(maxParty,Math.max(1,next));
  guestFaces.forEach((face,index)=>face.classList.toggle('present',index<count));
  fewer.disabled=count===1;
  more.disabled=count===maxParty;
  fewer.setAttribute('aria-label',t('ลดจำนวนคน','Remove a guest'));
  more.setAttribute('aria-label',t('เพิ่มจำนวนคน','Add a guest'));
  const number=total.querySelector('b');
  number.textContent=count;
  total.querySelector('span').textContent=t('คน',count===1?'guest':'guests');
  if(previous!==count&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const y=previous<count?6:-6;
    number.animate?.([{opacity:.25,transform:'translateY('+y+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:210,easing:'ease-out'});
  }
  $('#pn-guests').hidden=count===1;
  companions.forEach((input,i)=>{
    input.disabled=input.parentElement.hidden=i>=count-1;
    input.placeholder=t('ชื่อเล่น','Nickname');
    input.setAttribute('aria-label',t('ชื่อเล่นคนที่ '+(i+2),'Guest '+(i+2)+' nickname'));
    input.enterKeyHint=i<count-2?'next':'done';
  });
}
fewer.onclick=()=>{error('');quantity(count-1);};
more.onclick=()=>{error('');quantity(count+1);};
function showFood(visible){
  $('.foodToggle').setAttribute('aria-expanded',String(visible));
  $('.foodToggle b').textContent=visible?'−':'+';
  $('.foodBox').hidden=!visible;
  if(visible)fields.food.focus();
  else if(fields.food.value.trim()) $('.foodToggle b').textContent='✓';
}
$('.foodToggle').onclick=()=>showFood($('.foodBox').hidden);
const translate={'นินจา':'Ninja','ปิ่น':'Pin','ทั้งคู่':'Both','เช้า':'Engagement','กลางวัน':'Wedding reception','ทั้งสองช่วง':'Engagement & reception'};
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
const slotName=v=>t({'เช้า':'งานหมั้น','กลางวัน':'งานฉลองมงคลสมรส','ทั้งสองช่วง':'งานหมั้นและงานฉลองมงคลสมรส'}[v],translate[v]);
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
  $('.party').hidden=$('.joining').hidden=!yes;
  $('.phone-note').hidden=yes;
  send.disabled=!endpoint&&index===2;
  back.hidden=index===3;
  send.textContent=['',t('ตรวจคำตอบ','Review'),endpoint?t('ยืนยันคำตอบ','Confirm RSVP'):t('ตัวอย่างเท่านั้น','Preview only'),t('กลับไปที่การ์ด','Back to invitation')][index];
  if(index===2)summary(data());
  if(index===3){
    $('.thanks h2').textContent=t('ขอบคุณนะครับ/ค่ะ','Thank you, '+receipt.name);
    $('.thanks p').textContent=receipt.yes
      ?t('คุณ'+receipt.name+' · '+receipt.count+' คน\n'+slotName(receipt.slot)+'\n'+slotTimes[receipt.slot]+' น.\nแล้วเจอกันวันที่ 28 มีนาคมนะครับ/ค่ะ','RSVP saved · '+slotName(receipt.slot)+' × '+receipt.count+'\n'+slotTimes[receipt.slot]+'\nSee you on 28 March!')
      :t('ได้รับคำตอบแล้ว ขอบคุณที่ส่งความยินดีมาให้เราครับ/ค่ะ','Reply saved. Thank you for thinking of us!');
  }
  renderTools();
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
  quantity();
  if(step===4){if(access)loadReply();else modal.close();return;}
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
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();fields.phone.focus();}
});
// Strip separators before applying the limit, including for pasted Thai numbers.
const phoneInput=fields.phone;
const phoneDigits=value=>value.normalize('NFKC')
  .replace(/[๐-๙]/g,d=>String(d.charCodeAt(0)-0x0e50))
  .replace(/[^\d+]/g,'').replace(/^\+66(?:0)?(?=\d{8,9}$)/,'0').replace(/\D/g,'');
phoneInput.addEventListener('paste',event=>{
  if(!event.clipboardData)return;
  event.preventDefault();
  const digits=phoneDigits(event.clipboardData.getData('text/plain'));
  const start=phoneInput.selectionStart,end=phoneInput.selectionEnd;
  const room=phoneInput.maxLength-phoneInput.value.length+end-start;
  if(!digits||room<=0)return;
  phoneInput.setRangeText(digits.slice(0,room),start,end,'end');
  phoneInput.dispatchEvent(new Event('input',{bubbles:true}));
});
phoneInput.addEventListener('input',()=>{
  const clean=phoneDigits(phoneInput.value).slice(0,phoneInput.maxLength);
  if(clean===phoneInput.value)return;
  const cursor=phoneDigits(phoneInput.value.slice(0,phoneInput.selectionStart)).length;
  phoneInput.value=clean;
  phoneInput.setSelectionRange(cursor,cursor);
});
function data(){
 const yes=joining();
 return {yes,name:fields.guest.value.trim(),phone:phoneInput.value,
 side:fields.side.value,slot:yes?fields.slot.value:'',count:yes?count:0,
 guests:yes?Array.from({length:count-1},(_,i)=>fields['extra'+(i+1)].value.trim()):[],
 food:yes?fields.food.value.trim():'',wish:fields.wish.value.trim(),website:fields.website.value};
}
function check(p){
 if(!p.name)return error(t('กรุณาใส่ชื่อเล่น','Please enter your nickname.'),fields.guest);
 if(!/^\d{8,10}$/.test(p.phone))return error(t('กรุณากรอกเบอร์โทรศัพท์ 8–10 หลัก','Enter a phone number with 8–10 digits.'),fields.phone);
 const i=p.guests.indexOf('');
 if(i>=0)return error(t('กรุณาใส่ชื่อเล่นคนที่ '+(i+2),'Please enter guest '+(i+2)+'’s nickname.'),fields['extra'+(i+1)]);
 if(!p.side)return error(t('เลือกว่าคุณเป็นแขกของใคร','Please choose who invited you.'),fields.side[0]);
 if(p.yes&&!p.slot)return error(t('เลือกช่วงที่สะดวกมาร่วมงาน','Please choose when you’ll join us.'),fields.slot[0]);
 return true;
}
const deviceKey='pn.rsvp.20270328.v2';
const pattern=/^[a-f0-9]{32}\.[a-f0-9]{64}$/;
const randomHex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>v.toString(16).padStart(2,'0')).join('');
const getDevice=()=>{try{return localStorage.getItem(deviceKey)||'';}catch{return '';}};
const remember=value=>{try{if(value)localStorage.setItem(deviceKey,value);else localStorage.removeItem(deviceKey);return getDevice()===value;}catch{return false;}};
const fromURL=location.hash.startsWith('#edit=')?location.hash.slice(6):'';
if(fromURL)history.replaceState(null,'',location.pathname+location.search+'#rsvp');
let access=preview?'':fromURL||getDevice(),revision='',storedOK=true,changed=false;
const invite=location.origin+location.pathname.replace(/index\.html$/,'')+'?v=edit2';
const originalButton=open.innerHTML;
const savedLabel=()=>{
  if(access&&!preview)open.textContent=t('ดูหรือแก้ไขคำตอบ','View or edit RSVP');
  else open.innerHTML=originalButton;
};
const linkBox=$('.link-text'),copyInfo=$('.copy-info'),changeChoice=$('.change-choice'),reloadReply=$('.reload-reply');
function clearCopied(){
  linkBox.hidden=true;linkBox.value='';copyInfo.textContent='';
  $('.forget-confirm').hidden=true;
  $('.forget').hidden=!storedOK;
}
const guestMarkup='<div class="guest-progress" hidden><div class="guest-position"></div><div class="guest-stats"><span></span><span><b></b> / 200</span></div><div class="guest-rail" role="progressbar" aria-valuemin="0" aria-valuemax="200"><i></i></div></div>';
$('.intro').insertAdjacentHTML('beforeend',guestMarkup);
$('.thanks .date').insertAdjacentHTML('beforebegin',guestMarkup);
let publicCount=null,ownProgress=null,readingCount=false;
function renderProgress(){
  const personal=step===3;
  const el=personal?$('.thanks .guest-progress'):$('.intro .guest-progress');
  const info=personal?ownProgress:publicCount;
  el.hidden=true;
  if(!info||!Number.isSafeInteger(info.total)||info.total<0||info.goal!==200)return;
  const {total,goal,start,end}=info;
  const position=el.querySelector('.guest-position');
  position.replaceChildren();
  if(personal&&receipt?.yes&&Number.isInteger(start)&&start>0&&end<=total&&end-start+1===receipt.count){
    const single=start===end,num=document.createElement('strong');
    num.textContent=single?String(start):start+'–'+end;
    position.append(single?t('คุณเป็นแขกคนที่ ','You’re guest '):t('คุณและผู้ติดตามอยู่ลำดับที่ ','Your group is '),num);
  }
  const caption=t('ยืนยันมาร่วมงานแล้ว','Confirmed guests');
  el.querySelector('.guest-stats span').textContent=caption;
  el.querySelector('.guest-stats b').textContent=String(total);
  const rail=el.querySelector('.guest-rail');
  rail.setAttribute('aria-label',caption);
  rail.setAttribute('aria-valuenow',String(Math.min(total,goal)));
  rail.setAttribute('aria-valuetext',total+t(' จาก ',' of ')+goal+t(' คน',' guests'));
  el.hidden=false;
  const fill=el.querySelector('i');
  fill.style.width='0%';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{fill.style.width=Math.min(100,total*100/goal)+'%';}));
}
async function readGuestCount(){
  if(!endpoint||readingCount)return;
  readingCount=true;
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10500);
  try{
    const res=await fetch(endpoint,{method:'POST',body:JSON.stringify({op:'progress'}),credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:controller.signal});
    const r=await res.json();
    if(res.ok&&r.status==='progress')publicCount=r.progress;
    else publicCount=null;
  }catch{publicCount=null;}
  finally{clearTimeout(timer);readingCount=false;if(step===0)renderProgress();}
}
function renderTools(){
  if(step===0||step===3)renderProgress();
  reloadReply.hidden=true;
  if(step===3){
    clearCopied();
    if(!storedOK)copyInfo.textContent=t('บันทึกลิงก์แก้ไขในเครื่องนี้ไม่ได้ กรุณาคัดลอกลิงก์เก็บไว้','This browser couldn’t save your edit link. Please copy it for later.');
    if(changed)$('.thanks h2').textContent=t('แก้ไขคำตอบแล้วครับ/ค่ะ','Your reply has been updated');
  }
  if(step===2&&revision)send.textContent=t('บันทึกการแก้ไข','Save changes');
  changeChoice.hidden=!revision;
  changeChoice.textContent=yes?t('เปลี่ยนเป็นมาไม่ได้','Change to not attending'):t('เปลี่ยนเป็นมาร่วมงาน','Change to attending');
  savedLabel();
}
async function api(op,p={}){
  const [id,key]=access.split('.');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),35000);
  try{
    const result=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',
      headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...p,op,id,key,version:revision}),signal:controller.signal});
    if(!result.ok)throw Error('network');
    const r=await result.json();
    if((r.status==='saved'||r.status==='loaded')&&(r.id!==id||!r.version))throw Error('unconfirmed');
    return r;
  }finally{clearTimeout(timer);}
}
function populate(p){
  f.reset();
  yes=p.yes;
  fields.guest.value=p.name;
  const savedPhone=phoneDigits(String(p.phone||''));
  phoneInput.value=savedPhone.length<=phoneInput.maxLength?savedPhone:'';
  fields.side.value=p.side;
  fields.slot.value=p.slot||'';
  fields.food.value=p.food||'';
  fields.wish.value=p.wish||'';
  quantity(yes?p.count:1);
  companions.forEach((el,i)=>{el.value=p.guests[i]||'';});
  $('.foodToggle').setAttribute('aria-expanded',String(!!p.food));
  $('.foodToggle b').textContent=p.food?'−':'+';
  $('.foodBox').hidden=!p.food;
}
function readState(title,msg,retry=false){
  step=4;
  [...pages.children].forEach((node,i)=>node.hidden=i!==4);
  $('.meter').hidden=$('footer').hidden=true;
  modal.classList.remove('details');
  $('.loading-reply h2').textContent=title;
  $('.loading-reply p').textContent=msg;
  $('.retry-read').hidden=!retry;
  $('.exit-read').hidden=!msg;
  pages.scrollTop=0;
  $('.loading-reply h2').focus({preventScroll:true});
}
async function loadReply(){
  if(pending||!endpoint)return;
  pending=true;lang.disabled=true;
  readState(t('กำลังเปิดคำตอบ…','Opening your RSVP…'),'');
  try{
    const r=pattern.test(access)?await api('load'):{status:'denied'};
    if(r.status==='denied'){
      if(getDevice()===access)remember('');
      access=getDevice();revision='';receipt=null;savedLabel();
      readState(t('เปิดคำตอบไม่ได้','Link unavailable'),t('กรุณาใช้ลิงก์ล่าสุด หรือติดต่อปิ่นหรือนินจาเพื่อขอลิงก์ใหม่','Please use your latest link or contact Pin or Ninja for a replacement.'));
      return;
    }
    if(r.status!=='loaded'||!r.data)throw Error('load');
    revision=r.version;storedOK=remember(access);changed=false;
    receipt=r.data;ownProgress=r.progress||null;
    populate(receipt);
    page(3);
  }catch{
    readState(t('ยังเปิดคำตอบไม่ได้','Could not load your RSVP'),t('ตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง','Check your connection and try again.'),true);
  }finally{lang.disabled=false;pending=false;}
}
$('.retry-read').onclick=loadReply;
$('.exit-read').onclick=()=>modal.close();
reloadReply.onclick=loadReply;
$('.modify').onclick=()=>{populate(receipt);page(1);};
changeChoice.onclick=()=>{yes=!yes;page(1);};
$('.copy-reply').onclick=async()=>{
  const value=invite+'#edit='+access;
  try{
    await navigator.clipboard.writeText(value);
    copyInfo.textContent=t('คัดลอกลิงก์แล้ว','Link copied');
  }catch{
    linkBox.hidden=false;linkBox.value=value;linkBox.focus();linkBox.select();
    copyInfo.textContent=t('เลือกข้อความแล้วกดคัดลอก','Select the link and copy it');
  }
};
$('.forget').onclick=()=>{$('.forget-confirm').hidden=false;$('.forget').hidden=true;$('.remove').focus();};
$('.cancel-remove').onclick=clearCopied;
$('.remove').onclick=()=>{
  if(getDevice()===access&&!remember('')){copyInfo.textContent=t('กรุณาล้างข้อมูลเว็บไซต์ในเบราว์เซอร์','Clear site data in your browser.');return;}
  access='';revision='';receipt=null;changed=false;yes=false;
  clearCopied();f.reset();quantity(1);showFood(false);$('.summary').replaceChildren();
  $('.thanks p').textContent='';$('.thanks h2').textContent='';
  modal.close();step=0;savedLabel();
};
open.onclick=()=>{
  modal.showModal();fitKeyboard();
  if(access&&(step===3||step===4||step===0&&!revision))loadReply();
  else {page(step===4?0:step);if(step===0)readGuestCount();}
};
close.onclick=()=>modal.close();
modal.addEventListener('cancel',e=>{if(pending)e.preventDefault();});
back.onclick=()=>page(step-1);
f.oninput=()=>error('');
f.onsubmit=async e=>{
  e.preventDefault();
  if(pending||step===0||step===4)return;
  if(step===3){modal.close();return;}
  const p=data();
  if(step===1){if(check(p))page(2);return;}
  if(!endpoint)return;
  if(!check(p))return page(1);
  if(!access)access=randomHex(16)+'.'+randomHex(32);
  const editing=!!revision;
  if(!editing)storedOK=remember(access);
  pending=true;
  lang.disabled=send.disabled=back.disabled=close.disabled=fields.wish.disabled=true;
  send.textContent=t('กำลังบันทึก…','Saving…');
  error('');
  try{
    const r=await api(editing?'edit':'create',p);
    if(r.status==='duplicate'){
      if(!editing){if(getDevice()===access)remember('');access='';savedLabel();}
      error(t('บันทึกเบอร์นี้ซ้ำไม่ได้ ใช้ลิงก์แก้ไขเดิม หรือติดต่อปิ่นหรือนินจา','Cannot use this number twice. Use your private link or contact Pin or Ninja.'));
      return;
    }
    if(r.status==='conflict'||r.status==='denied'){
      error(t('มีการแก้ไขจากอีกเครื่อง หรือลิงก์นี้ใช้ไม่ได้แล้ว กรุณาโหลดคำตอบล่าสุด','Your reply changed elsewhere or the link was replaced. Reload to continue.'));
      reloadReply.hidden=false;
      return;
    }
    if(r.status!=='saved')throw Error('save');
    revision=r.version;storedOK=remember(access);changed=editing;
    receipt=p;ownProgress=r.progress||null;
    f.reset();quantity(1);showFood(false);
    $('.summary').replaceChildren();
    page(3);
  }catch{
    error(t('ยังยืนยันการบันทึกไม่ได้ ลองส่งอีกครั้งได้เลย ข้อมูลยังอยู่ครบค่ะ','Could not confirm your reply. Your details are still here. Please retry.'));
  }finally{
    unlockForm();
    if(step===2)send.textContent=editing?t('บันทึกการแก้ไข','Save changes'):t('ยืนยันคำตอบ','Confirm RSVP');
    if(!reloadReply.hidden)send.disabled=true;
  }
};
function unlockForm(){
  pending=false;
  lang.disabled=send.disabled=back.disabled=close.disabled=fields.wish.disabled=false;
}
quantity();
savedLabel();
if(guestDemo){
  receipt={yes:true,name:'ตัวอย่าง',count:3,slot:'ทั้งสองช่วง'};
  ownProgress={total:26,start:24,end:26,goal:200};
  $('.reply-actions').hidden=true;
  $('.thanks').insertAdjacentHTML('afterbegin','<div class="guest-demo" data-en="Preview only · Sample guest count">ตัวอย่างเท่านั้น · จำนวนแขกสมมติ</div>');
  step=3;
  open.textContent='ดูตัวอย่างลำดับแขก';
}
if(preview||fromURL)open.click();
})();