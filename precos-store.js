/**
 * Catálogo de preços (localStorage) + seed Araraquara.
 * Usado em precos.html e nas listas de compras das semanas.
 *
 * Price catalog (localStorage) + Araraquara seed defaults.
 * Used by precos.html and week shopping lists.
 */
(function (global) {
  var STORAGE_KEY = "alimentacao-precos-v1";
  var SEEDED_FLAG = "alimentacao-precos-seeded-aqa-v2";

  /**
   * Preços de referência do Savegnago (Araraquara), consultados em 19/12/2026
   * no catálogo online e nos encartes. Hortifrúti e carne variam por semana.
   * Reference prices from Savegnago (Araraquara), checked on 2026-12-19
   * from the online catalog and flyers. Produce and meat vary week to week.
   */
  /**
   * Despensa / gerais: ficam na lista de compras, mas sem valor na estimativa.
   * Pantry staples: stay on the shopping list, excluded from cost estimates.
   */
  /**
   * Só estoque seco / frasco — não frescos das receitas (cebola, alho, limão…).
   * Dry pantry only — not fresh recipe ingredients (onion, garlic, lemon…).
   */
  var PANTRY_KEYS = {
    arroz: 1,
    feijao: 1,
    azeite: 1,
    shoyu: 1,
    temperos: 1,
    aveia: 1,
    sal: 1,
    oregano: 1,
    cominho: 1,
    colorau: 1,
    paprica: 1,
    louro: 1,
    pimenta: 1,
    alho: 1
  };

  var DEFAULTS_AQA = {
    carne_segunda: { name: "Carne de segunda (moída)", unitPrice: 39.80, unit: "kg" },
    carne_tiras: { name: "Carne em tiras (coxão mole / patinho)", unitPrice: 49.90, unit: "kg" },
    acem: { name: "Acém / músculo", unitPrice: 49.90, unit: "kg" },
    porco: { name: "Pernil / lombo (porco)", unitPrice: 22.90, unit: "kg" },
    frango: { name: "Peito de frango", unitPrice: 17.90, unit: "kg" },
    ovo: { name: "Ovo", unitPrice: 0.67, unit: "un" },
    quiabo: { name: "Quiabo", unitPrice: 26.0, unit: "kg" },
    brocolis: { name: "Brócolis", unitPrice: 14.23, unit: "kg" },
    vagem: { name: "Vagem", unitPrice: 25.0, unit: "kg" },
    couve: { name: "Couve (maço)", unitPrice: 6.50, unit: "un" },
    // Repolho: guarnição folhosa alternativa à couve.
    // Cabbage: leafy side alternative to collard greens.
    repolho: { name: "Repolho", unitPrice: 3.95, unit: "kg" },
    abobrinha: { name: "Abobrinha", unitPrice: 8.39, unit: "kg" },
    berinjela: { name: "Berinjela", unitPrice: 8.79, unit: "kg" },
    pimentao: { name: "Pimentão", unitPrice: 19.46, unit: "kg" },
    chuchu: { name: "Chuchu", unitPrice: 1.40, unit: "un" },
    tomate: { name: "Tomate", unitPrice: 13.90, unit: "kg" },
    pepino: { name: "Pepino", unitPrice: 8.0, unit: "kg" },
    abobora: { name: "Abóbora cabotiá", unitPrice: 5.25, unit: "kg" },
    mussarela: { name: "Mussarela", unitPrice: 45.0, unit: "kg" },
    cebola: { name: "Cebola", unitPrice: 8.90, unit: "kg" },
    limao: { name: "Limão", unitPrice: 3.45, unit: "kg" },
    molho_tomate: { name: "Molho de tomate / pelado", unitPrice: 1.25, unit: "un" },
    cheiro_verde: { name: "Cheiro-verde (maço)", unitPrice: 3.45, unit: "un" },
    // Despensa (estoque seco/frasco) — mesmos preços no catálogo e na lista.
    // Pantry (dry/jar stock) — same prices in catalog and list.
    arroz: { name: "Arroz integral", unitPrice: 5.95, unit: "kg" },
    feijao: { name: "Feijão", unitPrice: 6.99, unit: "kg" },
    azeite: { name: "Azeite (500 ml)", unitPrice: 24.90, unit: "un" },
    alho: { name: "Alho industrializado", unitPrice: 9.0, unit: "un" },
    sal: { name: "Sal", unitPrice: 3.0, unit: "kg" },
    colorau: { name: "Colorau", unitPrice: 4.0, unit: "un" },
    cominho: { name: "Cominho", unitPrice: 5.0, unit: "un" },
    paprica: { name: "Páprica", unitPrice: 6.0, unit: "un" },
    oregano: { name: "Orégano", unitPrice: 4.0, unit: "un" },
    pimenta: { name: "Pimenta-do-reino", unitPrice: 5.0, unit: "un" },
    louro: { name: "Louro", unitPrice: 3.0, unit: "un" },
    shoyu: { name: "Shoyu / agridoce", unitPrice: 4.49, unit: "un" },
    aveia: { name: "Aveia em flocos", unitPrice: 6.0, unit: "un" }
  };

  /**
   * Itens da página Despensa (qtde/nota); preço vem do catálogo.
   * Despensa page items (qty/note); price comes from the catalog.
   */
  // Só nome e quantidade — notas de uso não entram na lista.
  // Name and qty only — usage notes stay out of the list.
  var FIRST_BUY = [
    { name: "Arroz integral", qty: "1 kg" },
    { name: "Feijão", qty: "1 kg" },
    { name: "Azeite", qty: "1 un (500 ml)" },
    { name: "Alho industrializado", qty: "1 pote" },
    { name: "Sal", qty: "1 kg" },
    { name: "Colorau", qty: "1 pote" },
    { name: "Cominho", qty: "1 pote" },
    { name: "Páprica", qty: "1 pote" },
    { name: "Orégano", qty: "1 pote" },
    { name: "Pimenta-do-reino", qty: "1 pote" },
    { name: "Louro", qty: "1 pacote" },
    { name: "Shoyu / agridoce", qty: "1 frasco" },
    { name: "Aveia em flocos", qty: "1 pacote" }
  ];

  var ALIASES = {
    carne_segunda: ["carne de segunda", "segunda", "patinho", "patinho moido", "acem moido", "acém moído", "carne moida", "carne moída"],
    carne_tiras: ["carne bovina em tiras", "carne em tiras", "coxao mole", "coxão mole"],
    acem: ["acem", "acém", "musculo", "músculo", "paleta", "carne de panela", "panela"],
    porco: ["porco", "pernil", "lombo", "lombo suino", "lombo suíno", "porco em cubos", "pernil ou lombo"],
    frango: ["frango", "peito de frango", "peito"],
    ovo: ["ovo", "ovos", "duzia", "dúzia"],
    quiabo: ["quiabo"],
    brocolis: ["brocolis", "brócolis", "broccoli"],
    vagem: ["vagem"],
    couve: ["couve"],
    repolho: ["repolho"],
    abobrinha: ["abobrinha"],
    berinjela: ["berinjela"],
    pimentao: ["pimentao", "pimentão"],
    chuchu: ["chuchu"],
    tomate: ["tomate"],
    pepino: ["pepino"],
    abobora: ["abobora", "abóbora", "cabocha", "cabotia", "cabotiá", "moranga"],
    mussarela: ["mussarela", "muzarela", "queijo mussarela", "queijo"],
    arroz: ["arroz", "arroz integral"],
    feijao: ["feijao", "feijão"],
    cebola: ["cebola"],
    alho: ["alho", "alho industrializado", "alho paste", "alho em pasta", "alho triturado"],
    azeite: ["azeite"],
    limao: ["limao", "limão"],
    shoyu: ["shoyu", "molho shoyu", "agridoce"],
    molho_tomate: ["molho de tomate", "molho tomate", "pelado", "extrato"],
    temperos: ["temperos", "tempero"],
    aveia: ["aveia"],
    cheiro_verde: ["cheiro-verde", "cheiro verde", "salsa", "coentro"],
    louro: ["louro"],
    colorau: ["colorau"],
    cominho: ["cominho"],
    paprica: ["paprica", "páprica"],
    oregano: ["oregano", "orégano"],
    sal: ["sal"],
    pimenta: ["pimenta-do-reino", "pimenta do reino", "pimenta"]
  };

  function isPantryKey(key) {
    return !!(key && PANTRY_KEYS[key]);
  }

  function isPantryLabel(label) {
    var key = canonicalKey(label);
    if (isPantryKey(key)) return true;
    var f = fold(label);
    // Linha só de despensa (ex. "Arroz · Feijão · Temperos").
    // Pantry-only shopping line (e.g. rice · beans · seasonings).
    if (/arroz|feijao|tempero|azeite|shoyu|aveia|\bsal\b|colorau|cominho|paprica|oregano|louro|pimenta|alho industrializado|alho em pasta|alho triturado/.test(f)) {
      if (
        !/patinho|carne de segunda|segunda|acem|musculo|porco|pernil|lombo|frango|ovo|quiabo|brocolis|vagem|couve|abobrinha|berinjela|pimentao|chuchu|tomate|pepino|abobora|mussarela|queijo|cebola|limao|molho|cheiro/.test(
          f
        )
      ) {
        return true;
      }
    }
    // Linha só de alho (despensa industrializado).
    // Garlic-only line (industrial pantry).
    if (/^alho\b/.test(f) && !/patinho|segunda|porco|frango|cebola/.test(f)) return true;
    return false;
  }

  function fold(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s½]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function canonicalKey(name) {
    // Ignora nota após "·" antes do fold (senão o ponto vira espaço).
    // Strip the note after "·" before fold (otherwise the dot becomes a space).
    var rawMain = String(name || "").split(/\s*[·•]\s*/)[0];
    var f = fold(rawMain);
    var main = f;
    var best = null;
    var bestLen = 0;
    for (var key in ALIASES) {
      if (!ALIASES.hasOwnProperty(key)) continue;
      var list = ALIASES[key];
      for (var i = 0; i < list.length; i++) {
        var alias = fold(list[i]);
        if (!alias) continue;
        if (main.indexOf(alias) !== -1 && alias.length > bestLen) {
          best = key;
          bestLen = alias.length;
        }
      }
    }
    if (best) return best;
    var parts = main.split(" ").filter(function (w) {
      return w.length > 2 && ["para", "com", "sem", "tipo", "kg", "maco", "frasco", "pote", "pacote"].indexOf(w) === -1;
    });
    return parts.slice(0, 2).join("_") || main;
  }

  function parseMoney(s) {
    if (s == null) return null;
    var t = String(s).trim();
    if (!t) return null;
    if (t.indexOf(",") >= 0 && t.indexOf(".") >= 0) {
      t = t.replace(/\./g, "").replace(",", ".");
    } else if (t.indexOf(",") >= 0) {
      t = t.replace(",", ".");
    }
    var n = parseFloat(t);
    return isFinite(n) ? n : null;
  }

  function parseQtyFromLabel(label) {
    // A nota entre parênteses não é a quantidade da compra.
    // The note in parentheses is not the purchase quantity.
    var main = String(label || "")
      .replace(/\([^)]*\)/g, " ")
      .replace(/\([^)]*$/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    var f = fold(main);
    var mKg = f.match(/(\d+(?:[.,]\d+)?)\s*kg/);
    if (mKg) return { qty: parseMoney(mKg[1]), unit: "kg" };
    var mG = f.match(/(\d+(?:[.,]\d+)?)\s*g\b/);
    if (mG) {
      var g = parseMoney(mG[1]);
      return { qty: g != null ? g / 1000 : null, unit: "kg" };
    }
    var mMaco = f.match(/(\d+)\s*macos?\b/);
    if (mMaco) return { qty: parseInt(mMaco[1], 10), unit: "un" };
    if (/\bmacos?\b/.test(f)) return { qty: 1, unit: "un" };
    if (/\bovos?\b/.test(f) && /(\d+)\s*un/.test(f)) {
      return { qty: parseInt(RegExp.$1, 10), unit: "un" };
    }
    if (/½\s*duzia|1\/2\s*duzia/.test(f)) return { qty: 6, unit: "un" };
    var mDu = f.match(/(\d+(?:[.,]\d+)?)\s*duzia/);
    if (mDu) return { qty: (parseMoney(mDu[1]) || 1) * 12, unit: "un" };
    var mUn = f.match(/(\d+)\s*(unidades?|und|un\b)/);
    if (mUn) return { qty: parseInt(mUn[1], 10), unit: "un" };
    var mLata = f.match(/(\d+)\s*latas?\b/);
    if (mLata) return { qty: parseInt(mLata[1], 10), unit: "un" };
    var mEnd = main.match(/[—\-–]\s*(\d+(?:[.,]\d+)?)\s*$/);
    if (mEnd) return { qty: parseMoney(mEnd[1]), unit: "un" };
    // Pimentão / berinjela / chuchu sem número → 1 un
    if (/pimentao|berinjela|chuchu|abobrinha|abobora/.test(f) && !/\d/.test(f)) {
      return { qty: 1, unit: "un" };
    }
    return { qty: 1, unit: "un" };
  }

  // Cartela lançada como preço de 1 ovo: 12 × preço da dúzia.
  // Carton price stored as the price of one egg.
  function eggUnitPrice(entry) {
    if (!entry || entry.unitPrice == null) return null;
    if (entry.unit === "un" && entry.unitPrice >= 2.5) {
      return Math.round((entry.unitPrice / 12) * 1000) / 1000;
    }
    return entry.unitPrice;
  }

  function normalizeEggPrice(cat) {
    if (!cat || !cat.ovo) return false;
    var next = eggUnitPrice(cat.ovo);
    if (next == null || next === cat.ovo.unitPrice) return false;
    cat.ovo.unitPrice = next;
    cat.ovo.unit = "un";
    cat.ovo.updatedAt = new Date().toISOString();
    return true;
  }

  var KG_EACH = {
    abobrinha: 0.24,
    berinjela: 0.24,
    pimentao: 0.16,
    tomate: 0.12,
    cebola: 0.15,
    limao: 0.08
  };

  function seedAraraquara(cat) {
    var changed = false;
    for (var key in DEFAULTS_AQA) {
      if (!DEFAULTS_AQA.hasOwnProperty(key)) continue;
      var d = DEFAULTS_AQA[key];
      // NF/manual não é sobrescrito.
      // NF/manual is never overwritten.
      if (cat[key] && cat[key].source && cat[key].source !== "seed-aqa") continue;
      if (!cat[key]) {
        cat[key] = {
          key: key,
          name: d.name,
          unitPrice: d.unitPrice,
          unit: d.unit,
          updatedAt: new Date().toISOString(),
          source: "seed-aqa"
        };
        changed = true;
        continue;
      }
      // Atualiza a estimativa se nome/unidade/preço mudaram na base do site.
      // Refresh the estimate when name/unit/price changed in the site base.
      if (
        cat[key].source === "seed-aqa" &&
        (cat[key].unit !== d.unit ||
          cat[key].unitPrice !== d.unitPrice ||
          cat[key].name !== d.name)
      ) {
        cat[key] = {
          key: key,
          name: d.name,
          unitPrice: d.unitPrice,
          unit: d.unit,
          updatedAt: new Date().toISOString(),
          source: "seed-aqa"
        };
        changed = true;
      }
    }
    return changed;
  }

  function loadCatalog() {
    var cat = {};
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) cat = JSON.parse(raw) || {};
    } catch (e) {
      cat = {};
    }
    var changed = false;
    // Sempre completa chaves faltantes com seed Araraquara (não sobrescreve NF/manual).
    // Always fill missing keys with Araraquara seed (never overwrite NF/manual).
    if (seedAraraquara(cat)) changed = true;
    if (normalizeEggPrice(cat)) changed = true;
    if (changed) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cat));
        localStorage.setItem(SEEDED_FLAG, "1");
      } catch (e2) {}
    }
    return cat;
  }

  function saveCatalog(cat) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cat));
  }

  function upsertPrice(cat, name, unitPrice, unit, meta) {
    var key = canonicalKey(name);
    if (!key) return null;
    cat[key] = {
      key: key,
      name: name,
      unitPrice: unitPrice,
      unit: unit || "un",
      updatedAt: new Date().toISOString(),
      source: (meta && meta.source) || "manual"
    };
    return cat[key];
  }

  function estimateLine(label, cat) {
    cat = cat || loadCatalog();
    var key = canonicalKey(label);
    // Despensa e semanas usam o mesmo catálogo (preço unitário × quantidade da linha).
    // Pantry and weeks share the same catalog (unit price × line quantity).
    var entry = cat[key];
    if (!entry) {
      return {
        key: key,
        matched: false,
        estimate: null,
        detail: null,
        pantry: isPantryLabel(label) || isPantryKey(key)
      };
    }
    var q = parseQtyFromLabel(label);
    var unitPrice = key === "ovo" ? eggUnitPrice(entry) : entry.unitPrice;
    var estimate = null;
    var detail = "";
    if (entry.unit === "kg" && q.unit === "kg" && q.qty != null) {
      estimate = unitPrice * q.qty;
      detail = q.qty.toFixed(3).replace(/\.?0+$/, "") + " kg × R$ " + unitPrice.toFixed(2).replace(".", ",") + "/kg";
    } else if (entry.unit === "un" && q.unit === "un" && q.qty != null) {
      estimate = unitPrice * q.qty;
      detail = q.qty + " × R$ " + unitPrice.toFixed(2).replace(".", ",");
    } else if (entry.unit === "kg" && q.unit === "un") {
      // Nota da lista: 1 un ≈ 3 porções de 80 g, quando o item tem esse peso.
      var qtyUn = q.qty || 1;
      var eachKg = KG_EACH[key] || 0.2;
      var approxKg = eachKg * qtyUn;
      estimate = unitPrice * approxKg;
      detail =
        qtyUn +
        " un · " +
        approxKg.toFixed(2).replace(".", ",") +
        " kg × R$ " +
        unitPrice.toFixed(2).replace(".", ",") +
        "/kg";
    } else {
      estimate = entry.unitPrice;
      detail = "R$ " + entry.unitPrice.toFixed(2).replace(".", ",") + " / " + entry.unit;
    }
    return {
      key: key,
      matched: true,
      estimate: estimate,
      detail: detail,
      entry: entry,
      pantry: isPantryLabel(label) || isPantryKey(key)
    };
  }

  function xmlKids(parent, name) {
    // NFC-e real usa namespace; getElementsByTagNameNS cobre os dois casos.
    // Real NFC-e uses a namespace; getElementsByTagNameNS covers both cases.
    if (!parent) return [];
    var list = parent.getElementsByTagName
      ? parent.getElementsByTagName(name)
      : [];
    if (list && list.length) return list;
    if (parent.getElementsByTagNameNS) {
      list = parent.getElementsByTagNameNS("*", name);
      if (list && list.length) return list;
    }
    return [];
  }

  function parseNFeXml(xmlText) {
    var items = [];
    var doc;
    try {
      doc = new DOMParser().parseFromString(xmlText, "text/xml");
    } catch (e) {
      return items;
    }
    var prods = xmlKids(doc, "prod");
    for (var i = 0; i < prods.length; i++) {
      var p = prods[i];
      function tag(n) {
        var el = xmlKids(p, n)[0];
        return el ? el.textContent : "";
      }
      var name = tag("xProd");
      var q = parseMoney(tag("qCom"));
      var u = fold(tag("uCom") || "un");
      var vUn = parseMoney(tag("vUnCom"));
      var vProd = parseMoney(tag("vProd"));
      if (!name || vUn == null) continue;
      var unit = u.indexOf("kg") >= 0 ? "kg" : "un";
      items.push({
        name: name,
        unitPrice: vUn,
        unit: unit,
        qty: q,
        total: vProd,
        source: "nfe-xml"
      });
    }
    return items;
  }

  /**
   * Consulta pública SEFAZ (SP e similares): "NOME (Código: …) Qtde.: … UN: … Vl. Unit.: …"
   * SEFAZ public lookup (SP and similar): same field labels in one line/cell.
   */
  function parseNFeSefaz(text) {
    var items = [];
    var raw = String(text || "");
    // Quebra células de tabela / markdown em linhas.
    // Split table/markdown cells into lines.
    raw = raw.replace(/\|/g, "\n");
    raw = raw.replace(/<[^>]+>/g, "\n");
    raw = raw.replace(/&nbsp;/gi, " ");
    raw = raw.replace(/Vl\.\s*Total/gi, "\n");
    // Padrão SEFAZ-SP: NOME (Código: x) Qtde.: n UN: u Vl. Unit.: p
    // SEFAZ-SP pattern: NAME (Code: x) Qty.: n UN: u Unit price: p
    var re =
      /([A-Za-zÀ-ÿ0-9][^\n]{1,120}?)\s*\(C[oó]digo:\s*[^)]+\)\s*Qtde\.?:\s*([\d.]+,\d+|[\d]+(?:,\d+)?)\s*UN:\s*([A-Za-z]+)\s*Vl\.?\s*Unit\.?:\s*([\d.]+,\d+|[\d]+(?:,\d+)?)/gi;
    var m;
    while ((m = re.exec(raw)) !== null) {
      var name = String(m[1] || "")
        .replace(/\s+/g, " ")
        .trim();
      name = name.replace(/^.*?(?:ELETR[OÔ]NICA|CONSUMIDOR)\s+/i, "");
      name = name.replace(/^.*?Vl\.\s*Total\s*[\d.,]+\s*/i, "");
      if (name.length < 3 || /^(qtd|valor|forma|cart|desconto|troco|chave|consulta)/i.test(name)) {
        continue;
      }
      var vUn = parseMoney(m[4]);
      if (vUn == null) continue;
      var unitRaw = fold(m[3] || "un");
      var unit = /kg|g\b/.test(unitRaw) ? "kg" : "un";
      items.push({
        name: name,
        unitPrice: vUn,
        unit: unit,
        qty: parseMoney(m[2]),
        source: "nfe-sefaz"
      });
    }
    return items;
  }

  /**
   * HTML da consulta: spans.txtTit + linha com Qtde / Vl. Unit.
   * Consultation HTML: .txtTit spans + qty / unit-price line.
   */
  function parseNFeHtml(html) {
    var items = [];
    try {
      var doc = new DOMParser().parseFromString(String(html || ""), "text/html");
      var tit = doc.querySelectorAll(".txtTit, span.txtTit, td.txtTit");
      for (var i = 0; i < tit.length; i++) {
        var name = (tit[i].textContent || "").replace(/\s+/g, " ").trim();
        if (!name || name.length < 3) continue;
        var block = "";
        var row = tit[i].closest ? tit[i].closest("tr") : null;
        if (row && row.parentNode) {
          var rows = [];
          rows.push(row);
          if (row.nextElementSibling) rows.push(row.nextElementSibling);
          block = rows
            .map(function (r) {
              return r.textContent || "";
            })
            .join(" ");
        } else {
          block = (tit[i].parentElement && tit[i].parentElement.textContent) || name;
        }
        block = block.replace(/\s+/g, " ");
        var mq = block.match(/Qtde\.?:\s*([\d.]+,\d+|[\d]+(?:,\d+)?)/i);
        var mu = block.match(/UN:\s*([A-Za-z]+)/i);
        var mv = block.match(/Vl\.?\s*Unit\.?:\s*([\d.]+,\d+|[\d]+(?:,\d+)?)/i);
        if (!mv) continue;
        var vUn = parseMoney(mv[1]);
        if (vUn == null) continue;
        var unitRaw = fold((mu && mu[1]) || "un");
        items.push({
          name: name.replace(/\s*\(C[oó]digo:[^)]+\)\s*/i, "").trim(),
          unitPrice: vUn,
          unit: /kg|g\b/.test(unitRaw) ? "kg" : "un",
          qty: mq ? parseMoney(mq[1]) : null,
          source: "nfe-html"
        });
      }
    } catch (e) {}
    if (!items.length) items = parseNFeSefaz(html);
    return items;
  }

  function parseNFeText(text) {
    var items = parseNFeSefaz(text);
    if (items.length) return items;
    items = [];
    var lines = String(text).split(/\r?\n/);
    var re = /^(.{3,}?)\s+(\d+[.,]\d+|\d+)\s*(kg|g|un|und|unid)?\s*[x×]\s*(\d+[.,]\d+)\s+(\d+[.,]\d+)\s*$/i;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line || line.length < 5) continue;
      if (/^(total|subtotal|pagamento|nfc|cnpj|chave)/i.test(line)) continue;
      var m = line.match(re);
      if (m) {
        var unitRaw = fold(m[3] || "un");
        var unit = unitRaw.indexOf("kg") >= 0 || unitRaw === "g" ? "kg" : "un";
        items.push({
          name: m[1].trim(),
          unitPrice: parseMoney(m[4]),
          unit: unit,
          qty: parseMoney(m[2]),
          total: parseMoney(m[5]),
          source: "nfe-text"
        });
      }
    }
    return items;
  }

  /**
   * Atualiza preços da NF só para produtos já no catálogo (não cria item novo).
   * Updates NF prices only for products already in the catalog (does not create items).
   * opts.onlyExisting padrão true — compras fora da lista não entram no orçamento.
   * opts.onlyExisting defaults to true — off-list purchases stay out of the budget.
   */
  function importItems(rawItems, opts) {
    opts = opts || {};
    var onlyExisting = opts.onlyExisting !== false;
    var cat = loadCatalog();
    var imported = [];
    var skipped = [];
    for (var i = 0; i < rawItems.length; i++) {
      var it = rawItems[i];
      if (!it.name || it.unitPrice == null) continue;
      var key = canonicalKey(it.name);
      if (!key) {
        skipped.push({ name: it.name, reason: "sem-chave" });
        continue;
      }
      if (onlyExisting && !cat[key]) {
        skipped.push({ name: it.name, key: key, reason: "fora-do-catalogo" });
        continue;
      }
      var src = opts.source || it.source || "import";
      if (cat[key]) {
        // Mantém nome/unidade do cadastro; só atualiza o preço.
        // Keeps catalog name/unit; only updates the price.
        cat[key].unitPrice = it.unitPrice;
        cat[key].source = src;
        cat[key].updatedAt = new Date().toISOString();
        imported.push(cat[key]);
      } else {
        var saved = upsertPrice(cat, it.name, it.unitPrice, it.unit, {
          source: src
        });
        if (saved) imported.push(saved);
      }
    }
    normalizeEggPrice(cat);
    saveCatalog(cat);
    return { catalog: cat, imported: imported, skipped: skipped };
  }

  function formatBRL(n) {
    if (n == null || !isFinite(n)) return "—";
    return "R$ " + n.toFixed(2).replace(".", ",");
  }

  /**
   * Só renomeia nfe-xml → qr-code; demais origens ficam iguais.
   * Only renames nfe-xml → qr-code; other sources stay unchanged.
   */
  function sourceLabel(source) {
    // Só rótulos úteis na gestão; códigos internos não aparecem.
    // Show management-friendly labels; hide internal source codes.
    if (source === "nfe-xml") return "qr-code";
    if (source === "seed-aqa") return "estimativa";
    if (source === "qr-code") return "qr-code";
    if (source === "manual") return "manual";
    return source || "—";
  }

  global.AlimentacaoPrecos = {
    loadCatalog: loadCatalog,
    saveCatalog: saveCatalog,
    canonicalKey: canonicalKey,
    upsertPrice: upsertPrice,
    estimateLine: estimateLine,
    isPantryLabel: isPantryLabel,
    isPantryKey: isPantryKey,
    parseNFeXml: parseNFeXml,
    parseNFeText: parseNFeText,
    parseNFeHtml: parseNFeHtml,
    parseNFeSefaz: parseNFeSefaz,
    importItems: importItems,
    parseQtyFromLabel: parseQtyFromLabel,
    formatBRL: formatBRL,
    sourceLabel: sourceLabel,
    DEFAULTS_AQA: DEFAULTS_AQA,
    FIRST_BUY: FIRST_BUY,
    PANTRY_KEYS: PANTRY_KEYS,
    STORAGE_KEY: STORAGE_KEY,
    ALIASES: ALIASES
  };
})(window);
