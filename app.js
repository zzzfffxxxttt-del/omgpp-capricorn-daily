"use strict";

const dailyThemes = [
  { headlineTop: "稳住节奏，", headlineMain: "好运正在升温", trend: "稳步上扬", summary: "今天适合把复杂目标拆成小步骤。上午先稳住基本盘，午后会出现值得回应的新机会。", energySticker: "先稳后升" },
  { headlineTop: "放下内耗，", headlineMain: "答案自然清晰", trend: "先缓后明", summary: "别急着一次解决所有问题。留一点空白给直觉，傍晚前会看见更省力也更可靠的方向。", energySticker: "慢一点更顺" },
  { headlineTop: "主动一步，", headlineMain: "回应比想象更好", trend: "沟通走强", summary: "今天的表达力正在上升。把真正想确认的事说清楚，坦率会替你省下许多猜测。", energySticker: "开口有好运" },
  { headlineTop: "整理资源，", headlineMain: "收获慢慢落袋", trend: "务实进账", summary: "适合核对预算、进度和手里的筹码。看似普通的一次整理，会帮你找回被忽略的优势。", energySticker: "务实最加分" },
  { headlineTop: "给心留白，", headlineMain: "温柔也是力量", trend: "情绪回稳", summary: "今天不必证明自己一直坚强。照顾好体力和情绪以后，你的判断会比平时更精准。", energySticker: "先照顾自己" },
  { headlineTop: "接住善意，", headlineMain: "关系悄悄升温", trend: "人际升温", summary: "有人愿意为你提供帮助或好消息。别急着客气推开，真诚接住也是一种信任。", energySticker: "贵人靠近中" },
  { headlineTop: "安静蓄力，", headlineMain: "下一步更扎实", trend: "整顿蓄能", summary: "今天适合复盘而不是硬冲。修正一个小漏洞，比同时开启三个新计划更有价值。", energySticker: "蓄力不等于停" },
  { headlineTop: "抓住窗口，", headlineMain: "行动会有回声", trend: "机会打开", summary: "一个短暂窗口正在出现。先完成能在十分钟内推进的动作，好运会顺着行动继续展开。", energySticker: "现在就行动" },
  { headlineTop: "耐心兑现，", headlineMain: "坚持开始结果", trend: "成果显现", summary: "过去积累的努力正在慢慢兑现。今天适合收尾、提交或再次联系，不要低估最后一步。", energySticker: "收获在路上" },
];

const colorLibrary = [
  { name: "奶油黄", color: "#f8c95c", advice: "把重要的想法说出来，温柔的坚定最有力量。", symbol: "☀" },
  { name: "鼠尾草绿", color: "#9fbd96", advice: "先整理桌面和待办，清爽的空间会带来清晰答案。", symbol: "⌁" },
  { name: "杏桃粉", color: "#efaa9b", advice: "适合主动表达感谢，一句真诚的夸奖会绕回来。", symbol: "♡" },
  { name: "晴空蓝", color: "#a9cbe8", advice: "换一个角度再看问题，答案会比原来更轻盈。", symbol: "☁" },
  { name: "葡萄紫", color: "#b9aed6", advice: "相信第一闪念，今天的灵感值得被认真记录。", symbol: "✦" },
  { name: "珊瑚橙", color: "#efa27f", advice: "行动先于完美，主动迈出一步就会得到回应。", symbol: "↗" },
  { name: "月光白", color: "#eee8d9", advice: "减少噪音、留一点空白，真正重要的事会浮现。", symbol: "○" },
  { name: "可可棕", color: "#b79578", advice: "回到熟悉的节奏，稳稳完成手里这一件事。", symbol: "♑" },
];

