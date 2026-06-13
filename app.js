const JOBS=[
 {id:'dp',title:'数据产品实习生',company:'星河科技',city:'上海',direction:'product',tags:['SQL','Python','数据分析','产品设计','用户研究'],prefs:['数据驱动','成长快'],edu:'本科',tasks:'分析用户行为，搭建指标体系，协助数据产品需求设计与迭代。',soft:['沟通','逻辑','协作']},
 {id:'bi',title:'商业分析实习生',company:'青屿咨询',city:'北京',direction:'data',tags:['Excel','SQL','Python','可视化','商业分析'],prefs:['数据驱动','稳定规范'],edu:'本科',tasks:'行业研究、数据清洗与建模，输出商业洞察和客户汇报材料。',soft:['逻辑','表达','沟通']},
 {id:'pm',title:'产品经理实习生',company:'矩阵互动',city:'深圳',direction:'product',tags:['产品设计','原型','用户研究','数据分析','A/B测试'],prefs:['用户研究','成长快'],edu:'本科',tasks:'负责需求调研、竞品分析、原型设计与版本效果复盘。',soft:['沟通','协作','同理心']},
 {id:'da',title:'数据分析实习生',company:'云帆电商',city:'杭州',direction:'data',tags:['SQL','Python','Tableau','统计学','A/B测试'],prefs:['数据驱动','技术深度'],edu:'本科',tasks:'构建业务看板，完成专题分析，支持运营策略和实验评估。',soft:['逻辑','业务理解','表达']},
 {id:'ops',title:'用户运营实习生',company:'拾光内容',city:'上海',direction:'marketing',tags:['用户运营','Excel','数据分析','活动策划','内容运营'],prefs:['用户研究','成长快'],edu:'本科',tasks:'用户分层、活动策划与效果复盘，提升活跃和留存。',soft:['沟通','创意','执行']},
 {id:'fe',title:'前端开发实习生',company:'原点网络',city:'深圳',direction:'tech',tags:['JavaScript','Vue','React','Git','前端'],prefs:['技术深度','成长快'],edu:'本科',tasks:'参与 Web 产品研发、组件封装、性能优化和工程协作。',soft:['协作','学习','严谨']},
 {id:'algo',title:'推荐算法实习生',company:'极昼智能',city:'北京',direction:'tech',tags:['Python','机器学习','深度学习','推荐系统','PyTorch'],prefs:['技术深度','数据驱动'],edu:'硕士',tasks:'参与召回与排序模型实验、离线评估和线上策略迭代。',soft:['逻辑','学习','严谨']},
 {id:'mkt',title:'市场策略实习生',company:'新岸消费',city:'广州',direction:'marketing',tags:['市场研究','Excel','PPT','数据分析','竞品分析'],prefs:['成长快','用户研究'],edu:'本科',tasks:'开展消费者研究、竞品追踪与营销活动效果分析。',soft:['表达','沟通','创意']}
];
const SAMPLE=`林晓｜华东某高校信息管理专业本科｜2027届\n技能：Python、SQL、Excel、Tableau、Axure、数据分析、产品设计、用户研究、A/B测试、PPT\n项目：校园二手交易平台产品负责人。访谈32名学生，梳理6类核心需求，使用Axure完成原型；联合4人团队上线测试，两周获得280名用户。\n项目：电商用户复购分析。使用Python和SQL清洗8万条订单数据，建立用户分层模型，并用Tableau制作看板；提出优惠券触达策略。\n经历：校学生会新媒体部，负责活动策划与跨部门协作，运营推文平均阅读量1500。\n证书：CET-6；全国计算机二级。\n自我评价：学习能力强，喜欢从数据中发现问题，善于沟通协作。`;
const synonyms={
 '数据分析':['数据分析','分析','数据','指标','洞察'],'SQL':['sql','数据库'],'Python':['python'],'Excel':['excel'],'Tableau':['tableau','power bi','可视化','看板'],'产品设计':['产品设计','产品经理','需求','原型','axure'],'用户研究':['用户研究','访谈','问卷','用户调研'],'A/B测试':['a/b','ab测试','实验评估'],'商业分析':['商业分析','行业研究','商业洞察'],'统计学':['统计','回归','显著性'],'用户运营':['用户运营','用户分层','留存','活跃'],'活动策划':['活动策划','活动'],'内容运营':['内容运营','新媒体','推文'],'JavaScript':['javascript','js'],'Vue':['vue'],'React':['react'],'Git':['git'],'前端':['前端','web'],'机器学习':['机器学习','模型'],'深度学习':['深度学习','神经网络'],'推荐系统':['推荐系统','召回','排序'],'PyTorch':['pytorch'],'市场研究':['市场研究','消费者研究'],'PPT':['ppt','汇报'],'竞品分析':['竞品','竞争分析']
};
const escapeHtml=s=>String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const norm=s=>s.toLowerCase().replace(/\s+/g,'');
function hasConcept(text,concept){const hay=norm(text);return (synonyms[concept]||[concept]).some(k=>hay.includes(norm(k)))}
function extractProfile(text){
 const concepts=[...new Set(JOBS.flatMap(j=>j.tags))].filter(x=>hasConcept(text,x));
 const soft=['沟通','逻辑','协作','表达','同理心','创意','执行','学习','严谨','业务理解'].filter(x=>norm(text).includes(x));
 const numbers=(text.match(/\d+(?:\.\d+)?(?:%|万|千|名|条|人|次|个)?/g)||[]).slice(0,8);
 const degree=/博士/.test(text)?'博士':/硕士|研究生/.test(text)?'硕士':/本科|大学/.test(text)?'本科':'未识别';
 return{concepts,soft,numbers,degree,hasProjects:/项目|实习|经历/.test(text),length:text.length};
}
function scoreJob(job,profile,text,prefs,direction,city){
 const matched=job.tags.filter(t=>hasConcept(text,t)),missing=job.tags.filter(t=>!hasConcept(text,t));
 const skill=Math.round(matched.length/job.tags.length*100);
 const project=Math.min(100,Math.round((profile.hasProjects?48:15)+(profile.numbers.length?22:0)+(matched.length/job.tags.length*30)));
 const degreeRank={未识别:0,本科:1,硕士:2,博士:3};
 const education=degreeRank[profile.degree]>=degreeRank[job.edu]?100:profile.degree==='未识别'?55:35;
 const softMatched=job.soft.filter(x=>profile.soft.includes(x)||norm(text).includes(x));
 const soft=Math.min(100,40+softMatched.length*20);
 let preference=45+job.prefs.filter(x=>prefs.includes(x)).length*20;
 if(direction==='all'||direction===job.direction)preference+=10;if(city==='不限'||city===job.city)preference+=10;preference=Math.min(100,preference);
 const total=Math.round(skill*.38+project*.25+education*.12+soft*.1+preference*.15);
 return{...job,score:total,dimensions:{硬技能:skill,项目证据:project,学历门槛:education,软实力:soft,个人偏好:preference},matched,missing,softMatched};
}
function customJob(jd){
 if(!jd.trim())return null;const title=(jd.match(/(?:岗位|职位|招聘)[:：]?\s*([^\n，。]{2,18})/)||[])[1]||'自定义目标岗位';
 const tags=Object.keys(synonyms).filter(x=>hasConcept(jd,x)).slice(0,7);return{id:'custom',title,company:'你粘贴的 JD',city:'不限',direction:'all',tags:tags.length?tags:['沟通','数据分析'],prefs:['成长快'],edu:/硕士/.test(jd)?'硕士':'本科',tasks:jd.slice(0,110)+'…',soft:['沟通','逻辑','协作']};
}
function loadSample(){document.querySelector('#resumeText').value=SAMPLE;document.querySelector('#direction').value='product';document.querySelector('#city').value='上海';document.querySelector('#workspace').scrollIntoView({behavior:'smooth'});}
document.querySelector('#loadDemo').addEventListener('click',loadSample);document.querySelector('#loadDemoTop').addEventListener('click',loadSample);
document.querySelector('#resumeFile').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>document.querySelector('#resumeText').value=reader.result;reader.readAsText(file,'UTF-8')});
let currentResults=[];let currentProfile=null;
document.querySelector('#analyzeBtn').addEventListener('click',()=>{
 const text=document.querySelector('#resumeText').value.trim();if(text.length<40){alert('请先粘贴简历文本，或点击“载入示例学生档案”。');return}
 const prefs=[...document.querySelectorAll('.chips input:checked')].map(x=>x.value),direction=document.querySelector('#direction').value,city=document.querySelector('#city').value;
 currentProfile=extractProfile(text);let jobs=[...JOBS];const custom=customJob(document.querySelector('#customJd').value);if(custom)jobs.unshift(custom);
 currentResults=jobs.map(j=>scoreJob(j,currentProfile,text,prefs,direction,city)).sort((a,b)=>b.score-a.score);renderResults(text);document.querySelector('#results').classList.remove('hidden');setTimeout(()=>document.querySelector('#results').scrollIntoView({behavior:'smooth',block:'start'}),80);
});
function renderResults(text){
 const p=currentProfile;document.querySelector('#profileTitle').textContent=p.concepts.length>=6?'数据与产品复合型候选人':p.concepts.length>=3?'具备可迁移能力的潜力候选人':'待补充证据的探索型候选人';
 document.querySelector('#profileSummary').textContent=`识别到 ${p.concepts.length} 项岗位技能、${p.numbers.length} 处量化证据和 ${p.soft.length} 项软实力线索。建议优先投递得分 75 以上岗位。`;
 document.querySelector('#profileTags').innerHTML=[...p.concepts.slice(0,6),p.degree].map(x=>`<span>${escapeHtml(x)}</span>`).join('');document.querySelector('#jobCount').textContent=`${currentResults.length} 个岗位`;
 document.querySelector('#jobList').innerHTML=currentResults.map((j,i)=>`<article class="job-card" data-id="${j.id}"><div class="job-logo">${escapeHtml(j.company[0])}</div><div class="job-main"><h3>${i+1}. ${escapeHtml(j.title)}</h3><p>${escapeHtml(j.company)} · ${escapeHtml(j.city)} · ${escapeHtml(j.edu)}起</p><div class="job-tags">${j.matched.slice(0,3).map(t=>`<span>${escapeHtml(t)}</span>`).join('')}${j.missing.length?`<span>缺 ${escapeHtml(j.missing[0])}</span>`:''}</div></div><div class="score-ring" style="--score:${j.score}"><b>${j.score}</b></div></article>`).join('');
 document.querySelectorAll('.job-card').forEach(el=>el.addEventListener('click',()=>showDetail(el.dataset.id,text,el)));showDetail(currentResults[0].id,text,document.querySelector('.job-card'));
}
function showDetail(id,text,el){document.querySelectorAll('.job-card').forEach(x=>x.classList.remove('active'));if(el)el.classList.add('active');const j=currentResults.find(x=>x.id===id);const original=findProjectSentence(text);const rewrite=makeRewrite(original,j);
 document.querySelector('#jobDetail').innerHTML=`<div class="detail-header"><div class="job-logo">${escapeHtml(j.company[0])}</div><div><h2>${escapeHtml(j.title)}</h2><p>${escapeHtml(j.company)} · ${escapeHtml(j.city)}｜${escapeHtml(j.tasks)}</p></div><div class="big-score"><strong>${j.score}</strong><small>综合匹配 / 100</small></div></div><div class="score-bars">${Object.entries(j.dimensions).map(([k,v])=>`<div class="score-row"><span>${k}</span><div class="bar"><i style="width:${v}%"></i></div><b>${v}</b></div>`).join('')}</div><div class="detail-section"><h3>为什么匹配</h3><div class="evidence-grid"><div class="evidence-box"><b>已有证据</b><p>${j.matched.length?j.matched.map(escapeHtml).join('、'):'尚未识别直接技能证据'}</p></div><div class="evidence-box gap"><b>优先补齐</b><p>${j.missing.length?j.missing.slice(0,3).map(escapeHtml).join('、'):'核心技能覆盖较完整，可强化成果表达'}</p></div></div></div><div class="detail-section"><h3>JD 隐性任务</h3><p style="font-size:12px;color:#53635b">${escapeHtml(j.tasks)} 这意味着筛选者不仅看工具名，还会寻找“发现问题 → 推动行动 → 验证结果”的完整证据链。</p></div><div class="detail-section"><h3>一岗一版 · 黄金敲击改写</h3><div class="rewrite-panel"><div class="rewrite-step"><small>原句（你当前的表述）</small><p class="original">${escapeHtml(original)}</p></div><div class="rewrite-step"><small>痛点诊断</small><p class="diagnosis">${escapeHtml(rewrite.diagnosis)}</p></div><div class="rewrite-step"><small>提问引导（AI 帮你补充细节）</small><p class="guidance">${escapeHtml(rewrite.guidance)}</p></div><div class="rewrite-step"><small>建议改写（结合你的真实数据）</small><p class="after">${escapeHtml(rewrite.suggested)}</p></div></div><p class="warning">⚠️ 重要提示：方括号内容必须由本人补充真实数据，不能直接虚构。整个改写都应基于你的真实经历。</p></div><div class="detail-section"><h3>投递策略</h3><p style="font-size:12px;color:#53635b">${j.score>=80?'优先投递：核心条件已形成证据闭环，建议 48 小时内完成定制。':j.score>=65?'成长投递：先补齐 1–2 项关键证据，再提交针对性版本。':'储备岗位：当前差距较大，先完成相关项目或课程作品。'}</p></div><div class="detail-actions"><button class="button ghost" type="button" onclick="window.print()">打印 / 存为 PDF</button><button class="button primary" type="button" id="copyReport">复制诊断摘要</button></div>`;
 document.querySelector('#copyReport').onclick=()=>copyReport(j,rewrite);
}
function findProjectSentence(text){const lines=text.split(/[\n。]/).map(x=>x.trim()).filter(x=>x.length>12);return lines.find(x=>/项目|负责|使用|参与|运营/.test(x))||lines[0]||'简历中尚未识别到可改写的项目经历。'}
function makeRewrite(original,j){const action=j.direction==='product'?'围绕目标用户完成需求拆解并推动方案落地':j.direction==='data'?'应用[技术工具]完成数据清洗、分析与可视化，输出[业务决策]':j.direction==='tech'?'负责[核心模块]开发，通过[技术方案]实现[性能指标]提升':'开展[调研方法]并推动[策略执行]';const hasNum=/\d/.test(original);const impact=j.matched.slice(0,2).join('、')||'待补充';return{diagnosis:(()=>{if(/数据|指标|分析|看板/.test(original)&&!/数字|\d/.test(original))return '此处缺少真实的数据规模或量化指标。';if(/项目|负责/.test(original)&&!/我|我们/.test(original))return '缺少主语，不清楚你的具体动作。';if(/使用|用/.test(original)&&!/结果|效果|改进/.test(original))return '有工具但无结果，缺乏影响证据。';return '缺少完整的问题→动作→结果的因果链条。'})(),guidance:(()=>{if(j.direction==='product')return '你用什么工具（如Axure、Figma）完成了什么原型？这个原型为用户解决了什么问题？带来了什么数据提升？';if(j.direction==='data')return '你用什么数据工具和语言（SQL、Python）清洗或分析了多大规模的数据集？这个分析给业务带来了什么决策改变？';if(j.direction==='tech')return '你负责开发的模块或功能的核心逻辑是什么？这次开发相比前版本有什么性能或用户体验的提升？';return '你当时用了什么具体方法？结果是什么？其他人是否同意你的方案？'})(),suggested:`${action}，${hasNum?'基于原文的真实规模数据':'覆盖[真实样本数/数据规模]'}，最终实现[可验证的结果指标，如提升了xx%或获得了xx反馈]；核心证据包括${impact}。`}}
async function copyReport(j,rewrite){const t=`Offer 捕手诊断｜${j.title}\n综合匹配：${j.score}/100\n已有证据：${j.matched.join('、')||'无'}\n能力缺口：${j.missing.join('、')||'无明显缺口'}\n\n改写建议：\n痛点诊断：${rewrite.diagnosis}\n\nAI提问：${rewrite.guidance}\n\n改写后：${rewrite.suggested}\n\n提示：匹配分仅用于比较，方括号须替换为真实数据。`;try{await navigator.clipboard.writeText(t);document.querySelector('#copyReport').textContent='已复制'}catch{alert(t)}}

