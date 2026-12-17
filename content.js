/* =====================================================================
   PAPER CONTENT — the only file to change for a new paper.
   Keep the main keyword (wordle.word) out of every other text,
   so the last game is not spoiled.
   ===================================================================== */
window.PAPER = {
  title: "Characteristics of patients with Brugada syndrome and monomorphic ventricular tachycardia",
  authors: "Monaco C, Benali K, Cespon-Fernandez M, et al.",
  journal: "Heart Rhythm 2026;23(6):1259–1269",
  url: "https://doi.org/10.1016/j.hrthm.2025.06.025",

  /* Game 1 — word search. 8–12 words (10 recommended), letters only, max 13 characters. */
  wordsearch: {
    subtitle: "Find the 10 words hidden in the grid. Drag across the letters in a straight line.",
    words: [
      { word: "MONOMORPHIC", note: "Monomorphic VT: every beat has the same QRS shape. The study found 27 such episodes on device recordings." },
      { word: "FIBRILLATION", note: "Ventricular fibrillation is the usual cause of sudden death in this syndrome. The study analysed 47 VF episodes." },
      { word: "ICD", note: "All 793 patients had an implantable cardioverter-defibrillator. Its stored recordings showed how each arrhythmia started." },
      { word: "SHOCK", note: "An ICD shock ended 81% of VF episodes, but only 26% of monomorphic VT episodes." },
      { word: "SYNCOPE", note: "Fainting was twice as common in patients with monomorphic VT (67% vs 33%)." },
      { word: "SUBSTRATE", note: "The abnormal tissue that sustains the arrhythmia. It was broader in monomorphic VT: 11.3 vs 6.8 cm²." },
      { word: "EPICARDIUM", note: "The outer surface of the heart. Mapping it showed fragmented, low-voltage signals on the right ventricle." },
      { word: "RVOT", note: "Right ventricular outflow tract: the area where patients with monomorphic VT showed low or borderline voltage." },
      { word: "TACHYCARDIA", note: "A fast sinus rhythm (over 100 bpm) came before 48% of monomorphic VT episodes, but only 8.5% of VF episodes." },
      { word: "AJMALINE", note: "A sodium-channel blocker used to unmask the syndrome. After ajmaline, the fragmented areas grew in both groups." }
    ]
  },

  /* Game 2 — picture puzzle. */
  puzzle: {
    image: "assets/puzzle.jpg",
    grid: 4,
    caption: "<b>An epicardial voltage map</b> of the right ventricle. The white line outlines fragmented signals: in patients with monomorphic VT this area was larger than in patients with VF."
  },

  /* Game 3 — word guess. The paper's main keyword. */
  wordle: {
    word: "BRUGADA",
    maxTries: 6,
    hint: "A syndrome named after the brothers who described it in 1992.",
    caption: "<b>Brugada syndrome</b> is an inherited arrhythmia syndrome that can cause sudden cardiac death, usually through VF. This paper looks at the rarer patients who develop <b>monomorphic VT</b> instead."
  },

  /* Final reveal. */
  facts: [
    ["793", "patients with an ICD"],
    ["2.9%", "had monomorphic VT as first event"],
    ["51 vs 20", "months to first event: MVT vs VF"],
    ["11.3 vs 6.8 cm²", "abnormal epicardial area: MVT vs VF"]
  ],
  takeaway: "Monomorphic VT and VF in Brugada syndrome look like two distinct clinical pictures: MVT starts later, is more often preceded by a fast heart rate, and comes with a broader abnormal substrate.",
  credit: ""   // optional line under the footer, e.g. figure copyright
};
