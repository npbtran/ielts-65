// MỤC LUYỆN TẬP NGHE – ĐỌC (dùng dữ liệu window.IELTS65_PRACTICE trong practice.js)
(function () {
  const P = window.IELTS65_PRACTICE || { L: [], R: [] };
  const CFG = window.IELTS65_CONFIG || {};
  const DEMO = !CFG.SUPABASE_URL;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const norm = s => String(s ?? "").toLowerCase().replace(/£/g, "").replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim().replace(/\.$/, "").trim();
  const st = { skill: "L", topic: "", ex: null, done: false, plays: 0 };
  const css = document.createElement("style");
  css.textContent = `.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin-top:16px}
.pcard{display:flex;flex-direction:column;gap:6px}.pcard h3{margin:4px 0 0}.pcard .btn{margin-top:auto}
.pbox{border:1.5px dashed var(--line);border-radius:8px;padding:10px 14px;margin:8px 0;columns:2;column-gap:24px}
.pbox div{break-inside:avoid;padding:2px 0}
.qok{background:color-mix(in srgb,var(--ok) 10%,transparent)}.qbad{background:color-mix(in srgb,var(--bad) 9%,transparent)}
.pfb{font-size:14px;margin-top:6px}.pfb b{color:var(--ok)}.qbad .pfb b{color:var(--bad)}
.ptabs{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
@media(max-width:600px){.pbox{columns:1}}`;
  document.head.appendChild(css);

  const best = () => ls.get("ielts65_practice", {});
  function saveScore(id, score) {
    const b = best(); const o = b[id] || {}; b[id] = { best: Math.max(o.best || 0, score), last: score, tries: (o.tries || 0) + 1, at: new Date().toISOString() }; ls.set("ielts65_practice", b);
  }
  const allItems = ex => ex.groups.flatMap(g => g.items);
  const isRight = (it, v) => it.ans ? it.ans.some(a => norm(a) === norm(v)) : it.o ? String(v) === String(it.a) : v === it.a;
  const rightText = it => it.ans ? it.ans[0] : it.o ? String.fromCharCode(65 + it.a) + ". " + it.o[it.a] : it.a;

  function render() {
    const el = $("#ltApp"); if (!el) return;
    const course = ls.get("ielts65_course", {});
    if (window.IELTS65_LOCKED || (!DEMO && !course.code)) { el.innerHTML = `<div class="sheet"><h1>Luyện tập Nghe – Đọc</h1><div class="msg">Phần luyện tập dành cho học viên của lớp. Hãy vào <a href="#hoc">Lớp học</a> bằng mã lớp trước.</div></div>`; return; }
    st.ex ? exercise(el) : list(el);
  }

  function list(el) {
    const arr = P[st.skill] || [], topics = [...new Set(arr.map(e => e.topic))], b = best();
    const shown = arr.filter(e => !st.topic || e.topic === st.topic);
    const done = arr.filter(e => b[e.id]).length;
    el.innerHTML = `<h1>Luyện tập Nghe – Đọc</h1>
    <p>Mỗi bài 10 câu, chấm ngay, có giải thích và ${st.skill === "L" ? "transcript" : "gợi ý vị trí đáp án"} sau khi nộp. Làm lại bao nhiêu lần cũng được; web ghi điểm cao nhất của bạn.</p>
    <div class="ptabs"><button class="btn ${st.skill === "L" ? "" : "ghost"}" data-sk="L">Listening (${P.L.length})</button><button class="btn ${st.skill === "R" ? "" : "ghost"}" data-sk="R">Reading (${P.R.length})</button>
     <label for="ptopic" class="small" style="margin:0 0 0 8px">Chủ đề</label><select id="ptopic" style="width:auto;min-width:180px"><option value="">Tất cả</option>${topics.map(t => `<option ${t === st.topic ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
     <span class="small">Đã làm ${done}/${arr.length} bài</span></div>
    <div class="pgrid">${shown.map((e, i) => { const r = b[e.id]; return `<div class="card pcard"><span class="tag">${esc(e.topic)}</span><span class="small">${st.skill === "L" ? esc(e.part) + " · " : ""}${esc(e.type)}</span><h3>${arr.indexOf(e) + 1}. ${esc(e.title)}</h3>
      <span class="small" style="font-weight:600;color:${r ? (r.best >= 8 ? "var(--ok)" : "var(--ac)") : "var(--mute)"}">${r ? `Cao nhất ${r.best}/10 · ${r.tries} lần` : "Chưa làm"}</span>
      <button class="btn ${r ? "ghost" : ""}" data-ex="${esc(e.id)}">${r ? "Làm lại" : "Bắt đầu"}</button></div>`; }).join("")}</div>`;
    el.querySelectorAll("[data-sk]").forEach(x => x.onclick = () => { st.skill = x.dataset.sk; st.topic = ""; render(); });
    $("#ptopic").onchange = e => { st.topic = e.target.value; render(); };
    el.querySelectorAll("[data-ex]").forEach(x => x.onclick = () => { st.ex = x.dataset.ex; st.done = false; st.plays = 0; render(); window.scrollTo(0, 0); });
  }

  function itemHtml(it) {
    const name = "pq-" + it.id;
    if (it.c) { const opts = typeof it.c === "string" ? [...it.c] : it.c;
      return `<div class="q" data-q="${it.id}"><span class="qn">${it.id}</span><div><div class="selrow"><span>${esc(it.q)}</span><select name="${name}" aria-label="Câu ${it.id}"><option value="">–</option>${opts.map(o => `<option>${esc(o)}</option>`).join("")}</select></div><div class="pfb"></div></div></div>`; }
    if (it.o) return `<div class="q" data-q="${it.id}"><span class="qn">${it.id}</span><div>${esc(it.q)}<div class="opts">${it.o.map((o, i) => `<label class="opt"><input type="radio" name="${name}" value="${i}"><span>${it.o.length > 3 || !/^(TRUE|YES)$/.test(it.o[0]) ? String.fromCharCode(65 + i) + ". " : ""}${esc(o)}</span></label>`).join("")}</div><div class="pfb"></div></div></div>`;
    const parts = esc(it.q).split("____");
    return `<div class="q" data-q="${it.id}"><span class="qn">${it.id}</span><div>${parts[0]}<input class="gap" name="${name}" autocomplete="off" aria-label="Câu ${it.id}">${parts[1] || ""}<div class="pfb"></div></div></div>`;
  }
  function groupHtml(ex, g) {
    const items = g.items.map(itemHtml);
    return `<div class="instr">${esc(g.instr)}</div>${g.heading ? `<h4 class="gh">${esc(g.heading)}</h4>` : ""}${g.box ? `<div class="pbox">${g.box.map(b => `<div>${esc(b)}</div>`).join("")}</div>` : ""}${g.map && ex.map ? `<div class="mapbox">${ex.map}</div>` : ""}${g.flow ? `<div class="flow">${items.join('<div class="arr">↓</div>')}</div>` : items.join("")}`;
  }

  function exercise(el) {
    const isL = st.skill === "L", ex = (P[st.skill] || []).find(e => e.id === st.ex);
    if (!ex) { st.ex = null; return render(); }
    const qs = `<div>${ex.groups.map(g => groupHtml(ex, g)).join("")}
      <div id="pres"></div><div class="row"><button class="btn warn" id="pSubmit">Nộp và xem đáp án</button><button class="btn ghost" id="pBack2">← Danh sách bài</button></div></div>`;
    el.innerHTML = `<div class="sheet ${isL ? "" : "wide"}"><button class="btn ghost" id="pBack">← Danh sách bài</button>
     <p class="small" style="margin-top:14px">${isL ? "Listening" : "Reading"} · <span class="tag">${esc(ex.topic)}</span> · ${esc(isL ? ex.part + " · " + ex.type : ex.type)}</p><h1>${esc(ex.title)}</h1>
     ${isL ? `<div class="msg">Đọc câu hỏi trước khi nghe. Bài luyện tập cho nghe tối đa 2 lần (thi thật chỉ 1 lần).</div>
       <div class="play"><button class="btn" id="pPlay">▶ Nghe</button><button class="btn ghost" id="pStop">■ Dừng</button><span class="small" id="pPs"></span></div>${qs}`
     : `<div class="split"><article class="passage card"><h2>${esc(ex.title)}</h2>${ex.passage.map(p => `<p>${p[0] ? `<b>${esc(p[0])}</b> &nbsp;` : ""}${esc(p[1])}</p>`).join("")}</article>${qs}</div>`}
     <div id="pAfter"></div></div>`;
    $("#pBack").onclick = $("#pBack2").onclick = () => { stopAudio(); st.ex = null; render(); window.scrollTo(0, 0); };
    if (isL) { $("#pPlay").onclick = () => play(ex); $("#pStop").onclick = stopAudio; updatePlay(); }
    $("#pSubmit").onclick = () => grade(ex);
  }

  function updatePlay() { const b = $("#pPlay"); if (!b) return; const left = 2 - st.plays; b.disabled = left <= 0; b.textContent = left <= 0 ? "Đã nghe 2 lần" : st.plays ? "▶ Nghe lần 2" : "▶ Nghe"; }
  function stopAudio() { try { speechSynthesis.cancel(); } catch (e) {} }
  function play(ex) {
    if (!("speechSynthesis" in window)) { $("#pPs").textContent = "Trình duyệt không hỗ trợ giọng đọc."; return; }
    if (st.plays >= 2) return; st.plays++; updatePlay(); stopAudio();
    const vs = speechSynthesis.getVoices().filter(v => /^en[-_](GB|AU|US|IE)/i.test(v.lang)), gb = vs.filter(v => /GB/i.test(v.lang)), pool = gb.length > 1 ? gb : vs;
    const voice = { A: pool[0], B: pool[1] || pool[0], C: pool[2] || pool[0] }, pitch = { A: 1.15, B: .85, C: 1.3 };
    ex.script.forEach(([w, t], i) => { const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = .92; if (voice[w]) u.voice = voice[w]; u.pitch = pitch[w] || 1; if (i === ex.script.length - 1) u.onend = () => { const s = $("#pPs"); if (s) s.textContent = ""; }; speechSynthesis.speak(u); });
    $("#pPs").textContent = "Đang phát…";
  }

  function grade(ex) {
    if (st.done) return;
    let c = 0; const items = allItems(ex);
    items.forEach(it => {
      const box = $(`[data-q="${it.id}"]`), f = box.querySelector(`[name="pq-${it.id}"]:checked`) || box.querySelector(`[name="pq-${it.id}"]:not([type=radio])`);
      const v = f ? f.value : ""; const ok = isRight(it, v); if (ok) c++;
      box.classList.add(ok ? "qok" : "qbad");
      box.querySelector(".pfb").innerHTML = `<b>${ok ? "✓ Đúng" : "✗ Đáp án: " + esc(rightText(it))}</b>${it.exp ? " · " + esc(it.exp) : ""}`;
      box.querySelectorAll("input,select").forEach(x => x.disabled = true);
    });
    st.done = true; stopAudio(); saveScore(ex.id, c);
    const lvl = c >= 9 ? "Rất tốt, sẵn sàng cho band 7." : c >= 7 ? "Tốt, tương đương band 6–6.5 ở dạng bài này." : c >= 5 ? "Khá, xem lại các câu sai và giải thích." : "Cần luyện thêm dạng bài này; đọc kỹ transcript hoặc bài đọc rồi làm lại.";
    $("#pres").innerHTML = `<div class="msg" style="font-size:18px"><b>${c}/10 câu đúng.</b> ${lvl}</div>`;
    $("#pSubmit").outerHTML = `<button class="btn" id="pRetry">Làm lại bài này</button>`;
    $("#pRetry").onclick = () => { st.done = false; st.plays = 0; render(); window.scrollTo(0, 0); };
    $("#pAfter").innerHTML = `${ex.script ? `<details open><summary>Transcript</summary>${ex.script.map(([w, t]) => `<p><b>${esc(w)}:</b> ${esc(t)}</p>`).join("")}</details>` : ""}
      ${ex.book ? `<div class="msg"><b>Luyện thêm với sách:</b> ${esc(ex.book)}.</div>` : ""}`;
  }

  window.IELTS65_PRACTICE_UI = { render };
})();
