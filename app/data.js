// Hearth & Ledger — seed data for the Hartley household, November 2026.
// Amounts are in US dollars. Negative amounts are money out, positive are money in.
// Revision note: November is listed day by day, because that is the month the family is
// living through and checking; October is kept as one settled total per category, which
// is all the reports page needs for its month-on-month comparison. The figures below are
// the demo household's real book — the dashboard, budgets and reports all compute from
// these rows, so an edit here is an edit everywhere the site shows a number.
window.HEARTH_SEED = {
  categories: [
    { id: "groceries",  name: "Groceries",        icon: "🛒", budget: 720 },
    { id: "housing",    name: "Housing & bills",  icon: "🏠", budget: 1650 },
    { id: "transport",  name: "Transport",        icon: "🚌", budget: 260 },
    { id: "kids",       name: "Kids & school",    icon: "🎒", budget: 240 },
    { id: "health",     name: "Health",           icon: "🩺", budget: 180 },
    { id: "fun",        name: "Eating out & fun", icon: "🎬", budget: 220 },
    { id: "home",       name: "Home & garden",    icon: "🪴", budget: 150 },
    { id: "income",     name: "Income",           icon: "💼", budget: 0 }
  ],
  // month key: "2026-11"
  transactions: [
    { id: "t01", month: "2026-11", date: "2026-11-01", who: "Maya",  cat: "income",    label: "Riverside Clinic — Maya's pay",        amount: 2680.00 },
    { id: "t02", month: "2026-11", date: "2026-11-01", who: "Tom",   cat: "income",    label: "Elm Street School — Tom's pay",        amount: 2315.00 },
    { id: "t03", month: "2026-11", date: "2026-11-02", who: "Tom",   cat: "housing",   label: "Rent — 14 Willow Lane",                  amount: -1250.00 },
    { id: "t04", month: "2026-11", date: "2026-11-03", who: "Maya",  cat: "groceries", label: "Market Basket weekly shop",              amount: -164.32 },
    { id: "t05", month: "2026-11", date: "2026-11-04", who: "Maya",  cat: "transport", label: "Metro cards topped up (x2)",             amount: -80.00 },
    { id: "t06", month: "2026-11", date: "2026-11-05", who: "Tom",   cat: "housing",   label: "Electric & gas — Octopus-style tariff",  amount: -118.45 },
    { id: "t07", month: "2026-11", date: "2026-11-06", who: "Tom",   cat: "kids",      label: "June's swimming lessons (block of 8)",   amount: -96.00 },
    { id: "t08", month: "2026-11", date: "2026-11-07", who: "Maya",  cat: "groceries", label: "Farmers' market — veg & eggs",           amount: -42.18 },
    { id: "t09", month: "2026-11", date: "2026-11-08", who: "Tom",   cat: "fun",       label: "Pizza night at Sal's Corner",            amount: -38.50 },
    { id: "t10", month: "2026-11", date: "2026-11-09", who: "Maya",  cat: "health",    label: "Pharmacy — Ellis's inhaler refill",      amount: -24.60 },
    { id: "t11", month: "2026-11", date: "2026-11-10", who: "Maya",  cat: "groceries", label: "Market Basket weekly shop",              amount: -151.87 },
    { id: "t12", month: "2026-11", date: "2026-11-11", who: "Tom",   cat: "housing",   label: "Broadband & phones",                     amount: -64.99 },
    { id: "t13", month: "2026-11", date: "2026-11-12", who: "Tom",   cat: "transport", label: "Car service — brake pads",               amount: -139.00 },
    { id: "t14", month: "2026-11", date: "2026-11-13", who: "Maya",  cat: "kids",      label: "Ellis's new school shoes",               amount: -45.00 },
    { id: "t15", month: "2026-11", date: "2026-11-14", who: "Tom",   cat: "fun",       label: "Cinema — family matinee",                amount: -32.00 },
    { id: "t16", month: "2026-11", date: "2026-11-15", who: "Maya",  cat: "income",    label: "Weekend shift bonus",                    amount: 210.00 },
    { id: "t17", month: "2026-11", date: "2026-11-17", who: "Maya",  cat: "groceries", label: "Market Basket weekly shop",              amount: -158.44 },
    { id: "t18", month: "2026-11", date: "2026-11-18", who: "Tom",   cat: "home",      label: "Garden centre — bulbs & compost",          amount: -36.75 },
    { id: "t19", month: "2026-11", date: "2026-11-19", who: "Maya",  cat: "health",    label: "Dentist — Maya's check-up",              amount: -85.00 },
    { id: "t20", month: "2026-11", date: "2026-11-20", who: "Tom",   cat: "housing",   label: "Water bill (quarterly share)",           amount: -52.30 },
    { id: "t21", month: "2026-11", date: "2026-11-21", who: "Maya",  cat: "fun",       label: "Bookshop — birthday gift for Nan",       amount: -27.95 },
    { id: "t22", month: "2026-11", date: "2026-11-22", who: "Tom",   cat: "groceries", label: "Market Basket weekly shop",              amount: -149.20 },
    { id: "t23", month: "2026-11", date: "2026-11-23", who: "Tom",   cat: "kids",      label: "School trip deposit — June",             amount: -30.00 },
    { id: "t24", month: "2026-11", date: "2026-11-24", who: "Maya",  cat: "transport", label: "Fuel — one tank",                        amount: -52.40 },
    { id: "t25", month: "2026-11", date: "2026-11-25", who: "Maya",  cat: "home",      label: "Hardware store — tap washer & paint",    amount: -28.90 },
    { id: "t26", month: "2026-10", date: "2026-10-01", who: "Maya",  cat: "income",    label: "Riverside Clinic — Maya's pay",        amount: 2680.00 },
    { id: "t27", month: "2026-10", date: "2026-10-01", who: "Tom",   cat: "income",    label: "Elm Street School — Tom's pay",        amount: 2315.00 },
    { id: "t28", month: "2026-10", date: "2026-10-03", who: "Tom",   cat: "housing",   label: "Rent — 14 Willow Lane",                  amount: -1250.00 },
    { id: "t29", month: "2026-10", date: "2026-10-10", who: "Maya",  cat: "groceries", label: "Groceries — October total (weekly shops)", amount: -688.10 },
    { id: "t30", month: "2026-10", date: "2026-10-12", who: "Tom",   cat: "housing",   label: "Bills — energy, broadband, water",       amount: -298.75 },
    { id: "t31", month: "2026-10", date: "2026-10-15", who: "Tom",   cat: "transport", label: "Transport — October total",              amount: -244.60 },
    { id: "t32", month: "2026-10", date: "2026-10-18", who: "Maya",  cat: "kids",      label: "Kids & school — October total",            amount: -205.00 },
    { id: "t33", month: "2026-10", date: "2026-10-20", who: "Maya",  cat: "health",    label: "Health — October total",                 amount: -132.40 },
    { id: "t34", month: "2026-10", date: "2026-10-22", who: "Tom",   cat: "fun",       label: "Eating out & fun — October total",         amount: -196.30 },
    { id: "t35", month: "2026-10", date: "2026-10-25", who: "Maya",  cat: "home",      label: "Home & garden — October total",          amount: -88.20 }
  ],
  goals: [
    { id: "g1", name: "Emergency cushion",        target: 6000, saved: 4350, note: "Six months of rent would be $7,500 — this is step one." },
    { id: "g2", name: "Cornwall week, summer 2027", target: 1400, saved: 620,  note: "Cottage near St Ives, booked if we hit $1,100 by March." },
    { id: "g3", name: "New washing machine",      target: 650,  saved: 410,  note: "The current one sounds like a helicopter. It is time." },
    { id: "g4", name: "Kids' Christmas fund",     target: 400,  saved: 355,  note: "Nearly there — one more payday should do it." }
  ]
};
