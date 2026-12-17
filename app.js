// Built by @frenkiofficial — https://github.com/frenkiofficial
const K_state = { lines: PICK_DATA.lines.map(l => ({...l})), filter:"All", urgentAdded:false };
const K_$ = id => document.getElementById(id);
function K_readyOrders() {
  return PICK_DATA.orders.filter(o => {
    const ls = K_state.lines.filter(l => l.order === o.id);
    return ls.length > 0 && ls.every(l => l.picked);
  }).length;
}
function K_render() {
  const lines = K_state.lines;
  K_$("stLines").textContent = lines.length;
  K_$("stUnits").textContent = lines.reduce((s,l)=>s+l.qty,0);
  K_$("stPicked").textContent = lines.filter(l=>l.picked).length + " of " + lines.length;
  K_$("stReady").textContent = K_readyOrders() + " of " + PICK_DATA.orders.length;
  const filters = ["All","To pick","Picked"].concat(PICK_DATA.orders.map(o=>o.id));
  K_$("filters").innerHTML = filters.map(f =>
    `<button data-f="${f}" class="${K_state.filter===f?"active":""}">${f}</button>`).join("");
  document.querySelectorAll("#filters button").forEach(b => b.onclick = () => { K_state.filter=b.dataset.f; K_render(); });
  let shown = lines.slice().sort((a,b)=>a.shelf.localeCompare(b.shelf));
  if (K_state.filter==="To pick") shown = shown.filter(l=>!l.picked);
  if (K_state.filter==="Picked") shown = shown.filter(l=>l.picked);
  if (K_state.filter.startsWith("ORD-")) shown = shown.filter(l=>l.order===K_state.filter);
  K_$("list").innerHTML = shown.length ? shown.map(l => `
    <div class="row"><div><strong>${l.item}</strong> <span class="badge">${l.shelf}</span>
    <small>${l.order} · SKU ${l.sku} · Qty ${l.qty}</small></div>
    <button data-id="${l.id}">${l.picked ? "Picked ✓" : "Mark picked"}</button></div>`).join("")
    : "<p>Nothing here — this view is clear.</p>";
  document.querySelectorAll("#list button").forEach(b => b.onclick = () => {
    const line = K_state.lines.find(l=>l.id===b.dataset.id);
    line.picked = !line.picked;
    K_$("note").textContent = line.picked ? line.item + " picked from " + line.shelf + "." : line.item + " put back on the list.";
    K_render();
  });
  K_$("orders").innerHTML = PICK_DATA.orders.map(o => {
    const ls = lines.filter(l=>l.order===o.id);
    const done = ls.filter(l=>l.picked).length;
    const pct = ls.length ? Math.round(done/ls.length*100) : 0;
    const ready = ls.length && done===ls.length;
    return `<div class="row"><div style="flex:1"><strong>${o.id} — ${o.customer}</strong>
      <span class="badge ${ready?"good":o.priority==="High"?"warn":""}">${ready?"Ready to pack":"Due "+o.due}</span>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <small>${done} of ${ls.length} lines picked · ${pct}%</small></div></div>`;
  }).join("");
  const next = lines.filter(l=>!l.picked).sort((a,b)=>a.shelf.localeCompare(b.shelf));
  K_$("route").textContent = next.length
    ? "Start at " + next[0].shelf + " (" + next[0].item + "), then follow shelf order: " + next.map(l=>l.shelf).join(" → ") + "."
    : "Everything is picked. All orders are ready to pack.";
}
K_$("addUrgent").onclick = () => {
  if (K_state.urgentAdded) { K_$("note").textContent = "The urgent pick is already on the list."; return; }
  K_state.urgentAdded = true;
  K_state.lines.push({...PICK_DATA.urgent});
  K_$("note").textContent = "Urgent pick added to ORD-3102: Running Gloves (Black) at C3-13.";
  K_render();
};
K_$("resetBtn").onclick = () => {
  K_state.lines = PICK_DATA.lines.map(l => ({...l}));
  K_state.filter = "All"; K_state.urgentAdded = false;
  K_$("note").textContent = "Day reset to the sample picking list.";
  K_render();
};
K_render();
