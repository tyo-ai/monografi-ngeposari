/*
 * javanese-calendar.js
 * A dependency-free Web Component: <javanese-calendar></javanese-calendar>
 *
 * Shows one Indonesian Gregorian grid. Every date can be clicked to expand
 * a detail panel with Javanese date, pasaran, neptu, wuku, and warsa.
 *
 * Calculation anchors:
 *   Pasaran: 17 Aug 1945 = Jumat Legi
 *   Javanese date: 24 Mar 1936 = 1 Sura 1867 Alip (Kurup Asapon)
 *   Wuku: 17 Dec 2000 = Ahad Pahing, start of Wuku Sinta
 */

(function () {
  "use strict";

  var DAY_MS = 86400000;

  var PASARAN = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"];
  var PASARAN_SHORT = ["L", "Pa", "Po", "Wa", "Kl"];
  var PASARAN_NEPTU = [5, 9, 7, 4, 8]; // Legi, Pahing/Paing, Pon, Wage, Kliwon

  var WEEKDAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  var WEEKDAYS_NEPTU = [5, 4, 3, 7, 8, 6, 9]; // Minggu..Sabtu

  var MONTHS = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  var JAVANESE_MONTHS = [
    "Sura", "Sapar", "Mulud", "Bakda Mulud", "Jumadilawal", "Jumadilakir",
    "Rejeb", "Ruwah", "Pasa", "Sawal", "Sela", "Besar"
  ];
  var JAVANESE_MONTH_LENGTHS = [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29];

  var WARSA = ["Alip", "Éhé", "Jimawal", "Jé", "Dal", "Bé", "Wawu", "Jimakir"];
  var WINDU_LENGTHS = [354, 355, 354, 354, 355, 354, 354, 355];

  var WUKU = [
    "Sinta", "Landep", "Wukir", "Kurantil", "Tolu", "Gumbreg",
    "Warigalit", "Warigagung", "Julungwangi", "Sungsang", "Galungan", "Kuningan",
    "Langkir", "Mandasiya", "Julungpujut", "Pahang", "Kuruwelut", "Marakeh",
    "Tambir", "Medangkungan", "Maktal", "Wuye", "Manahil", "Prangbakat",
    "Bala", "Wugu", "Wayang", "Kulawu", "Dukut", "Watugunung"
  ];

  var LABELS = {
    prev: "Bulan sebelumnya",
    next: "Bulan berikutnya",
    today: "Hari ini",
    close: "Tutup detail"
  };

  function makeUTC(year, month, day) {
    var date = new Date(0);
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCFullYear(year, month, day);
    return date;
  }

  function dayNumber(year, month, day) {
    return Math.floor(makeUTC(year, month, day).getTime() / DAY_MS);
  }

  function fromDayNumber(value) {
    return new Date(value * DAY_MS);
  }

  function mod(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
  }

  function pad(value, length) {
    return String(value).padStart(length || 2, "0");
  }

  function formatISOFromDayNumber(value) {
    var date = fromDayNumber(value);
    return (
      pad(date.getUTCFullYear(), 4) + "-" +
      pad(date.getUTCMonth() + 1) + "-" +
      pad(date.getUTCDate())
    );
  }

  function parseISO(value) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
    if (!match) return null;

    var year = Number(match[1]);
    var month = Number(match[2]) - 1;
    var day = Number(match[3]);
    var number = dayNumber(year, month, day);
    var date = fromDayNumber(number);

    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month ||
      date.getUTCDate() !== day
    ) {
      return null;
    }

    return { year: year, month: month, day: day, number: number };
  }

  function todayParts() {
    var now = new Date();
    return { year: now.getFullYear(), month: now.getMonth(), day: now.getDate() };
  }

  function daysInMonth(year, month) {
    return makeUTC(year, month + 1, 0).getUTCDate();
  }

  var PASARAN_ANCHOR = dayNumber(1945, 7, 17); // Jumat Legi
  var KURUP_START = dayNumber(1936, 2, 24); // 1 Sura 1867 Alip, Selasa Pon
  var KURUP_LENGTH = 42524; // 15 windu, with one day removed
  var WUKU_ANCHOR = dayNumber(2000, 11, 17); // Ahad Pahing, Wuku Sinta

  function pasaranIndexForDayNumber(value) {
    return mod(value - PASARAN_ANCHOR, 5);
  }

  function weekdayIndexForDayNumber(value) {
    return mod(value + 4, 7);
  }

  function wukuForDayNumber(value) {
    return WUKU[mod(Math.floor((value - WUKU_ANCHOR) / 7), 30)];
  }

  function javaneseDateForDayNumber(value) {
    if (value < KURUP_START) return null;

    var kurupIndex = Math.floor((value - KURUP_START) / KURUP_LENGTH);
    var kurupStart = KURUP_START + kurupIndex * KURUP_LENGTH;
    var kurupYear = 1867 + kurupIndex * 120;
    var remaining = value - kurupStart;
    var yearOffset = 0;

    while (true) {
      var yearLength = WINDU_LENGTHS[yearOffset % 8];
      if (yearOffset === 119) yearLength -= 1;
      if (remaining < yearLength) break;
      remaining -= yearLength;
      yearOffset += 1;
    }

    var isLeap = WINDU_LENGTHS[yearOffset % 8] === 355 && yearOffset !== 119;
    var monthIndex = 0;
    var dayInMonth = remaining;

    while (true) {
      var monthLength = JAVANESE_MONTH_LENGTHS[monthIndex];
      if (monthIndex === 11 && isLeap) monthLength = 30;
      if (dayInMonth < monthLength) break;
      dayInMonth -= monthLength;
      monthIndex += 1;
    }

    return {
      day: dayInMonth + 1,
      month: JAVANESE_MONTHS[monthIndex],
      year: kurupYear + yearOffset,
      warsa: WARSA[yearOffset % 8],
      label: (dayInMonth + 1) + " " + JAVANESE_MONTHS[monthIndex] + " " + (kurupYear + yearOffset)
    };
  }

  function normalizeInput(input) {
    if (input instanceof Date) {
      return dayNumber(input.getFullYear(), input.getMonth(), input.getDate());
    }
    var parsed = parseISO(input);
    return parsed ? parsed.number : null;
  }

  var HTMLElementBase = typeof HTMLElement === "undefined" ? class {} : HTMLElement;

  class JavaneseCalendar extends HTMLElementBase {
    static get observedAttributes() {
      return ["value", "open"];
    }

    static getDetails(input) {
      var number = normalizeInput(input);
      if (number === null) return null;

      var weekdayIndex = weekdayIndexForDayNumber(number);
      var pasaranIndex = pasaranIndexForDayNumber(number);
      var neptuDina = WEEKDAYS_NEPTU[weekdayIndex];
      var neptuPasaran = PASARAN_NEPTU[pasaranIndex];
      var dina = WEEKDAYS[weekdayIndex];
      var pasaran = PASARAN[pasaranIndex];
      var weton = dina + " " + pasaran;
      var javanese = javaneseDateForDayNumber(number) || {
        day: null,
        month: null,
        year: null,
        warsa: null,
        label: null
      };

      javanese.dina = dina;
      javanese.pasaran = pasaran;
      javanese.weton = weton;
      javanese.neptuDina = neptuDina;
      javanese.neptuPasaran = neptuPasaran;
      javanese.neptu = neptuDina + neptuPasaran;
      javanese.wuku = wukuForDayNumber(number);

      return {
        pasaranIndex: pasaranIndex,
        dina: dina,
        pasaran: pasaran,
        weton: weton,
        neptuDina: neptuDina,
        neptuPasaran: neptuPasaran,
        neptu: neptuDina + neptuPasaran,
        wuku: wukuForDayNumber(number),
        javanese: javanese
      };
    }

    static getPasaran(input) {
      var details = JavaneseCalendar.getDetails(input);
      return details ? details.pasaran : null;
    }

    static getWeton(input) {
      var details = JavaneseCalendar.getDetails(input);
      return details ? details.weton : null;
    }

    constructor() {
      super();

      var today = todayParts();
      this._selectedDay = dayNumber(today.year, today.month, today.day);
      this._focusDay = this._selectedDay;
      this._viewYear = today.year;
      this._viewMonth = today.month;
      this._detailOpen = false;
      this._lastValueAttribute = null;
      this._shellReady = false;

      this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
      if (!this._shellReady) this._buildShell();

      this._detailOpen = this.hasAttribute("open");
      this._syncFromAttributes();
      this._render();
    }

    attributeChangedCallback(name, oldValue, newValue) {
      if (!this.isConnected || oldValue === newValue) return;

      if (name === "open") {
        this._detailOpen = newValue !== null;
        this._render();
        return;
      }

      this._syncFromAttributes();
      this._render();
    }

    get value() {
      return formatISOFromDayNumber(this._selectedDay);
    }

    set value(input) {
      var parsed = parseISO(input);
      if (!parsed) return;

      this._selectedDay = parsed.number;
      this._focusDay = parsed.number;
      this._viewYear = parsed.year;
      this._viewMonth = parsed.month;
      if (this.isConnected) this._render();
    }

    get pasaran() {
      return PASARAN[pasaranIndexForDayNumber(this._selectedDay)];
    }

    get weton() {
      return JavaneseCalendar.getWeton(fromDayNumber(this._selectedDay));
    }

    get details() {
      return JavaneseCalendar.getDetails(fromDayNumber(this._selectedDay));
    }

    get open() {
      return this._detailOpen;
    }

    set open(value) {
      this._detailOpen = Boolean(value);
      if (this.isConnected) this._render();
    }

    _syncFromAttributes() {
      var raw = this.getAttribute("value");
      if (raw === this._lastValueAttribute) return;

      this._lastValueAttribute = raw;
      if (raw === null) {
        var today = todayParts();
        this._selectedDay = dayNumber(today.year, today.month, today.day);
        this._focusDay = this._selectedDay;
        this._viewYear = today.year;
        this._viewMonth = today.month;
        return;
      }

      var parsed = parseISO(raw);
      if (!parsed) return;

      this._selectedDay = parsed.number;
      this._focusDay = parsed.number;
      this._viewYear = parsed.year;
      this._viewMonth = parsed.month;
    }

    _buildShell() {
      this.shadowRoot.innerHTML = [
        "<style>",
        ":host {",
        "  display: block;",
        "  width: 100%;",
        "  max-width: 38rem;",
        "  box-sizing: border-box;",
        "  font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;",
        "  color: var(--jc-fg, #0f172a);",
        "  --jc-bg: #ffffff;",
        "  --jc-fg: #0f172a;",
        "  --jc-muted: #64748b;",
        "  --jc-border: #e2e8f0;",
        "  --jc-hover: #f1f5f9;",
        "  --jc-accent: #1b3d2b;",
        "  --jc-accent-soft: #d1fae5;",
        "  --jc-today: #a9492a;",
        "  --jc-radius: 14px;",
        "}",
        ":host([hidden]) { display: none; }",
        "*, *::before, *::after { box-sizing: border-box; }",
        ".calendar {",
        "  background: var(--jc-bg);",
        "  border: 1px solid var(--jc-border);",
        "  border-radius: var(--jc-radius);",
        "  padding: 1rem;",
        "  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);",
        "}",
        ".toolbar { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.85rem; }",
        ".title { flex: 1; min-width: 0; text-align: center; font-size: 1.1rem; font-weight: 750; }",
        "button { font: inherit; cursor: pointer; }",
        ".nav, .today, .detail-close {",
        "  border: 1px solid var(--jc-border);",
        "  background: var(--jc-bg);",
        "  color: var(--jc-fg);",
        "  border-radius: 0.6rem;",
        "  padding: 0.4rem 0.65rem;",
        "  line-height: 1.2;",
        "}",
        ".nav { width: 2.25rem; font-size: 1.15rem; }",
        ".nav:hover, .today:hover, .detail-close:hover { background: var(--jc-hover); }",
        "button:focus-visible { outline: 2px solid var(--jc-accent); outline-offset: 2px; }",
        ".weekdays, .days {",
        "  display: grid;",
        "  grid-template-columns: repeat(7, minmax(0, 1fr));",
        "  gap: 0.3rem;",
        "}",
        ".weekdays { margin-bottom: 0.35rem; }",
        ".weekdays span {",
        "  text-align: center;",
        "  font-size: 0.7rem;",
        "  font-weight: 700;",
        "  letter-spacing: 0.04em;",
        "  text-transform: uppercase;",
        "  color: var(--jc-muted);",
        "}",
        ".day {",
        "  position: relative;",
        "  display: flex;",
        "  flex-direction: column;",
        "  align-items: center;",
        "  justify-content: center;",
        "  min-height: 3.1rem;",
        "  padding: 0.2rem;",
        "  border: 1px solid transparent;",
        "  border-radius: 0.65rem;",
        "  background: transparent;",
        "  color: inherit;",
        "}",
        ".day:hover { background: var(--jc-hover); }",
        ".day.outside { opacity: 0.38; }",
        ".day.selected {",
        "  background: var(--jc-accent-soft);",
        "  border-color: var(--jc-accent);",
        "}",
        ".day[aria-current='date']::after {",
        "  content: '';",
        "  position: absolute;",
        "  bottom: 0.2rem;",
        "  width: 0.3rem;",
        "  height: 0.3rem;",
        "  border-radius: 50%;",
        "  background: var(--jc-today);",
        "}",
        ".num { line-height: 1.1; font-weight: 650; }",
        ".pasaran {",
        "  margin-top: 0.22rem;",
        "  padding: 0.08rem 0.28rem;",
        "  border: 1px solid currentColor;",
        "  border-radius: 999px;",
        "  font-size: 0.56rem;",
        "  font-weight: 750;",
        "  line-height: 1.2;",
        "  white-space: nowrap;",
        "}",
        ".pasaran[data-p='0'] { color: #64748b; }",
        ".pasaran[data-p='1'] { color: #dc2626; }",
        ".pasaran[data-p='2'] { color: #a16207; }",
        ".pasaran[data-p='3'] { color: #334155; }",
        ".pasaran[data-p='4'] { color: #7c3aed; }",
        ".legend {",
        "  display: flex;",
        "  flex-wrap: wrap;",
        "  gap: 0.45rem 0.7rem;",
        "  margin-top: 0.65rem;",
        "  color: var(--jc-muted);",
        "  font-size: 0.68rem;",
        "}",
        ".legend span { display: inline-flex; align-items: center; gap: 0.25rem; }",
        ".legend i {",
        "  width: 0.5rem; height: 0.5rem; border-radius: 50%;",
        "  display: inline-block; background: currentColor;",
        "}",
        ".detail-panel {",
        "  position: relative;",
        "  margin-top: 0.8rem;",
        "  padding-top: 0.8rem;",
        "  border-top: 1px solid var(--jc-border);",
        "  animation: jc-expand 0.16s ease-out;",
        "}",
        ".detail-panel[hidden] { display: none; }",
        "@keyframes jc-expand {",
        "  from { opacity: 0; transform: translateY(-4px); }",
        "  to { opacity: 1; transform: translateY(0); }",
        "}",
        ".detail-close { position: absolute; top: 0.55rem; right: 0; padding: 0.1rem 0.4rem; }",
        ".detail-title { font-weight: 750; padding-right: 1.75rem; }",
        ".detail-javanese { margin-top: 0.2rem; color: var(--jc-accent); font-weight: 700; }",
        ".detail-grid {",
        "  display: grid;",
        "  grid-template-columns: repeat(2, minmax(0, 1fr));",
        "  gap: 0.5rem 0.85rem;",
        "  margin: 0.75rem 0 0;",
        "}",
        ".detail-grid div { min-width: 0; }",
        ".detail-grid dt {",
        "  font-size: 0.68rem;",
        "  font-weight: 700;",
        "  letter-spacing: 0.04em;",
        "  text-transform: uppercase;",
        "  color: var(--jc-muted);",
        "}",
        ".detail-grid dd { margin: 0.1rem 0 0; font-weight: 650; line-height: 1.35; }",
        ".detail-grid dd small { display: block; font-size: 0.72rem; font-weight: 400; color: var(--jc-muted); }",
        "@media (max-width: 420px) {",
        "  .calendar { padding: 0.75rem; }",
        "  .day { min-height: 2.8rem; }",
        "  .pasaran { font-size: 0.58rem; }",
        "  .detail-grid { grid-template-columns: 1fr; }",
        "}",
        "</style>",
        "<div class='calendar' part='calendar'>",
        "  <header class='toolbar'>",
        "    <button class='nav' type='button' data-action='prev'></button>",
        "    <div class='title' aria-live='polite'></div>",
        "    <button class='nav' type='button' data-action='next'></button>",
        "    <button class='today' type='button' data-action='today'></button>",
        "  </header>",
        "  <div class='weekdays' aria-hidden='true'></div>",
        "  <div class='days' role='grid'></div>",
        "  <div class='legend'></div>",
        "  <section class='detail-panel' id='jc-detail-panel' part='detail-panel' aria-live='polite'>",
        "    <button class='detail-close' type='button' data-action='close'></button>",
        "    <div class='detail-content'></div>",
        "  </section>",
        "</div>"
      ].join("");

      var root = this.shadowRoot;
      root.querySelector("[data-action='prev']").textContent = "\u2039";
      root.querySelector("[data-action='next']").textContent = "\u203a";
      root.querySelector("[data-action='prev']").setAttribute("aria-label", LABELS.prev);
      root.querySelector("[data-action='next']").setAttribute("aria-label", LABELS.next);
      root.querySelector("[data-action='today']").textContent = LABELS.today;
      root.querySelector(".detail-close").textContent = "\u00d7";
      root.querySelector(".detail-close").setAttribute("aria-label", LABELS.close);

      root.querySelector(".toolbar").addEventListener("click", (event) => {
        var button = event.target.closest("button[data-action]");
        if (!button) return;

        var action = button.getAttribute("data-action");
        if (action === "today") {
          var today = todayParts();
          this._showAndFocus(dayNumber(today.year, today.month, today.day), true);
          return;
        }

        var delta = action === "prev" ? -1 : 1;
        var targetMonth = this._viewMonth + delta;
        var year = this._viewYear;
        var month = targetMonth;

        if (targetMonth < 0) {
          month = 11;
          year -= 1;
        } else if (targetMonth > 11) {
          month = 0;
          year += 1;
        }

        this._viewYear = year;
        this._viewMonth = month;

        var day = Math.min(fromDayNumber(this._selectedDay).getUTCDate(), daysInMonth(year, month));
        this._focusDay = dayNumber(year, month, day);
        this._render();

        var focusTarget = root.querySelector(".day[data-dn='" + this._focusDay + "']");
        if (focusTarget) focusTarget.focus();
      });

      root.querySelector(".days").addEventListener("click", (event) => {
        var button = event.target.closest(".day");
        if (!button) return;

        var number = Number(button.getAttribute("data-dn"));
        this._selectDay(number);

        var focusTarget = root.querySelector(".day[data-dn='" + number + "']");
        if (focusTarget) focusTarget.focus();
      });

      root.querySelector(".days").addEventListener("keydown", (event) => {
        this._onKeydown(event);
      });

      root.querySelector(".detail-panel").addEventListener("click", (event) => {
        if (!event.target.closest(".detail-close")) return;
        this._detailOpen = false;
        this._render();
      });

      this._shellReady = true;
    }

    _onKeydown(event) {
      var button = event.target.closest ? event.target.closest(".day") : null;
      if (!button) return;

      var current = Number(button.getAttribute("data-dn"));
      var active = fromDayNumber(current);
      var next = current;
      var select = false;

      switch (event.key) {
        case "ArrowLeft":
          next = current - 1;
          break;
        case "ArrowRight":
          next = current + 1;
          break;
        case "ArrowUp":
          next = current - 7;
          break;
        case "ArrowDown":
          next = current + 7;
          break;
        case "Home":
          next = current - mod(weekdayIndexForDayNumber(current) - 1, 7);
          break;
        case "End":
          next = current + (6 - mod(weekdayIndexForDayNumber(current) - 1, 7));
          break;
        case "PageUp":
        case "PageDown": {
          var targetMonth = active.getUTCMonth() + (event.key === "PageUp" ? -1 : 1);
          var targetYear = active.getUTCFullYear();
          var targetDay = Math.min(active.getUTCDate(), daysInMonth(targetYear, targetMonth));
          next = dayNumber(targetYear, targetMonth, targetDay);
          break;
        }
        case "Enter":
        case " ":
          next = current;
          select = true;
          break;
        default:
          return;
      }

      event.preventDefault();
      this._showAndFocus(next, select);
    }

    _showAndFocus(number, select) {
      var date = fromDayNumber(number);

      if (date.getUTCFullYear() !== this._viewYear || date.getUTCMonth() !== this._viewMonth) {
        this._viewYear = date.getUTCFullYear();
        this._viewMonth = date.getUTCMonth();
      }

      this._focusDay = number;
      if (select) {
        this._selectDay(number);
        var selectedButton = this.shadowRoot.querySelector(".day[data-dn='" + number + "']");
        if (selectedButton) selectedButton.focus();
        return;
      }

      this._render();
      var button = this.shadowRoot.querySelector(".day[data-dn='" + number + "']");
      if (button) button.focus();
    }

    _selectDay(number) {
      if (number === this._selectedDay) {
        this._detailOpen = !this._detailOpen;
      } else {
        this._selectedDay = number;
        this._detailOpen = true;
      }

      this._focusDay = number;

      var date = fromDayNumber(number);
      this._viewYear = date.getUTCFullYear();
      this._viewMonth = date.getUTCMonth();
      this._render();
      this._emitChange();
    }

    _emitChange() {
      var info = JavaneseCalendar.getDetails(fromDayNumber(this._selectedDay));
      this.dispatchEvent(new CustomEvent("date-change", {
        bubbles: true,
        composed: true,
        detail: {
          iso: this.value,
          date: fromDayNumber(this._selectedDay),
          expanded: this._detailOpen,
          pasaranIndex: info.pasaranIndex,
          dina: info.dina,
          pasaran: info.pasaran,
          weton: info.weton,
          neptu: info.neptu,
          neptuDina: info.neptuDina,
          neptuPasaran: info.neptuPasaran,
          wuku: info.wuku,
          javanese: info.javanese
        }
      }));
    }

    _detailMarkup() {
      var info = JavaneseCalendar.getDetails(fromDayNumber(this._selectedDay));
      var date = fromDayNumber(this._selectedDay);
      var tanggal = pad(date.getUTCDate()) + " " + MONTHS[date.getUTCMonth()] + " " + date.getUTCFullYear();
      var javanese = info.javanese;
      var javaneseLine = javanese.label
        ? javanese.label + " \u00b7 Warsa " + javanese.warsa
        : "Tanggal Jawa tidak tersedia untuk rentang ini";

      return [
        "<div class='detail-title'>" + tanggal + "</div>",
        "<div class='detail-javanese'>" + javaneseLine + "</div>",
        "<dl class='detail-grid'>",
        "  <div><dt>Dina</dt><dd>" + info.dina + "</dd></div>",
        "  <div><dt>Pasaran</dt><dd>" + info.pasaran + "</dd></div>",
        "  <div><dt>Neptu</dt><dd>" + info.neptu +
          " <small>(" + info.dina + " " + info.neptuDina + " + " + info.pasaran + " " + info.neptuPasaran + ")</small></dd></div>",
        "  <div><dt>Wuku</dt><dd>" + info.wuku + "</dd></div>",
        "</dl>"
      ].join("");
    }

    _render() {
      if (!this._shellReady) return;

      var root = this.shadowRoot;
      var today = todayParts();
      var todayNumber = dayNumber(today.year, today.month, today.day);
      var selectedDate = fromDayNumber(this._selectedDay);

      root.querySelector(".title").textContent = MONTHS[this._viewMonth] + " " + this._viewYear;

      var weekdayOrder = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
      root.querySelector(".weekdays").innerHTML = weekdayOrder
        .map(function (name) { return "<span>" + name + "</span>"; })
        .join("");

      var firstOfMonth = dayNumber(this._viewYear, this._viewMonth, 1);
      var leadingCells = mod(weekdayIndexForDayNumber(firstOfMonth) - 1, 7);
      var gridStart = firstOfMonth - leadingCells;
      var focusNumber = this._focusDay;

      if (focusNumber < gridStart || focusNumber > gridStart + 41) {
        focusNumber = firstOfMonth;
        this._focusDay = focusNumber;
      }

      var cells = [];
      for (var index = 0; index < 42; index += 1) {
        var number = gridStart + index;
        var date = fromDayNumber(number);
        var inMonth =
          date.getUTCFullYear() === this._viewYear &&
          date.getUTCMonth() === this._viewMonth;
        var pIndex = pasaranIndexForDayNumber(number);
        var weekday = WEEKDAYS[weekdayIndexForDayNumber(number)];
        var pasaran = PASARAN[pIndex];
        var isSelected = number === this._selectedDay;
        var isExpanded = isSelected && this._detailOpen;

        var classes = ["day"];
        if (!inMonth) classes.push("outside");
        if (isSelected) classes.push("selected");

        var aria = [
          weekday, date.getUTCDate(), MONTHS[date.getUTCMonth()], date.getUTCFullYear(),
          "\u2014", weekday, pasaran
        ].join(" ");

        cells.push(
          "<button type='button' class='" + classes.join(" ") + "'" +
          " role='gridcell' data-dn='" + number + "'" +
          " tabindex='" + (number === focusNumber ? "0" : "-1") + "'" +
          " aria-label='" + aria + "'" +
          " aria-controls='jc-detail-panel'" +
          " aria-expanded='" + (isExpanded ? "true" : "false") + "'" +
          " aria-selected='" + (isSelected ? "true" : "false") + "'" +
          (number === todayNumber ? " aria-current='date'" : "") +
          ">" +
          "<span class='num'>" + date.getUTCDate() + "</span>" +
          "<span class='pasaran' data-p='" + pIndex + "'>" + pasaran + "</span>" +
          "</button>"
        );
      }
      root.querySelector(".days").innerHTML = cells.join("");

      root.querySelector(".legend").innerHTML = PASARAN.map(function (name, i) {
        return "<span><i style='color:" + [
          "#64748b", "#dc2626", "#a16207", "#334155", "#7c3aed"
        ][i] + "'></i>" + name + "</span>";
      }).join("");

      var panel = root.querySelector(".detail-panel");
      panel.hidden = !this._detailOpen;
      if (this._detailOpen) {
        root.querySelector(".detail-content").innerHTML = this._detailMarkup();
      }

      var selectedPasaran = PASARAN[pasaranIndexForDayNumber(this._selectedDay)];
      root.querySelector(".detail-content").setAttribute(
        "aria-label",
        "Detail " + pad(selectedDate.getUTCDate()) + " " + MONTHS[selectedDate.getUTCMonth()] + ", " + selectedPasaran
      );
    }
  }

  if (typeof customElements !== "undefined" && !customElements.get("javanese-calendar")) {
    customElements.define("javanese-calendar", JavaneseCalendar);
  }

  if (typeof window !== "undefined") {
    window.JavaneseCalendar = JavaneseCalendar;
  }
})();