const moodPool = [
  ["晴间小云 ☀", "偶尔放空，不影响继续发光。"], ["微风转晴 〰", "情绪会在午后慢慢舒展开。"],
  ["柔光多云 ☁", "不必强撑，慢一点也很可靠。"], ["星星冒头 ✦", "灵感来得突然，记得马上写下。"],
  ["清爽晴天 ◌", "适合清理旧事，给新计划腾位置。"], ["小雨初停 ♡", "敏感正在退潮，心会越来越安定。"],
  ["阳光满格 ☀", "自信在线，适合主动争取一次。"], ["月色温柔 ◐", "晚上更有答案，别急着白天定论。"],
];

const itemPool = [
  ["一支顺手的笔", "写下来的目标更容易真正完成。"], ["有刻度的水杯", "照顾好身体，判断力也会变清晰。"],
  ["一枚小硬币", "提醒自己：选择以后就向前走。"], ["一副耳机", "隔开噪音，守住属于自己的节奏。"],
  ["一本小便签", "捕捉今天突然出现的好点子。"], ["一颗薄荷糖", "需要开口时，先给自己一点清醒。"],
  ["一件柔软外套", "被好好照顾的人更有勇气行动。"], ["一枚金属书签", "今天适合把注意力放回长期目标。"],
];

const socialPool = [
  ["主动问一句", "一个小问题可能打开新的合作。"], ["认真夸一句", "真诚的欣赏会绕一圈回来。"],
  ["先听完再说", "今天的关键信息藏在后半句。"], ["回复旧消息", "被搁置的关系可能重新升温。"],
  ["分享小成果", "别把自己的进步藏得太严实。"], ["拒绝一次勉强", "清晰边界反而让关系更舒服。"],
  ["约一次散步", "轻松的场景更适合谈重要的事。"], ["说清楚需求", "别人未必猜得到，但愿意配合你。"],
];

const energyPool = [
  ["柠檬气泡水", "清爽一下，再完成最难的那件事。"], ["热牛奶", "温暖和稳定会帮你找回专注。"],
  ["坚果小点心", "别空腹硬撑，体力就是好运底盘。"], ["一小块黑巧", "给努力中的自己一个明确奖励。"],
  ["清甜水果", "补一点明亮的味道，也补一点心情。"], ["热茶十分钟", "短暂停顿会换来更长久的效率。"],
  ["早点睡一会", "今天的好运需要明天的体力接住。"], ["晒五分钟太阳", "身体暖起来，行动也会跟着变轻。"],
];

const doPool = [
  ["整理桌面 · 主动确认", "清出一点空间，也给好运腾个位置；重要的事适合主动敲定。"],
  ["完成收尾 · 提交成果", "把已经做到八成的事推到终点，今天的完成感会带来新机会。"],
  ["列出三步 · 马上开始", "别再等待完美计划，最小的一步就是今天的好运开关。"],
  ["核对账目 · 整理资源", "看清手里的筹码，比盲目增加任务更能提升安全感。"],
  ["真诚沟通 · 接受帮助", "把需求说清楚，也允许别人靠近你一点。"],
  ["短暂独处 · 写下想法", "安静会放大直觉，今天的第一闪念很值得保存。"],
  ["规律吃饭 · 提前休息", "体力稳定以后，工作和情绪都会一起变顺。"],
  ["重新联系 · 温柔表达", "一句不带压力的问候，可能带回意外的好回应。"],
];

const dontPool = [
  ["反复内耗 · 空腹硬撑", "别为还没发生的事皱眉，先吃好饭，再解决眼前这一小步。"],
  ["同时开工 · 追求完美", "任务太多会稀释好运，今天只守住一个最重要的目标。"],
  ["冲动答应 · 忽略边界", "先看看自己的时间和体力，再决定要不要接下别人的期待。"],
  ["翻旧情绪 · 自我否定", "过去的失误不是今天的答案，给新的自己一次机会。"],
  ["拖延回复 · 暗自猜测", "与其在心里排练，不如用一句简单的话确认。"],
  ["盲目比较 · 打乱节奏", "别人的速度不是你的时钟，摩羯的优势一直是耐久。"],
  ["熬夜硬扛 · 忽略身体", "疲惫会放大困难，休息不是退步而是重新蓄能。"],
  ["轻易放弃 · 忽略收尾", "今天的好运藏在最后百分之十，再坚持一下。"],
];

