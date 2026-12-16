import { useEffect, useMemo } from "react";
import * as THREE from "three";

type Ctx = CanvasRenderingContext2D;
const INK = "#26241f";
const GREY = "#8b867a";
const GREEN = "#3f7a2c";

/** Draws once into a canvas and keeps it as a texture. `draw` must be a module-level function. */
export function useDrawing(draw: (c: Ctx, w: number, h: number) => void, w: number, h: number) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const c = canvas.getContext("2d")!;
    draw(c, w, h);
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 12;
    return t;
  }, [draw, w, h]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

const sans = () => getComputedStyle(document.body).fontFamily;
function text(c: Ctx, s: string, x: number, y: number, size: number, weight = 400, color = INK) {
  c.font = `${weight} ${size}px ${sans()}`;
  c.fillStyle = color;
  c.fillText(s, x, y);
}
function sheet(c: Ctx, w: number, h: number, title: string, sub: string) {
  c.fillStyle = "#fbf8f1";
  c.fillRect(0, 0, w, h);
  text(c, title, 84, 150, 68, 700);
  text(c, sub, 84, 206, 32, 400, GREY);
  c.fillStyle = INK;
  c.fillRect(84, 246, w - 168, 4);
}

/** Stop 1: what the product is for. Content comes from the Stockroom case study. */
export function drawBrief(c: Ctx, w: number, h: number) {
  sheet(c, w, h, "Project brief", "Stockroom, stock and sales for small shops");
  const blocks: [string, string[]][] = [
    ["Problem", ["Stock lives in notebooks and spreadsheets.", "Shops learn an item is sold out when", "a customer asks for it."]],
    ["Who uses it", ["A shop owner, between customers,", "often on a phone."]],
    ["Must have", ["Stock value and low-stock list", "What to reorder, and how much", "Sales for the week and the month"]],
    ["Later", ["Suppliers, purchases and expenses"]],
    ["Done when", ["The owner can see what needs a", "restock without opening a report."]],
  ];
  let y = 336;
  for (const [head, lines] of blocks) {
    text(c, head, 84, y, 36, 700, GREEN);
    for (const l of lines) text(c, l, 84, (y += 52), 38);
    y += 92;
  }
}

/** Stop 2: scope against time. */
export function drawPlan(c: Ctx, w: number, h: number) {
  sheet(c, w, h, "Plan and scope", "Sample schedule, six weeks");
  const left = 330;
  const col = (w - left - 84) / 6;
  for (let i = 0; i <= 6; i++) {
    c.fillStyle = "#ddd7c9";
    c.fillRect(left + i * col, 330, 2, 640);
    if (i < 6) text(c, `W${i + 1}`, left + i * col + col / 2 - 22, 312, 30, 600, GREY);
  }
  const rows: [string, number, number, string][] = [
    ["Discovery", 0, 0.7, "#c8a96a"],
    ["Wireframes", 0.6, 0.9, "#c8a96a"],
    ["UI design", 1.2, 1.2, "#7ea36c"],
    ["Frontend", 2.1, 2.2, GREEN],
    ["Backend", 2.8, 1.9, GREEN],
    ["Testing", 4.3, 1.1, "#5d7f9b"],
    ["Launch", 5.4, 0.5, "#b5563f"],
  ];
  rows.forEach(([name, from, len, color], i) => {
    const y = 360 + i * 88;
    text(c, name, 84, y + 38, 34, 600);
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(left + from * col, y, len * col, 50, 8);
    c.fill();
  });
  text(c, "In scope", 84, 1084, 36, 700, GREEN);
  ["Overview, inventory, sales, reports", "Phone and desktop layouts"].forEach((l, i) => text(c, l, 84, 1140 + i * 52, 36));
  text(c, "Not in this version", 84, 1284, 36, 700, "#b5563f");
  text(c, "Several branches, barcode printing", 84, 1340, 36);
}

/** Slightly uneven pencil stroke, the same on every render. */
function stroke(c: Ctx, x1: number, y1: number, x2: number, y2: number) {
  const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 40));
  for (let pass = 0; pass < 2; pass++) {
    c.beginPath();
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const j = Math.sin(i * 2.1 + x1 * 0.7 + y1 * 1.3 + pass * 2) * 2.1;
      const px = x1 + (x2 - x1) * t + j;
      const py = y1 + (y2 - y1) * t + j * 0.7;
      if (i) c.lineTo(px, py);
      else c.moveTo(px, py);
    }
    c.stroke();
  }
}
function box(c: Ctx, x: number, y: number, w: number, h: number) {
  stroke(c, x - 4, y, x + w + 6, y);
  stroke(c, x + w, y - 5, x + w, y + h + 4);
  stroke(c, x + w + 4, y + h, x - 5, y + h);
  stroke(c, x, y + h + 5, x, y - 4);
}
function scribble(c: Ctx, x: number, y: number, w: number, rows: number) {
  for (let i = 0; i < rows; i++) stroke(c, x, y + i * 26, x + w * (i === rows - 1 ? 0.6 : 1), y + i * 26);
}
function pencilSheet(c: Ctx, w: number, h: number) {
  c.fillStyle = "#fbf8f1";
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#d9d3c5";
  for (let x = 40; x < w; x += 40) for (let y = 40; y < h; y += 40) c.fillRect(x, y, 3, 3);
  c.strokeStyle = "rgba(50,50,56,.62)";
  c.lineWidth = 3;
}

