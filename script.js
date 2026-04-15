const SAMPLES = {
  fake1: "OMG this is the BEST product I have EVER bought in my ENTIRE life!!! Absolutely AMAZING!! Changed my life completely!! Everyone MUST buy this RIGHT NOW!!! 5 stars is not enough, deserves 100 stars!!! Will buy again and again and again!!!",
  fake2: "Very good product. Very good quality. Very good price. Very good delivery. Very good packaging. Very good service. Very good everything. I recommend this product. Good product. Buy this product. Very good.",
  fake3: "I received this product for free in exchange for an honest review. This is the most perfect product I have ever seen. Absolutely flawless. Zero defects. Would recommend to every single person on earth. Perfect perfect perfect!",
  genuine1: "I bought this laptop stand 3 weeks ago. Setup took about 10 minutes. Build quality feels solid, though the hinge is a bit stiff initially. My neck pain has reduced noticeably. The only downside is it does not fold flat, so storage is awkward. Overall happy with the purchase for the price.",
  genuine2: "Decent headphones for the price. Sound quality is acceptable but bass is lacking compared to my old Sony ones. Comfort is fine for short sessions but ears get warm after an hour. Battery lasts about 18 hours. Mic quality is mediocre — colleagues say I sound muffled on calls. Might return and try something else in future."
};

function load(k) {
  document.getElementById('rev').value = SAMPLES[k];
  document.getElementById('out').style.display = 'none';
}

function getSentiment(text) {
  const pos = ['amazing','excellent','perfect','fantastic','wonderful','great','best','love','awesome','superb','outstanding','brilliant','fabulous','incredible','terrific'];
  const neg = ['bad','worst','terrible','awful','horrible','poor','disappointing','useless','broken','waste','defective','cheap','fake','scam','fraud'];
  const t = text.toLowerCase();
  let ps = 0, ns = 0;
  pos.forEach(w => { if(t.includes(w)) ps++; });
  neg.forEach(w => { if(t.includes(w)) ns++; });
  if(ps > 0 && ns > 0) return 'Mixed';
  if(ps > ns) return 'Positive';
  if(ns > ps) return 'Negative';
  return 'Neutral';
}