const quotePool = [
  "慢一点没关系，山羊本来就擅长一步一步登顶。", "真正可靠的好运，是你认真走过的每一步。",
  "不必一口气抵达山顶，今天比昨天高一点就很好。", "把注意力放回自己，路就会重新变得清楚。",
  "温柔不是松懈，而是知道怎样长久地向前。", "你的认真没有消失，它正在安静地变成结果。",
  "允许计划留一点缝隙，好消息才有地方进来。", "今天先完成一件小事，明天会感谢现在的你。",
  "稳定并不普通，它是摩羯最强大的超能力。", "别急着怀疑自己，很多答案只是还在路上。",
];

const slipPool = [
  "上上签：今天的坚持，会在意想不到的地方开花。", "阳光签：大胆说出你的想法，好回应正在路上。",
  "安心签：按自己的节奏走，慢慢来就是最快的路。", "惊喜签：留意午后的一条消息，小幸运会来敲门。",
  "山顶签：先完成最小的一步，剩下的路会自己出现。", "贵人签：接受一次帮助，关系会因此更加靠近。",
  "灵感签：突然想到的那句话，正是今天的线索。", "回声签：你释放的善意，会用另一种方式回来。",
  "收获签：别放弃最后一步，结果比你预计得更近。", "清风签：放下一个执念，新的方向就会变清晰。",
  "勇气签：先行动再调整，今天不需要万事俱备。", "月光签：答案在晚上更清楚，给自己一点时间。",
];

const playgroundPool = [
  "不用想太多，凭第一感觉玩一局。", "今天的幸运线索，也许藏在一次随手点击里。",
  "把认真暂时放下，来接住十秒钟的小快乐。", "先玩再想，直觉会告诉你今天需要什么。",
  "每日关卡已经刷新，看看好运想对你说什么。",
];

const omgppPool = [
  "今天也要稳稳发光！", "先迈一步，路就会出现。", "别急，属于你的正在靠近。",
  "认真生活的人会接住好运。", "累了就歇一会，我陪你。", "今天适合相信自己一次。",
  "小事完成，也值得庆祝！", "慢慢来，山顶不会跑掉。", "把心放稳，好消息会来。",
  "今天的你已经很棒啦。",
];

function mod(value, size) {
  return ((value % size) + size) % size;
}

function pickByDay(items, dayIndex, salt = 0) {
  return items[mod(dayIndex * (salt * 2 + 3) + salt * 11, items.length)];
}

function timeLabel(hour, minute) {
  return String(hour).padStart(2, "0") + ":" + String(minute).padStart(2, "0");
}

