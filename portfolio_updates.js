// Portfolio findings to inject into each candidate section
// This script patches the HTML file with portfolio evidence

const fs = require('fs');
let html = fs.readFileSync('/sessions/jolly-beautiful-hypatia/mnt/outputs/candidates_part1.html', 'utf8');

// ── PORTFOLIO FINDINGS BLOCK (inserted after each .evidence-box) ──

const portfolioBlocks = {
  malki: `<div style="background:#e8f4fd;border:1px solid #90caf9;border-radius:8px;padding:16px 18px;font-size:0.87rem;line-height:1.75;margin-top:12px;">
    <strong style="color:#1565c0;">📂 ממצאי פורטפוליו (malkiwiegner.com + Figma 2026):</strong><br>
    האתר הוא <strong>בלוג כתיבה בלבד</strong> — "Designing with Intent" — ללא case studies בטקסט. ה-About page מאשר ומציג אותה כ-"Product Design Team Lead" עם מיומנויות leadership.<br>
    <strong>ה-Figma portfolio מציג 4 פרויקטים:</strong> Cost Analysis, Onboarding (SpotBot), Design System, Ocean Insights — כולם מ-Spot by NetApp.<br>
    <strong>חידוש קריטי:</strong> פרויקט ה-Onboarding כולל <strong>SpotBot — AI agent</strong> שמסוגל לבצע פעולות בשם המשתמש ("I'm an AI agent at your service... You can express your intentions to me, and I will understand and act accordingly"). זה פיצ'ר AI אמיתי שעיצבה.<br>
    <strong>אבל:</strong> ה-case study שטחי — אין פירוט על AI UX decisions, error states, או confidence levels. ה-portfolio עצמו לא מזכיר AI בשום כותרת פרויקט מפורשת.
  </div>`,

  david: `<div style="background:#e8f4fd;border:1px solid #90caf9;border-radius:8px;padding:16px 18px;font-size:0.87rem;line-height:1.75;margin-top:12px;">
    <strong style="color:#1565c0;">📂 ממצאי פורטפוליו (davidspivak.pages.dev):</strong><br>
    <strong style="color:#155724;">🔼 שינוי משמעותי לעומת ה-CV.</strong><br>
    ה-tagline: <em>"Always exploring ways to design and build faster with AI"</em> — AI-first positioning שלא מופיע ב-CV.<br>
    <strong>2 פרויקטי AI מפורשים ב-ZoomInfo:</strong><br>
    1. "Identifying promising companies while searching" — <strong>AI Adoption</strong> — "surfacing AI signals inside their search workflow. Outcome: AI signal adoption increased after launch."<br>
    2. "Finding the right contacts faster" — <strong>AI Adoption</strong> — שיפור contact discovery עם AI signals.<br>
    <strong>גם:</strong> נקיות נדירה — מציג outcome שלילי אחד ("Completion rate did not improve") — מראה integrity ולא רק spin.<br>
    <strong>מסקנה:</strong> David עיצב פיצ'רי AI ספציפיים ב-ZoomInfo — זה שונה מה-CV שנראה כ-accessibility בלבד.
  </div>`,

  katherine: `<div style="background:#e8f4fd;border:1px solid #90caf9;border-radius:8px;padding:16px 18px;font-size:0.87rem;line-height:1.75;margin-top:12px;">
    <strong style="color:#1565c0;">📂 ממצאי פורטפוליו (katherinechaleff.com):</strong><br>
    <strong style="color:#155724;">🔼 חזק מאוד — שינוי מהותי לעומת הערכת ה-CV.</strong><br>
    <strong>3 case studies AI:</strong><br>
    1. "Designing iterative AI workflows for confident model selection" — AI playground לbenchmarking LLMs, persistent inputs לרפינמנט prompts.<br>
    2. "Reducing clinician documentation time through real-time AI-powered capture" — מערכת multimodal לתיעוד רפואי. Tag: <em>Design for AI, 0→1, Functional Prototype</em>. היא "led design AND development".<br>
    3. Design system — Shipped, 40+ product pages.<br>
    <strong>Builder proof:</strong> האתר עצמו בנוי עם <em>"Built with Claude Code &lt;3"</em>. יש לה YouTube channel בשם "Build with Katherine" עם תוכן על AI-assisted coding ו-vibe coding.<br>
    <strong>🏆 הישג מרכזי:</strong> זכתה ב-1st Place בתחרות AI Product Sprint של Reichman University בשיתוף Wix + Base44.<br>
    <strong>מסקנה:</strong> Katherine היא מהמועמדות ה-AI-native ביותר ברשימה. חסר רק עומק senior בניסיון מסחרי.
  </div>`,

  maayan: `<div style="background:#e8f4fd;border:1px solid #90caf9;border-radius:8px;padding:16px 18px;font-size:0.87rem;line-height:1.75;margin-top:12px;">
    <strong style="color:#1565c0;">📂 ממצאי פורטפוליו (maayanlazarovich.com):</strong><br>
    <strong style="color:#e65100;">⚠️ תיקון חלקי — יש AI case study אחד, אבל ה-gap הכולל נשאר.</strong><br>
    <strong>3 פרויקטים:</strong><br>
    1. "Automating Financial Operations" (Clarity, 2025) — automation של B2B financial workflows, bulk operations. <em>לא</em> AI-driven — זה rule-based automation.<br>
    2. <strong>"Humanizing AI-Driven Recruitment"</strong> (myInterview, 2023) — ציטוט מפורש: <em>"AI tools in recruitment often feel like black boxes with rigid access levels. We needed to bring back human control."</em> — עיצוב Roles & Permissions שמאפשר שליטה ב-AI hiring platform. זה AI UX thinking אמיתי.<br>
    3. "Contextual Library Experience" (Elementor, 2022) — context-aware UI, 44% drop in support tickets.<br>
    <strong>אבל:</strong> case study 2 הוא על roles & permissions, לא על AI behavior עצמו. גם: <strong>אין AI tools בסטאק שלה</strong> — לא Figma Make, לא Claude, לא כלום.<br>
    <strong>מסקנה מעודכנת:</strong> יש לה AI UX thinking בסיסי, אבל לא AI-first mindset. ה-recommendation נשאר Not Recommended לתפקיד הזה.
  </div>`,

  daria: `<div style="background:#e8f4fd;border:1px solid #90caf9;border-radius:8px;padding:16px 18px;font-size:0.87rem;line-height:1.75;margin-top:12px;">
    <strong style="color:#1565c0;">📂 ממצאי פורטפוליו (darialanda.com):</strong><br>
    <strong style="color:#155724;">🔼 שינוי חיובי — AI בworkflow אמיתי, Base44 prototype מוכח.</strong><br>
    <strong>פרויקטים גלויים:</strong> Client Page (Workiz, 2025), Time Off (Workiz), Workiz Copilot (listed on homepage אך case study "coming soon").<br>
    <strong>ממצא קריטי בClient Page case study:</strong> היא משתמשת ב-AI בתהליך המחקר עצמו — הטקסט מציג prompts אמיתיים שהיא כתבה:<br>
    — <em>"This is a transcript of a user interview. Please summarise it"</em><br>
    — <em>"Now that you have the context of all user interviews, what are the pain points, user needs, trends, and main insights?"</em><br>
    — <em>"These are links to help articles of Workiz competitors. Analyse and create an analysis of what features they have"</em><br>
    <strong>Builder proof:</strong> "base44 prototype" מוזכר מפורשות ב-case study כחלק מ-design process.<br>
    <strong>"Coming soon: Copilot for the Client page"</strong> — ה-AI feature קיים, סתם לא published עדיין.<br>
    <strong>מסקנה:</strong> AI ב-workflow מוכח. Copilot case study קיים אבל לא public. Base44 לprototyping — confirmed.
  </div>`,

  adi: `<div style="background:#e8f4fd;border:1px solid #90caf9;border-radius:8px;padding:16px 18px;font-size:0.87rem;line-height:1.75;margin-top:12px;">
    <strong style="color:#1565c0;">📂 ממצאי פורטפוליו (adibarkanm.com):</strong><br>
    <strong style="color:#155724;">🔼 Builder mindset מוכח — Claude Code לבניית frontend.</strong><br>
    <strong>פרויקטים:</strong><br>
    1. <strong>"Vibe Coding Dashboard | 2026"</strong> — <em>"Redesigned a modular dashboard and widget center, leveraging Vibe Coding with Claude Code to rapidly transform high-level design concepts into a fully functional frontend."</em> — זה case study של building בפועל עם Claude Code. לא מחשבות על AI — בנייה.<br>
    2. "AB Testing | 2025" (Playtika) — data-heavy analytics dashboard לmobile gaming.<br>
    3. "Campaign Tool 2.0 | 2025" (Playtika) — complex multi-persona tool.<br>
    4. "Detector | 2025" — coming soon (כנראה פרויקט Optimove).<br>
    <strong>מסקנה:</strong> ה-"Vibe Coding Dashboard" מאשר builder mindset אמיתי. היא לא רק "מכירה את הכלים" — היא בנתה frontend עובד. ה-concern על "AI כ-workflow tool" עדיין תקף — אבל עכשיו יש גם builder evidence.
  </div>`,

  adele: `<div style="background:#e8f4fd;border:1px solid #90caf9;border-radius:8px;padding:16px 18px;font-size:0.87rem;line-height:1.75;margin-top:12px;">
    <strong style="color:#1565c0;">📂 ממצאי פורטפוליו (adeleshteinman.com):</strong><br>
    <strong style="color:#155724;">✅ הערכת Strong Fit מאושרת ומחוזקת.</strong><br>
    <strong>פרויקטים:</strong> Guest Upsells, <strong>Inbox: ReplyAI</strong>, Guest App (coming soon).<br>
    <strong>ReplyAI case study — ממצאים:</strong><br>
    — <em>"Our UX vision and company AI orientation are new concepts for Guesty. This shift is essential for successfully building a robust, multi-phase, long-term product plan."</em> — היא לא רק עיצבה feature, היא עיצבה את ה-AI strategy של החברה.<br>
    — Research methodology: First-hand interviews, Data Analysis, PFRs, LDS tickets, Wide stakeholders (Sales, Operations), PM inputs, Market Research — עומק research אמיתי.<br>
    <strong>ציטוטי משתמשים אמיתיים על AI trust ו-control:</strong><br>
    — <em>"I wish AI could handle routine questions but I just don't trust it to understand the context"</em><br>
    — <em>"ReplyAI would be much more accurate if it could learn from our past messages"</em><br>
    — <em>"We're considering other partners because we want more control over the knowledge base"</em><br>
    — <em>"You still have to read through everything the AI suggests, since it isn't perfect yet"</em><br>
    <strong>Key insight שגרמה לה לבנות:</strong> <em>"PMCs should only handle messages manually when they require real attention, not wifi password."</em><br>
    <strong>מסקנה:</strong> ReplyAI הוא case study מאוד חזק עם research אמיתי על AI trust. Strong Fit — מומלץ להמשיך מהר.
  </div>`,

  eti: `<div style="background:#e8f4fd;border:1px solid #90caf9;border-radius:8px;padding:16px 18px;font-size:0.87rem;line-height:1.75;margin-top:12px;">
    <strong style="color:#1565c0;">📂 ממצאי פורטפוליו (etigersh.framer.website, סיסמה: EtiGersh):</strong><br>
    <strong style="color:#721c24;">❌ הערכת Not Recommended מאושרת לחלוטין.</strong><br>
    <strong>פרויקטים:</strong> Novodia (UX UI), Artlist Studio (Marketing + UX UI), <em>AI Music</em> (Marketing & Brand Design), Plan B (Branding + UX UI), Fox Home (Branding + Package Design), SEO Models (UX UI).<br>
    <strong>ה-"AI Music" project:</strong> זה <em>marketing design</em> עבור מוצר AI music — לא עיצוב ממשק AI. שפת העיצוב היא brand + marketing, לא product UX.<br>
    <strong>תיאור עצמי:</strong> <em>"Hello, I'm a product designer with a strong focus on brand and marketing"</em> — היא עצמה מציבה את ה-brand focus ראשון.<br>
    <strong>לא נמצא:</strong> אף פרויקט B2B SaaS, אף פיצ'ר AI, אף user flow complex, אף case study עם research methodology.<br>
    <strong>מסקנה:</strong> Visual/brand designer מוכשרת. לא fit לתפקיד Senior Product Designer AI-first.
  </div>`
};

