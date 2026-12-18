/* United Appliance Malaysia — site interactions */
(function () {
  "use strict";

  /* ======================================================
     COMPANY DETAILS — fill these in when ready.
     Anything left empty is simply not shown.
     The enquiry form appears once EMAIL or WHATSAPP is set:
       - WHATSAPP set → form opens a WhatsApp chat
       - otherwise EMAIL set → form opens the visitor's email app
     ====================================================== */
  const CONTACT = {
    ADDRESS: "D8, Second Floor, CMC Centre, Jalan Midah, Taman Cannaught, 56000 Kuala Lumpur, Wilayah Persekutuan",
    EMAIL: "adm@unitedappliancemy.com",
    PHONE: "",       // e.g. "+60 3-1234 5678"
    WHATSAPP: "",    // digits only with country code, e.g. "60123456789"
    WEBSITE: "",     // e.g. "unitedappliance.my"
    REG_NO: "202503332051 (JR0184905-T)"
  };

  /* ---------- Chinese translations (English lives in the HTML) ---------- */
  const zh = {
    "nav.about": "品牌",
    "nav.collections": "产品系列",
    "nav.design": "室内设计",
    "nav.studio": "设计工具",
    "nav.trade": "商业与项目",
    "nav.experience": "服务体验",
    "nav.contact": "联系我们",
    "nav.cta": "咨询",

    "hero.label": "高端家电与室内设计 · 吉隆坡",
    "hero.title": "生活的艺术，<br><em>由精致家电成就。</em>",
    "hero.sub": "甄选高端家电，配合用心的室内设计——为精致住宅、品味设计师与非凡项目而来。",
    "hero.cta1": "探索产品系列",
    "hero.cta2": "索取专属报价 <span aria-hidden=\"true\">→</span>",
    "hero.f1": "烹饪",
    "hero.f2": "冷藏",
    "hero.f3": "衣物护理",
    "hero.f4": "空调与空气",
    "hero.f5": "小家电",
    "hero.f6": "室内设计",

    "about.label": "关于我们",
    "about.title": "以对待空间的用心，<em>挑选每一件家电。</em>",
    "about.p1": "United Appliance Trading 是一家位于吉隆坡、专注高端市场的家电公司。我们汇集厨房、洗衣与起居空间的精致家电，并围绕它们设计整个室内空间——服务马来西亚的屋主、设计师、发展商及酒店集团。",
    "about.p2": "每一项推荐都以设计、性能与耐用为准则——让每一件家电都能长久地融入家中。",
    "about.k1t": "甄选",
    "about.k1d": "精挑细选，而非一本产品目录。",
    "about.k2t": "周到",
    "about.k2d": "根据您的空间与生活方式给出建议。",
    "about.k3t": "用心",
    "about.k3d": "从咨询到交付，全程专人服务。",

    "col.label": "产品系列",
    "col.title": "为每一个重要的空间",
    "col.1t": "烹饪",
    "col.1d": "炉灶一体机、电磁炉与燃气灶、嵌入式烤箱、蒸烤箱及设计感抽油烟机——让烹饪成为一种享受。",
    "col.1a": "炉灶一体机",
    "col.1b": "嵌入式烤箱",
    "col.1c": "炉灶与烟机",
    "col.2t": "冷藏与酒柜",
    "col.2d": "嵌入式及独立式冰箱、立式冷冻柜与恒温酒柜，让食材与珍藏始终保持最佳状态。",
    "col.2a": "嵌入式冰箱",
    "col.2b": "法式对开门",
    "col.2c": "恒温酒柜",
    "col.3t": "衣物护理",
    "col.3d": "静音高效的洗衣机、热泵干衣机与衣物护理设备，细心呵护每一件精致衣物。",
    "col.3a": "洗衣机",
    "col.3b": "热泵干衣机",
    "col.3c": "衣物护理",
    "col.4t": "空调与起居",
    "col.4d": "隐形低调的冷气、空气净化与降温方案，让起居空间安静、洁净、舒适。",
    "col.4a": "冷气",
    "col.4b": "空气净化器",
    "col.4c": "降温设备",
    "col.5t": "小家电",
    "col.5d": "咖啡机、搅拌机、电热水壶与台面家电，摆放时是装饰，使用时是享受。",
    "col.5a": "咖啡",
    "col.5b": "台面家电",
    "col.5c": "居家护理",

    "trade.label": "商业与项目",
    "trade.title": "专业人士的<em>专属合作伙伴。</em>",
    "trade.lead": "为住宅发展项目、酒店及商业项目提供选型支持、批发价格与统筹供货。",
    "trade.1t": "发展商与承包商",
    "trade.1d": "为样板房及整个发展项目提供家电配套，按工期供货。",
    "trade.2t": "酒店与款待业",
    "trade.2d": "为客房、茶水间及服务式公寓选配适合日常使用的家电。",
    "trade.3t": "室内设计师与建筑师",
    "trade.3d": "提供选型建议与尺寸资料，助您实现设计构想。",
    "trade.4t": "零售商与经销商",
    "trade.4d": "为家电及家具零售商提供批发供应与贸易条款。",

    "exp.label": "服务体验",
    "exp.title": "从第一次交流开始，便是专属服务",
    "exp.1t": "咨询",
    "exp.1d": "了解您的生活、烹饪与待客方式，并查看您的图纸或空间。",
    "exp.2t": "甄选",
    "exp.2d": "为您量身挑选家电，并提供规格与尺寸资料。",
    "exp.3t": "报价",
    "exp.3d": "清晰的分项方案，并预先确认时间安排。",
    "exp.4t": "送货与交付",
    "exp.4d": "按您的时间统筹送货，交付后持续提供支持。",

    "qb.label": "预约服务",
    "qb.title": "索取<em>专属报价。</em>",
    "qb.sub": "分享您的图纸或心愿清单，我们的团队将为您准备一份用心的方案。",
    "qb.btn": "开始咨询",

    "ct.label": "联系我们",
    "ct.title": "为您的<em>新篇章</em>添置家电。",
    "ct.lead": "无论是私人客户还是商业项目，我们都期待您的来信。",
    "ct.soon": "联系方式即将公布。",
    "ct.address": "地址",
    "ct.email": "邮箱",
    "ct.phone": "电话",
    "ct.whatsapp": "WhatsApp",
    "ct.web": "网站",

    "form.title": "专属咨询",
    "form.name": "姓名",
    "form.phone": "电话",
    "form.email": "邮箱",
    "form.type": "咨询类型",
    "form.t1": "私人住宅",
    "form.t2": "室内设计师 / 建筑师",
    "form.t3": "发展商 / 承包商",
    "form.t4": "酒店 / 商业",
    "form.t5": "零售商 / 经销商",
    "form.col": "产品系列",
    "form.c6": "全套家电配套",
    "form.c7": "室内设计",

    "ds.label": "室内设计",
    "ds.title": "围绕<em>您的生活方式</em>设计室内空间。",
    "ds.lead": "好的家电，值得匹配的空间。我们的室内设计服务从布局、柜体、材料到灯光，全面规划整个空间——每一件家电从第一张草图起就已妥善安排。",
    "ds.cta": "试试设计工具",
    "ds.quote": "“最好的厨房与起居空间，是围绕家电来设计的，而不是事后再硬塞进去。”",
    "ds.1t": "设计咨询",
    "ds.1d": "深入了解您的生活方式、品味与预算，可到现场或根据平面图进行。",
    "ds.2t": "空间规划",
    "ds.2d": "优化动线、收纳与采光的布局，从一个厨房到整个住宅。",
    "ds.3t": "厨房与嵌入式设计",
    "ds.3d": "厨房、衣柜、背景墙与柜体，细节设计让每件家电完美嵌入。",
    "ds.4t": "3D 效果图",
    "ds.4d": "逼真的 3D 效果图，动工前就能看到完工后的空间。",
    "ds.5t": "材料与饰面",
    "ds.5d": "精选的台面、色彩与五金搭配，以清晰的材料板呈现。",
    "ds.6t": "家电整合",
    "ds.6d": "预先规划尺寸、通风与电源，让嵌入式家电平整齐整、运作完美。",

    "st.label": "设计工具",
    "st.title": "五个步骤，<em>规划您的空间。</em>",
    "st.lead": "选择空间、风格与家电，您的设计需求书会随之自动生成——可以复制，也可以加入咨询，我们的设计师会接手跟进。",
    "st.s1": "哪个空间？",
    "st.s2": "选择风格",
    "st.s3": "大约面积",
    "st.s4": "需要的家电",
    "st.s5": "设计服务",
    "st.multi": "可多选",
    "sp.kitchen": "厨房",
    "sp.living": "客餐厅",
    "sp.bedroom": "卧室",
    "sp.laundry": "洗衣房",
    "sp.home": "全屋",
    "sty.minimal": "现代简约",
    "sty.minimal.d": "利落线条、无把手柜体，搭配宁静的中性色调。",
    "sty.warm": "温暖现代",
    "sty.warm.d": "天然木材、柔和质感与温暖迎人的色调。",
    "sty.classic": "经典奢华",
    "sty.classic.d": "护墙板、石材与黄铜点缀，比例永不过时。",
    "sty.japandi": "日式北欧",
    "sty.japandi.d": "日式的宁静遇上北欧的温暖——浅橡木、亚麻与鼠尾草绿。",
    "sty.industrial": "工业风",
    "sty.industrial.d": "深色金属、清水混凝土与皮革，个性鲜明的都市风格。",
    "ar.s": "100 平方尺以下",
    "ar.m": "100 – 250 平方尺",
    "ar.l": "250 – 500 平方尺",
    "ar.xl": "500 平方尺以上",
    "ap.range": "炉灶一体机",
    "ap.oven": "嵌入式烤箱",
    "ap.hob": "电磁炉",
    "ap.hood": "抽油烟机",
    "ap.fridge": "嵌入式冰箱",
    "ap.wine": "恒温酒柜",
    "ap.dish": "洗碗机",
    "ap.laundry": "洗衣机与干衣机",
    "ap.aircon": "冷气",
    "ap.coffee": "咖啡机",
    "br.label": "您的设计需求书",
    "br.title": "设计需求书",
    "br.style": "风格",
    "br.space": "空间",
    "br.area": "面积",
    "br.apps": "家电",
    "br.svcs": "服务",
    "br.none": "未选择",
    "br.use": "加入我的咨询",
    "br.copy": "复制需求书",
    "br.copied": "已复制到剪贴板。",
    "br.used": "已加入下方的咨询表单。",
    "form.msg": "介绍一下您的空间或项目",
    "form.submit": "发送咨询",
    "form.err": "请填写姓名和电话。",
    "form.okMail": "已打开您的邮件程序，发送邮件即可完成咨询。",
    "form.okWa": "已打开 WhatsApp，发送消息即可完成咨询。",

    "ft.tag": "高端家电与室内设计 · 吉隆坡",
    "ft.rights": "版权所有。",
    "ft.top": "回到顶部 ↑"
  };

  const enExtra = {
    "ct.address": "Address",
    "ct.email": "Email",
    "ct.phone": "Phone",
    "ct.whatsapp": "WhatsApp",
    "ct.web": "Website",
    "form.err": "Please fill in your name and phone number.",
    "form.okMail": "Your email app should now be open — just press send.",
    "form.okWa": "WhatsApp should now be open — just send the message.",
    "br.title": "Design brief",
    "br.style": "Style",
    "br.none": "None selected",
    "br.copied": "Copied to your clipboard.",
    "br.used": "Added to the enquiry form below."
  };

  /* ---------- Contact rows from CONTACT ---------- */
  const infoList = document.getElementById("infoList");
  const addRow = (key, text, href) => {
    const row = document.createElement("div");
    row.innerHTML = `<dt data-i18n="${key}">${enExtra[key]}</dt><dd></dd>`;
    const dd = row.querySelector("dd");
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = text;
      if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
      dd.appendChild(a);
    } else {
      dd.textContent = text;
    }
    infoList.appendChild(row);
  };
  const waDigits = CONTACT.WHATSAPP.replace(/\D/g, "");
  const site = CONTACT.WEBSITE.replace(/^https?:\/\//, "").replace(/\/$/, "");
  if (CONTACT.ADDRESS) addRow("ct.address", CONTACT.ADDRESS);
  if (CONTACT.PHONE) addRow("ct.phone", CONTACT.PHONE, "tel:" + CONTACT.PHONE.replace(/[^\d+]/g, ""));
  if (waDigits) addRow("ct.whatsapp", "+" + waDigits, "https://wa.me/" + waDigits);
  if (CONTACT.EMAIL) addRow("ct.email", CONTACT.EMAIL, "mailto:" + CONTACT.EMAIL);
  if (site) addRow("ct.web", site, "https://" + site);
  if (!infoList.children.length) {
    infoList.hidden = true;
    document.getElementById("contactSoon").hidden = false;
  }
  if (CONTACT.REG_NO) document.getElementById("regNo").textContent = ` (${CONTACT.REG_NO})`;

  /* ---------- Language switching ---------- */
  const i18nEls = document.querySelectorAll("[data-i18n]");
  const en = { ...enExtra };
  i18nEls.forEach((el) => { if (!(el.dataset.i18n in en)) en[el.dataset.i18n] = el.innerHTML; });

  let lang = "en";
  let saved = null;
  try { saved = localStorage.getItem("ua-lang"); } catch (e) { /* storage blocked */ }
  if (saved === "en" || saved === "zh") lang = saved;
  else if ((navigator.language || "").toLowerCase().startsWith("zh")) lang = "zh";

  const t = (key) => (lang === "zh" && zh[key]) || en[key] || key;
  const langHooks = [];

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    i18nEls.forEach((el) => {
      const val = lang === "zh" ? zh[el.dataset.i18n] : en[el.dataset.i18n];
      if (val !== undefined) el.innerHTML = val;
    });
    try { localStorage.setItem("ua-lang", lang); } catch (e) { /* ignore */ }
    langHooks.forEach((fn) => fn());
  }

  document.getElementById("langToggle").addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));
  if (lang === "zh") applyLang("zh");

  /* ---------- Header state ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuToggle");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Active nav link ---------- */
  const navLinks = [...document.querySelectorAll(".nav a")];
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) navObs.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Enquiry form ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");

  if (!waDigits && !CONTACT.EMAIL) {
    // Nowhere to send enquiries yet: hide the form.
    form.hidden = true;
    document.getElementById("contactGrid").classList.add("no-form");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").trim();
    const phone = (data.get("phone") || "").trim();

    form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
    if (!name || !phone) {
      if (!name) form.elements.name.closest(".field").classList.add("invalid");
      if (!phone) form.elements.phone.closest(".field").classList.add("invalid");
      note.textContent = t("form.err");
      note.classList.remove("ok");
      return;
    }

    const lines = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${data.get("email") || "-"}`,
      `Enquiry type: ${data.get("type")}`,
      `Collection: ${data.get("collection")}`,
      "",
      "Details:",
      data.get("message") || "-"
    ];

    if (waDigits) {
      const text = ["Hello United Appliance, I'd like to enquire:", "", ...lines].join("\n");
      window.open(`https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      note.textContent = t("form.okWa");
    } else {
      const subject = `Private enquiry: ${data.get("collection")} — ${name}`;
      window.location.href = `mailto:${CONTACT.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      note.textContent = t("form.okMail");
    }
    note.classList.add("ok");
  });

  /* ---------- Design Studio planner ---------- */
  const $ = (id) => document.getElementById(id);
  const groups = {};
  document.querySelectorAll(".step-set").forEach((set) => {
    const multi = set.dataset.mode === "multi";
    groups[set.dataset.group] = set;
    set.querySelectorAll(".opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (multi) btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true"));
        else set.querySelectorAll(".opt").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        $("briefNote").textContent = "";
        renderBrief();
      });
    });
  });
  document.querySelectorAll(".style-opt").forEach((btn) => {
    const sw = btn.querySelector(".swatches");
    btn.dataset.colors.split(",").forEach((c) => {
      const i = document.createElement("i");
      i.style.background = c;
      sw.appendChild(i);
    });
  });

  const picked = (g) => [...groups[g].querySelectorAll('.opt[aria-pressed="true"]')];
  const optLabel = (btn) => (btn.querySelector(".st-name") || btn).textContent.trim();
  const setList = (el, items) => {
    el.textContent = "";
    if (items.length) { el.textContent = items.join(" · "); return; }
    const none = document.createElement("span");
    none.className = "none";
    none.textContent = t("br.none");
    el.appendChild(none);
  };

  function renderBrief() {
    const style = picked("style")[0];
    const colors = style ? style.dataset.colors.split(",") : [];
    $("briefPalette").querySelectorAll("span").forEach((s, i) => { s.style.background = colors[i] || "transparent"; });
    $("briefStyle").textContent = style ? optLabel(style) : "";
    $("briefDesc").textContent = style ? style.querySelector(".st-desc").textContent : "";
    setList($("briefSpace"), picked("space").map(optLabel));
    setList($("briefArea"), picked("area").map(optLabel));
    setList($("briefApps"), picked("appliances").map(optLabel));
    setList($("briefSvcs"), picked("services").map(optLabel));
  }

  function briefText() {
    const line = (key, g) => `${t(key)}: ${picked(g).map(optLabel).join(", ") || t("br.none")}`;
    return [
      `${t("br.title")} — United Appliance Trading`,
      line("br.space", "space"),
      line("br.style", "style"),
      line("br.area", "area"),
      line("br.apps", "appliances"),
      line("br.svcs", "services")
    ].join("\n");
  }

  $("briefCopy").addEventListener("click", async () => {
    const text = briefText();
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    $("briefNote").textContent = t("br.copied");
  });

  if (form.hidden) {
    $("briefUse").hidden = true;
  } else {
    $("briefUse").addEventListener("click", () => {
      form.elements.message.value = briefText();
      form.elements.collection.value = "Interior design";
      $("briefNote").textContent = t("br.used");
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
  }

  langHooks.push(renderBrief, () => { $("briefNote").textContent = ""; });
  renderBrief();

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