function createDailyFortune(date) {
  const localDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayIndex = Math.floor(Date.UTC(localDate.getFullYear(), localDate.getMonth(), localDate.getDate()) / 86400000);
  const key = [localDate.getFullYear(), String(localDate.getMonth() + 1).padStart(2, "0"), String(localDate.getDate()).padStart(2, "0")].join("-");
  const theme = dailyThemes[mod(dayIndex, dailyThemes.length)];
  const luckyColorIndex = mod(dayIndex * 5, colorLibrary.length);
  const luckyColor = colorLibrary[luckyColorIndex];
  const luckyNumber = mod(dayIndex * 7, 9) + 1;
  const luckyHour = 9 + mod(dayIndex * 5, 11);
  const luckyMinute = [8, 18, 28, 38, 48][mod(dayIndex, 5)];
  const mood = pickByDay(moodPool, dayIndex, 1);
  const item = pickByDay(itemPool, dayIndex, 2);
  const social = pickByDay(socialPool, dayIndex, 3);
  const energy = pickByDay(energyPool, dayIndex, 4);
  const toDo = pickByDay(doPool, dayIndex, 5);
  const avoid = pickByDay(dontPool, dayIndex, 6);
  const colorCards = [0, 1, 2].map((offset) => colorLibrary[mod(luckyColorIndex + offset * 3, colorLibrary.length)]);
  const fortuneSlips = [0, 1, 2, 3, 4].map((offset) => slipPool[mod(dayIndex * 5 + offset * 2, slipPool.length)]);

  return {
    key,
    dateLabel: new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long" }).format(localDate).replace("星期", "周"),
    headlineTop: theme.headlineTop,
    headlineMain: theme.headlineMain,
    summary: theme.summary,
    score: 74 + mod(dayIndex * 7, 23),
    trend: theme.trend,
    energySticker: theme.energySticker,
    luckyColor,
    luckyNumber,
    luckyTime: timeLabel(luckyHour, luckyMinute),
    meters: [
      { label: "工作", value: 69 + mod(dayIndex * 5, 29), color: "#f2c24f" },
      { label: "心动", value: 68 + mod(dayIndex * 7 + 8, 30), color: "#efa99b" },
      { label: "财运", value: 67 + mod(dayIndex * 11 + 3, 31), color: "#a5b9d6" },
      { label: "能量", value: 70 + mod(dayIndex * 13 + 5, 28), color: "#94b88b" },
    ],
    notes: [
      { kicker: "心情天气", title: mood[0], copy: mood[1], className: "note-yellow" },
      { kicker: "随身小物", title: item[0], copy: item[1], className: "note-green" },
      { kicker: "社交提示", title: social[0], copy: social[1], className: "note-pink" },
      { kicker: "元气补给", title: energy[0], copy: energy[1], className: "note-lilac" },
    ],
    doTitle: toDo[0],
    doCopy: toDo[1],
    dontTitle: avoid[0],
    dontCopy: avoid[1],
    quote: pickByDay(quotePool, dayIndex, 7),
    fortuneSlips,
    colorCards,
    playgroundCopy: pickByDay(playgroundPool, dayIndex, 8),
    playSticker: ["快乐 +1", "直觉在线", "好运加载中", "今天也可爱", "小惊喜已刷新"][mod(dayIndex, 5)],
    climbIdle: ["今天适合稳住节奏，再一步一步向上。", "行动力正在升温，先从轻松的一步开始。", "别追求速度，今天比昨天高一点就很好。", "山顶不会跑，找到自己的节拍最重要。"][mod(dayIndex, 4)],
    climbResults: [
      theme.trend + "日先蓄一点力，完成最轻松的一小步就很好。",
      "越走越顺，今天适合在" + timeLabel(luckyHour, luckyMinute) + "前推进一件事。",
      "稳稳登顶！" + theme.energySticker + "，行动会收到漂亮的回声。",
    ],
    numberHigh: "幸运数字 " + luckyNumber + " 被你接住了，" + theme.trend + "的机会别错过。",
    numberLow: "好运正在靠近，今天多留意 " + timeLabel(luckyHour, luckyMinute) + " 前后的细节。",
    omgpp: omgppPool[mod(dayIndex, omgppPool.length)],
  };
}

const byId = (id) => document.getElementById(id);
let daily = createDailyFortune(new Date());
let toastTimer = null;
let climbState = "idle";
let climbTime = 10;
let climbScore = 0;
let climbTimer = null;
let numberState = "idle";
let numberTime = 10;
let numberScore = 0;
let numberBoard = [];
let numberTimer = null;

function showToast(message) {
  const toast = byId("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3800);
}

function makeNumberBoard(target) {
  const values = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10));
  values.push(target, target);
  return values.sort(() => Math.random() - 0.5);
}

function renderMeters() {
  const list = byId("meter-list");
  list.replaceChildren();
  daily.meters.forEach((meter) => {
    const row = document.createElement("div");
    row.className = "meter-row";
    const label = document.createElement("span");
    label.textContent = meter.label;
    const track = document.createElement("div");
    track.className = "meter-track";
    track.setAttribute("role", "meter");
    track.setAttribute("aria-label", meter.label + "运势");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    track.setAttribute("aria-valuenow", String(meter.value));
    const fill = document.createElement("i");
    fill.style.width = meter.value + "%";
    fill.style.background = meter.color;
    track.append(fill);
    const value = document.createElement("strong");
    value.textContent = meter.value;
    row.append(label, track, value);
    list.append(row);
  });
}

