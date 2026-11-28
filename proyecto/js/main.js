(function(){
var D=document,W=window,cfg=W.SITE_CONFIG||{};
var reduce=W.matchMedia("(prefers-reduced-motion: reduce)").matches;
var lang="es";
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function $(s,r){return (r||D).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))}
function t(k){return W.I18N[lang][k]||k}

var projects={
 reportes:{tkey:"p.rep.t",tags:["ASP.NET MVC","DevExpress Reports","SQL Server"],url:null,layers:["datos","net"]},
 libreria:{tkey:"p.libr.t",tags:["React 18","Vite","Tailwind","API .NET","DevExpress viewer"],url:null,layers:["net","react"]},
 stockiq:{title:"StockIQ",tags:["SQL Server","T-SQL","Modelado de datos"],url:"https://github.com/Mistery-Machine",layers:["datos"]},
 pawstore:{title:"PawStore",tags:["React","Vite","JSON","useState"],url:"https://github.com/Mistery-Machine/PawStore",layers:["react"]}
};
var stackData={
 react:{tools:["React 18","JavaScript","Vite","Tailwind","React Router"],projects:["libreria","pawstore"]},
 net:{tools:["ASP.NET MVC","API en .NET","DevExpress Reports","Visual Studio"],projects:["reportes","libreria"]},
 datos:{tools:["SQL Server","T-SQL","Power BI","Python · pandas · numpy","ETL"],projects:["reportes","stockiq"]}
};
var layerKey="react";
function pname(id){var p=projects[id];return p.title||t(p.tkey)}
function renderStack(){
  var d=stackData[layerKey];
  var ul=$("#stackChips");ul.innerHTML="";
  d.tools.forEach(function(x){var li=D.createElement("li");li.textContent=x;ul.appendChild(li)});
  var box=$("#stackProjects");box.innerHTML="";
  d.projects.forEach(function(id){
    var b=D.createElement("button");b.type="button";b.textContent=pname(id);
    b.addEventListener("click",function(){goLayer(layerKey)});
    box.appendChild(b);
  });
  $("#stackPanel").setAttribute("aria-labelledby","ly-"+layerKey);
}
function pickLayer(k,focus){
  layerKey=k;
  $$(".layer").forEach(function(b){
    var on=b.getAttribute("data-layer")===k;
    b.classList.toggle("is-on",on);
    b.setAttribute("aria-selected",on?"true":"false");
    b.setAttribute("tabindex",on?"0":"-1");
    if(on&&focus)b.focus();
  });
  renderStack();
}
function applyFilter(f){
  $$(".filters button").forEach(function(x){x.classList.toggle("is-on",x.getAttribute("data-f")===f)});
  $$(".proj").forEach(function(c){
    var cats=c.getAttribute("data-cat").split(" ");
    var show=f==="all"||cats.indexOf(f)>-1;
    c.classList.toggle("is-hide",!show);
    if(show){c.classList.remove("is-in");void c.offsetWidth;c.classList.add("is-in")}
  });
}
function goLayer(k){
  applyFilter(k);
  $("#proyectos").scrollIntoView({behavior:reduce?"auto":"smooth"});
}

var demoData=[[120,140,110,160],[90,100,130,120],[70,85,95,110],[40,55,45,60],[60,50,75,80]];
var dP="all",dS="v";
function renderDemo(){
  var rows=demoData.map(function(v,i){
    var val=dP==="all"?v.reduce(function(a,b){return a+b},0):v[+dP];
    return {n:t("demo.c"+i),v:val};
  });
  var total=rows.reduce(function(a,r){return a+r.v},0);
  var top=rows.slice().sort(function(a,b){return b.v-a.v})[0];
  rows.sort(function(a,b){return dS==="v"?b.v-a.v:a.n.localeCompare(b.n)});
  var max=Math.max.apply(null,rows.map(function(r){return r.v}));
  $("#dTotal").textContent=total.toLocaleString(lang==="en"?"en-US":"es-CR");
  $("#dTop").textContent=top.n;
  $("#dAvg").textContent=Math.round(total/rows.length).toLocaleString(lang==="en"?"en-US":"es-CR");
  var ul=$("#dBars");
  var old={};
  $$("li",ul).forEach(function(li){old[li.getAttribute("data-n")]=li});
  ul.innerHTML="";
  rows.forEach(function(r){
    var li=D.createElement("li");li.setAttribute("data-n",r.n);
    li.innerHTML='<span class="bars__n"></span><span class="bars__t"><i></i></span><b></b>';
    li.querySelector(".bars__n").textContent=r.n;
    li.querySelector("b").textContent=r.v;
    ul.appendChild(li);
    var bar=li.querySelector("i");
    bar.style.width=reduce?(r.v/max*100)+"%":"0%";
    if(!reduce)requestAnimationFrame(function(){requestAnimationFrame(function(){bar.style.width=(r.v/max*100)+"%"})});
  });
}
function segment(sel,attr,set){
  $$(sel+" button").forEach(function(b){
    b.addEventListener("click",function(){
      $$(sel+" button").forEach(function(x){x.classList.toggle("is-on",x===b)});
      set(b.getAttribute(attr));renderDemo();
    });
  });
}

