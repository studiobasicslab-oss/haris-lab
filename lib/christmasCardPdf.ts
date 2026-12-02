export type CardPaletteId = "red" | "green" | "cream";
export type SerifCrestId = "north-star" | "evergreen-wreath" | "candlelight-seal" | "heraldic-monogram";

export interface CustomCardConfig {
  recipientName: string;
  senderName: string;
  palette: CardPaletteId;
  crest: SerifCrestId;
  frontHeadline: string;
  frontSubline: string;
  insideMessage: string;
}

type RGB = [number, number, number];

const COLORS = {
  green: [0.137, 0.263, 0.192] as RGB,
  red: [0.545, 0.149, 0.208] as RGB,
  cream: [0.961, 0.933, 0.863] as RGB,
  creamLight: [0.984, 0.969, 0.933] as RGB,
  gold: [0.690, 0.537, 0.220] as RGB,
  goldLight: [0.886, 0.761, 0.459] as RGB,
  ink: [0.122, 0.141, 0.122] as RGB,
  muted: [0.322, 0.349, 0.310] as RGB,
};

function sanitizePdfText(input: string): string {
  const map: Record<string, string> = {
    "\u2014": "--",
    "\u2013": "-",
    "\u2018": "'",
    "\u2019": "'",
    "\u201c": '"',
    "\u201d": '"',
    "\u2026": "...",
    "\u00b7": "|",
    "\u2022": "*",
    "\u20b9": "Rs.",
  };
  let out = input;
  for (const [k, v] of Object.entries(map)) {
    out = out.split(k).join(v);
  }
  let safe = "";
  for (let i = 0; i < out.length; i++) {
    const code = out.charCodeAt(i);
    safe += code >= 32 && code <= 255 ? out[i] : " ";
  }
  return safe.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapLines(text: string, maxChars: number): string[] {
  const result: string[] = [];
  const paragraphs = text.split(/\r?\n/);
  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      result.push("");
      continue;
    }
    const words = trimmed.split(/\s+/);
    let line = "";
    for (const w of words) {
      if (!line) {
        line = w;
      } else if (line.length + 1 + w.length <= maxChars) {
        line += " " + w;
      } else {
        result.push(line);
        line = w;
      }
    }
    if (line) result.push(line);
  }
  return result;
}

function approxCenteredX(panelX: number, panelW: number, text: string, fontSize: number, bold = false): number {
  const factor = bold ? 0.50 : 0.46;
  const estWidth = text.length * fontSize * factor;
  return panelX + Math.max(24, (panelW - estWidth) / 2);
}

function drawCircleCmd(cx: number, cy: number, r: number, stroke?: RGB, fill?: RGB, lw = 1): string {
  const k = 0.5522847498 * r;
  const ops: string[] = ["q", `${lw.toFixed(2)} w`];
  if (fill) ops.push(`${fill[0].toFixed(3)} ${fill[1].toFixed(3)} ${fill[2].toFixed(3)} rg`);
  if (stroke) ops.push(`${stroke[0].toFixed(3)} ${stroke[1].toFixed(3)} ${stroke[2].toFixed(3)} RG`);
  ops.push(
    `${(cx + r).toFixed(2)} ${cy.toFixed(2)} m`,
    `${(cx + r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx + k).toFixed(2)} ${(cy + r).toFixed(2)} ${cx.toFixed(2)} ${(cy + r).toFixed(2)} c`,
    `${(cx - k).toFixed(2)} ${(cy + r).toFixed(2)} ${(cx - r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx - r).toFixed(2)} ${cy.toFixed(2)} c`,
    `${(cx - r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx - k).toFixed(2)} ${(cy - r).toFixed(2)} ${cx.toFixed(2)} ${(cy - r).toFixed(2)} c`,
    `${(cx + k).toFixed(2)} ${(cy - r).toFixed(2)} ${(cx + r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx + r).toFixed(2)} ${cy.toFixed(2)} c`
  );
  if (fill && stroke) ops.push("B");
  else if (fill) ops.push("f");
  else ops.push("S");
  ops.push("Q");
  return ops.join(" ");
}

