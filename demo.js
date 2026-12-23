// Slide demo with optional spoken narration (the browser's own Hebrew voice).
(() => {
  const steps = [
    ['1-setup', 'הקמת טורניר', 'מנהל הפלור מגדיר את הטורניר: משחק, קצב, ערימת פתיחה, דמי כניסה, אחוז הזוכים ועד מתי פתוחה ההרשמה.'],
    ['2-cashier', 'רישום בקופה', 'הקופה מקלידה את שם השחקן ומאשרת תשלום. המערכת מושיבה אותו ומפיקה פתק עם שולחן וכיסא.'],
    ['3-seating', 'ניהול שולחנות', 'הפלור פותח וסוגר שולחנות, רואה כמה יושבים בכל אחד ומעביר שחקנים ביניהם.'],
    ['4-live', 'טורניר חי', 'השעון רץ לפי מבנה הבליינדים. אפשר להשהות, לעבור שלב ולעקוב אחרי הכניסות, ההפסקות וקופת הפרסים.'],
    ['5-display', 'מסך לקהל', 'תצוגה גדולה לשחקנים: השלב, הזמן שנותר, הבליינדים הבאים, הערימה הממוצעת והפרסים.'],
    ['6-results', 'פרסים ותוצאות', 'אחרי סגירת ההרשמה המערכת מחשבת את חלוקת הפרסים. אפשר לשנות אחוזים או לסגור דיל.']
  ];
  const $ = (id) => document.getElementById(id);
  const synth = window.speechSynthesis;
  const voice = () => synth && synth.getVoices().find((v) => /^(he|iw)/i.test(v.lang));
  let index = 0, playing = false, timer, run = 0;

  const show = () => {
    const [file, title, text] = steps[index];
    $('slide').src = `img/demo/${file}.jpg`;
    $('slide').alt = `צילום מסך: ${title}`;
    $('step').textContent = `${index + 1} מתוך ${steps.length} · ${title}`;
    $('text').textContent = text;
  };
  const stop = () => {
    playing = false; run += 1; clearTimeout(timer);
    if (synth) synth.cancel();
    $('play').textContent = 'הפעלת הדמו';
  };
  const narrate = () => {
    show();
    const mine = ++run;
    const advance = () => {
      if (mine !== run || !playing) return;
      if (index === steps.length - 1) return stop();
      index += 1; narrate();
    };
    const he = voice();
    $('voice-note').textContent = he ? '' : 'לא נמצא קול בעברית במכשיר הזה, אז הדמו מתקדם עם כתוביות בלבד.';
    if (!he) { timer = setTimeout(advance, 6000); return; }
    const speech = new SpeechSynthesisUtterance(`${steps[index][1]}. ${steps[index][2]}`);
    speech.voice = he; speech.lang = he.lang;
    speech.onend = advance;
    synth.speak(speech);
  };
  $('play').onclick = () => {
    if (playing) return stop();
    if (index === steps.length - 1) index = 0;
    playing = true; $('play').textContent = 'עצירה';
    if (synth) synth.cancel();
    narrate();
  };
  const move = (by) => { stop(); index = (index + by + steps.length) % steps.length; show(); };
  $('prev').onclick = () => move(-1);
  $('next').onclick = () => move(1);
  if (synth) synth.getVoices();
  addEventListener('pagehide', stop);
  show();
})();
