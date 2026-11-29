// Hearth & Ledger — app logic. Plain scripts, no modules, no network.
// State persists in localStorage; "Reset demo data" restores the seed.
(function () {
  "use strict";
  var KEY = "hearth-ledger-v1";
  var state;
  try {
    state = JSON.parse(localStorage.getItem(KEY)) || null;
  } catch (e) { state = null; }
  if (!state || !state.transactions) {
    state = JSON.parse(JSON.stringify(window.HEARTH_SEED));
    save();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  var month = "2026-11"; // currently viewed month key
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  function monthLabel(key) {
    var p = key.split("-");
    return MONTHS[Number(p[1]) - 1] + " " + p[0];
  }
  function shiftMonth(key, delta) {
    var p = key.split("-");
    var d = new Date(Number(p[0]), Number(p[1]) - 1 + delta, 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }
  function money(n) {
    var s = Math.abs(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (n < 0 ? "-$" : "$") + s;
  }
  function catById(id) {
    for (var i = 0; i < state.categories.length; i++) if (state.categories[i].id === id) return state.categories[i];
    return { id: id, name: id, icon: "•", budget: 0 };
  }
  function txFor(m) { return state.transactions.filter(function (t) { return t.month === m; }); }
  function spentByCat(m) {
    var out = {};
    txFor(m).forEach(function (t) { if (t.amount < 0) out[t.cat] = (out[t.cat] || 0) + (-t.amount); });
    return out;
  }
  function totals(m) {
    var inc = 0, out = 0;
    txFor(m).forEach(function (t) { if (t.amount >= 0) inc += t.amount; else out += -t.amount; });
    return { inc: inc, out: out, left: inc - out };
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bar(spent, budget) {
    if (!budget) return "";
    var pct = Math.min(100, Math.round((spent / budget) * 100));
    var cls = pct >= 100 ? "bar over" : pct >= 80 ? "bar warn" : "bar";
    return '<div class="' + cls + '"><span style="width:' + pct + '%"></span></div>' +
      '<p class="bar-note">' + money(spent) + " of " + money(budget) + " · " + pct + "%" +
      (spent > budget ? " · " + money(spent - budget) + " over" : " · " + money(budget - spent) + " left") + "</p>";
  }

  var view = document.getElementById("view");

  // ---------- Dashboard ----------
  function vDashboard() {
    var t = totals(month), spent = spentByCat(month);
    var cats = state.categories.filter(function (c) { return c.budget > 0; });
    var rows = cats.map(function (c) {
      return '<div class="mini-row"><span>' + c.icon + " " + esc(c.name) + "</span><strong>" +
        money(spent[c.id] || 0) + "</strong></div>" + bar(spent[c.id] || 0, c.budget);
    }).join("");
    var recent = txFor(month).slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, 5)
      .map(function (x) {
        var c = catById(x.cat);
        return '<li><span>' + c.icon + " " + esc(x.label) + '</span><strong class="' +
          (x.amount < 0 ? "neg" : "pos") + '">' + money(x.amount) + "</strong></li>";
      }).join("");
    var goals = state.goals.map(function (g) {
      var pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      return '<div class="mini-row"><span>' + esc(g.name) + '</span><strong>' + pct + '%</strong></div>' +
        '<div class="bar"><span style="width:' + pct + '%"></span></div>';
    }).join("");
    view.innerHTML =
      '<section class="cards">' +
      '<article class="card"><h2>Money in</h2><p class="big pos">' + money(t.inc) + '</p><p>Maya + Tom, incl. shift bonus</p></article>' +
      '<article class="card"><h2>Money out</h2><p class="big neg">' + money(t.out) + '</p><p>Across ' + txFor(month).filter(function(x){return x.amount<0;}).length + ' payments</p></article>' +
      '<article class="card"><h2>Left to save or spend</h2><p class="big">' + money(t.left) + '</p><p>Plan: $500 to goals, rest is December buffer</p></article>' +
      '</section>' +
      '<section class="cols">' +
      '<article class="panel"><h2>Budgets this month</h2>' + rows +
      '<p><a href="#/budgets">Open budgets &rarr;</a></p></article>' +
      '<article class="panel"><h2>Savings goals</h2>' + goals +
      '<p><a href="#/goals">Open goals &rarr;</a></p></article>' +
      '</section>' +
      '<section class="panel"><h2>Latest activity</h2><ul class="txlist">' + recent + '</ul>' +
      '<p><a href="#/transactions">See all transactions &rarr;</a></p></section>';
  }

  // ---------- Transactions ----------
  var txFilter = "all", txQuery = "";
  function vTransactions() {
    var opts = state.categories.map(function (c) {
      return '<option value="' + c.id + '"' + (txFilter === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>";
    }).join("");
    var list = txFor(month).filter(function (t) {
      return (txFilter === "all" || t.cat === txFilter) &&
        t.label.toLowerCase().indexOf(txQuery.toLowerCase()) !== -1;
    }).sort(function (a, b) { return b.date.localeCompare(a.date); });
    var rows = list.map(function (x) {
      var c = catById(x.cat);
      return "<tr><td>" + x.date.slice(5) + "</td><td>" + c.icon + " " + esc(x.label) + "</td><td>" + esc(x.who) +
        '</td><td>' + esc(c.name) + '</td><td class="num ' + (x.amount < 0 ? "neg" : "pos") + '">' + money(x.amount) +
        '</td><td><button type="button" class="small danger" data-del="' + x.id + '">Delete</button></td></tr>';
    }).join("");
    var catOpts = state.categories.map(function (c) {
      return '<option value="' + c.id + '">' + esc(c.name) + "</option>";
    }).join("");
    view.innerHTML =
      '<section class="panel"><h2>Transactions — ' + monthLabel(month) + '</h2>' +
      '<div class="controls"><label>Category <select id="f-cat"><option value="all">All categories</option>' + opts + '</select></label>' +
      '<label>Search <input id="f-q" type="search" value="' + esc(txQuery) + '" placeholder="e.g. Market Basket"></label></div>' +
      (list.length ? '<table class="tx"><thead><tr><th>Date</th><th>What</th><th>Who</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>' + rows + "</tbody></table>"
                   : '<p>No transactions match. Try a different filter, or add one below.</p>') +
      '</section>' +
      '<section class="panel"><h2>Add a transaction</h2>' +
      '<form id="add-form" class="addform">' +
      '<label>Date <input required type="date" name="date" value="' + month + '-26"></label>' +
      '<label>What <input required name="label" maxlength="60" placeholder="e.g. Market Basket weekly shop"></label>' +
      '<label>Who <select name="who"><option>Maya</option><option>Tom</option><option>Both</option></select></label>' +
      '<label>Category <select name="cat">' + catOpts + '</select></label>' +
      '<label>Type <select name="kind"><option value="out">Money out</option><option value="in">Money in</option></select></label>' +
      '<label>Amount $ <input required name="amount" type="number" min="0.01" step="0.01" placeholder="0.00"></label>' +
      '<button type="submit">Add transaction</button></form>' +
      '<p class="note">Adding updates the dashboard, budgets and reports straight away. Data is saved in this browser only.</p></section>';
    document.getElementById("f-cat").addEventListener("change", function () { txFilter = this.value; vTransactions(); });
    document.getElementById("f-q").addEventListener("input", function () {
      txQuery = this.value; var pos = this.selectionStart; vTransactions();
      var q = document.getElementById("f-q"); q.focus(); q.setSelectionRange(pos, pos);
    });
    view.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.transactions = state.transactions.filter(function (t) { return t.id !== b.getAttribute("data-del"); });
        save(); vTransactions();
      });
    });
    document.getElementById("add-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = new FormData(ev.target);
      var amt = Math.abs(parseFloat(f.get("amount")));
      if (!amt || isNaN(amt)) return;
      var date = String(f.get("date"));
      state.transactions.push({
        id: "u" + Date.now(), month: date.slice(0, 7), date: date,
        who: String(f.get("who")), cat: String(f.get("cat")),
        label: String(f.get("label")), amount: f.get("kind") === "in" ? amt : -amt
      });
      save();
      if (date.slice(0, 7) !== month) { month = date.slice(0, 7); syncMonth(); }
      vTransactions();
    });
  }

  // ---------- Budgets ----------
  function vBudgets() {
    var spent = spentByCat(month);
    var cards = state.categories.filter(function (c) { return c.id !== "income"; }).map(function (c) {
      var s = spent[c.id] || 0;
      return '<article class="panel budget-card"><h2>' + c.icon + " " + esc(c.name) + "</h2>" + bar(s, c.budget) +
        '<form class="limit-form" data-cat="' + c.id + '"><label>Monthly limit $ ' +
        '<input type="number" min="0" step="10" value="' + c.budget + '"></label> <button type="submit" class="small">Save limit</button></form>' +
        (s > c.budget ? '<p class="over-note">Over budget — the Hartleys move money from Eating out &amp; fun to cover this.</p>' : "") +
        "</article>";
    }).join("");
    var t = totals(month);
    var budgetTotal = state.categories.reduce(function (a, c) { return a + c.budget; }, 0);
    view.innerHTML = '<section class="panel"><h2>Monthly budgets — ' + monthLabel(month) + "</h2>" +
      "<p>Total planned spending: <strong>" + money(budgetTotal) + "</strong> · actually spent: <strong>" + money(t.out) +
      "</strong>. Limits save instantly and re-draw the dashboard.</p></section>" +
      '<section class="budget-grid">' + cards + "</section>";
    view.querySelectorAll(".limit-form").forEach(function (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var v = parseFloat(form.querySelector("input").value);
        if (!isNaN(v) && v >= 0) { catById(form.getAttribute("data-cat")).budget = v; save(); vBudgets(); }
      });
    });
  }

  // ---------- Goals ----------
  function vGoals() {
    var cards = state.goals.map(function (g) {
      var pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      return '<article class="panel goal-card"><h2>' + esc(g.name) + "</h2>" +
        '<p class="big">' + money(g.saved) + ' <span class="of">of ' + money(g.target) + "</span></p>" +
        '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
        '<p class="bar-note">' + pct + "% · " + money(g.target - g.saved) + " to go</p>" +
        "<p>" + esc(g.note) + "</p>" +
        '<form class="add-money" data-goal="' + g.id + '"><label>Add $ <input type="number" min="1" step="1" value="25"></label> ' +
        '<button type="submit" class="small">Add money</button></form></article>';
    }).join("");
    var savedTotal = state.goals.reduce(function (a, g) { return a + g.saved; }, 0);
    var targetTotal = state.goals.reduce(function (a, g) { return a + g.target; }, 0);
    view.innerHTML = '<section class="panel"><h2>Savings goals</h2><p>The Hartleys have saved <strong>' +
      money(savedTotal) + "</strong> of <strong>" + money(targetTotal) + "</strong> across " + state.goals.length +
      ' goals. The plan is $500 a month from the joint account, split by the percentages below.</p></section>' +
      '<section class="budget-grid">' + cards + "</section>" +
      '<section class="panel"><h2>New goal</h2><form id="goal-form" class="addform">' +
      '<label>Name <input required name="name" maxlength="50" placeholder="e.g. Bike for June"></label>' +
      '<label>Target $ <input required name="target" type="number" min="1" step="1" placeholder="500"></label>' +
      '<label>Already saved $ <input name="saved" type="number" min="0" step="1" value="0"></label>' +
      '<button type="submit">Create goal</button></form></section>';
    view.querySelectorAll(".add-money").forEach(function (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var v = parseFloat(form.querySelector("input").value);
        var g = state.goals.filter(function (x) { return x.id === form.getAttribute("data-goal"); })[0];
        if (g && !isNaN(v) && v > 0) { g.saved = Math.min(g.target, g.saved + v); save(); vGoals(); }
      });
    });
    document.getElementById("goal-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = new FormData(ev.target);
      state.goals.push({
        id: "g" + Date.now(), name: String(f.get("name")),
        target: parseFloat(f.get("target")) || 0,
        saved: parseFloat(f.get("saved")) || 0,
        note: "Added by the family in Hearth & Ledger."
      });
      save(); vGoals();
    });
  }

  // ---------- Reports ----------
  function donut(spent) {
    var entries = Object.keys(spent).map(function (k) { return [k, spent[k]]; }).filter(function (e) { return e[1] > 0; });
    var total = entries.reduce(function (a, e) { return a + e[1]; }, 0) || 1;
    var colors = ["#b3541e", "#2e6f5e", "#4068a8", "#c9a227", "#7a4f9d", "#b03a5b", "#4f7d3a"];
    var acc = 0, parts = "";
    entries.forEach(function (e, i) {
      var frac = e[1] / total, a0 = acc * 2 * Math.PI, a1 = (acc + frac) * 2 * Math.PI; acc += frac;
      var x0 = 90 + 78 * Math.sin(a0), y0 = 90 - 78 * Math.cos(a0);
      var x1 = 90 + 78 * Math.sin(a1), y1 = 90 - 78 * Math.cos(a1);
      var large = frac > 0.5 ? 1 : 0;
      parts += '<path d="M90 90 L' + x0.toFixed(1) + " " + y0.toFixed(1) + " A78 78 0 " + large + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + ' Z" fill="' + colors[i % colors.length] + '"/>';
    });
    var legend = entries.map(function (e, i) {
      var c = catById(e[0]);
      return '<li><span class="swatch" style="background:' + colors[i % colors.length] + '"></span>' + c.icon + " " + esc(c.name) + " — " + money(e[1]) + " (" + Math.round((e[1] / total) * 100) + "%)</li>";
    }).join("");
    return '<div class="donut-wrap"><svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="Spending by category chart">' + parts +
      '<circle cx="90" cy="90" r="42" fill="var(--panel)"></circle><text x="90" y="86" text-anchor="middle" class="donut-t">Spent</text><text x="90" y="104" text-anchor="middle" class="donut-v">' + money(total) + "</text></svg>" +
      '<ul class="legend">' + legend + "</ul></div>";
  }
  function vReports() {
    var spent = spentByCat(month);
    var prevKey = shiftMonth(month, -1);
    var prev = spentByCat(prevKey), t = totals(month), tp = totals(prevKey);
    var bars = state.categories.filter(function (c) { return c.id !== "income"; }).map(function (c) {
      var a = prev[c.id] || 0, b = spent[c.id] || 0, max = Math.max(a, b, 1);
      return '<div class="cmp"><span class="cmp-name">' + c.icon + " " + esc(c.name) + '</span>' +
        '<div class="cmp-bars"><div class="cmp-bar prev" style="width:' + Math.round((a / max) * 100) + '%"><i>' + money(a) + '</i></div>' +
        '<div class="cmp-bar now" style="width:' + Math.round((b / max) * 100) + '%"><i>' + money(b) + "</i></div></div></div>";
    }).join("");
    var top = Object.keys(spent).sort(function (a, b) { return spent[b] - spent[a]; })[0];
    var topCat = top ? catById(top) : null;
    var saveRate = t.inc ? Math.round((t.left / t.inc) * 100) : 0;
    view.innerHTML =
      '<section class="panel"><h2>Where the money went — ' + monthLabel(month) + "</h2>" + donut(spent) + "</section>" +
      '<section class="panel"><h2>' + monthLabel(month) + " vs " + monthLabel(prevKey) + '</h2>' + bars +
      '<p class="note"><span class="swatch prev-swatch"></span> ' + monthLabel(prevKey) + ' &nbsp; <span class="swatch now-swatch"></span> ' + monthLabel(month) + "</p></section>" +
      '<section class="panel"><h2>Insights</h2><ul class="insights">' +
      "<li><strong>Biggest category:</strong> " + (topCat ? esc(topCat.name) + " at " + money(spent[top]) : "no spending yet") + " — mostly the rent, which never moves.</li>" +
      "<li><strong>Savings rate:</strong> " + saveRate + "% of income stayed unspent this month (" + money(t.left) + " of " + money(t.inc) + "). Last month it was " + (tp.inc ? Math.round((tp.left / tp.inc) * 100) : 0) + "%.</li>" +
      "<li><strong>Groceries watch:</strong> four weekly shops came to " + money(spent.groceries || 0) + " against a " + money(catById('groceries').budget) + " limit — the farmers' market trips are the swing factor.</li>" +
      "<li><strong>One-off costs:</strong> the car service (" + money(139) + ") and dentist (" + money(85) + ") explain most of the gap versus last month; neither repeats in December.</li>" +
      "</ul></section>" +
      '<section class="panel"><h2>Start again</h2><p>Changed lots of figures while exploring?</p>' +
      '<button type="button" id="reset" class="small danger">Reset demo data</button></section>';
    document.getElementById("reset").addEventListener("click", function () {
      state = JSON.parse(JSON.stringify(window.HEARTH_SEED)); save(); vReports();
    });
  }

  // ---------- Router / chrome ----------
  var routes = { "": vDashboard, "transactions": vTransactions, "budgets": vBudgets, "goals": vGoals, "reports": vReports };
  function render() {
    var name = location.hash.replace(/^#\//, "").split("/")[0];
    document.getElementById("month-label").textContent = monthLabel(month);
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === (name || "dashboard"));
    });
    (routes[name] || vDashboard)();
  }
  function syncMonth() { document.getElementById("month-label").textContent = monthLabel(month); }
  document.getElementById("prev-month").addEventListener("click", function () { month = shiftMonth(month, -1); render(); });
  document.getElementById("next-month").addEventListener("click", function () { month = shiftMonth(month, 1); render(); });
  window.addEventListener("hashchange", render);
  render();
})();