/** Stop 3: the Stockroom overview as a pencil wireframe (landscape). */
export function drawWireDesktop(c: Ctx, w: number, h: number) {
  pencilSheet(c, w, h);
  box(c, 70, 70, w - 140, h - 140);
  stroke(c, 320, 70, 320, h - 70);
  box(c, 110, 110, 60, 60);
  scribble(c, 190, 128, 90, 2);
  for (let i = 0; i < 7; i++) {
    box(c, 112, 230 + i * 78, 34, 34);
    stroke(c, 166, 250 + i * 78, 280, 250 + i * 78);
  }
  box(c, 360, 110, 420, 56);
  box(c, w - 300, 110, 190, 56);
  box(c, 360, 210, 520, 290);
  scribble(c, 400, 260, 200, 2);
  for (let i = 0; i < 3; i++) scribble(c, 400 + i * 160, 430, 100, 2);
  box(c, 920, 210, w - 1030, 290);
  [90, 130, 180, 60, 110, 210, 70].forEach((b, i) => box(c, 960 + i * 56, 470 - b, 32, b));
  for (let i = 0; i < 3; i++) box(c, 360 + i * ((w - 470) / 3), 540, (w - 530) / 3, 110);
  box(c, 360, 690, 700, 260);
  for (let i = 0; i < 4; i++) stroke(c, 380, 748 + i * 50, 1040, 748 + i * 50);
  box(c, 1100, 690, w - 1210, 260);
  c.beginPath();
  c.arc(1100 + (w - 1210) / 2, 820, 80, 0, 6.4);
  c.stroke();
}

/** Stop 3: the same screen on a phone. */
export function drawWirePhone(c: Ctx, w: number, h: number) {
  pencilSheet(c, w, h);
  const x = w * 0.22;
  const pw = w * 0.56;
  box(c, x, 90, pw, h - 180);
  scribble(c, x + 40, 150, pw * 0.4, 2);
  box(c, x + 36, 230, pw - 72, 220);
  scribble(c, x + 70, 290, 160, 2);
  box(c, x + 36, 480, pw - 72, 200);
  [50, 80, 110, 40, 90, 130].forEach((b, i) => box(c, x + 62 + i * 56, 660 - b, 30, b));
  for (let i = 0; i < 4; i++) box(c, x + 36, 712 + i * 92, pw - 72, 70);
  box(c, x + 20, h - 180, pw - 40, 66);
}

/** Stop 4: a printed card with the colours used in Stockroom. */
export function drawSwatches(c: Ctx, w: number, h: number) {
  c.fillStyle = "#fffdf8";
  c.fillRect(0, 0, w, h);
  const colors = ["#f7c325", "#fb9a6b", "#5bd39b", "#6cb1ff", "#a692ff", "#241b00"];
  const row = (h - 120) / colors.length;
  colors.forEach((hex, i) => {
    c.fillStyle = hex;
    c.fillRect(40, 40 + i * row, w - 80, row - 46);
    text(c, hex.toUpperCase(), 44, 40 + i * row + row - 14, 26, 600);
  });
}

const CODE = `// How soon will this product run out?
function stockForecast(product, velocity) {
  const sold = velocity.get(product.id) || 0;
  const rate = sold / 30;

  const days = product.quantity === 0
    ? 0
    : rate > 0
      ? product.quantity / rate
      : Infinity;

  const target = Math.max(
    product.reorder * 2,
    Math.ceil(rate * coverDays) + product.reorder
  );

  return {
    rate,
    days,
    suggest: Math.max(1, target - product.quantity),
  };
}

function coverTone(product, forecast) {
  if (product.quantity === 0) return "critical";
  if (forecast.days < 7) return "critical";
  if (forecast.days < 21) return "watch";
  return "calm";
}`.split("\n");
const TOKENS = /(\/\/.*$)|("[^"]*")|\b(function|const|return|if|Infinity)\b|\b(\d+)\b|\b(\w+)(?=\()|([\w.]+|\s+|[^\w\s]+)/g;

