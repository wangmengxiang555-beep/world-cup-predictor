const teams = {
  "巴西":[92,"🇧🇷"],"阿根廷":[94,"🇦🇷"],"法国":[91,"🇫🇷"],"西班牙":[90,"🇪🇸"],"英格兰":[89,"🏴"],
  "葡萄牙":[88,"🇵🇹"],"德国":[87,"🇩🇪"],"荷兰":[86,"🇳🇱"],"乌拉圭":[84,"🇺🇾"],"克罗地亚":[83,"🇭🇷"],"瑞典":[79,"🇸🇪"],
  "哥伦比亚":[83,"🇨🇴"],"摩洛哥":[82,"🇲🇦"],"比利时":[82,"🇧🇪"],"塞内加尔":[80,"🇸🇳"],"日本":[80,"🇯🇵"],
  "美国":[79,"🇺🇸"],"瑞士":[79,"🇨🇭"],"奥地利":[79,"🇦🇹"],"韩国":[78,"🇰🇷"],"墨西哥":[78,"🇲🇽"],
  "挪威":[78,"🇳🇴"],"厄瓜多尔":[78,"🇪🇨"],"土耳其":[77,"🇹🇷"],"澳大利亚":[75,"🇦🇺"],"加拿大":[75,"🇨🇦"],
  "科特迪瓦":[75,"🇨🇮"],"苏格兰":[74,"🏴"],"捷克":[74,"🇨🇿"],"阿尔及利亚":[74,"🇩🇿"],"巴拉圭":[74,"🇵🇾"],
  "加纳":[73,"🇬🇭"],"突尼斯":[72,"🇹🇳"],"埃及":[72,"🇪🇬"],"伊朗":[72,"🇮🇷"],"南非":[70,"🇿🇦"],
  "波黑":[70,"🇧🇦"],"沙特阿拉伯":[69,"🇸🇦"],"乌兹别克斯坦":[69,"🇺🇿"],"伊拉克":[68,"🇮🇶"],"巴拿马":[68,"🇵🇦"],
  "卡塔尔":[67,"🇶🇦"],"新西兰":[65,"🇳🇿"],"刚果民主共和国":[65,"🇨🇩"],"海地":[62,"🇭🇹"],"佛得角":[62,"🇨🇻"],
  "约旦":[61,"🇯🇴"],"库拉索":[59,"🇨🇼"]
};
const fixtures = [
  ["2026-06-13","C组","海地","苏格兰","波士顿"],["2026-06-13","D组","澳大利亚","土耳其","温哥华"],["2026-06-13","C组","巴西","摩洛哥","纽约/新泽西"],["2026-06-13","B组","卡塔尔","瑞士","旧金山湾区"],
  ["2026-06-14","E组","科特迪瓦","厄瓜多尔","费城"],["2026-06-14","E组","德国","库拉索","休斯敦"],["2026-06-14","F组","荷兰","日本","达拉斯"],["2026-06-14","F组","瑞典","突尼斯","蒙特雷"],
  ["2026-06-15","H组","沙特阿拉伯","乌拉圭","迈阿密"],["2026-06-15","H组","西班牙","佛得角","亚特兰大"],["2026-06-15","G组","伊朗","新西兰","洛杉矶"],["2026-06-15","G组","比利时","埃及","西雅图"],
  ["2026-06-16","I组","法国","塞内加尔","纽约/新泽西"],["2026-06-16","I组","伊拉克","挪威","波士顿"],["2026-06-16","J组","阿根廷","阿尔及利亚","堪萨斯城"],["2026-06-16","J组","奥地利","约旦","旧金山湾区"],
  ["2026-06-17","L组","加纳","巴拿马","多伦多"],["2026-06-17","L组","英格兰","克罗地亚","达拉斯"],["2026-06-17","K组","葡萄牙","刚果民主共和国","休斯敦"],["2026-06-17","K组","乌兹别克斯坦","哥伦比亚","墨西哥城"],
  ["2026-06-18","A组","捷克","南非","亚特兰大"],["2026-06-18","B组","瑞士","波黑","洛杉矶"],["2026-06-18","B组","加拿大","卡塔尔","温哥华"],["2026-06-18","A组","墨西哥","韩国","瓜达拉哈拉"],
  ["2026-06-19","C组","巴西","海地","费城"],["2026-06-19","C组","苏格兰","摩洛哥","波士顿"],["2026-06-19","D组","土耳其","巴拉圭","旧金山湾区"],["2026-06-19","D组","美国","澳大利亚","西雅图"],
  ["2026-06-20","E组","德国","科特迪瓦","多伦多"],["2026-06-20","E组","厄瓜多尔","库拉索","堪萨斯城"],["2026-06-20","F组","荷兰","瑞典","休斯敦"],["2026-06-20","F组","突尼斯","日本","蒙特雷"],
  ["2026-06-21","H组","乌拉圭","佛得角","迈阿密"],["2026-06-21","H组","西班牙","沙特阿拉伯","亚特兰大"],["2026-06-21","G组","比利时","伊朗","洛杉矶"],["2026-06-21","G组","新西兰","埃及","温哥华"],
  ["2026-06-22","I组","挪威","塞内加尔","纽约/新泽西"],["2026-06-22","I组","法国","伊拉克","费城"],["2026-06-22","J组","阿根廷","奥地利","达拉斯"],["2026-06-22","J组","约旦","阿尔及利亚","旧金山湾区"],
  ["2026-06-23","L组","英格兰","加纳","波士顿"],["2026-06-23","L组","巴拿马","克罗地亚","多伦多"],["2026-06-23","K组","葡萄牙","乌兹别克斯坦","休斯敦"],["2026-06-23","K组","哥伦比亚","刚果民主共和国","瓜达拉哈拉"],
  ["2026-06-24","C组","苏格兰","巴西","迈阿密"],["2026-06-24","C组","摩洛哥","海地","亚特兰大"],["2026-06-24","B组","瑞士","加拿大","温哥华"],["2026-06-24","B组","波黑","卡塔尔","西雅图"],["2026-06-24","A组","捷克","墨西哥","墨西哥城"],["2026-06-24","A组","南非","韩国","蒙特雷"],
  ["2026-06-25","E组","库拉索","科特迪瓦","费城"],["2026-06-25","E组","厄瓜多尔","德国","纽约/新泽西"],["2026-06-25","F组","日本","瑞典","达拉斯"],["2026-06-25","F组","突尼斯","荷兰","堪萨斯城"],["2026-06-25","D组","土耳其","美国","洛杉矶"],["2026-06-25","D组","巴拉圭","澳大利亚","旧金山湾区"],
  ["2026-06-26","I组","挪威","法国","波士顿"],["2026-06-26","I组","塞内加尔","伊拉克","多伦多"],["2026-06-26","G组","埃及","伊朗","西雅图"],["2026-06-26","G组","新西兰","比利时","温哥华"],["2026-06-26","H组","佛得角","沙特阿拉伯","休斯敦"],["2026-06-26","H组","乌拉圭","西班牙","瓜达拉哈拉"],
  ["2026-06-27","L组","巴拿马","英格兰","纽约/新泽西"],["2026-06-27","L组","克罗地亚","加纳","费城"],["2026-06-27","J组","阿尔及利亚","奥地利","堪萨斯城"],["2026-06-27","J组","约旦","阿根廷","达拉斯"],["2026-06-27","K组","哥伦比亚","葡萄牙","迈阿密"],["2026-06-27","K组","刚果民主共和国","乌兹别克斯坦","亚特兰大"]
];
let selectedIndex=0, modelOdds=[], modelGoalRate=2.6, activeMarket="spf", analysis={}, slip=[];
const $=id=>document.getElementById(id);
const strength=name=>(teams[name]||[71,"⚽"])[0], flag=name=>(teams[name]||[71,"⚽"])[1];
const pct=n=>`${(n*100).toFixed(1)}%`, money=n=>`¥ ${n.toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const marketNames={spf:"胜平负",goals:"总进球",score:"比分",half:"半全场"};
function probabilitiesFromStrength(home,away){const diff=strength(home)-strength(away)+2,draw=Math.max(.19,Math.min(.31,.285-Math.abs(diff)*.003)),share=1/(1+Math.exp(-diff/9));return[(1-draw)*share,draw,(1-draw)*(1-share)]}
function oddsFromProbs(p){return p.map(x=>+(1/x*.94).toFixed(2))}
function probsFromOdds(odds){const inv=odds.map(x=>1/x),sum=inv.reduce((a,b)=>a+b);return inv.map(x=>x/sum)}
function poissonP(k,l){let f=1;for(let i=2;i<=k;i++)f*=i;return Math.exp(-l)*l**k/f}
function dateLabel(d){return`${+d.slice(5,7)}月${+d.slice(8)}日`}
function option(market,label,prob){return{market,label,prob,odds:+(1/Math.max(prob,.006)*.92).toFixed(2)}}
function buildAnalysis(index,odds,goalRate){
  const match=fixtures[index],p=probsFromOdds(odds),ratio=Math.max(.15,Math.min(.85,p[0]/(p[0]+p[2]))),hl=goalRate*ratio,al=goalRate-hl,scores=[];
  for(let h=0;h<=7;h++)for(let a=0;a<=7;a++)scores.push({h,a,prob:poissonP(h,hl)*poissonP(a,al)});
  const goalProb=n=>scores.filter(s=>s.h+s.a===n).reduce((t,s)=>t+s.prob,0);
  const spf=[option("spf","主胜",p[0]),option("spf","平局",p[1]),option("spf","客胜",p[2])];
  const goals=[0,1,2,3,4,5,6].map(n=>option("goals",n===6?"6+球":`${n}球`,n===6?scores.filter(s=>s.h+s.a>=6).reduce((t,s)=>t+s.prob,0):goalProb(n)));
  const score=scores.sort((a,b)=>b.prob-a.prob).slice(0,12).map(s=>option("score",`${s.h}-${s.a}`,s.prob));
  const halfLabels=[["胜/胜",p[0]*.62],["平/胜",p[0]*.28],["负/胜",p[0]*.10],["胜/平",p[1]*.18],["平/平",p[1]*.58],["负/平",p[1]*.24],["胜/负",p[2]*.08],["平/负",p[2]*.29],["负/负",p[2]*.63]];
  const half=halfLabels.map(x=>option("half",x[0],x[1]));
  return{match,p,goalRate,hl,al,markets:{spf,goals,score,half}};
}
function renderDates(){const dates=[...new Set(fixtures.map(x=>x[0]))];$("quickDates").innerHTML=dates.map(d=>`<button data-date="${d}">${dateLabel(d)}</button>`).join("");document.querySelectorAll("[data-date]").forEach(b=>b.onclick=()=>{$("datePicker").value=b.dataset.date;renderMatches(b.dataset.date)})}
function renderMatches(date){
  const list=fixtures.map((m,i)=>({m,i})).filter(x=>x.m[0]===date);
  document.querySelectorAll("[data-date]").forEach(b=>b.classList.toggle("active",b.dataset.date===date));
  $("matchListTitle").textContent=`${dateLabel(date)} · 世界杯场次`;$("matchCount").textContent=`共 ${list.length} 场`;
  $("matchList").innerHTML=list.map(({m,i})=>`<button class="match-card" data-i="${i}"><small>${m[1]} · ${m[4]}</small><div><span>${flag(m[2])} ${m[2]}</span><b>VS</b><span>${m[3]} ${flag(m[3])}</span></div><small>查看多玩法分析</small></button>`).join("");
  document.querySelectorAll(".match-card").forEach(b=>b.onclick=()=>selectMatch(+b.dataset.i));selectMatch(list[0].i)
}
function selectMatch(index){
  selectedIndex=index;document.querySelectorAll(".match-card").forEach(b=>b.classList.toggle("active",+b.dataset.i===index));
  modelOdds=oddsFromProbs(probabilitiesFromStrength(fixtures[index][2],fixtures[index][3]));
  modelGoalRate=+(2.45+Math.abs(strength(fixtures[index][2])-strength(fixtures[index][3]))*.025).toFixed(1);
  [$("homeOdds").value,$("drawOdds").value,$("awayOdds").value]=modelOdds;$("goalRate").value=modelGoalRate;analyze(modelOdds,modelGoalRate)
}
function analyze(odds,goalRate){
  analysis=buildAnalysis(selectedIndex,odds,goalRate);const [date,group,home,away,venue]=analysis.match,p=analysis.p,hs=strength(home),as=strength(away),sum=hs+as;
  $("groupTag").textContent=`2026 世界杯 · ${group}`;$("venue").textContent=`${venue}赛区`;$("homeFlag").textContent=flag(home);$("awayFlag").textContent=flag(away);$("homeName").textContent=home;$("awayName").textContent=away;$("homeRank").textContent=`实力评分 ${hs}`;$("awayRank").textContent=`实力评分 ${as}`;$("matchDate").textContent=dateLabel(date);
  $("homeStrength").textContent=hs;$("awayStrength").textContent=as;$("homeStrengthBar").style.width=pct(hs/sum);$("awayStrengthBar").style.width=pct(as/sum);
  const bestScore=analysis.markets.score[0],bestGoal=[...analysis.markets.goals].sort((a,b)=>b.prob-a.prob)[0],bestSpf=[...analysis.markets.spf].sort((a,b)=>b.prob-a.prob)[0];
  $("headlinePicks").innerHTML=`<div><span>胜平负倾向</span><strong>${bestSpf.label} · ${pct(bestSpf.prob)}</strong></div><div><span>最可能总进球</span><strong>${bestGoal.label} · ${pct(bestGoal.prob)}</strong></div><div><span>最可能比分</span><strong>${bestScore.label} · ${pct(bestScore.prob)}</strong></div>`;
  renderMarket()
}
function renderMarket(){
  const options=analysis.markets[activeMarket],sorted=[...options].sort((a,b)=>b.prob-a.prob),best=sorted[0],second=sorted[1],gap=best.prob-second.prob;
  $("marketTitle").textContent=marketNames[activeMarket]+" · 模型首选";$("marketBest").textContent=best.label;$("marketConfidence").textContent=pct(Math.min(.92,.45+gap));
  $("marketExplain").textContent=activeMarket==="score"?"比分玩法波动较大，适合作为高赔率组合参考。":activeMarket==="half"?"半全场需要同时命中两个阶段，风险通常较高。":gap<.08?"多个选项概率接近，建议谨慎选择。":"模型首选与其他选项存在一定概率差。";
  $("marketOptions").innerHTML=options.map((o,i)=>`<button class="option ${isInSlip(selectedIndex,o)?"selected":""}" data-o="${i}"><div><strong>${o.label}</strong><b>${o.odds.toFixed(2)}</b></div><span>模型概率 ${pct(o.prob)} <em>参考</em></span></button>`).join("");
  document.querySelectorAll(".option").forEach(b=>b.onclick=()=>addToSlip(selectedIndex,options[+b.dataset.o]))
}
function isInSlip(index,o){return slip.some(x=>x.index===index&&x.market===o.market&&x.options.some(p=>p.label===o.label))}
function addToSlip(index,o){
  const exists=slip.findIndex(x=>x.index===index);
  if(exists>=0&&slip[exists].market!==o.market){slip[exists]={index,market:o.market,options:[o]}}
  else if(exists>=0&&isInSlip(index,o)){
    slip[exists].options=slip[exists].options.filter(p=>p.label!==o.label);
    if(!slip[exists].options.length)slip.splice(exists,1)
  }
  else if(exists>=0){slip[exists].options.push(o)}
  else if(slip.length<6){slip.push({index,market:o.market,options:[o]})}
  else{alert("6串一最多选择 6 场，请先移除一场。")}
  renderSlip();renderMarket()
}
function renderSlip(){
  $("slipCounter").textContent=`${slip.length} / 6`;
  const structure=slip.map(x=>x.options.length).sort((a,b)=>b-a);
  $("structureText").textContent=[...structure,...Array(Math.max(0,6-structure.length)).fill(0)].slice(0,6).join(":");
  $("slipItems").innerHTML=slip.length?slip.map((x,i)=>`<div class="slip-item"><div><strong>${fixtures[x.index][2]} vs ${fixtures[x.index][3]}</strong><button data-remove="${i}">×</button></div><span>${marketNames[x.market]} · ${x.options.length} 选</span><div class="slip-picks">${x.options.map(o=>`<i>${o.label} ${o.odds.toFixed(2)}</i>`).join("")}</div></div>`).join(""):`<div class="slip-empty">还没有选择<br>点击玩法选项加入组合</div>`;
  document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{slip.splice(+b.dataset.remove,1);renderSlip();renderMarket()});
  const tickets=slip.length===6?slip.reduce((t,x)=>t*x.options.length,1):0;
  const prob=slip.length===6?slip.reduce((t,x)=>t+x.options.reduce((s,o)=>s+o.prob,0),0):0;
  const groupProb=slip.length===6?slip.reduce((t,x)=>t*x.options.reduce((s,o)=>s+o.prob,0),1):0;
  const minOdds=slip.length===6?slip.reduce((t,x)=>t*Math.min(...x.options.map(o=>o.odds)),1):0;
  const maxOdds=slip.length===6?slip.reduce((t,x)=>t*Math.max(...x.options.map(o=>o.odds)),1):0;
  const unit=Math.max(0,+$("stake").value||0),total=unit*tickets;
  $("ticketCount").textContent=`${tickets} 注`;$("combinedProb").textContent=pct(groupProb);$("totalStake").textContent=money(total);
  $("oddsRange").textContent=`${minOdds.toFixed(2)} — ${maxOdds.toFixed(2)}`;$("estimatedPrize").textContent=`${money(unit*minOdds)} — ${money(unit*maxOdds)}`;$("netPrize").textContent=money(unit*maxOdds-total)
}
function smartPick(){
  const start=fixtures[selectedIndex][0],pool=fixtures.map((m,i)=>({m,i})).filter(x=>x.m[0]>=start).slice(0,18).map(x=>{const p=probabilitiesFromStrength(x.m[2],x.m[3]),a=buildAnalysis(x.i,oddsFromProbs(p),+(2.45+Math.abs(strength(x.m[2])-strength(x.m[3]))*.025).toFixed(1));return{index:x.i,a,gap:Math.abs(p[0]-p[2]),top:Math.max(...p)}})
  const goalLeg=[...pool].sort((a,b)=>Math.abs(a.a.goalRate-3)-Math.abs(b.a.goalRate-3))[0];
  const closeLegs=pool.filter(x=>x.index!==goalLeg.index).sort((a,b)=>a.gap-b.gap).slice(0,2);
  const used=new Set([goalLeg.index,...closeLegs.map(x=>x.index)]);
  const singles=pool.filter(x=>!used.has(x.index)).sort((a,b)=>b.top-a.top).slice(0,3);
  const goalOptions=goalLeg.a.markets.goals.filter(o=>["2球","3球","4球"].includes(o.label));
  slip=[{index:goalLeg.index,market:"goals",options:goalOptions},...closeLegs.map(x=>{const spf=[...x.a.markets.spf].sort((a,b)=>b.prob-a.prob);return{index:x.index,market:"spf",options:spf.slice(0,2)}}),...singles.map(x=>{const best=[...x.a.markets.spf,...x.a.markets.goals].sort((a,b)=>b.prob-a.prob)[0];return{index:x.index,market:best.market,options:[best]}})];
  renderSlip();renderMarket()
}
document.querySelectorAll("[data-market]").forEach(b=>b.onclick=()=>{activeMarket=b.dataset.market;document.querySelectorAll("[data-market]").forEach(x=>x.classList.toggle("active",x===b));renderMarket()});
$("datePicker").onchange=e=>renderMatches(e.target.value);
$("recalculate").onclick=()=>analyze([+$("homeOdds").value,+$("drawOdds").value,+$("awayOdds").value],+$("goalRate").value);
$("resetOdds").onclick=()=>{[$("homeOdds").value,$("drawOdds").value,$("awayOdds").value]=modelOdds;$("goalRate").value=modelGoalRate;analyze(modelOdds,modelGoalRate)};
$("stake").oninput=renderSlip;$("clearSlip").onclick=()=>{slip=[];renderSlip();renderMarket()};$("smartPick").onclick=smartPick;
renderDates();renderMatches($("datePicker").value);renderSlip();