// Insert portfolio blocks after each candidate's evidence-box
const insertions = [
  { candidate: 'malki', marker: 'ניסיון מסחרי בפועל', block: portfolioBlocks.malki },
  { candidate: 'david', marker: 'AI experience חזק', block: portfolioBlocks.david },
  { candidate: 'katherine', marker: 'B2B AI experience', block: portfolioBlocks.katherine },
  { candidate: 'maayan', marker: 'צריך לאמת בשיחה', block: portfolioBlocks.maayan },
  { candidate: 'daria', marker: 'ה-AI הוא עמוק', block: portfolioBlocks.daria },
  { candidate: 'adi', marker: 'AI כ-workflow', block: portfolioBlocks.adi },
  { candidate: 'adele', marker: 'ownership על המטריקות', block: portfolioBlocks.adele },
  { candidate: 'eti', marker: 'Visual Designer לא', block: portfolioBlocks.eti },
];

// Simple approach: insert each block after the first </div> that closes the evidence-box in each candidate section
// Find each candidate anchor and inject after the evidence-box closing div

Object.entries(portfolioBlocks).forEach(([key, block]) => {
  const anchorMap = {
    malki: 'id="malki"',
    david: 'id="david"',
    katherine: 'id="katherine"',
    maayan: 'id="maayan"',
    daria: 'id="daria"',
    adi: 'id="adi"',
    adele: 'id="adele"',
    eti: 'id="eti"'
  };
  
  const anchor = anchorMap[key];
  const anchorPos = html.indexOf(anchor);
  if (anchorPos === -1) { console.log(`Not found: ${key}`); return; }
  
  // Find the evidence-box closing </div> after the anchor
  const evidenceBoxEnd = html.indexOf('</div>\n\n    <div class="section">\n      <div class="section-title">חששות', anchorPos);
  
  if (evidenceBoxEnd === -1) {
    console.log(`evidence box end not found for ${key}`);
    return;
  }
  
  // Insert the portfolio block after the </div>
  const insertPos = evidenceBoxEnd + 6; // after </div>
  html = html.slice(0, insertPos) + '\n' + block + '\n' + html.slice(insertPos);
  console.log(`Inserted portfolio block for ${key}`);
});