function analyze() {
  const text = document.getElementById('rev').value.trim();
  if(!text) return;

  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 2);
  const sentenceCount = Math.max(sentences.length, 1);
  const avgSentLen = Math.round(wordCount / sentenceCount);
  const exclamations = (text.match(/!/g) || []).length;
  const capsWords = (text.match(/\b[A-Z]{2,}\b/g) || []).length;
  const lc = text.toLowerCase();

  // --- Feature 1: Sentiment Extremity (0-100) ---
  const extremeWords = ['best','worst','amazing','terrible','perfect','horrible','greatest','awful','fantastic','useless','incredible','flawless','ever','never','always','absolutely','completely','totally','literally','definitely'];
  let extremeCount = 0;
  extremeWords.forEach(w => { const re = new RegExp('\\b'+w+'\\b','gi'); extremeCount += (text.match(re)||[]).length; });
  const sentimentScore = Math.min(100, Math.round((extremeCount / wordCount) * 300));

  // --- Feature 2: Repetition Score (TF-IDF inspired) ---
  const freq = {};
  words.forEach(w => { const wl = w.toLowerCase().replace(/[^a-z]/g,''); if(wl.length > 3) freq[wl] = (freq[wl]||0)+1; });
  const maxFreq = Math.max(...Object.values(freq), 1);
  const repeatedWords = Object.values(freq).filter(v => v >= 3).length;
  const repetitionScore = Math.min(100, Math.round((repeatedWords / Math.max(Object.keys(freq).length, 1)) * 200));

  // --- Feature 3: Exclamation / Punctuation Abuse ---
  const punctScore = Math.min(100, Math.round(((exclamations + capsWords) / wordCount) * 500));

  // --- Feature 4: Vagueness (lack of specifics) ---
  const specificPatterns = [/\d+/, /\b(week|month|day|hour|minute|year)s?\b/i, /\b(bought|purchased|ordered|received)\b/i, /\b(model|version|size|color|weight)\b/i];
  let specificCount = 0;
  specificPatterns.forEach(p => { if(p.test(text)) specificCount++; });
  const vaguenessScore = Math.min(100, Math.round(((4 - specificCount) / 4) * 100));

  // --- Feature 5: Generic phrases ---
  const genericPhrases = ['best product','highly recommend','five stars','must buy','don\'t hesitate','everyone should','life changing','changed my life','best purchase','worth every','love this product','great product','good product','very good'];
  let genericCount = 0;
  genericPhrases.forEach(p => { if(lc.includes(p)) genericCount++; });
  const genericScore = Math.min(100, genericCount * 25);

  // --- Weighted fake score ---
  const fakeScore = Math.round(
    sentimentScore * 0.25 +
    repetitionScore * 0.20 +
    punctScore * 0.20 +
    vaguenessScore * 0.20 +
    genericScore * 0.15
  );

  // --- Verdict ---
  let verdict, verdictClass, color, reason;
  if (fakeScore >= 60) {
    verdict = 'Fake Review';
    verdictClass = 'fake';
    color = '#E24B4A';
  } else if (fakeScore >= 35) {
    verdict = 'Suspicious Review';
    verdictClass = 'suspicious';
    color = '#EF9F27';
  } else {
    verdict = 'Genuine Review';
    verdictClass = 'genuine';
    color = '#639922';
  }

  // Build reason
  const reasons = [];
  if (sentimentScore > 50) reasons.push('very high sentiment extremity with superlatives and absolute language');
  if (repetitionScore > 40) reasons.push('repeated word patterns detected (TF-IDF analysis shows unusual term frequency)');
  if (punctScore > 40) reasons.push('excessive exclamation marks and capitalized words suggesting artificial enthusiasm');
  if (vaguenessScore > 60) reasons.push('lacks specific details like dates, measurements, or product features');
  if (genericScore > 40) reasons.push('contains multiple generic promotional phrases common in fake reviews');
  if (reasons.length === 0) reasons.push('natural language patterns, specific details, and balanced sentiment indicate authentic writing');

  reason = (fakeScore >= 60 ? 'This review shows signs of being fake: ' : fakeScore >= 35 ? 'This review has some suspicious patterns: ' : 'This review appears genuine because it has ') + reasons.join('; ') + '.';

  // Red flags and positive signals
  const redFlags = [];
  const posSigs = [];
  if (exclamations >= 3) redFlags.push(exclamations + ' exclamation marks');
  if (capsWords >= 2) redFlags.push(capsWords + ' ALL-CAPS words');
  if (repetitionScore > 40) redFlags.push('Repeated phrases');
  if (sentimentScore > 50) redFlags.push('Extreme superlatives');
  if (genericScore > 25) redFlags.push('Generic promo phrases');
  if (vaguenessScore > 60) redFlags.push('No specific details');
  if (wordCount < 20) redFlags.push('Very short review');

  if (specificCount >= 2) posSigs.push('Contains specific details');
  if (exclamations <= 1) posSigs.push('Calm punctuation');
  if (getSentiment(text) === 'Mixed') posSigs.push('Balanced sentiment');
  if (wordCount >= 50) posSigs.push('Detailed enough');
  if (repetitionScore < 20) posSigs.push('Varied vocabulary');

  // Render
  document.getElementById('out').style.display = 'block';
  const vl = document.getElementById('vLabel');
  vl.textContent = 'Verdict: ' + verdict;
  vl.className = 'verdict ' + verdictClass;

  const confidence = fakeScore >= 60 ? fakeScore : fakeScore < 35 ? (100 - fakeScore) : 50 + Math.abs(fakeScore - 47);
  document.getElementById('vSub').textContent = 'Confidence: ' + Math.min(confidence, 97) + '%  |  Sentiment: ' + getSentiment(text);
  document.getElementById('confBar').style.width = Math.min(confidence, 97) + '%';
  document.getElementById('confBar').style.background = color;
  document.getElementById('confPct').textContent = 'Fake likelihood score: ' + fakeScore + ' / 100';

  document.getElementById('reasonBox').textContent = reason;

  const features = [
    { label: 'Sentiment extremity', val: sentimentScore },
    { label: 'Word repetition (TF analysis)', val: repetitionScore },
    { label: 'Punctuation abuse', val: punctScore },
    { label: 'Vagueness level', val: vaguenessScore },
    { label: 'Generic phrases', val: genericScore },
  ];
  document.getElementById('scoreRows').innerHTML = features.map(f => {
    const c = f.val > 60 ? '#E24B4A' : f.val > 35 ? '#EF9F27' : '#639922';
    return `<div class="score-row"><span style="min-width:200px">${f.label}</span><div class="score-mini-bg"><div class="score-mini-fill" style="width:${f.val}%;background:${c}"></div></div><span style="min-width:32px;text-align:right">${f.val}</span></div>`;
  }).join('');

  document.getElementById('metricsGrid').innerHTML = `
    <div class="metric"><div class="metric-val">${wordCount}</div><div class="metric-lbl">Words</div></div>
    <div class="metric"><div class="metric-val">${sentenceCount}</div><div class="metric-lbl">Sentences</div></div>
    <div class="metric"><div class="metric-val">${exclamations}</div><div class="metric-lbl">Exclamations</div></div>
    <div class="metric"><div class="metric-val">${capsWords}</div><div class="metric-lbl">CAPS words</div></div>
  `;

  const tr = document.getElementById('tagsRow');
  tr.innerHTML = '';
  redFlags.forEach(f => { const t = document.createElement('span'); t.className='tag bad'; t.textContent='⚑ '+f; tr.appendChild(t); });
  posSigs.forEach(s => { const t = document.createElement('span'); t.className='tag good'; t.textContent='✓ '+s; tr.appendChild(t); });
}