function drawCrestVector(
  cx: number,
  cy: number,
  crest: SerifCrestId,
  accent: RGB,
  fg: RGB,
  monogramChar: string
): string[] {
  const cmds: string[] = [];
  const strokeStr = `${accent[0].toFixed(3)} ${accent[1].toFixed(3)} ${accent[2].toFixed(3)} RG`;
  const fillStr = `${accent[0].toFixed(3)} ${accent[1].toFixed(3)} ${accent[2].toFixed(3)} rg`;
  const fgStr = `${fg[0].toFixed(3)} ${fg[1].toFixed(3)} ${fg[2].toFixed(3)} rg`;

  if (crest === "north-star") {
    cmds.push(drawCircleCmd(cx, cy, 28, accent, undefined, 0.9));
    cmds.push(drawCircleCmd(cx, cy, 23, accent, undefined, 0.5));
    // 8-point star lines
    cmds.push(
      `q 1.2 w ${strokeStr} ${cx.toFixed(2)} ${(cy - 20).toFixed(2)} m ${cx.toFixed(2)} ${(cy + 20).toFixed(2)} l ${(cx - 20).toFixed(2)} ${cy.toFixed(2)} m ${(cx + 20).toFixed(2)} ${cy.toFixed(2)} l S Q`
    );
    cmds.push(
      `q 0.8 w ${strokeStr} ${(cx - 12).toFixed(2)} ${(cy - 12).toFixed(2)} m ${(cx + 12).toFixed(2)} ${(cy + 12).toFixed(2)} l ${(cx - 12).toFixed(2)} ${(cy + 12).toFixed(2)} m ${(cx + 12).toFixed(2)} ${(cy - 12).toFixed(2)} l S Q`
    );
    cmds.push(drawCircleCmd(cx, cy, 4, undefined, accent, 0.5));
  } else if (crest === "evergreen-wreath") {
    cmds.push(drawCircleCmd(cx, cy, 27, accent, undefined, 1.3));
    cmds.push(drawCircleCmd(cx, cy, 21, accent, undefined, 0.7));
    // Subtle pine needle ticks around wreath
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const x1 = cx + Math.cos(a) * 20;
      const y1 = cy + Math.sin(a) * 20;
      const x2 = cx + Math.cos(a + 0.18) * 30;
      const y2 = cy + Math.sin(a + 0.18) * 30;
      cmds.push(`q 0.8 w ${strokeStr} ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S Q`);
    }
    // Holly berries at bottom
    cmds.push(drawCircleCmd(cx, cy - 26, 2.8, undefined, COLORS.red, 0.5));
    cmds.push(drawCircleCmd(cx - 4.5, cy - 24.5, 2.3, undefined, COLORS.red, 0.5));
    cmds.push(drawCircleCmd(cx + 4.5, cy - 24.5, 2.3, undefined, COLORS.red, 0.5));
    cmds.push(`q ${fgStr} BT /F2 16 Tf ${(cx - 5.5).toFixed(2)} ${(cy - 5.5).toFixed(2)} Td (${sanitizePdfText(monogramChar)}) Tj ET Q`);
  } else if (crest === "candlelight-seal") {
    cmds.push(drawCircleCmd(cx, cy, 28, accent, undefined, 1.1));
    cmds.push(drawCircleCmd(cx, cy, 24, accent, undefined, 0.6));
    // Candle body + flame
    cmds.push(`q 1.0 w ${strokeStr} ${(cx - 5).toFixed(2)} ${(cy - 14).toFixed(2)} 10 18 re S Q`);
    cmds.push(`q ${fillStr} ${cx.toFixed(2)} ${(cy + 16).toFixed(2)} m ${(cx + 4.5).toFixed(2)} ${(cy + 9).toFixed(2)} ${(cx + 2.5).toFixed(2)} ${(cy + 5).toFixed(2)} ${cx.toFixed(2)} ${(cy + 5).toFixed(2)} c ${(cx - 2.5).toFixed(2)} ${(cy + 5).toFixed(2)} ${(cx - 4.5).toFixed(2)} ${(cy + 9).toFixed(2)} ${cx.toFixed(2)} ${(cy + 16).toFixed(2)} c f Q`);
  } else {
    // heraldic-monogram
    cmds.push(drawCircleCmd(cx, cy, 29, accent, undefined, 1.1));
    cmds.push(drawCircleCmd(cx, cy, 25, accent, undefined, 0.5));
    cmds.push(`q 0.8 w ${strokeStr} ${(cx - 38).toFixed(2)} ${cy.toFixed(2)} m ${(cx - 29).toFixed(2)} ${cy.toFixed(2)} l ${(cx + 29).toFixed(2)} ${cy.toFixed(2)} m ${(cx + 38).toFixed(2)} ${cy.toFixed(2)} l S Q`);
    cmds.push(`q ${fgStr} BT /F2 22 Tf ${(cx - 7.5).toFixed(2)} ${(cy - 7).toFixed(2)} Td (${sanitizePdfText(monogramChar)}) Tj ET Q`);
  }
  return cmds;
}