/** Stop 5: Stockroom's own reorder logic, laid out for reading. */
export function drawCode(c: Ctx, w: number, h: number) {
  c.fillStyle = "#15171a";
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#1c1f23";
  c.fillRect(0, 0, w, 64);
  c.fillRect(0, 64, 330, h);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((f, i) => {
    c.fillStyle = f;
    c.beginPath();
    c.arc(34 + i * 30, 32, 9, 0, 7);
    c.fill();
  });
  c.fillStyle = "#15171a";
  c.fillRect(330, 10, 250, 54);
  text(c, "forecast.js", 356, 46, 25, 500, "#e6e3dc");
  ["stockroom", "  overview.js", "  inventory.js", "  forecast.js", "  sales.js", "  reports.js", "  styles.css"].forEach((f, i) => {
    if (i === 3) {
      c.fillStyle = "#2a2e34";
      c.fillRect(0, 92 + i * 44, 330, 44);
    }
    text(c, f.trimStart(), f.startsWith(" ") ? 58 : 30, 122 + i * 44, 24, i ? 400 : 600, i === 3 ? "#fff" : "#9aa0a6");
  });
  c.font = "26px ui-monospace, SFMono-Regular, Menlo, monospace";
  CODE.forEach((line, i) => {
    const y = 112 + i * 31;
    c.fillStyle = "#555b63";
    c.fillText(String(i + 1).padStart(2), 356, y);
    let x = 416;
    for (const m of line.matchAll(TOKENS)) {
      c.fillStyle = m[1] ? "#7d8590" : m[2] ? "#b6d58a" : m[3] ? "#d8a0e6" : m[4] ? "#e8b26a" : m[5] ? "#82b8f0" : "#dcdfe4";
      c.fillText(m[0], x, y);
      x += c.measureText(m[0]).width;
    }
  });
}

/** Stop 6: Stockroom's records and how they connect. */
export function drawSchema(c: Ctx, w: number, h: number) {
  c.fillStyle = "#f7f6f2";
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#e2dfd6";
  for (let x = 30; x < w; x += 40) for (let y = 30; y < h; y += 40) c.fillRect(x, y, 3, 3);
  const table = (x: number, y: number, name: string, fields: string[], color: string) => {
    const hgt = 76 + fields.length * 48;
    c.fillStyle = "#fff";
    c.strokeStyle = "#cfcabd";
    c.lineWidth = 3;
    c.beginPath();
    c.roundRect(x, y, 390, hgt, 14);
    c.fill();
    c.stroke();
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, 390, 64, [14, 14, 0, 0]);
    c.fill();
    text(c, name, x + 24, y + 44, 32, 700, "#fff");
    fields.forEach((f, i) => text(c, f, x + 24, y + 112 + i * 48, 29, i ? 400 : 600));
  };
  c.strokeStyle = "#7d7869";
  c.lineWidth = 5;
  for (const [x1, y1, x2, y2] of [[480, 250, 610, 330], [1000, 330, 1120, 250], [1000, 560, 1120, 720], [480, 740, 610, 560]]) {
    c.beginPath();
    c.moveTo(x1, y1);
    c.bezierCurveTo((x1 + x2) / 2, y1, (x1 + x2) / 2, y2, x2, y2);
    c.stroke();
  }
  table(90, 120, "sales", ["id", "date", "status", "lines"], "#3d6f9e");
  table(90, 600, "suppliers", ["id", "name", "phone"], "#8a6a3c");
  table(610, 220, "products", ["id", "name", "sku", "quantity", "reorder", "cost", "price"], GREEN);
  table(1120, 120, "movements", ["id", "productId", "type"], "#6d5aa8");
  table(1120, 590, "purchases", ["id", "vendor", "lines", "status"], "#b5563f");
}

/** Stop 7: what gets checked before launch. */
export function drawChecklist(c: Ctx, w: number, h: number) {
  sheet(c, w, h, "Before launch", "Test checklist");
  const items = ["Add, edit and delete a product", "Record a sale, stock goes down", "Low-stock list updates", "Works at 360 px wide", "Works in Chrome, Safari, Firefox", "Keyboard reaches every button", "Text is readable on every screen", "Page title and preview image"];
  c.lineWidth = 5;
  items.forEach((t, i) => {
    const y = 340 + i * 118;
    c.strokeStyle = INK;
    c.strokeRect(88, y - 36, 44, 44);
    c.strokeStyle = GREEN;
    c.beginPath();
    c.moveTo(94, y - 18);
    c.lineTo(108, y);
    c.lineTo(144, y - 50);
    c.stroke();
    text(c, t, 172, y, 38);
  });
}

/** A screenshot inside a browser window, for the stop where the product is live. */
export function browserTexture(image: CanvasImageSource, url: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1000;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#e9e7e2";
  c.fillRect(0, 0, 1600, 84);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((f, i) => {
    c.fillStyle = f;
    c.beginPath();
    c.arc(42 + i * 34, 42, 11, 0, 7);
    c.fill();
  });
  c.fillStyle = "#fff";
  c.beginPath();
  c.roundRect(400, 18, 800, 48, 12);
  c.fill();
  c.textAlign = "center";
  text(c, url, 800, 51, 25, 500, "#3b3a36");
  // Pictures loaded as bitmaps are stored upside down, the way the graphics card wants them.
  if (image instanceof ImageBitmap) {
    c.setTransform(1, 0, 0, -1, 0, 1084);
    c.drawImage(image, 0, 0, 1600, 1000);
  } else c.drawImage(image, 0, 84, 1600, 1000);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 12;
  return t;
}
