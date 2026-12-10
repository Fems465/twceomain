/* TWCEO homepage behaviour, ported from the static build's app.js ("The Rate Desk").
   Rates: TWCEO's live buy/sell rates (lib/rates.ts via /api/rates); the page never invents a rate.
   Everything started here is stopped by the returned cleanup, so client-side navigation
   away from the homepage (and React's dev double-mount) leaves nothing running. */

import { ngn, pct, wat } from "@/lib/format";
import { scrollToEl } from "@/lib/lenis";
import { ASSETS, coinSrc, subscribeRates, TRADE_ASSETS, type AssetKey, type RatesState } from "@/lib/rates";
import { waLink } from "@/lib/site-config";

const QUOTE_SECONDS = 60; // how long a quote is held: matches the 60-second rate lock in TWCEO's API
const STEP_MS = 5200; // how long each "How it works" step plays
// a sensible starting amount per coin, so switching USDT → BTC doesn't quote "500 BTC"
const DEFAULT_AMOUNT: Record<string, string> = {
  USDT: "500", BTC: "0.01", ETH: "0.25", SOL: "5",
  USDC: "500", BNB: "1", TRX: "2000", LTC: "10", BCH: "2",
};

export function initHome(): () => void {
  const ac = new AbortController();
  const signal = ac.signal;
  const timeouts = new Set<number>();
  const intervals = new Set<number>();
  const observers: { disconnect(): void }[] = [];
  const cleanups: (() => void)[] = [];
  let alive = true;

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timeouts.delete(id);
      if (alive) fn();
    }, ms);
    timeouts.add(id);
    return id;
  };
  const every = (fn: () => void, ms: number) => {
    const id = window.setInterval(fn, ms);
    intervals.add(id);
    return id;
  };
  const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
    Array.from(r.querySelectorAll<T>(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const onView = (
    el: Element | null,
    fn: (visible: boolean) => void,
    opts: IntersectionObserverInit = { threshold: 0.35 },
  ) => {
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      fn(true);
      return;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => fn(e.isIntersecting)), opts);
    io.observe(el);
    observers.push(io);
  };
  const logo = (k: string, size = 36) =>
    `<img class="coin" src="${coinSrc(k)}" alt="" width="${size}" height="${size}">`;

  /* ---------- the rate card ---------- */
  const form = $<HTMLFormElement>("[data-ticket]");
  const amountEl = $<HTMLInputElement>("#amount");
  const assetEl = $<HTMLSelectElement>("#asset");
  const outEl = $<HTMLOutputElement>("#out");
  const rateEl = $("[data-rate]");
  const noteEl = $("[data-rate-note]");
  const seal = $("[data-seal]");
  const sealText = $("[data-seal-text]");
  const amountLabel = $("[data-amount-label]");
  const outLabel = $("[data-out-label]");
  const assetLogo = $<HTMLImageElement>("[data-asset-logo]");
  if (!form || !amountEl || !assetEl || !outEl || !rateEl || !noteEl || !seal || !sealText || !amountLabel || !outLabel) {
    return () => ac.abort();
  }

  let rs: RatesState = { rates: null, at: 0, failed: false };
  let shown = 0;
  let tween = 0;
  let quoteTimer = 0;

  const parseAmount = () => {
    const n = parseFloat(String(amountEl.value).replace(/[^\d.]/g, ""));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  const side = () => (form.elements.namedItem("side") as RadioNodeList).value;
  const animateTo = (target: number) => {
    cancelAnimationFrame(tween);
    if (reduce) {
      shown = target;
      outEl.textContent = target ? ngn(target) : "₦0";
      return;
    }
    const from = shown;
    const t0 = performance.now();
    const dur = 240;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      shown = from + (target - from) * e;
      outEl.textContent = ngn(shown, target >= 1000 ? 0 : 2);
      outEl.classList.toggle("is-long", (outEl.textContent || "").length > 11);
      if (k < 1 && alive) tween = requestAnimationFrame(step);
    };
    tween = requestAnimationFrame(step);
  };
  const paintTicket = () => {
    const a = assetEl.value as AssetKey;
    const sell = side() === "sell";
    if (assetLogo) assetLogo.src = coinSrc(a);
    amountLabel.textContent = sell ? `You send (${a})` : `You buy (${a})`;
    outLabel.textContent = sell ? "You receive" : "You pay";
    const r = rs.rates?.[a];
    if (!r) {
      outEl.textContent = "₦—";
      rateEl.textContent = "Rate from the desk on WhatsApp";
      return;
    }
    if (!(sell ? r.canSell : r.canBuy)) {
      cancelAnimationFrame(tween);
      shown = 0;
      outEl.textContent = "₦—";
      rateEl.textContent = `${sell ? "Selling" : "Buying"} ${a} is paused right now. Ask the desk on WhatsApp`;
      return;
    }
    const price = sell ? r.sell : r.buy;
    const amt = parseAmount();
    rateEl.textContent =
      amt && r.min && amt < r.min
        ? `1 ${a} = ${ngn(price)} · minimum ${r.min.toLocaleString("en-NG", { maximumFractionDigits: 8 })} ${a}`
        : `1 ${a} = ${ngn(price)}`;
    animateTo(amt * price);
  };
  const resetSeal = () => {
    clearInterval(quoteTimer);
    seal.classList.remove("is-locked");
    sealText.textContent = "Locks the moment you confirm";
  };
  const useDefaultAmount = () => {
    amountEl.value = DEFAULT_AMOUNT[assetEl.value] || "1";
  };

  form.addEventListener("input", () => { resetSeal(); paintTicket(); }, { signal });
  form.addEventListener("change", (e) => {
    if (e.target === assetEl) useDefaultAmount();
    resetSeal();
    paintTicket();
  }, { signal });
  amountEl.addEventListener("blur", () => {
    const n = parseAmount();
    if (n) amountEl.value = n.toLocaleString("en-NG", { maximumFractionDigits: 8 });
  }, { signal });
  amountEl.addEventListener("focus", () => {
    amountEl.value = String(amountEl.value).replace(/,/g, "");
  }, { signal });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const a = assetEl.value as AssetKey;
    const amt = parseAmount();
    const sell = side() === "sell";
    if (!amt) {
      amountEl.focus();
      amountEl.select();
      return;
    }
    const ref = "TW-" + String(Math.floor(10000 + Math.random() * 89999));
    const ra = rs.rates?.[a];
    const r = ra && (sell ? ra.canSell : ra.canBuy) ? (sell ? ra.sell : ra.buy) : 0;
    const amtTxt = amt.toLocaleString("en-NG", { maximumFractionDigits: 8 });
    const msg = r
      ? `Hi TWCEO, I'd like to ${sell ? "sell" : "buy"} ${amtTxt} ${a}. Your site showed ${ngn(r)} per ${a} (about ${ngn(amt * r)}). Please confirm and lock my rate. Ref ${ref}.`
      : `Hi TWCEO, I'd like to ${sell ? "sell" : "buy"} ${amtTxt} ${a}. Please send me your rate. Ref ${ref}.`;
    window.open(waLink(msg, "bot"), "_blank", "noopener");
    // the quote ticket: held while the desk confirms and locks it
    let left = QUOTE_SECONDS;
    const tick = () => {
      const mm = String(Math.floor(left / 60)).padStart(2, "0");
      const ss = String(left % 60).padStart(2, "0");
      sealText.textContent = `Quote ${ref} sent · valid ${mm}:${ss}`;
      if (left-- <= 0) {
        resetSeal();
        sealText.textContent = "Quote expired. Get a fresh rate.";
      }
    };
    clearInterval(quoteTimer);
    intervals.delete(quoteTimer);
    seal.classList.add("is-locked");
    tick();
    quoteTimer = every(tick, 1000);
  }, { signal });

  /* phones: the rate card lives in a sheet (Clinton, 2026-11-26); it moves back on wider screens */
  const sheetMq = matchMedia("(max-width: 760px)");
  const capEl = $(".hero__cap");
  const home = form.parentNode;
  const sheet = $("[data-rate-sheet]");
  const closeRate = () => document.body.classList.remove("rate-open");
  const openRate = () => document.body.classList.add("rate-open");
  const placeTicket = () => {
    if (sheetMq.matches && sheet) {
      if (form.parentNode !== sheet) sheet.append(form);
    } else {
      closeRate();
      if (home && form.parentNode !== home) home.insertBefore(form, capEl);
    }
  };
  document.addEventListener("click", (e) => {
    if ((e.target as Element | null)?.closest?.("[data-rate-close]")) closeRate();
  }, { signal });
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeRate(); }, { signal });
  sheetMq.addEventListener("change", placeTicket, { signal });
  placeTicket();
  cleanups.push(() => {
    closeRate();
    if (home && form.parentNode !== home) home.insertBefore(form, capEl);
  });

  const focusTicket = () => {
    if (sheetMq.matches) {
      openRate();
      later(() => { amountEl.focus({ preventScroll: true }); amountEl.select(); }, 250);
      return;
    }
    scrollToEl(form, true);
    later(() => { amountEl.focus({ preventScroll: true }); amountEl.select(); }, reduce ? 0 : 900);
  };
  // every "Get my rate" (nav, dock, footer included) brings the card up instead of navigating
  document.addEventListener("click", (e) => {
    const me = e as MouseEvent;
    if (me.button !== 0 || me.metaKey || me.ctrlKey || me.shiftKey || me.altKey) return;
    if (!(e.target as Element | null)?.closest?.("[data-focus-ticket]")) return;
    e.preventDefault(); // capture phase: next/link sees this and doesn't navigate
    focusTicket();
  }, { signal, capture: true });
  // arriving from another page's "Get my rate" (/#ticket)
  if (location.hash === "#ticket") later(focusTicket, 120);

  /* ---------- everything that shows a rate ---------- */
  const body = $("[data-rates-body]");
  const updated = $("[data-rates-updated]");
  const track = $("[data-ticker-track]");
  const tickerLbl = $("[data-ticker-lbl]");
  const featCap = $("[data-feat-cap]");

  const paintRates = () => {
    const rates = rs.rates;
    if (!rates) return;
    const stamp = `updated ${wat(rs.at)} WAT`;
    const px = (n: number, on: boolean) => (on ? `<span class="px">${ngn(n)}</span>` : `<span class="muted">Paused</span>`);
    if (body) {
      body.innerHTML = TRADE_ASSETS.map((k) => {
        const r = rates[k];
        if (!r) return "";
        const up = (r.chg ?? 0) >= 0;
        const chg =
          r.chg === null
            ? `<span class="muted">—</span>`
            : `<span class="chg ${up ? "up" : "down"}"><span aria-hidden="true">${up ? "▲" : "▼"}</span> ${pct(r.chg)}<span class="sr">${up ? " up" : " down"} in 24 hours</span></span>`;
        return `<tr>
          <td><div class="asset">${logo(k)}<div><b>${k}</b><small>${ASSETS[k].name}</small></div></div></td>
          <td class="r">${px(r.sell, r.canSell)}</td>
          <td class="r">${px(r.buy, r.canBuy)}</td>
          <td class="r">${chg}</td>
          <td class="r"><button class="row-btn" type="button" data-pick="${k}">Get rate</button></td>
        </tr>`;
      }).join("");
    }
    if (updated) updated.textContent = `Live TWCEO rates · ${stamp} · refreshes every minute. 24h change is the market move.`;
    // ticker (content doubled for a seamless loop); one price fits, so it shows the sell rate
    if (track && tickerLbl) {
      const items = (Object.keys(ASSETS) as AssetKey[]).filter((k) => rates[k]).map((k) => {
        const r = rates[k]!;
        const up = (r.chg ?? 0) >= 0;
        const chg = r.chg === null ? "" : `<small class="${up ? "up" : "down"}">${up ? "▲" : "▼"} ${pct(r.chg)}</small>`;
        return `<span class="ticker__item">${logo(k, 30)}<span class="k">${k}</span>${ngn(r.sell)}${chg}</span>`;
      });
      // brand guardrail: the app and bot are 24/7; human support hours are not promised
      items.push(
        '<span class="ticker__item"><span class="k">Payouts to the bank account in your name</span></span>',
        '<span class="ticker__item"><span class="k">App + WhatsApp bot 24/7</span></span>',
      );
      const set = items.join("");
      track.innerHTML = set + set.replace(/class="ticker__item"/g, 'class="ticker__item" aria-hidden="true"');
      track.style.animation = "";
      // keep the scroll speed steady however many items there are (~7s each; 6 items was the 40s default)
      track.style.setProperty("--dur", `${items.length * 7}s`);
      tickerLbl.textContent = `TWCEO sell rates in naira · ${stamp}`;
    }
    // pillar card + chat + payout tracker (sell rates: the chat is someone selling USDT)
    const u = rates.USDT;
    if (u) {
      const fr = $("[data-feat-rate]");
      if (fr) fr.textContent = ngn(u.sell, 2);
      const c = $("[data-feat-chg]");
      if (c) {
        c.textContent = u.chg === null ? "" : pct(u.chg);
        c.className = "chg " + ((u.chg ?? 0) >= 0 ? "up" : "down");
      }
      $$("[data-chat-rate]").forEach((el) => { el.textContent = ngn(u.sell); });
      $$("[data-chat-out]").forEach((el) => { el.textContent = ngn(500 * u.sell); });
    }
    $$("[data-feat-list] li").forEach((li, i) => {
      const k = (["BTC", "ETH", "SOL"] as const)[i];
      const r = rates[k];
      const cell = li.querySelector(".r");
      if (r && cell) cell.textContent = ngn(r.sell);
    });
    if (featCap) featCap.textContent = `Live TWCEO sell rates · ${stamp}`;
  };

  const paintFailure = () => {
    const ask = waLink("Hi TWCEO, what are your rates today?");
    noteEl.textContent = "Live rate isn't available right now. Tap the button and the desk will quote you on WhatsApp.";
    if (body) body.innerHTML = `<tr><td colspan="5" class="muted">Live rates aren't available right now. <a class="link" href="${ask}" target="_blank" rel="noopener">Ask the desk for today's rates</a>.</td></tr>`;
    if (updated) updated.textContent = "";
    if (track) {
      track.innerHTML = '<span class="ticker__item"><span class="k">Live rates are unavailable right now. Ask the desk on WhatsApp for today\'s rate.</span></span>';
      track.style.animation = "none";
    }
    if (tickerLbl) tickerLbl.textContent = "TWCEO rates in naira";
    if (featCap) featCap.textContent = "Live rates unavailable right now";
    paintTicket();
  };

  body?.addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("[data-pick]");
    if (!b) return;
    assetEl.value = b.dataset.pick || "USDT";
    const sideSell = form.querySelector<HTMLInputElement>('input[name="side"][value="sell"]');
    if (sideSell) sideSell.checked = true;
    useDefaultAmount();
    resetSeal();
    paintTicket();
    const tr = b.closest("tr");
    if (tr) {
      tr.classList.remove("flash");
      void (tr as HTMLElement).offsetWidth;
      tr.classList.add("flash");
    }
    focusTicket();
  }, { signal });

  const onRates = (s: RatesState) => {
    if (!alive) return;
    rs = s;
    if (s.rates) {
      noteEl.textContent = `Live TWCEO rate, updated ${wat(s.at)} WAT. Your exact rate and net payout are confirmed before you send anything.`;
      paintTicket();
      paintRates();
    } else if (s.failed) {
      paintFailure();
    }
  };
  paintTicket();
  cleanups.push(subscribeRates(onRates));

  /* ---------- "Available" pillar: live Lagos time on a day/night bar ---------- */
  const clock = $("[data-clock]");
  if (clock) {
    const tEl = $("[data-clock-time]", clock);
    const partEl = $("[data-clock-part]", clock);
    const mark = $("[data-clock-mark]", clock);
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const tick = () => {
      const [h, m] = fmt.format(new Date()).split(":").map(Number);
      if (tEl) tEl.textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      if (partEl) partEl.textContent = h < 5 ? "Late night" : h < 12 ? "Morning" : h < 17 ? "Afternoon" : h < 21 ? "Evening" : "Night";
      mark?.style.setProperty("--t", `${(((h * 60 + m) / 1440) * 100).toFixed(2)}%`);
    };
    tick();
    every(tick, 30000);
  }

  /* ---------- stacking pillar cards: the card underneath settles back ---------- */
  const feats = $$("[data-stack] .feat");
  const stackMq = matchMedia("(min-width: 861px)");
  let stackRaf = 0;
  const paintStack = () => {
    stackRaf = 0;
    if (!stackMq.matches || reduce) {
      feats.forEach((f) => { f.style.transform = ""; f.style.filter = ""; });
      return;
    }
    feats.forEach((f, i) => {
      const next = feats[i + 1];
      if (!next) { f.style.transform = ""; f.style.filter = ""; return; }
      const a = f.getBoundingClientRect();
      const b = next.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height)); // 0 → 1 as the next card covers this one
      f.style.transform = `scale(${(1 - k * 0.05).toFixed(4)})`;
      f.style.filter = `brightness(${(1 - k * 0.06).toFixed(3)})`;
    });
  };
  addEventListener("scroll", () => { if (!stackRaf) stackRaf = requestAnimationFrame(paintStack); }, { passive: true, signal });
  addEventListener("resize", paintStack, { signal });
  cleanups.push(() => cancelAnimationFrame(stackRaf));

  /* ---------- payout tracker plays when seen ---------- */
  const trackEl = $("[data-track]");
  if (trackEl) {
    const steps = $$(".track li", trackEl);
    const bar = $("[data-track-bar]", trackEl);
    let timers: number[] = [];
    const play = () => {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
      steps.forEach((s) => s.classList.remove("is-done"));
      bar?.style.setProperty("--p", "0");
      if (reduce) {
        steps.forEach((s) => s.classList.add("is-done"));
        bar?.style.setProperty("--p", "1");
        return;
      }
      steps.forEach((s, i) =>
        timers.push(later(() => { s.classList.add("is-done"); bar?.style.setProperty("--p", String((i + 1) / steps.length)); }, 350 + i * 900)),
      );
    };
    let seen = false;
    onView(trackEl, (vis) => {
      if (vis && !seen) { seen = true; play(); } else if (!vis && seen) { seen = false; }
    });
  }

  /* ---------- the desk chat types itself out when seen ---------- */
  const chat = $("[data-chat]");
  if (chat && !reduce) {
    const msgs = $$(".msg", chat);
    const typing = $(".typing", chat);
    const status = $("[data-chat-status]", chat);
    chat.classList.add("is-armed");
    cleanups.push(() => chat.classList.remove("is-armed"));
    let timers: number[] = [];
    let seen = false;
    const play = () => {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
      msgs.forEach((m) => m.classList.remove("on"));
      let t = 250;
      msgs.forEach((m) => {
        const desk = !m.classList.contains("msg--me");
        if (desk) {
          timers.push(later(() => { typing?.classList.add("on"); if (status) status.textContent = "typing…"; }, t));
          t += 900;
        }
        timers.push(later(() => { typing?.classList.remove("on"); if (status) status.textContent = "online"; m.classList.add("on"); }, t));
        t += desk ? 900 : 700;
      });
    };
    onView(chat, (vis) => {
      if (vis && !seen) { seen = true; play(); } else if (!vis) { seen = false; }
    });
  }

  /* ---------- How it works: tabs that play themselves ---------- */
  const stepsEl = $("[data-steps]");
  if (stepsEl) {
    const tabs = $$<HTMLButtonElement>('[role="tab"]', stepsEl);
    const panels = $$("[data-panel]", stepsEl);
    const phones = $$("[data-phone]", stepsEl);
    let cur = 0;
    let t0 = 0;
    let raf = 0;
    let playing = false;
    let paused = false;
    const show = (i: number, user = false) => {
      cur = i;
      tabs.forEach((t, j) => {
        t.setAttribute("aria-selected", String(j === i));
        t.tabIndex = j === i ? 0 : -1;
        t.style.setProperty("--prog", "0");
      });
      panels.forEach((p, j) => { p.hidden = j !== i; });
      phones.forEach((p, j) => {
        const o = j - i;
        p.style.setProperty("--o", String(o));
        p.style.setProperty("--ao", String(Math.abs(o)));
      });
      t0 = performance.now();
      if (user) paused = true; // a person chose a step: stop the autoplay
    };
    const loop = (now: number) => {
      raf = 0;
      if (!playing || paused || !alive) return;
      const k = (now - t0) / STEP_MS;
      tabs[cur].style.setProperty("--prog", Math.min(1, k).toFixed(3));
      if (k >= 1) show((cur + 1) % tabs.length);
      raf = requestAnimationFrame(loop);
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => show(i, true), { signal });
      t.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const n = (cur + d + tabs.length) % tabs.length;
        show(n, true);
        tabs[n].focus();
      }, { signal });
    });
    show(0);
    if (!reduce)
      onView(stepsEl, (vis) => {
        playing = vis;
        if (vis && !raf) {
          t0 = performance.now() - (parseFloat(tabs[cur].style.getPropertyValue("--prog")) || 0) * STEP_MS;
          raf = requestAnimationFrame(loop);
        }
      }, { threshold: 0.4 });
    cleanups.push(() => cancelAnimationFrame(raf));
  }

  /* ---------- hero network: drifting dots that connect, the pointer joins in, gold pulses = trades moving ---------- */
  const heroPanel = $(".hero__panel");
  if (heroPanel) {
    const cv = document.createElement("canvas");
    cv.className = "hero__net";
    cv.setAttribute("aria-hidden", "true");
    heroPanel.prepend(cv);
    cleanups.push(() => cv.remove());
    const ctx = cv.getContext("2d")!;
    const LINK = 125;
    const PTR = 150;
    type Dot = { x: number; y: number; vx: number; vy: number; r: number };
    type Pulse = { a: number; b: number; t0: number };
    let W = 0, H = 0, dpr = 1, raf = 0, lastPulse = 0, running = false;
    let dots: Dot[] = [];
    let pulses: Pulse[] = [];
    let ptr: { x: number; y: number } | null = null;
    const make = () => {
      pulses = []; // old pulses point at dots that are about to be replaced
      const n = Math.round(Math.min(48, Math.max(18, (W * H) / 32000)));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16,
        r: 0.8 + Math.random() * 0.7,
      }));
    };
    const draw = (now: number) => {
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        if (!running) break;
        if (ptr) {
          const dx = ptr.x - d.x, dy = ptr.y - d.y, dist = Math.hypot(dx, dy);
          if (dist < PTR && dist > 1) { d.vx += (dx / dist) * 0.005; d.vy += (dy / dist) * 0.005; }
        }
        d.vx *= 0.99; d.vy *= 0.99;
        if (Math.hypot(d.vx, d.vy) < 0.05) { d.vx += (Math.random() - 0.5) * 0.025; d.vy += (Math.random() - 0.5) * 0.025; }
        d.x += d.vx; d.y += d.vy;
        if (d.x < -20) d.x = W + 20;
        if (d.x > W + 20) d.x = -20;
        if (d.y < -20) d.y = H + 20;
        if (d.y > H + 20) d.y = -20;
      }
      // links, batched into 4 brightness groups = 4 strokes per frame instead of hundreds
      ctx.lineWidth = 1;
      const near: [number, number][] = [];
      const groups: Dot[][] = [[], [], [], []];
      for (let i = 0; i < dots.length; i++)
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i], b = dots[j], dx = a.x - b.x, dy = a.y - b.y;
          if (Math.abs(dx) > LINK || Math.abs(dy) > LINK) continue;
          const d = Math.hypot(dx, dy);
          if (d < LINK) { near.push([i, j]); groups[Math.min(3, Math.floor((1 - d / LINK) * 4))].push(a, b); }
        }
      groups.forEach((g, k) => {
        if (!g.length) return;
        ctx.strokeStyle = `rgba(178, 160, 255, ${(0.03 + k * 0.03).toFixed(2)})`;
        ctx.beginPath();
        for (let n = 0; n < g.length; n += 2) { ctx.moveTo(g[n].x, g[n].y); ctx.lineTo(g[n + 1].x, g[n + 1].y); }
        ctx.stroke();
      });
      // the pointer is a node too
      if (ptr)
        for (const d of dots) {
          const dist = Math.hypot(ptr.x - d.x, ptr.y - d.y);
          if (dist < PTR) {
            ctx.strokeStyle = `rgba(200, 186, 255, ${(1 - dist / PTR) * 0.22})`;
            ctx.beginPath(); ctx.moveTo(ptr.x, ptr.y); ctx.lineTo(d.x, d.y); ctx.stroke();
          }
        }
      ctx.fillStyle = "rgba(222, 212, 255, .38)";
      ctx.beginPath();
      for (const d of dots) { ctx.moveTo(d.x + d.r, d.y); ctx.arc(d.x, d.y, d.r, 0, 6.283); }
      ctx.fill();
      // gold pulses travelling along a link
      if (running && now - lastPulse > 2400 && pulses.length < 2 && near.length) {
        const [i, j] = near[Math.floor(Math.random() * near.length)];
        pulses.push(Math.random() < 0.5 ? { a: i, b: j, t0: now } : { a: j, b: i, t0: now });
        lastPulse = now;
      }
      pulses = pulses.filter((p) => {
        const k = (now - p.t0) / 1600;
        if (k >= 1) return false;
        const A = dots[p.a], B = dots[p.b];
        if (!A || !B) return false;
        const x = A.x + (B.x - A.x) * k, y = A.y + (B.y - A.y) * k;
        const fade = Math.sin(k * Math.PI) * 0.6;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 6);
        g.addColorStop(0, `rgba(255, 217, 125, ${fade.toFixed(2)})`);
        g.addColorStop(1, "rgba(255, 217, 125, 0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 6, 0, 6.283); ctx.fill();
        return true;
      });
      if (running && alive) raf = requestAnimationFrame(draw);
    };
    const size = () => {
      const r = heroPanel.getBoundingClientRect();
      dpr = Math.min(2, devicePixelRatio || 1);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      make();
      if (!running) draw(performance.now());
    };
    const start = () => {
      if (running || reduce || document.hidden || !alive) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    heroPanel.addEventListener("pointermove", (e) => {
      const r = heroPanel.getBoundingClientRect();
      ptr = { x: e.clientX - r.left, y: e.clientY - r.top };
    }, { signal });
    heroPanel.addEventListener("pointerleave", () => { ptr = null; }, { signal });
    const ro = new ResizeObserver(size);
    ro.observe(heroPanel);
    observers.push(ro);
    onView(heroPanel, (vis) => (vis ? start() : stop()), { threshold: 0 });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()), { signal });
    cleanups.push(stop);
  }

  /* ---------- reviews: rotate which card sits in the middle ---------- */
  const tc = $("[data-tcards]");
  if (tc) {
    const cards = $$(".tcard", tc);
    const n = cards.length;
    let mid = 1;
    const place = () =>
      cards.forEach((c, i) => {
        const d = (i - mid + n) % n; // 0 = centre, 1 = right, n-1 = left, the rest wait behind
        c.dataset.slot = d === 0 ? "center" : d === 1 ? "right" : d === n - 1 ? "left" : "hidden";
        c.setAttribute("aria-hidden", String(d !== 0));
      });
    const go = (step: number) => { mid = (mid + step + n) % n; place(); };
    $("[data-t-prev]")?.addEventListener("click", () => go(-1), { signal });
    $("[data-t-next]")?.addEventListener("click", () => go(1), { signal });
    cards.forEach((c, i) => c.addEventListener("click", () => { if (i !== mid) { mid = i; place(); } }, { signal }));
    let sx: number | null = null;
    tc.addEventListener("pointerdown", (e) => { sx = e.clientX; }, { signal });
    tc.addEventListener("pointerup", (e) => {
      if (sx !== null && Math.abs(e.clientX - sx) > 40) go(e.clientX < sx ? 1 : -1);
      sx = null;
    }, { signal });
    place();
  }

  return () => {
    alive = false;
    ac.abort();
    cancelAnimationFrame(tween);
    timeouts.forEach((t) => clearTimeout(t));
    intervals.forEach((t) => clearInterval(t));
    clearInterval(quoteTimer);
    observers.forEach((o) => o.disconnect());
    cleanups.forEach((fn) => fn());
  };
}