const petTips=[
 '加油！今天也离理想 Offer 更近一步。',
 '你最棒！真实的经历就是最好的底气。',
 'Star 相信你，慢慢准备也会闪闪发光。',
 '豆芽提醒你：别忘了休息，再继续出发。',
 '先看岗位的核心任务，再决定关键词放在哪里。',
 '项目经历最好写清：你做了什么，而不是团队做了什么。',
 '没有真实数字时先留空，千万不要为了好看而虚构。',
 '高质量投递的关键，是一份简历只服务一类岗位。',
 '面试前把每个技能关键词都准备一个真实例子。',
 '连续投递没有反馈时，应先调整证据而不是扩大海投。'
];
let petIndex=0;
const petDock=document.querySelector('.pet-dock');
const petToggle=document.querySelector('#petToggle');
const petPanel=document.querySelector('#petPanel');
const petClose=document.querySelector('#petClose');

function updatePetAria(open){
 petDock.classList.toggle('open', open);
 petToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
 petToggle.setAttribute('aria-label', open ? '关闭求职助手' : '打开求职助手');
}

petToggle.addEventListener('click',()=>{
 updatePetAria(!petDock.classList.contains('open'));
});
petClose.addEventListener('click',()=>{
 updatePetAria(false);
});
document.querySelectorAll('.pet-switch').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('.pet-switch').forEach(x=>x.classList.remove('active'));
 button.classList.add('active');
 document.querySelectorAll('.pet').forEach(x=>x.classList.remove('active'));
 document.querySelector(`.pet.${button.dataset.pet}`).classList.add('active');
 document.querySelector('#petName').textContent=button.dataset.pet==='dog'?'Star':'豆芽';
 document.querySelector('#petTip').textContent=button.dataset.pet==='dog'?'Star 为你加油，今天也要有信心！':'豆芽陪你检查简历里的每个细节！';
}));
document.querySelector('#petStage').addEventListener('click',()=>{
 const stage=document.querySelector('#petStage');stage.classList.remove('excited');void stage.offsetWidth;stage.classList.add('excited');
 document.querySelector('#petTip').textContent=petTips[petIndex++%petTips.length];
});
let xp=0;
document.querySelectorAll('.mission').forEach(mission=>mission.querySelector('.check-btn').addEventListener('click',()=>{
 mission.classList.toggle('done');const points=Number(mission.dataset.points);xp+=mission.classList.contains('done')?points:-points;
 document.querySelector('#xpValue').textContent=`${xp} / 60 XP`;document.querySelector('#xpBar').style.width=`${xp/60*100}%`;
}));
const interviewQuestions=[
 {q:'讲一次你用数据推动决策的经历。',a:'用 STAR：背景 → 你的分析动作 → 关键数据 → 决策结果。',follow:['你当时如何确保你清洗的数据是没有偏误的？','如果其他部门不同意你的数据结论，你该怎么推进？','这次分析的数据规模是多少？你用了哪些工具？']},
 {q:'你如何处理团队中的意见分歧？',a:'说明共同目标、你如何获取事实、促成方案以及复盘。',follow:['能举个你推翻别人意见的例子吗？','如果你的方案失败了，你会怎么处理？','团队中有人拒绝执行你的决定，怎么办？']},
 {q:'为什么选择这个岗位？',a:'连接个人经历、岗位核心任务与下一阶段成长目标。',follow:['你对这个行业的理解有多深？','如果这个岗位的工作内容和你想象的不一样，你会怎么做？','你做过类似的项目吗？']},
 {q:'讲一次失败或结果不及预期的项目。',a:'重点说明判断失误、修正动作和可复用的经验。',follow:['失败的根本原因是什么？你承担了多少责任？','这个教训你如何应用到后续工作中？','如果再来一次，你会怎么做不同？']}
];
let questionIndex=0,revealed=false,showFollowup=false;
function renderQuestion(){
 const q=interviewQuestions[questionIndex];
 document.querySelector('#flashQuestion').textContent=q.q;
 document.querySelector('#flashAnswer').textContent=revealed?q.a:'点击卡片查看回答结构';
 const followContainer=document.querySelector('#flashFollowup');
 if(followContainer){
  if(revealed&&!showFollowup){
   followContainer.innerHTML=`<div class="followup-prompt"><span class="label">HR 可能追问：</span><button class="reveal-followup" type="button">查看魔鬼追问 ↓</button></div>`;
   followContainer.querySelector('.reveal-followup').addEventListener('click',()=>{showFollowup=true;renderFollowup(q.follow);});
  }else if(revealed&&showFollowup){
   renderFollowup(q.follow);
  }else{
   followContainer.innerHTML='';
  }
 }
 document.querySelector('#flashCard').classList.toggle('reveal',revealed);
}
function renderFollowup(follows){
 const followContainer=document.querySelector('#flashFollowup');
 followContainer.innerHTML=`<div class="followup-questions"><span class="label">模拟魔鬼追问（HR常问）：</span><ul>${follows.map((f,i)=>`<li><span>${i+1}.</span>${escapeHtml(f)}</li>`).join('')}</ul><p class="followup-tip">💡 面试前建议为每个追问都准备一个具体例子，避免回答太通用。</p></div>`;
}
document.querySelector('#flashCard').addEventListener('click',()=>{revealed=!revealed;showFollowup=false;renderQuestion()});
document.querySelector('#nextQuestion').addEventListener('click',()=>{questionIndex=(questionIndex+1)%interviewQuestions.length;revealed=false;renderQuestion()});
const now=new Date();document.querySelector('#footerDate').textContent=`${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日`;

const needSuggestion=document.querySelector('#needSuggestion');
document.querySelectorAll('.need-action').forEach(button=>button.addEventListener('click',()=>{
 const message=button.dataset.message;
 document.querySelector('#petTip').textContent=message;
 if(needSuggestion){
  needSuggestion.textContent=message;
  needSuggestion.classList.remove('hidden');
  needSuggestion.classList.add('visible');
 }
 const stage=document.querySelector('#petStage');
 stage.classList.remove('excited');
 void stage.offsetWidth;
 stage.classList.add('excited');
}));
document.querySelector('#supportForm').addEventListener('submit',event=>{
 event.preventDefault();const message=document.querySelector('#supportMessage').value.trim();const status=document.querySelector('#supportStatus');
 if(message.length<6){status.textContent='请再多写一点，方便我们理解问题。';status.classList.add('error');return}
 const code=`OC-${String(Date.now()).slice(-6)}`;status.classList.remove('error');status.textContent=`已生成本地受理单 ${code}，感谢你的建议！`;document.querySelector('#supportMessage').value='';document.querySelector('#petTip').textContent='收到啦！谢谢你和我们一起把产品变得更好。';
});
