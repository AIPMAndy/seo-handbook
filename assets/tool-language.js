// Only used on tool pages. Keep form values, imported rows and downloaded data intact.
(() => {
  const key='seo-handbook/locale';
  const root=document.documentElement;
  const shared=new URLSearchParams(location.search).get('lang');
  const valid=x=>x==='zh'||x==='en';
  let saved;
  try {saved=localStorage.getItem(key)} catch {}
  const device=(navigator.languages||[navigator.language]).find(x=>/^(en|zh)\b/i.test(x));
  let english=(valid(shared)?shared:valid(saved)?saved:/^zh/i.test(device||navigator.language)?'zh':'en')==='en';
  const originalTitle=document.title;
  const labels=new Map(Object.entries({
  "横向滚动可查看全部 6 列。": "Scroll sideways to see all six columns.",
  "文件已选择，点击分析查看新结果。": "New file selected. Run the analysis to see its results.",
  "正在本地读取 CSV…": "Reading the CSV on this device…",
  "选择路线": "Choose a route",
  "30天实操": "30-day plan",
  "免费工具": "Free tools",
  "Andy 官网 ↗": "Andy’s site ↗",
  "加微信": "WeChat",
  "先定位问题，再选择正确动作。": "Which SEO issue comes first?",
  "只需填写当前能确认的状态。工具在浏览器本地计算，不连接网站或读取任何账号。": "Use only information you can confirm. This tool runs locally and does not crawl your website.",
  "1. 你现在的网站": "1. Website status",
  "还没有网站": "No website yet",
  "有可公开访问的网站": "Publicly accessible",
  "网站无法稳定访问": "Access problems",
  "2. 搜索数据处于哪一层": "2. Search visibility",
  "不知道 / 没有 Search Console": "No data or unsure",
  "明确未收录关键页": "Key pages missing",
  "已收录，几乎没有展示": "Indexed, few views",
  "有展示，点击很少": "Few clicks",
  "有自然搜索点击": "Organic clicks",
  "3. 是否有有效商业线索": "3. Qualified leads",
  "没有记录 / 未验证事件": "Unverified events",
  "有点击，但无有效线索": "Clicks, no leads",
  "有有效线索": "Qualified leads",
  "4. 主要业务类型": "4. Business type",
  "B2B / 专业服务": "B2B or services",
  "实体门店": "Local store",
  "跨境 / AI 工具": "Global or AI tool",
  "内容网站 / 个人项目": "Content or personal",
  "5. 每周可投入的小时数": "5. Hours per week",
  "生成我的下一步": "Find my next step",
  "当前建议：": "Recommended action",
  "填完后点击“生成我的下一步”。": "Fill out the form and select Find my next step.",
  "下载 Markdown 行动清单": "Download Markdown",
  "没有任何数据时怎么判断？": "Where to start without data",
  "使用以下固定规则；不依赖 AI 生成猜测。诊断只根据你提供的已知状态给出下一步，不能取代 GSC 实测。": "The tool uses fixed rules and only the information you enter.",
  "已确认的情况": "Observation",
  "优先动作": "First step",
  "路线": "Route",
  "不能访问网站或没有站点": "No accessible website",
  "先做第 03 章和“还没有网站”路线": "Read lesson 03 and use the new site route.",
  "对应路线": "See route",
  "访问报错或未被发现": "Access errors or pages missing",
  "从状态码、robots、canonical、站点地图、真实内链检查": "Check status codes, robots, canonical tags and the sitemap.",
  "已索引却没有展示": "Indexed with no impressions",
  "核对查询需求、搜索意图、页面价值与目标语言": "Check search demand, intent, original evidence and target language.",
  "有展示但没有自然点击": "Impressions without clicks",
  "按查询/页面/地区拆数据，核查标题与 SERP 意图": "Break down by query, page and country. Check titles and competing results.",
  "有点击但没有有效咨询": "Clicks without qualified leads",
  "先验证事件和咨询路径；区分访客与有效客户": "Test tracking and the contact journey. Distinguish visitors from leads.",
  "有咨询但没有成交": "Leads without sales",
  "检查交付定位、价格信息与客户匹配，不要只加内容量": "Review the offer, pricing and audience fit.",
  "AI 酋长 Andy · 官方联系渠道": "Andy · Official contact",
  "这套教程免费。需要落地帮助，可以找我。": "Free handbook, optional support",
  "从 SEO 到 AI 产品化、内容获客与商业转化，把方法放进真实项目里验证。": "Ask about search, AI products and lead generation.",
  "访问个人官网 ↗": "Personal site ↗",
  "了解咨询服务 ↗": "Consulting ↗",
  "星觉科技官网 ↗": "Company ↗",
  "个人微信：": "WeChat",
  "复制微信号": "Copy ID",
  "查看详细联系方式与添加步骤 →": "Contact details →",
  "SEO Handbook · by AI酋长 Andy": "SEO Handbook · Andy",
  "开源、免费、按证据更新。付费咨询为可选服务，和免费课程相互独立。": "Free and open source. Consulting is optional.",
  "首页": "Home",
  "30天计划": "30 days",
  "工具箱": "Tools",
  "诊断": "Diagnosis",
  "联系 Andy": "Contact Andy",
  "源码": "Source code",
  "个人官网": "Personal site",
  "公司官网": "Company",
  "下载 PDF": "Download PDF",
  "上传 CSV，不靠猜找下一步。": "Find queries worth reviewing",
  "从 Search Console 导出“查询”或“网页”报表 CSV。页面只在当前浏览器解析数据，不向任何服务器发送文件。": "Export the Queries or Pages report from Search Console.",
  "导入 Search Console 导出的 CSV": "Import a Search Console CSV",
  "支持常见中/英文字段，自动识别逗号分隔和 UTF-8 BOM；用于人工排查候选，不是流量预测。": "Supports common English and Chinese headings and UTF-8 CSV files.",
  "GSC 查询或页面 CSV（不超过 2 MB）": "Queries or pages CSV (up to 2 MB)",
  "最低展示次数": "Minimum impressions",
  "最多展示行数": "Maximum rows",
  "在本地分析": "Analyze locally",
  "下载诊断任务 CSV": "Download tasks",
  "选择文件后开始。文件不会上传。": "Select a file. Your data stays here.",
  "查询或页面": "Query or page",
  "点击": "Clicks",
  "展示": "Impressions",
  "平均排名": "Position",
  "观察分值*": "Review score*",
  "* 展示 × (1 − CTR) 是帮助安排人工检查顺序的启发式指标。它不是“丢失点击量”、搜索量估计、商业价值或涨量预测。不同排名、地区、品牌与 SERP 形态的 CTR 不应直接横比。": "* Impressions × (1 − CTR) helps prioritize manual review. It does not predict traffic.",
  "怎样读这个表：": "Reading the table",
  "挑 3 行 → 打开对应查询/页面和 SERP → 写出用户意图与独特证据缺口 → 先做一个修复 → 14/28 天后同口径复盘。若 CSV 是“查询”报表，不要把这些查询当成独立页面。没有足够数据时从真实用户问题研究起步。": "Pick three rows. Check the search results and intent, then plan one change.",
  "4 个零成本工具。": "Four free tools.",
  "现在就能用。": "Try them here.",
  "没有账号和服务器要求。所有估算都是透明的情景模型，不会伪装成真实搜索量或真实收入。": "No sign-in or server needed. Estimates use your assumptions.",
  "01 · 决策工具": "01 · Planning",
  "关键词选题优先级": "Prioritize keywords",
  "相关性 × 意图 × 独特证据 ÷ 制作成本。适合你自己的选题排序。": "Relevance × intent × evidence ÷ production cost.",
  "业务相关性（0–5）": "Business relevance (0–5)",
  "意图强度（0–5）": "Intent (0–5)",
  "能提供的独特证据（0–5）": "Original evidence (0–5)",
  "制作成本（1–5）": "Production cost (1–5)",
  "请输入参数。": "Enter values.",
  "02 · 商业模型": "02 · Business model",
  "自然搜索到收入模拟": "From search to revenue",
  "先看到假设如何传导到咨询与订单。不是流量或收入预测。": "Test how assumptions affect leads and orders. Results are illustrative.",
  "每月展示量（假设）": "Monthly impressions",
  "自然点击率 %": "Organic CTR (%)",
  "点击→有效线索率 %": "Click to qualified lead (%)",
  "有效线索→成交率 %": "Lead to sale (%)",
  "客单收入（元）": "Revenue per order (CNY)",
  "单笔履约成本（元）": "Cost per order (CNY)",
  "03 · 编辑辅助": "03 · Editing",
  "搜索结果文字预览": "Search snippet preview",
  "只是文字排版示意：Google 会自动选择或改写标题和摘要。": "Layout example only. Search engines can rewrite titles and descriptions.",
  "SEO教程": "SEO lessons",
  "SEO 实操指南": "Practical SEO guide",
  "04 · 自主管理": "04 · Your progress",
  "学习进度备份": "Back up your progress",
  "课程勾选与 30 天任务只存你当前浏览器。无需注册，也不会传给本项目服务器。": "Lessons and daily tasks are saved in this browser. No sign-in required.",
  "导出 JSON 进度": "Export JSON",
  "导入进度": "Import progress",
  "注：不同浏览器、无痕模式、清理站点数据都会影响本地记录。保存一份 JSON 即可迁移。": "Private windows, other browsers and clearing site data may affect saved progress.",
  "真正的网站 SEO 审计": "Audit a website",
  "仓库还包含": "The repository also includes",
  "：检查标题、元数据、规范网址、结构化数据和本地链接。运行方式见 README。": "for checking titles, metadata, canonical links, structured data and local links.",
  "查看完整 7 天路线 →": "View seven-day route →",
  "先选择 CSV 文件。": "Choose a CSV file first.",
  "相对优先级": "Priority score",
  "它只比较你自己的候选题，不是搜索量、排名概率或商业收入预测。请给每个评分写依据。": "Use the score to compare your own ideas. Document each rating.",
  "模拟自然点击": "Estimated clicks",
  "· 线索": "· Leads",
  "· 成交": "· Orders",
  "已复制，在微信搜索即可添加": "Copied. Search for this ID in WeChat.",
  "还没有网站：验证需求": "No website · Check demand",
  "先确定客户需求与一个能交付的页面。": "Start with a need you can address on one page.",
  "收集 10 条来自真实用户的原始问题": "Collect ten real user questions.",
  "为 5 个问题做目标 SERP 观察": "Review search results for five questions.",
  "发布一页可访问的实际内容": "Publish one useful, accessible page.",
  "新站：先修技术与数据链路": "New site · Verify access and indexing",
  "先判断发现、抓取、索引在哪层停止。": "Check discovery, crawling and indexing.",
  "验证 GSC/Bing 站点属性或记录权限待办": "Verify Search Console or Bing access.",
  "核查重要页 HTTP、robots、canonical 和真实内链": "Check HTTP status, robots, canonical tags and internal links.",
  "保存索引状态截图与下次复查日期": "Save the index status and choose a review date.",
  "已有展示：先用数据选页面": "Visible pages · Choose one to improve",
  "优先检查有真实用户需求且与业务有关的页面。": "Focus on demand relevant to your business.",
  "同口径导出 GSC 查询、页面报表": "Export comparable query and page reports.",
  "逐页判断搜索意图和缺失的独特证据": "Check intent and original evidence.",
  "只改一页并记录修改前后及复查日期": "Change one page, record the date and schedule a review.",
  "转化链路：把访客变成有效咨询": "Turn clicks into qualified enquiries",
  "先验证咨询或试用是否真实成功。": "Verify that enquiries and trials work.",
  "用一段话定义合格商机和下一步行为": "Define a qualified lead and next step.",
  "检查落地页是否准确说明交付、证据和入口": "Check delivery details, evidence and the contact link.",
  "完成 3 次成功与 1 次失败的端到端线索测试": "Test three successful enquiries and one failure.",
  "本地门店：验证真实服务和来电": "Local business · Verify visits and calls",
  "把服务页、地图信息、电话和到店连接起来。": "Connect the map and service page with calls and visits.",
  "核对名称、地址/服务区、营业时间和联系方式": "Verify business details, hours and contact information.",
  "补真实服务流程、照片及费用口径": "Add real photos, prices and service details.",
  "测一次手机拨号/预约并记录真实来源": "Test mobile calling or booking and record the source.",
  "国际与 AI 工具：验证地区和工具价值": "International tools · Verify regional access",
  "先明确哪些国家可交付，再量化使用与咨询。": "Identify the markets you serve.",
  "检查目标语言 URL、实际可用的服务信息": "Check localized URLs and service availability.",
  "测试目标地区工具/表单的真实任务完成": "Test the full task in your target market.",
  "使用 GSC/Bing 可用数据建立有来源的观察基线": "Establish a baseline with Search Console or Bing.",
  "还没有足够搜索数据，先验证数据来源和索引状态。": "Check data sources and indexing.",
  "没有可访问网站，先用真实问题确定最小的可交付内容。": "Use a real customer question to define your first page.",
  "网站访问障碍优先于标题和关键词。": "Fix site access before changing titles or keywords.",
  "缺少可核查的站点搜索数据，不能推断有无索引。": "Check Search Console before drawing conclusions.",
  "已有证据显示关键页未索引，优先查抓取和规范信号。": "Inspect crawling and canonical tags.",
  "已索引但没有展示，需要核实目标用户是否搜索这个问题和页面价值。": "Check demand and page value.",
  "有展示但点击少，先按查询和页面检查搜索意图，不是盲目加文章。": "Review intent for each query and page.",
  "已有点击但没有可确认的有效线索，优先检查落地页和测量链路。": "Check the landing page and tracking first.",
  "已存在可确认的线索，下一步分析质量、成交率与边际成本。": "Review lead quality, close rate and marginal cost."
}));
  const original=new WeakMap();
  function translate(s){
    if(labels.has(s))return labels.get(s);
    if(s.startsWith('判断依据：'))return s.replace(/^判断依据：(.+) 每周可投入约 (\d+) 小时。$/,(_,reason,n)=>(labels.get(reason)||reason)+' Available time · '+n+' h/week.');
    if(s.startsWith('分析失败：')) return 'Check CSV size (up to 2 MB), headings, numbers and CTR format.';
    return s.replace(/^解析完成，(\d+) 行.+$/,(s,n)=>n+(n==='1'?' row meets':' rows meet')+' the threshold. Check intent, position and business value manually.').replace(/^模拟毛贡献：(.+) 元（.+$/,'Estimated contribution · CNY $1 before production, labor and taxes.').replace(/^标题 (\d+) 字符｜摘要 (\d+) 字符.+$/,'Title · $1 characters. Description · $2 characters. Preview only.');
  }
  const actions=document.createElement('div');
  actions.className='tool-locale';
  const back=document.createElement('a'), toggle=document.createElement('button');
  toggle.type='button';
  back.href='index.html';
  actions.append(back,toggle);
  const main=document.querySelector('main');
  (main||document.body).before(actions);
  const css=document.createElement('style');
  css.textContent='.tool-locale{display:flex;justify-content:space-between;align-items:center;gap:8px;max-width:1120px;margin:0 auto;padding:5px clamp(16px,4vw,34px);font:600 15px/1.4 system-ui,sans-serif;color:#22344b}.tool-locale a,.tool-locale button{display:inline-flex;align-items:center;min-height:44px;font:inherit;color:#153e83}.tool-locale a{text-decoration:underline;text-underline-offset:4px}.tool-locale button{cursor:pointer;width:auto;background:#fff;border:1px solid #8191ab;border-radius:10px;padding:5px 15px;white-space:nowrap}.tool-locale :focus-visible{outline:3px solid #136edd;outline-offset:2px}html:lang(en) body{overflow-wrap:anywhere}html:lang(en) main :is(select,input,textarea){max-width:100%;min-width:0}html:lang(en) main :is(label,button){white-space:normal;line-height:1.45}';
  document.head.append(css);
  function localize(node){
    if(!english){
      if(original.has(node)){node.nodeValue=original.get(node);original.delete(node)}
      return;
    }
    if(original.has(node))return;
    const value=node.nodeValue.trim(), parent=node.parentElement;
    if(!value||!parent||!/[一-龥]/.test(value)||parent.closest('pre,script,style,code,textarea,.tool-locale,#gscTable tbody,#serpTitle,#serpDesc'))return;
    const result=translate(value);
    if(!result||result===value)return;
    if(parent.localName==='option'&&!parent.hasAttribute('value'))parent.value=parent.textContent;
    original.set(node,node.nodeValue);
    node.nodeValue=node.nodeValue.replace(value,()=>result);
  }
  function render(el){
    if(el.nodeType===Node.TEXT_NODE)return localize(el);
    if(el.nodeType!==Node.ELEMENT_NODE)return;
    const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    while(walk.nextNode())localize(walk.currentNode);
  }
  const attributes=[];
  for(const name of ['placeholder','aria-label']){
    document.querySelectorAll('['+name+']').forEach(el=>{
      const initial=el.getAttribute(name);
      if(labels.has(initial)) attributes.push(()=>el.setAttribute(name,english?labels.get(initial):initial));
    });
  }
  const previewFields=[];
  for (const [id,text] of [['snTitle','SEO guide · From launch to leads'],['snDesc','41 lessons covering keywords, technical checks, Search Console and a 30-day plan.']]){
    const el=document.getElementById(id);
    if(!el || el.value!==el.defaultValue) continue;
    let edited=false;
    el.addEventListener('input',event=>{if(event.isTrusted)edited=true});
    previewFields.push(()=>{if(!edited){el.value=english?text:el.defaultValue;el.dispatchEvent(new Event('input'))}});
  }
  function apply(){
    root.lang=english?'en':'zh-CN';
    back.textContent=english?'← Handbook':'← 返回手册';
    toggle.textContent=english?'中文':'English';
    toggle.lang=english?'zh-CN':'en';
    back.href='index.html?lang='+(english?'en':'zh');
    previewFields.forEach(f=>f());
    render(document.body);
    attributes.forEach(f=>f());
    document.title=english?(document.querySelector('h1')?.innerText.trim()||'Handbook')+' · Andy':originalTitle;
  }
  toggle.addEventListener('click',()=>{
    english=!english;
    const lang=english?'en':'zh';
    try{localStorage.setItem(key,lang)}catch{}
    if(shared&&location.protocol!=='file:'){
      const url=new URL(location.href);
      url.searchParams.set('lang',lang);
      history.replaceState(history.state,'',url);
    }
    apply();
  });
  apply();
  new MutationObserver(entries=>{
    if(english)entries.forEach(e=>e.addedNodes.forEach(render));
  }).observe(document.body,{childList:true,subtree:true});
  document.querySelectorAll('#diagnosisForm,#quote-form').forEach(form=>{
    form.addEventListener('submit',()=>{
      const target=document.querySelector('#diagOutput,#quote-status');
      if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});}
    });
  });
})();
