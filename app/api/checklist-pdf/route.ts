import { IDD_KNOWLEDGE_BASE } from "@/lib/idd-knowledge-base";

export async function GET() {
  const { timeline } = IDD_KNOWLEDGE_BASE.transition;

  const timeframes = timeline
    .map((t) => {
      const items = t.actions
        .map(
          (a) =>
            `<li><span class="box">&#9744;</span><span>${escapeHtml(
              a
            )}</span></li>`
        )
        .join("");
      return `
        <section class="frame">
          <h2>${escapeHtml(t.timeframe)}</h2>
          <ul>${items}</ul>
        </section>`;
    })
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Transition Checklist — Dolly's Day Program</title>
<style>
  * { box-sizing: border-box; }
  body {
    font-family: Georgia, "Times New Roman", serif;
    color: #111;
    background: #fff;
    max-width: 780px;
    margin: 0 auto;
    padding: 48px 40px;
    line-height: 1.5;
  }
  .brand { display: flex; align-items: center; gap: 8px; font-size: 20px; font-weight: bold; color: #2F4A38; }
  h1 { font-size: 30px; margin: 18px 0 4px; }
  .sub { color: #555; font-size: 14px; margin: 0 0 28px; letter-spacing: 0.02em; }
  .frame { margin-bottom: 26px; page-break-inside: avoid; }
  .frame h2 { font-size: 18px; color: #2F4A38; border-bottom: 2px solid #2F4A38; padding-bottom: 6px; margin: 0 0 12px; }
  ul { list-style: none; margin: 0; padding: 0; }
  li { display: flex; gap: 10px; align-items: flex-start; padding: 5px 0; font-size: 15px; }
  .box { font-size: 20px; line-height: 1; }
  .print-hint { background: #f2efe8; border: 1px solid #ddd; border-radius: 8px; padding: 14px 18px; font-size: 14px; margin-bottom: 28px; }
  footer { margin-top: 36px; border-top: 1px solid #ccc; padding-top: 16px; font-size: 13px; color: #555; }
  @media print { .print-hint { display: none; } body { padding: 0; } }
</style>
</head>
<body>
  <div class="print-hint">Tip: press <strong>Ctrl+P</strong> (or <strong>Cmd+P</strong> on Mac) and choose &ldquo;Save as PDF&rdquo; to keep or print this checklist.</div>
  <div class="brand">&#127807; Agnes</div>
  <h1>Transition Checklist</h1>
  <p class="sub">Dolly's Day Program | Powered by Agnes</p>
  ${timeframes}
  <footer>
    <strong>Dolly's Day Program</strong> &mdash; supporting adults with intellectual and developmental disabilities in Georgia.<br />
    Questions? Visit our website and ask Agnes, or contact us to schedule a visit.
  </footer>
</body>
</html>`;

  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
