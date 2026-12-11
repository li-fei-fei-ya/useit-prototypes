const pendant = [
  [30, 2.27, 10], [40, 2.38, 15], [50, 2.48, 15], [60, 2.86, 20],
  [70, 3.06, 25], [80, 3.66, 30], [90, 4.23, 40], [100, 4.38, 45],
  [120, null, null], [150, null, null], [180, null, null], [200, null, null]
];
const stands = [
  [50, 3.10, 5.30, 7.50], [60, 3.30, 5.70, 8.10], [70, 3.56, 6.22, 8.88],
  [80, 3.63, 6.36, 9.09], [90, 3.79, 6.68, 9.57], [100, 4.56, 8.22, 11.88],
  [120, 6.19, 11.48, 16.77], [150, 6.73, 12.56, 18.39],
  [180, 9.36, 17.82, 26.28], [200, 10.06, 19.22, 28.38]
];
const get = id => document.getElementById(id);
const money = value => value === null ? "待确认" : "US$" + value.toFixed(2);
let selected = 60;

function priceTable(type, highlight = false) {
  if (type === "badge") return '<p class="unquoted">吧唧参考价待补充。</p>';
  const isPendant = type === "pendant";
  const headers = isPendant ? ["最长边", "参考价 / 件", "估重 / 件"] : ["每片最长边", "单插基准价", "双插整套", "三插整套"];
  const rows = (isPendant ? pendant : stands).map(([size, ...values]) => {
    const cells = isPendant ? [money(values[0]), values[1] === null ? "—" : values[1] + " g"] : values.map(money);
    const style = highlight && size === selected ? ' class="current"' : "";
    return "<tr" + style + "><td>" + size + " mm</td>" + cells.map(cell => "<td>" + cell + "</td>").join("") + "</tr>";
  });
  return '<div class="tablewrap"><table aria-label="' + (isPendant ? "挂件" : "立牌") + '尺寸价格"><thead><tr>' + headers.map(h => "<th scope=\"col\">" + h + "</th>").join("") + "</tr></thead><tbody>" + rows.join("") + "</tbody></table></div>";
}
function showSize(size) {
  selected = size;
  const [,price,weight] = pendant.find(row => row[0] === size);
  document.querySelectorAll("[data-size]").forEach(b => b.setAttribute("aria-pressed", Number(b.dataset.size) === size));
  get("sizeLabel").textContent = size + " mm · 最长边";
  get("price").innerHTML = money(price) + (price === null ? "" : "<small>/ 件</small>");
  get("weight").textContent = weight === null ? "估重待确认" : "单件估重 " + weight + " g";
  get("miniTable").innerHTML = priceTable("pendant", true);
}
function showCategory(type) {
  document.querySelectorAll("[data-type]").forEach(b => b.setAttribute("aria-pressed", b.dataset.type === type));
  get("fullTable").innerHTML = priceTable(type);
}
function route() {
  if (get("budgetPanel").open) get("budgetPanel").close();
  const page = location.hash.slice(1);
  const isCatalog = ["catalog","prices","stands","badge"].includes(page);
  const open = isCatalog && page !== "catalog";
  const section = isCatalog ? "catalog" : ["canvas","preview","detail"].includes(page) ? page : "create";
  for (const view of ["create","canvas","preview","detail","catalog"]) get(view).hidden = view !== section;
  for (const link of document.querySelectorAll(".demo nav a")) {
    if (link.hash === "#" + section) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  get("sideCreate").classList.toggle("chosen", section === "create");
  get("sideProject").classList.toggle("chosen", section === "canvas" || section === "preview");
  get("sideProducts").classList.toggle("chosen", isCatalog || section === "detail");
  get("allPrices").hidden = !open;
  get("openPrices").setAttribute("aria-expanded", open);
  if (open) showCategory(page === "stands" ? "stand" : page === "badge" ? "badge" : "pendant");
}
function fillSizes(select, rows, size = 60) {
  select.replaceChildren(...rows.map(([value]) => new Option(value + " mm", value)));
  select.value = rows.some(row => row[0] === size) ? size : 60;
}
function togglePanel(button, panel) {
  panel.hidden = !panel.hidden;
  button.setAttribute("aria-expanded", String(!panel.hidden));
}
function updateBudget() {
  const isStand = get("budgetType").value === "stand";
  const rows = isStand ? stands : pendant;
  const row = rows.find(item => item[0] === Number(get("budgetSize").value));
  const price = row[isStand ? Number(get("standKind").value) : 1];
  const unit = isStand && get("standKind").value !== "1" ? "套" : "件";
  get("budgetPrice").textContent = price === null ? "参考价待确认" : money(price) + " / " + unit;
  get("compareSizes").href = isStand ? "#stands" : "#prices";
}
function updateBudgetType() {
  const isStand = get("budgetType").value === "stand";
  get("standLabel").hidden = !isStand;
  fillSizes(get("budgetSize"), isStand ? stands : pendant, Number(get("budgetSize").value));
  updateBudget();
}
function updateProof() {
  const [size,price,weight] = pendant.find(row => row[0] === Number(get("proofSize").value));
  get("canvasSize").textContent = "最长边 " + size + " mm";
  get("proofPrice").innerHTML = money(price) + (price === null ? "" : "<small>/ 件</small>");
  get("proofWeight").textContent = weight === null ? "估重待确认" : "单件估重 " + weight + " g";
  get("proofSpecText").textContent = "挂件 · 最长边 " + size + " mm";
  get("proofSubtotal").textContent = money(price);
}
get("checkBudget").onclick = () => get("budgetPanel").showModal();
get("closeBudget").onclick = () => get("budgetPanel").close();
get("compareSizes").onclick = () => get("budgetPanel").close();
get("proofToggle").onclick = () => {
  togglePanel(get("proofToggle"), get("proofDetails"));
  get("proofToggle").textContent = get("proofDetails").hidden ? "查看本款价格明细" : "收起明细";
};
get("budgetType").onchange = updateBudgetType;
get("budgetSize").onchange = updateBudget;
get("standKind").onchange = updateBudget;
get("proofSize").onchange = updateProof;
fillSizes(get("proofSize"), pendant.filter(row => row[0] <= 150));
updateBudgetType();
updateProof();
for (const [size] of pendant.filter(row => row[0] <= 150)) {
  const b = document.createElement("button");
  b.textContent = size + " mm";
  b.dataset.size = size;
  b.onclick = () => showSize(size);
  get("sizes").append(b);
}
get("toggleSizes").onclick = () => {
  const panel = get("miniTable");
  panel.hidden = !panel.hidden;
  get("toggleSizes").setAttribute("aria-expanded", !panel.hidden);
  get("toggleSizes").textContent = panel.hidden ? "查看尺寸价目表" : "收起尺寸价目表";
};
get("openPrices").onclick = () => { location.hash = get("allPrices").hidden ? "prices" : "catalog"; };
get("closePrices").onclick = () => { location.hash = "catalog"; get("openPrices").focus(); };
const typePage = {pendant:"prices",stand:"stands",badge:"badge"};
document.querySelectorAll("[data-type]").forEach(b => {b.onclick = () => {location.hash = typePage[b.dataset.type];};});
const cards = [
  ["吧唧","4 种常用尺寸","badge"],["亚克力立牌","51 × 95 × 3 mm","stands"],
  ["多插亚克力立牌","63 × 95 × 3 mm","stands"],["亚克力挂件","60 × 60 × 3 mm · 2 面","detail"]
];
const assetDirectory = new URL(".", document.currentScript.src);
cards.forEach(([title, spec, page], i) => {
  const link = document.createElement("a");
  link.href = "#" + page;
  const thumbnail = new URL("p" + i + ".webp", assetDirectory);
  link.innerHTML = '<img src="' + thumbnail.href + '" alt=""><strong>' + title + '</strong><small>谷子 / 周边 · ' + spec + '</small>';
  get("cards").append(link);
});
function setEditorType(initialSize = "") {
  const type = get("editType").value;
  const rows = type === "stand" ? stands : pendant;
  const sizeMenu = get("editSize");
  sizeMenu.replaceChildren(new Option("请选择尺寸", ""), ...rows.map(([mm]) => new Option(mm + " mm", mm)));
  sizeMenu.disabled = !type;
  sizeMenu.value = initialSize;
  get("editStructureLabel").hidden = type !== "stand";
  get("editStructure").value = "";
  get("artPendant").hidden = type !== "pendant";
  get("artStand").hidden = type !== "stand";
  get("blankArt").hidden = Boolean(type);
  updateEditorQuote();
}
function updateEditorQuote() {
  const type = get("editType").value;
  const size = get("editSize").value;
  const structure = get("editStructure");
  const isStand = type === "stand";
  const sizeText = size ? "最长边 " + size + " mm" : "尺寸未选";
  get("artDimension").textContent = type ? sizeText : "制品未选";
  const needed = !type ? "制品" : !size ? "尺寸" : isStand && !structure.value ? "立牌结构" : "";
  const output = get("editorAmount");
  const details = get("editorDetails");
  details.hidden = Boolean(needed);
  if (needed) {
    details.open = false;
    output.textContent = "请选择" + needed + "后显示参考价";
    output.classList.add("muted");
    return;
  }
  const row = (isStand ? stands : pendant).find(([mm]) => mm === Number(size));
  const price = row[isStand ? Number(structure.value) : 1];
  const unit = isStand && structure.value !== "1" ? "套" : "件";
  output.textContent = price === null ? "此规格价格待确认" : money(price) + " / " + unit;
  output.classList.toggle("muted", price === null);
  const product = isStand ? "亚克力立牌 · " + structure.selectedOptions[0].text : "亚克力挂件";
  get("editorBasis").textContent = product + " · " + sizeText + "。按当前规格的单" + unit + "参考售价查表。";
}
get("editType").onchange = () => setEditorType();
get("editSize").onchange = updateEditorQuote;
get("editStructure").onchange = updateEditorQuote;
let canvasZoom = 100;
function changeZoom(step) {
  canvasZoom = Math.max(75, Math.min(125, canvasZoom + step));
  get("artObject").style.transform = "scale(" + canvasZoom / 100 + ")";
  get("zoomLabel").textContent = canvasZoom + "%";
  get("zoomOut").disabled = canvasZoom === 75;
  get("zoomIn").disabled = canvasZoom === 125;
}
get("zoomIn").onclick = () => changeZoom(25);
get("zoomOut").onclick = () => changeZoom(-25);
setEditorType("60");
window.addEventListener("hashchange", route);
showSize(60);
route();