function applyLang(l){
  lang=l;
  D.documentElement.lang=l;
  D.title=t("doc.title");
  $$("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"))});
  $$("[data-i18n-alt]").forEach(function(el){el.setAttribute("alt",t(el.getAttribute("data-i18n-alt")))});
  var b=$("#langBtn");
  b.setAttribute("aria-checked",l==="en"?"true":"false");
  b.setAttribute("aria-label",t("a.lang"));
  $$(".lang__opt").forEach(function(o){o.classList.toggle("is-on",o.getAttribute("data-l")===l)});
  $("#burger").setAttribute("aria-label",t("a.menu"));
  $("#waFloat").setAttribute("aria-label",t("a.wa"));
  $("#toTop").setAttribute("aria-label",t("a.top"));
  $("#mClose").setAttribute("aria-label",t("m.close"));
  $("#lottieBox").setAttribute("aria-label",t("a.lottie"));
  var cv="cv/Daniel_Fonseca_CV_"+(l==="en"?"EN":"ES")+".pdf";
  $$("#cvHero,#cvContact").forEach(function(a){a.setAttribute("href",cv)});
  var wa="https://wa.me/"+cfg.whatsapp+"?text="+encodeURIComponent(t("wa.msg"));
  $$("a[href^='https://wa.me']").forEach(function(a){a.setAttribute("href",wa)});
  if($("#modal").open)fillModal($("#modal").getAttribute("data-id"));
  renderStack();
  renderDemo();
  store("lang",l);
}
$("#langBtn").addEventListener("click",function(){applyLang(lang==="es"?"en":"es")});
var saved=store("lang");
if(saved==="en"||saved==="es")applyLang(saved);else applyLang("es");

var burger=$("#burger"),nav=$("#nav");
burger.addEventListener("click",function(){
  var o=nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded",o?"true":"false");
});
$$("#nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("is-open");burger.setAttribute("aria-expanded","false")})});
D.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("is-open")){nav.classList.remove("is-open");burger.setAttribute("aria-expanded","false");burger.focus()}});

var code="SELECT soluciones\nFROM problemas_de_datos\nWHERE autor = 'Daniel Fonseca';";
var out=$("#typed"),res=$("#termRes");
function paint(s,caret){
  var h=s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  h=h.replace(/\b(SELECT|FROM|WHERE)\b/g,'<span class="k">$1</span>').replace(/'[^']*'?/g,function(m){return '<span class="s">'+m+"</span>"});
  out.innerHTML=h+(caret?'<span class="caret"></span>':"");
}
if(reduce){paint(code,false);res.classList.add("is-on")}
else{
  var i=0;
  (function step(){
    i++;paint(code.slice(0,i),true);
    if(i<code.length)setTimeout(step,code.charAt(i)==="\n"?260:48);
    else{paint(code,true);setTimeout(function(){res.classList.add("is-on")},350)}
  })();
}

var box=$("#lottieBox"),anim=null;
function startLottie(){
  if(anim||!W.lottie)return;
  anim=W.lottie.loadAnimation({container:box,renderer:"svg",loop:true,autoplay:!reduce,path:"assets/lottie/datos.json",rendererSettings:{preserveAspectRatio:"xMidYMid meet"}});
  if(reduce)anim.addEventListener("DOMLoaded",function(){anim.goToAndStop(80,true)});
}
if("IntersectionObserver" in W){
  var lo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){startLottie();if(anim&&!reduce)anim.play()}else if(anim){anim.pause()}})});
  lo.observe(box);
}else startLottie();

function count(el){
  var end=+el.getAttribute("data-count"),suf=el.getAttribute("data-suffix")||"";
  if(reduce){el.textContent=end+suf;return}
  var s=null,d=1400;
  function f(ts){
    if(!s)s=ts;var p=Math.min((ts-s)/d,1),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(end*e)+suf;
    if(p<1)requestAnimationFrame(f);
  }
  requestAnimationFrame(f);
}
var rv=$$(".reveal");
if("IntersectionObserver" in W&&!reduce){
  var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-in");ro.unobserve(e.target);$$("[data-count]",e.target).forEach(count)}})},{threshold:.12});
  rv.forEach(function(el){ro.observe(el)});
}else{
  rv.forEach(function(el){el.classList.add("is-in")});
  $$("[data-count]").forEach(count);
}

var bar=$("#progressBar"),top_=$("#toTop"),links=$$("#nav a"),secs=links.map(function(a){return $(a.getAttribute("href"))});
var tick=false;
function onScroll(){
  var h=D.documentElement,max=h.scrollHeight-h.clientHeight,y=W.scrollY;
  bar.style.width=(max>0?y/max*100:0)+"%";
  top_.hidden=y<500;
  var cur=0;
  secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<140)cur=i});
  links.forEach(function(a,i){a.classList.toggle("is-on",i===cur)});
  tick=false;
}
W.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();
top_.addEventListener("click",function(){W.scrollTo({top:0,behavior:reduce?"auto":"smooth"});$(".brand").focus({preventScroll:true})});