function renderNotes() {
  const grid = byId("notes-grid");
  grid.replaceChildren();
  daily.notes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "sticky-note " + note.className;
    const kicker = document.createElement("span");
    kicker.textContent = note.kicker;
    const title = document.createElement("strong");
    title.textContent = note.title;
    const copy = document.createElement("p");
    copy.textContent = note.copy;
    card.append(kicker, title, copy);
    grid.append(card);
  });
}

function renderColorCards() {
  const row = byId("color-card-row");
  row.replaceChildren();
  daily.colorCards.forEach((card, index) => {
    const button = document.createElement("button");
    button.className = "color-pick";
    button.type = "button";
    button.style.background = card.color;
    button.setAttribute("aria-pressed", "false");
    const letter = document.createElement("span");
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("strong");
    label.textContent = "翻开";
    button.append(letter, label);
    button.addEventListener("click", () => {
      row.querySelectorAll("button").forEach((item, itemIndex) => {
        const selected = itemIndex === index;
        item.classList.toggle("is-picked", selected);
        item.setAttribute("aria-pressed", String(selected));
        item.querySelector("span").textContent = selected ? daily.colorCards[itemIndex].symbol : String.fromCharCode(65 + itemIndex);
        item.querySelector("strong").textContent = selected ? daily.colorCards[itemIndex].name : "翻开";
      });
      const result = byId("color-result");
      result.replaceChildren();
      const resultTitle = document.createElement("strong");
      resultTitle.textContent = card.name + "正在为你发光";
      const resultCopy = document.createElement("span");
      resultCopy.textContent = card.advice;
      result.append(resultTitle, resultCopy);
    });
    row.append(button);
  });
  byId("color-result").innerHTML = "<span>你的第一眼，会选哪一张？</span>";
}

function renderClimb() {
  byId("tiny-goat").style.bottom = 11 + Math.min(climbScore * 3.2, 68) + "%";
  byId("climb-stage").setAttribute("aria-label", "当前攀登 " + climbScore + " 步");
  byId("climb-timer").textContent = climbState === "playing" ? climbTime + "s" : climbScore + "步";
  byId("climb-button").textContent = climbState === "playing" ? "向上一步 +1" : climbState === "done" ? "再爬一次" : "开始登顶";
  if (climbState === "done") {
    byId("climb-result").textContent = climbScore >= 20 ? daily.climbResults[2] : climbScore >= 12 ? daily.climbResults[1] : daily.climbResults[0];
  } else if (climbState === "idle") {
    byId("climb-result").textContent = daily.climbIdle;
  }
}

function startClimb() {
  window.clearInterval(climbTimer);
  climbState = "playing";
  climbTime = 10;
  climbScore = 0;
  renderClimb();
  climbTimer = window.setInterval(() => {
    climbTime -= 1;
    if (climbTime <= 0) {
      climbTime = 0;
      climbState = "done";
      window.clearInterval(climbTimer);
    }
    renderClimb();
  }, 1000);
}

function renderNumberBoard() {
  const board = byId("number-board");
  board.replaceChildren();
  numberBoard.forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = value;
    button.disabled = numberState !== "playing";
    button.setAttribute("aria-label", "数字 " + value);
    button.addEventListener("click", () => tapNumber(value));
    board.append(button);
  });
}

function renderNumberGame() {
  byId("number-score").textContent = numberScore;
  byId("number-meta-target").textContent = numberState === "playing" ? numberTime + "s" : "目标 " + String(daily.luckyNumber).padStart(2, "0");
  byId("number-button").textContent = numberState === "playing" ? "重新开始" : numberState === "done" ? "再玩一局" : "开始捕捉";
  if (numberState === "done") {
    byId("number-result").textContent = numberScore >= 5 ? daily.numberHigh : daily.numberLow;
  } else {
    byId("number-result").textContent = "找得越多，今天的好运浓度越高。";
  }
  renderNumberBoard();
}

