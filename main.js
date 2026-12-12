import { works, highlights } from "./catalog.js";
const $ = (q) => document.querySelector(q),
  all = (q) => document.querySelectorAll(q),
  num = (i) => String(i + 1).padStart(2, "0");
const gallery = $("#gallery"),
  room = $("#room"),
  stage = $("#stage"),
  dialog = $("dialog"),
  loading = $("#loading");
const title = document.title,
  by = (w) => `${w.artist}　·　${w.date}`;
let current,
  control,
  slide = 0,
  revision = 0,
  scrollTop = 0,
  focusFrom;
function feature(step) {
  slide = (slide + step + highlights.length) % highlights.length;
  const work = highlights[slide];
  $("#feature").href = "#" + work.id;
  $("picture source").srcset = `plates/${work.id}.webp`;
  $("picture img").src = `plates/${work.id}-wide.webp`;
  $("h1").textContent = work.name;
  $(".caption p").textContent = by(work);
  $(".number").textContent = num(slide);
}
let startX;
$("#hero").addEventListener(
  "touchstart",
  (e) => (startX = e.touches[0].clientX),
  { passive: true },
);
$("#hero").addEventListener(
  "touchend",
  (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 58) feature(dx < 0 ? 1 : -1);
  },
  { passive: true },
);
const categories = ["全部", "风景", "人物", "静物与室内", "抽象"];
$("#filters").innerHTML = categories
  .map((g) => `<button data-act="filter">${g}</button>`)
  .join("");
function catalog(group) {
  const list = works.filter((w) => group === "全部" || w.genre === group);
  all("#filters button").forEach((b) =>
    b.setAttribute("aria-pressed", b.textContent === group),
  );
  $(".toolbar h2").innerHTML =
    `${group === "全部" ? "全部馆藏" : group} <sup>${list.length}</sup>`;
  $("#works").innerHTML = list
    .map(
      (w) =>
        `<a class="card" href="#${w.id}"><div class="cover"><img width="900" height="600" src="plates/${w.id}.webp" loading="lazy" alt=""></div><div class="meta"><div><b>${w.name}</b><small>${by(w)}</small></div><svg><use href="#upRight"/></svg></div></a>`,
    )
    .join("");
}
catalog("全部");
function show(which) {
  const copy = {
    intro: `<small>ABOUT THE EXHIBITION</small><h2>入画 · 3D 笔触美术馆</h2><p>这里展出的是十五幅名画的空间再创作。试着从浪花下穿过去，或者绕到一朵向日葵背后，看看原画里看不见的地方。</p><p>每道笔触都是有厚度的几何体。画面的色彩、走向和起伏由代码生成，首页图像也截取自这些场景。作品不使用原画贴图，不是原作的数字扫描。</p><p>选择一幅作品即可进入。电脑与手机均可参观，横屏能看到更完整的构图。</p>`,
    help: `<small>VISITOR GUIDE</small><h2>漫游指南</h2><dl>${[
      ["环视四周", "按住拖动 / 单指滑动"],
      ["前进与后退", "滚动滚轮 / 双指缩放"],
      ["自由移动", "W A S D / 左下摇杆"],
      ["下降与升高", "Q E / 右侧 − ＋"],
      ["围绕中心旋转", "Shift + 拖动"],
      ["上一幅与下一幅", "←　→"],
      ["复位 / 隐藏界面", "R　/　H"],
      ["返回展馆", "Esc / 左上角返回"],
    ]
      .map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`)
      .join("")}</dl>`,
    info: current
      ? `<small>${current.en}</small><h2>${current.name}</h2><p>${by(current)}</p><p>${current.note}</p><p>${Number($("canvas")?.dataset.strokes || 0).toLocaleString()} 道立体笔触</p>`
      : "",
  };
  $("#content").innerHTML = copy[which];
  dialog.showModal();
  control?.pause();
}
function change(step) {
  location.replace(
    "#" + works[(current.index + step + works.length) % works.length].id,
  );
}
function exit() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  history.replaceState(null, "", location.pathname + location.search);
  route();
}
document.addEventListener("click", (e) => {
  if (e.target === dialog) {
    dialog.close();
    return;
  }
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const act = b.dataset.act;
  switch (act) {
    case "intro":
    case "help":
    case "info":
      show(act);
      break;
    case "close":
      dialog.close();
      break;
    case "prev":
    case "next":
      feature(act === "prev" ? -1 : 1);
      break;
    case "filter":
      catalog(b.textContent);
      break;
    case "tiles":
    case "list":
      $("#works").classList.toggle("rows", act === "list");
      all("#views button").forEach((n) =>
        n.setAttribute("aria-pressed", n === b),
      );
      break;
    case "top":
      window.scrollTo({ top: 0, behavior: "smooth" });
      break;
    case "after":
    case "prior":
      change(act === "prior" ? -1 : 1);
      break;
    case "exit":
      exit();
      break;
    case "reset":
      control?.reset();
      break;
    case "hide":
      room.classList.toggle("bare");
      break;
    case "full":
      (document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
      ).catch(() => {});
      break;
  }
});
if (!document.fullscreenEnabled) $("[data-act=full]").hidden = true;
for (const b of all("[aria-label]"))
  if (b.tagName === "BUTTON")
    b.title = b.ariaLabel || b.getAttribute("aria-label");
window.addEventListener("keydown", (e) => {
  if (dialog.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!current) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight")
      feature(e.key === "ArrowRight" ? 1 : -1);
    return;
  }
  if (e.repeat) return;
  const act = {
    Escape: "exit",
    KeyR: "reset",
    KeyH: "hide",
    KeyF: "full",
    ArrowLeft: "prior",
    ArrowRight: "after",
  }[e.code];
  if (act) {
    e.preventDefault();
    const b = room.querySelector(`[data-act=${act}]`);
    if (!b.hidden) b.click();
  }
});
async function route() {
  const token = ++revision,
    work = works.find((w) => w.id === location.hash.slice(1));
  if (dialog.open) dialog.close();
  if (!current && work) {
    scrollTop = window.scrollY;
    focusFrom = document.activeElement;
  }
  control?.destroy();
  control = null;
  stage.replaceChildren();
  current = work;
  gallery.hidden = !!work;
  room.hidden = !work;
  document.body.style.overflow = work ? "hidden" : "";
  if (!work) {
    document.title = title;
    window.scrollTo(0, scrollTop);
    focusFrom?.focus({ preventScroll: true });
    return;
  }
  document.title = `${work.name} · 入画`;
  $(".artlabel b").textContent = work.name;
  $(".artlabel small").textContent = by(work);
  $(".pager span").textContent = `${num(work.index)} / 15`;
  room.classList.remove("bare");
  loading.hidden = false;
  loading.textContent = "正在铺开笔触…";
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-label", work.name + "，拖动环视，滚轮前进");
  canvas.tabIndex = 0;
  stage.append(canvas);
  try {
    const { explore } = await import("./viewer.js");
    if (token !== revision) return;
    const session = await explore(work.id, canvas, dialog);
    if (token !== revision) {
      session.destroy();
      return;
    }
    control = session;
    loading.hidden = true;
    canvas.focus({ preventScroll: true });
  } catch (err) {
    if (token === revision) {
      loading.textContent = "无法加载场景，请启用 WebGL 2 后重试。";
      console.error(err);
    }
  }
}
history.scrollRestoration = "manual";
window.addEventListener("hashchange", route);
if (location.hash) route();