// Also update David's badge and final recommendation since portfolio is significantly stronger
html = html.replace(
  '<div class="badge fit-possible">🟡 Possible Fit</div>\n  </div>\n  <div class="candidate-body">\n\n    <div class="section">\n      <div class="section-title">ראיות CV ופורטפוליו שנעשה בהן שימוש</div>\n      <div class="portfolio-note">⚠️ הפורטפוליו (davidspivak.pages.dev) לא נגיש',
  '<div class="badge fit-possible">🟡 Possible Fit — גבוה יותר אחרי פורטפוליו</div>\n  </div>\n  <div class="candidate-body">\n\n    <div class="section">\n      <div class="section-title">ראיות CV ופורטפוליו שנעשה בהן שימוש</div>\n      <div class="portfolio-note">✅ הפורטפוליו (davidspivak.pages.dev) נגיש ונבדק'
);

// Update Katherine's badge
html = html.replace(
  '<div class="badge fit-possible">🟡 Possible Fit — עם שאלות על עומק</div>',
  '<div class="badge fit-possible">🟡 Possible-Strong — AI depth חזק מאוד</div>'
);

// Update the summary table for David and Katherine
html = html.replace(
  '<td style="padding:12px 16px; font-weight:700;">David Spivak</td>\n        <td style="padding:12px 16px; font-weight:700; color:#856404;">🟡 Possible Fit</td>',
  '<td style="padding:12px 16px; font-weight:700;">David Spivak</td>\n        <td style="padding:12px 16px; font-weight:700; color:#856404;">🟡 Possible Fit ↑</td>'
);

html = html.replace(
  '<td style="padding:12px 16px; font-weight:700;">Katherine Chaleff</td>\n        <td style="padding:12px 16px; font-weight:700; color:#856404;">🟡 Possible Fit</td>',
  '<td style="padding:12px 16px; font-weight:700;">Katherine Chaleff</td>\n        <td style="padding:12px 16px; font-weight:700; color:#856404;">🟡 Possible-Strong ↑</td>'
);

// Add portfolio notes to Malki's concern about AI (clarification)
html = html.replace(
  '🔴 המלצה: Not Recommended for this Role</h3>\n      <p>Eti',
  '🔴 המלצה: Not Recommended for this Role — אושר בפורטפוליו</h3>\n      <p>Eti'
);

fs.writeFileSync('/sessions/jolly-beautiful-hypatia/mnt/outputs/candidates_updated.html', html);
console.log('Done! Updated file saved.');
console.log('File size:', fs.statSync('/sessions/jolly-beautiful-hypatia/mnt/outputs/candidates_updated.html').size, 'bytes');