function startNumberGame() {
  window.clearInterval(numberTimer);
  numberState = "playing";
  numberTime = 10;
  numberScore = 0;
  numberBoard = makeNumberBoard(daily.luckyNumber);
  renderNumberGame();
  numberTimer = window.setInterval(() => {
    numberTime -= 1;
    if (numberTime <= 0) {
      numberTime = 0;
      numberState = "done";
      window.clearInterval(numberTimer);
    }
    renderNumberGame();
  }, 1000);
}

function tapNumber(value) {
  if (numberState !== "playing") return;
  if (value === daily.luckyNumber) {
    numberScore += 1;
    numberBoard = makeNumberBoard(daily.luckyNumber);
    renderNumberGame();
  } else {
    showToast("差一点～ 今天只捕捉数字 " + daily.luckyNumber);
  }
}

function resetGames() {
  window.clearInterval(climbTimer);
  window.clearInterval(numberTimer);
  climbState = "idle";
  climbTime = 10;
  climbScore = 0;
  numberState = "idle";
  numberTime = 10;
  numberScore = 0;
  numberBoard = makeNumberBoard(daily.luckyNumber);
  renderColorCards();
  renderClimb();
  renderNumberGame();
}

function renderDaily() {
  daily = createDailyFortune(new Date());
  document.title = daily.dateLabel + "摩羯座走势｜摩羯今日份";
  byId("date-label").textContent = daily.dateLabel;
  byId("trend-label").textContent = daily.trend;
  byId("headline-top").textContent = daily.headlineTop;
  byId("headline-main").textContent = daily.headlineMain;
  byId("summary").textContent = daily.summary;
  byId("score").textContent = daily.score;
  byId("score-trend").textContent = daily.trend;
  byId("score-wrap").setAttribute("aria-label", "整体运势 " + daily.score + "分");
  byId("score-ring").style.background = "conic-gradient(var(--yellow) 0 " + daily.score + "%, #eee7d6 " + daily.score + "% 100%)";
  byId("lucky-color-icon").textContent = daily.luckyColor.symbol;
  byId("lucky-color-icon").style.background = daily.luckyColor.color;
  byId("lucky-color").textContent = daily.luckyColor.name;
  byId("lucky-number").textContent = String(daily.luckyNumber).padStart(2, "0");
  byId("lucky-time").textContent = daily.luckyTime;
  byId("energy-sticker").textContent = daily.energySticker;
  byId("do-title").textContent = daily.doTitle;
  byId("do-copy").textContent = daily.doCopy;
  byId("dont-title").textContent = daily.dontTitle;
  byId("dont-copy").textContent = daily.dontCopy;
  byId("quote").textContent = daily.quote;
  byId("playground-copy").textContent = daily.playgroundCopy;
  byId("play-sticker").textContent = daily.playSticker;
  byId("number-description").textContent = "在数字堆里捕捉今日幸运 " + daily.luckyNumber;
  byId("omgpp-speech").textContent = daily.omgpp;
  renderMeters();
  renderNotes();
  resetGames();
}

function scheduleMidnightRefresh() {
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
  window.setTimeout(() => {
    renderDaily();
    window.setInterval(renderDaily, 86400000);
  }, nextMidnight.getTime() - now.getTime());
}

byId("draw-fortune").addEventListener("click", () => {
  showToast(daily.fortuneSlips[Math.floor(Math.random() * daily.fortuneSlips.length)]);
});

byId("climb-button").addEventListener("click", () => {
  if (climbState === "playing") {
    climbScore += 1;
    renderClimb();
  } else {
    startClimb();
  }
});

byId("number-button").addEventListener("click", startNumberGame);
byId("omgpp-button").addEventListener("click", () => showToast("omgpp：" + daily.omgpp));

renderDaily();
scheduleMidnightRefresh();
