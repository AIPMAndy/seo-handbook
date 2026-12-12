(() => {
  'use strict';
  const start = document.querySelector('#first-task');
  if (!start) return;
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const meta = document.documentElement;
  const languageKey = 'seo-handbook/locale';
  const query = new URLSearchParams(location.search);
  const valid = value => ['zh','en'].includes(value) && value;
  let saved;
  try { saved = localStorage.getItem(languageKey); } catch {}
  const preferred = (navigator.languages || [navigator.language]).find(s => /^(en|zh)\b/i.test(s));
  let lang = valid(query.get('lang')) || valid(saved) || (/^zh/i.test(preferred || navigator.language) ? 'zh' : 'en');
  const say = (cn,en) => lang === 'en' ? en : cn;
  const menu = one('.deck-menu');
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', e => {
    if(!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
  });
  document.addEventListener('focusin', e => { if(!menu.contains(e.target)) menu.open = false; });
  let timer = 0;
  function tell(message) {
    const el = one('#deck-toast');
    el.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { el.textContent = ''; },3200);
  }
  async function copy(value, success) {
    try { await navigator.clipboard.writeText(value); tell(success); }
    catch {
      const modal = one('#deck-copy'), input = modal.querySelector('textarea');
      input.value = value;
      if (!modal.showModal) { window.prompt(say('请手动复制','Copy manually'),value); return; }
      modal.showModal();
      input.focus(); input.select();
    }
  }
  one('[data-copy-id]')?.addEventListener('click',() => copy('AIPMAndy',say('已复制微信号 AIPMAndy','WeChat ID copied · AIPMAndy')));
  const choices = all('[data-pick]');
  const options = ['indexing','clicks','leads'];
  let position = Math.max(0,options.indexOf(query.get('check')));
  function choose(index) {
    position = index;
    start.dataset.step = index;
    choices.forEach((b,i) => b.setAttribute('aria-pressed',String(i === index)));
    all('[data-panel]').forEach(n => n.hidden = Number(n.dataset.panel) !== index);
    paint();
  }
  choices.forEach((el,i) => el.addEventListener('click',() => choose(i)));
  function publicLink(){
    const target = new URL(one('link[rel="canonical"]').href);
    target.searchParams.set('lang',lang);
    if(options[position]) target.searchParams.set('check',options[position]);

    return target.toString();
  }
  all('[data-share]').forEach(btn => btn.addEventListener('click',() => copy(publicLink(),say('分享链接已复制','Share link copied'))));
  const localized = ['SEO 实操手册 · 收录、点击与转化诊断','Practical SEO · Indexing, clicks and conversions'];
  function language(){
    meta.lang = say('zh-CN','en');
    document.title = localized[Number(lang==='en')];
    one('meta[name="description"]').content = say('按未收录、低点击、无咨询等症状查找排查步骤。用 41 章教程、搜索数据分析工具和 30 天计划验证改动。','Diagnose indexing, click-through and lead problems. Use 41 lessons, Search Console tools and a 30-day plan.');
    one('[data-language]').setAttribute('aria-label',say('EN · Switch to English','中文 · 切换至中文'));
    all('[data-english]').forEach(n => {
      if(!n.dataset.chinese) n.dataset.chinese=n.textContent;
      n.textContent = say(n.dataset.chinese,n.dataset.english);
    });
    all('[data-en-placeholder]').forEach(n => {
      if(!n.dataset.zhPlaceholder) n.dataset.zhPlaceholder = n.placeholder;
      n.placeholder = say(n.dataset.zhPlaceholder,n.dataset.enPlaceholder);
    });
    choose(position);
  }
  one('[data-language]').addEventListener('click',() => {
    lang = say('en','zh');
    try { localStorage.setItem(languageKey,lang); } catch {}
    if(query.has('lang') && location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.set('lang',lang); history.replaceState(history.state,'',url);
    }
    language();
  });
  function paint() {}
  language();
})();