export function buildPersonalisedCardPdf(config: CustomCardConfig): Uint8Array {
  // A4 Landscape foldable card: Left half = Inside Greeting, Right half = Front Cover
  const W = 841.89;
  const H = 595.28;
  const halfW = W / 2;

  const paletteMap: Record<CardPaletteId, { bg: RGB; fg: RGB; accent: RGB }> = {
    red: { bg: COLORS.red, fg: COLORS.cream, accent: COLORS.goldLight },
    green: { bg: COLORS.green, fg: COLORS.cream, accent: COLORS.goldLight },
    cream: { bg: COLORS.creamLight, fg: COLORS.green, accent: COLORS.red },
  };
  const pal = paletteMap[config.palette];

  const recipient = config.recipientName.trim() || "Dearest Friend";
  const sender = config.senderName.trim() || "Warmest wishes";
  const headline = config.frontHeadline.trim() || "Merry Christmas";
  const subline = config.frontSubline.trim() || "Peace, warmth & good cheer";
  const message =
    config.insideMessage.trim() ||
    "Wishing you a slow, joyful December and a table filled with warmth.";

  // Monogram letter from first alphanumeric letter of recipient
  const letterMatch = recipient.match(/[A-Za-z]/);
  const monogram = letterMatch ? letterMatch[0].toUpperCase() : "H";

  const cmds: string[] = [];

  const rect = (x: number, y: number, w: number, h: number, fill?: RGB, stroke?: RGB, lw = 1) => {
    const p = ["q", `${lw.toFixed(2)} w`];
    if (fill) p.push(`${fill[0].toFixed(3)} ${fill[1].toFixed(3)} ${fill[2].toFixed(3)} rg`);
    if (stroke) p.push(`${stroke[0].toFixed(3)} ${stroke[1].toFixed(3)} ${stroke[2].toFixed(3)} RG`);
    p.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re`);
    if (fill && stroke) p.push("B");
    else if (fill) p.push("f");
    else p.push("S");
    p.push("Q");
    cmds.push(p.join(" "));
  };

  const text = (x: number, y: number, s: string, font: "F1" | "F2" | "F3" | "F4", size: number, color: RGB) => {
    cmds.push(
      `q ${color[0].toFixed(3)} ${color[1].toFixed(3)} ${color[2].toFixed(3)} rg ` +
        `BT /${font} ${size.toFixed(1)} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td (${sanitizePdfText(s)}) Tj ET Q`
    );
  };

  const line = (x1: number, y1: number, x2: number, y2: number, color: RGB, lw = 0.7) => {
    cmds.push(
      `q ${lw.toFixed(2)} w ${color[0].toFixed(3)} ${color[1].toFixed(3)} ${color[2].toFixed(3)} RG ` +
        `${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S Q`
    );
  };

  // --- LEFT PANEL: INSIDE GREETING (Warm Cream) ---
  rect(0, 0, halfW, H, COLORS.creamLight);
  rect(20, 20, halfW - 40, H - 40, undefined, COLORS.gold, 0.7);
  rect(26, 26, halfW - 52, H - 52, undefined, COLORS.green, 0.4);

  text(48, H - 64, "CHRISTMAS CORNER  |  INSIDE MESSAGE", "F4", 8, COLORS.muted);
  line(48, H - 76, halfW - 48, H - 76, COLORS.gold, 0.5);

  const salutation = `Dear ${recipient},`;
  text(48, H - 150, salutation, "F2", 19, COLORS.green);

  const wrappedMsg = wrapLines(message, 42);
  let msgY = H - 200;
  for (const ln of wrappedMsg.slice(0, 12)) {
    text(48, msgY, ln, "F3", 13.5, COLORS.ink);
    msgY -= 22;
  }

  line(48, 125, 220, 125, COLORS.gold, 0.6);
  text(48, 100, sender, "F2", 14, COLORS.red);
  text(48, 44, "Fold along centre line  |  Hari's Lab Festive Collection", "F4", 8, COLORS.muted);

  // Dashed centre fold guide
  cmds.push(`q 0.6 w [4 4] 0 d ${COLORS.gold[0].toFixed(3)} ${COLORS.gold[1].toFixed(3)} ${COLORS.gold[2].toFixed(3)} RG ${halfW.toFixed(2)} 14 m ${halfW.toFixed(2)} ${(H - 14).toFixed(2)} l S Q`);

  // --- RIGHT PANEL: FRONT COVER ---
  rect(halfW, 0, halfW, H, pal.bg);
  rect(halfW + 18, 18, halfW - 36, H - 36, undefined, pal.accent, 1.3);
  rect(halfW + 25, 25, halfW - 50, H - 50, undefined, pal.accent, 0.5);

  const topNote = "PERSONALISED EDITION";
  text(approxCenteredX(halfW, halfW, topNote, 8.5, true), H - 64, topNote, "F4", 8.5, pal.accent);

  // Serif Crest centred in upper-middle
  cmds.push(...drawCrestVector(halfW + halfW / 2, H - 170, config.crest, pal.accent, pal.fg, monogram));

  line(halfW + 95, H - 235, W - 95, H - 235, pal.accent, 0.7);

  // Headline (wrap if long)
  const headlineLines = wrapLines(headline, 22).slice(0, 2);
  let hy = H - 285;
  for (const hline of headlineLines) {
    text(approxCenteredX(halfW, halfW, hline, 28, true), hy, hline, "F2", 28, pal.fg);
    hy -= 34;
  }

  // Subline
  const subLines = wrapLines(subline, 38).slice(0, 2);
  let sy = hy - 8;
  for (const sl of subLines) {
    text(approxCenteredX(halfW, halfW, sl, 12.5, false), sy, sl, "F3", 12.5, pal.accent);
    sy -= 18;
  }

  line(halfW + 95, sy - 10, W - 95, sy - 10, pal.accent, 0.7);

  // Dedicated recipient nameplate on front
  const forLabel = `FOR ${recipient.toUpperCase()}`;
  text(approxCenteredX(halfW, halfW, forLabel, 10, true), 108, forLabel, "F4", 10, pal.fg);

  const footerBrand = "HARI'S LAB  *  CHRISTMAS CORNER";
  text(approxCenteredX(halfW, halfW, footerBrand, 8, false), 52, footerBrand, "F4", 8, pal.accent);

  // Assemble PDF 1.4 document
  const streamStr = cmds.join("\n");
  const objects = [
    "<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Pages /Kids [6 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 5 0 R /MediaBox [0 0 ${W.toFixed(2)} ${H.toFixed(2)}] /Resources << /Font << /F1 1 0 R /F2 2 0 R /F3 3 0 R /F4 4 0 R >> >> /Contents 7 0 R >>`,
    `<< /Length ${streamStr.length} >>\nstream\n${streamStr}\nendstream`,
    "<< /Type /Catalog /Pages 5 0 R >>",
  ];

  const header = "%PDF-1.4\n";
  let body = "";
  const offsets: number[] = [];
  let cursor = header.length;
  for (let i = 0; i < objects.length; i++) {
    offsets.push(cursor);
    const chunk = `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    body += chunk;
    cursor += chunk.length;
  }
  const xrefPos = cursor;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) {
    xref += `${String(off).padStart(10, "0")} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 8 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

  const fullPdf = header + body + xref + trailer;
  const bytes = new Uint8Array(fullPdf.length);
  for (let i = 0; i < fullPdf.length; i++) {
    bytes[i] = fullPdf.charCodeAt(i) & 0xff;
  }
  return bytes;
}