var layerBtns=$$(".layer");
layerBtns.forEach(function(b,i){
  b.addEventListener("click",function(){pickLayer(b.getAttribute("data-layer"),false)});
  b.addEventListener("keydown",function(e){
    var n=null;
    if(e.key==="ArrowDown"||e.key==="ArrowRight")n=layerBtns[(i+1)%layerBtns.length];
    if(e.key==="ArrowUp"||e.key==="ArrowLeft")n=layerBtns[(i+layerBtns.length-1)%layerBtns.length];
    if(n){e.preventDefault();pickLayer(n.getAttribute("data-layer"),true)}
  });
});
$$(".filters button").forEach(function(b){b.addEventListener("click",function(){applyFilter(b.getAttribute("data-f"))})});
segment("#demoPeriod","data-p",function(v){dP=v});
segment("#demoSort","data-s",function(v){dS=v});
var cards=$$(".proj");

var modal=$("#modal"),lastBtn=null;
function fillModal(id){
  var p=projects[id];if(!p)return;
  modal.setAttribute("data-id",id);
  $("#m-title").textContent=pname(id);
  $("#m-problem").textContent=t("c."+id+".p");
  $("#m-role").textContent=t("c."+id+".r");
  $("#m-result").textContent=t("c."+id+".x");
  var ul=$("#m-tags");ul.innerHTML="";
  p.tags.forEach(function(x){var li=D.createElement("li");li.textContent=x;ul.appendChild(li)});
  var a=$("#m-link");
  if(p.url){a.hidden=false;a.setAttribute("href",p.url);a.textContent=t("m.repo")}
  else{a.hidden=true}
}
$$("[data-open]").forEach(function(b){
  b.addEventListener("click",function(){lastBtn=b;fillModal(b.getAttribute("data-open"));modal.showModal()});
});
$("#mClose").addEventListener("click",function(){modal.close()});
modal.addEventListener("click",function(e){if(e.target===modal)modal.close()});
modal.addEventListener("close",function(){if(lastBtn)lastBtn.focus()});

if(!reduce&&W.matchMedia("(hover:hover)").matches){
  var glow=$("#glow");
  W.addEventListener("mousemove",function(e){glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"},{passive:true});
  function tilt(el,max){
    el.addEventListener("mousemove",function(e){
      var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform="perspective(800px) rotateY("+(x*max)+"deg) rotateX("+(-y*max)+"deg) translateY(-4px)";
    });
    el.addEventListener("mouseleave",function(){el.style.transform=""});
  }
  cards.forEach(function(c){tilt(c,7)});
  tilt($(".art"),6);
}

var form=$("#form"),status=$("#status"),sendBtn=$("#send");
var fields=[
 {el:$("#f-name"),err:$("#e-name"),msg:"v.name",ok:function(v){return v.trim().length>=2}},
 {el:$("#f-mail"),err:$("#e-mail"),msg:"v.mail",ok:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())}},
 {el:$("#f-msg"),err:$("#e-msg"),msg:"v.msg",ok:function(v){return v.trim().length>=10}}
];
function check(f){
  var good=f.ok(f.el.value);
  f.el.setAttribute("aria-invalid",good?"false":"true");
  f.err.textContent=good?"":t(f.msg);
  return good;
}
fields.forEach(function(f){
  f.el.addEventListener("blur",function(){check(f)});
  f.el.addEventListener("input",function(){if(f.el.getAttribute("aria-invalid")==="true")check(f)});
});
form.addEventListener("submit",function(e){
  e.preventDefault();
  status.className="status";status.textContent="";
  var all=fields.map(check).every(Boolean);
  if(!all){var bad=fields.filter(function(f){return f.el.getAttribute("aria-invalid")==="true"})[0];bad.el.focus();return}
  if(form.elements.website.value)return;
  var c=cfg.emailjs||{};
  if(!c.publicKey||!c.serviceId||!c.templateId||!W.emailjs){status.className="status bad";status.textContent=t("s.off");return}
  sendBtn.disabled=true;status.textContent=t("s.sending");
  W.emailjs.send(c.serviceId,c.templateId,{
    from_name:form.elements.from_name.value.trim(),
    reply_to:form.elements.reply_to.value.trim(),
    message:form.elements.message.value.trim()
  },{publicKey:c.publicKey}).then(function(){
    status.className="status ok";status.textContent=t("s.ok");form.reset();
    fields.forEach(function(f){f.el.setAttribute("aria-invalid","false")});
  },function(){
    status.className="status bad";status.textContent=t("s.bad");
  }).then(function(){sendBtn.disabled=false});
});
})();