// Original evidence, customer disclosures and source documents stay in Chinese.
(() => {
  const strings = new Map(Object.entries({
  "没有匹配的课程，请换个关键词。": "No matching lessons. Try another keyword.",
  "清除筛选": "Clear filters",
  "从搜索词到一次真实咨询": "From a query to a real lead",
  "SEO 是“需求 → 页面 → 抓取 → 展示 → 点击 → 行动”的完整系统。排名只是其中一个环节。": "Track the full path from demand to discovery, click and action.",
  "01 · 发现需求": "01 · Research",
  "找对问题": "Find the question",
  "从真实用户语言和搜索结果出发，先验证值得做什么。": "Start with the words your customers use and review existing results.",
  "02 · 交付答案": "02 · Publish",
  "写出真正有用的页面": "Build a useful answer",
  "代码、正文、证据和内部链接都能让人直接使用。": "Make the content readable and give visitors evidence and a next step.",
  "03 · 验证商业": "03 · Measure",
  "用数据决定下一步": "Decide what to change",
  "看查询、有效咨询和订单，不被漂亮的流量报表误导。": "Review queries, qualified leads and orders together.",
  "按网站类型选路线": "Choose a path for your site",
  "新站查收录，老站查数据，B2B 查线索，本地门店查实际订单。用路线选择器找到现在该做的第一件事。": "Check indexing on a new site, review queries on an existing one and track leads or orders for a business.",
  "选我的 7 天路线": "Choose a seven-day route",
  "诊断": "Diagnosis",
  "先确定问题在哪一层": "Locate the problem",
  "5 个问题定位抓取、内容与商业转化卡点。": "Five questions about crawling, content and conversion.",
  "打开诊断 →": "Start diagnosis →",
  "数据": "Data",
  "直接导入 GSC 数据": "Use your GSC export",
  "本地分析 CSV，找出需要人工核查的页面。": "Analyze a local CSV and prioritize pages to check.",
  "打开分析 →": "Analyze file →",
  "执行": "Execution",
  "13 套可核验 SOP": "13 procedures",
  "每套写清输入、操作、证据和失败回退。": "Each lists inputs, actions, evidence and recovery steps.",
  "查看 SOP →": "View procedures →",
  "FROM THE AUTHOR · AI 酋长 Andy": "From Andy",
  "SEO 学会了，怎么用它带来客户？": "Can SEO help you reach customers?",
  "我是 AI 酋长 Andy，持续开源 AI 与增长实操教程。课程免费开放；如果你正在做 AI 产品、专业服务或企业获客，希望有人一起诊断并推进落地，也可以直接联系我。": "The lessons are free. I also offer hands-on consulting for individual projects.",
  "看我的个人官网 ↗": "Personal site ↗",
  "添加个人微信 · AIPMAndy": "WeChat · AIPMAndy",
  "直接联系": "Contact",
  "微信搜索这个 ID": "Find this ID in WeChat",
  "复制微信号": "Copy ID",
  "咨询服务介绍 ↗": "Consulting ↗",
  "搜索课程": "Find a lesson",
  "按阶段学习或搜索当前卡点。每章至少 4 个动作，附验收标准和失败处理。": "Choose a stage or search for a problem. Open each Chinese lesson for steps and evidence requirements.",
  "41 章": "41 lessons",
  "搜索课程标题或内容": "Search lessons",
  "全部": "All",
  "起步": "Start",
  "调研": "Research",
  "建站": "Content",
  "技术": "Technical",
  "增长": "Growth",
  "走完 30 天，留下可检查的作品。": "30 days of work you can verify",
  "不是每天读一篇文章，而是每天产出关键词表、Brief、独立页面、站点地图、数据报告等具体文件。": "Publish pages, keep evidence and check real outcomes as you go.",
  "打开逐日执行清单": "Open the daily plan",
  "先决定 SEO 要带来什么生意": "Set a business goal",
  "理解搜索：抓取、索引、排序是三件事": "Separate crawling, indexing and ranking",
  "选择网站、域名与发布方式": "Choose a domain and platform",
  "安装基础工具：GSC、Bing、分析工具": "Connect search and analytics tools",
  "从真实客户语言挖出种子需求": "Collect customer language",
  "免费关键词研究：发现、拓展、去重": "Find and deduplicate keywords",
  "识别搜索意图与搜索结果形态": "Read search intent",
  "竞争页拆解：不是复制，是找到可突破点": "Study competing pages",
  "关键词聚类与防止自相竞争": "Group overlapping queries",
  "给选题排序：商业价值 × 可完成度": "Prioritize feasible topics",
  "网站信息架构：三次点击内找到重点内容": "Plan site navigation",
  "Title、H1、Description：把搜索结果当产品入口": "Write a title, H1 and description",
  "写一份可交付的 SEO 内容 Brief": "Create an SEO brief",
  "写出有实操价值的正文，而不是 AI 拼接": "Write a useful page",
  "内链：让下一步自然发生": "Add internal links",
  "更新旧内容：优先修高潜力页": "Update existing content",
  "抓取状态：HTTP、重定向、软 404": "Inspect HTTP status and redirects",
  "Sitemap：提交真实规范页面清单": "Publish a clean sitemap",
  "Canonical：处理重复页和参数 URL": "Handle canonical URLs",
  "Robots 和 noindex：别把整个站一键屏蔽": "Check robots and noindex",
  "结构化数据：只标注页面真实存在的事实": "Validate structured data",
  "图片、视频与替代文本": "Add image and video descriptions",
  "网站迁移与改版：别丢掉有价值的旧 URL": "Preserve URLs in a migration",
  "Core Web Vitals：先定位瓶颈，再动手": "Measure Core Web Vitals",
  "JavaScript SEO：HTML 里到底有没有正文": "Check the rendered HTML",
  "移动端、HTTPS 与可用性": "Test usability and HTTPS",
  "GSC 从 0 开始看懂查询和页面数据": "Review GSC queries and pages",
  "GA4 或替代分析：从点击走到线索": "Trace a click to a lead",
  "Bing 与 IndexNow：不要把提交当成收录": "Use Bing and IndexNow",
  "CTR、排名与曝光：正确诊断低点击": "Investigate low click-through rates",
  "SEO 实验：建立能复盘的因果边界": "Plan an SEO experiment",
  "排名/流量突然下降：30 分钟排查": "Investigate a sudden drop",
  "获取真实引用与链接，而不是买排名": "Earn relevant links",
  "本地 SEO：真实门店和服务区域": "Improve local search",
  "国际 SEO：语言和地区不是简单翻译": "Target languages and regions",
  "电商 SEO：商品、类目和库存页": "Handle store inventory pages",
  "B2B SEO：从知识流量到高质量咨询": "Qualify B2B enquiries",
  "SEO 与 AI 搜索：做好基础，不迷信专属秘籍": "Review AI search fundamentals",
  "内容规模化：先稳定质量门槛": "Set editorial quality checks",
  "从自然搜索到收入：落地页转化优化": "Improve landing page conversion",
  "30/60/90 天复盘与预算决策": "Review budget at 30, 60 and 90 days",
  "开始学习 ↗": "Read lesson ↗",
  "打开保姆级步骤": "Read the lesson",
  "公司官网": "Company",
  "个人官网": "Personal site",
  "微信": "WeChat",
  "个人微信：": "WeChat",
  "作者：AI 酋长 Andy": "By Andy",
  "咨询服务": "Consulting",
  "访问个人官网 ↗": "Personal site ↗",
  "访问星觉科技官网 ↗": "Company site ↗",
  "已复制 ✓": "Copied ✓",
  "标记完成": "Mark complete",
  "不可达到": "Not reachable",
  "已保存到当前浏览器。": "Saved in this browser.",
  "按当前假设每单广告后贡献": "Contribution after advertising",
  "当前假设下每单亏损": "Loss per order",
  "当前假设下每单刚好不亏": "Break-even",
  "这一组假设的单笔贡献为正；下一步核对收款、交付、退货和真实订单成本。": "Positive contribution. Check payment, delivery and returns against actual costs.",
  "当前成本结构不能达到你设定的每单目标利润。": "These costs exceed the target margin.",
  "广告获客费吃掉了贡献：先设损失上限，检查真实报价和渠道转化，不要扩大投放。": "Acquisition exceeds available margin. Check the quotes and actual conversion rate before scaling.",
  "广告前单笔贡献已经不为正：先调整售价、供货、物流或费用结构，广告不能修复负贡献。": "There is no contribution before ads. Review product and delivery costs first."
}));
  const previous = new WeakMap();
  const en = () => document.documentElement.lang === 'en';
  function renderText(node) {
    const value=node.nodeValue.trim();
    if (!value) return;
    if(!en()) {
      if(previous.has(node)) {
        node.nodeValue=previous.get(node);
        previous.delete(node);
      }
      return;
    }
    if (previous.has(node) || !/[\u3400-\u9fff]/.test(value)) return;
    const parent=node.parentElement;
    if(!parent || parent.closest('.deck,.deck-mast,#author-links,#deck-toast,#deck-copy,script,style,textarea,pre,code,dialog')) return;
    let translation=strings.get(value);
    if(!translation) {
      const clean=value
        .replace(/^(\d+)\s*章$/,'$1 lessons').replace(/^第\s*(\d+)\s*章$/,'Lesson $1')
        .replace(/^已完成 (\d+ \/ 30) 天$/,'$1 complete').replace(/^(\d+ \/ \d+) (?:已完成|项已完成|项)$/,'$1 complete')
        .replace(/^(\d+\/\d+) (章|例|个)$/,'$1').replace(/^找到 (.+) 张操作卡$/,'$1 cards')
        .replace(/^(\d+) 单$/,'$1 orders').replace(/^([\d.-]+) 元$/,'CNY $1')
        .replace(/^CHAPTER (\d+).*$/,'Lesson $1').replace(/^CH (\d+) · .+$/,'Lesson $1')
        .replace(/^(\d\d-\d\d) \/ .+$/,'Task $1')
        .replace(/^DAY (\d+) \/ .+$/,'Day $1').replace(/^第 (\d+) 天/,'Day $1')
        .replace(/^(\d+)件样本开卖前预备现金.+$/,'Cash reserve for $1 units. Verify the quotes and payout schedule separately.')
        .replace(/(.+)｜第一步$/,(_,name)=>(strings.get(name)||name)+' · First step')
        .replace(/^(\d+) 个动作 · (\d+) 分钟$/,'$1 actions · $2 min');
      if(clean!==value) translation=clean;
    }
    if (!translation) return;
    if (parent.localName==='option'&&!parent.hasAttribute('value')) parent.value=parent.textContent;
    previous.set(node,node.nodeValue);
    node.nodeValue=node.nodeValue.replace(value,()=>translation);
  }
  function render(tree) {
    if(tree.nodeType===Node.TEXT_NODE){renderText(tree);return;}
    if(tree.nodeType!==Node.ELEMENT_NODE) return;
    const walker=document.createTreeWalker(tree,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) renderText(walker.currentNode);
  }
  function install() {
    document.querySelectorAll('[data-search]').forEach(a=>{
      const title=a.querySelector('h3')?.textContent;
      if(strings.has(title)) a.dataset.search+=' '+strings.get(title).toLowerCase();
    });
    const placeholders={"courseSearch": "Search topics, indexing, canonical…"};
    function refresh(){
      render(document.querySelector('main'));
      document.querySelectorAll('footer,aside.author-strip').forEach(render);
      for(const [key,label] of Object.entries(placeholders)) {
        const input=document.getElementById(key);
        if(!input)continue;
        if(!input.dataset.original)input.dataset.original=input.placeholder;
        input.placeholder=en()?label:input.dataset.original;
      }
    }
    refresh();
    document.querySelector('[data-language]').addEventListener('click',refresh);
    const watch = new MutationObserver(records=>{
      if(!en())return;
      records.forEach(record=>record.addedNodes.forEach(render));
    });
    watch.observe(document.querySelector('main'),{subtree:true,childList:true});
  }
  if(document.readyState==='complete') install();
  else window.addEventListener('DOMContentLoaded',install,{once:true});
})();

// Keep large catalogues scannable. Searching or filtering always reveals all matches.
(() => {
  const groups = ["courses [data-course]"];
  const setup = () => {
    for (const selector of groups) {
      const target = document.querySelector('#'+selector);
      if (!target) continue;
      const list = selector.includes(' ') ? target.parentElement : target;
      const section = list.closest('section');
      const expand = document.createElement('button');
      const limit = 6;
      expand.type = 'button';
      expand.className='browse-catalog';
      list.after(expand);
      if (!list.id) list.id=section.id+'-library';
      expand.setAttribute('aria-controls',list.id);
      let open = false;
      function update() {
        const active = section.querySelector('input[type="search"],input[type="text"]')?.value.trim()
          || Array.from(section.querySelectorAll('select')).some(e => e.selectedIndex>0)
          || section.querySelector('.filters button.active:not(:first-child), .case-pill.active:not(:first-child), .stage-pill.active:not(:first-child), .toolbar input:checked, #cardUnfinished:checked');
        const n = list.children.length;
        const full = !!active || n<=limit || open;
        list.classList.toggle('catalog-condensed',!full);
        expand.hidden=!!active || n<=limit;
        expand.setAttribute('aria-expanded',String(full));
        const en=document.documentElement.lang==='en';
        expand.textContent = full ? (en?'Show fewer ↑':'收起列表 ↑') : (en?'Show all '+n+' ↓':'展开全部 '+n+' 项 ↓');
      }
      expand.addEventListener('click',() => {
        open = !open;
        update();
        if(open) {
          const child = list.children[limit];
          if(child){child.tabIndex=-1; child.focus({preventScroll:true}); child.scrollIntoView({block:'start'});}
        } else {list.scrollIntoView({block:'start'});}
      });
      new MutationObserver(update).observe(list,{childList:true});
      section.addEventListener('input',update);
      section.addEventListener('change',update);
      section.addEventListener('click',e => {if(e.target!==expand)queueMicrotask(update);});
      document.querySelector('[data-language]').addEventListener('click',update);
      update();
    }
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else {window.addEventListener('DOMContentLoaded',setup,{once:true});}
})();
