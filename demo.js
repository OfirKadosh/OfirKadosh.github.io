// Slide demo with recorded narration (audio/1.m4a ... 6.m4a, one per step).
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
  const audio = new Audio();
  audio.preload = 'auto';
  let index = 0, playing = false;

  const show = () => {
    const [file, title, text] = steps[index];
    $('slide').src = `img/demo/${file}.jpg`;
    $('slide').alt = `צילום מסך: ${title}`;
    $('step').textContent = `${index + 1} מתוך ${steps.length} · ${title}`;
    $('text').textContent = text;
  };
  const stop = () => {
    playing = false;
    audio.pause();
    $('play').textContent = 'הפעלת הדמו';
  };
  const narrate = () => {
    show();
    $('voice-note').textContent = '';
    audio.src = `audio/${index + 1}.m4a?v=3`;
    audio.play().catch(() => {
      stop();
      $('voice-note').textContent = 'ההקלטה לא נטענה. אפשר לעבור בין השלבים עם הקודם והבא.';
    });
  };
  audio.onended = () => {
    if (!playing) return;
    if (index === steps.length - 1) return stop();
    index += 1; narrate();
  };
  $('play').onclick = () => {
    if (playing) return stop();
    if (index === steps.length - 1) index = 0;
    playing = true; $('play').textContent = 'עצירה';
    narrate();
  };
  const move = (by) => { stop(); index = (index + by + steps.length) % steps.length; show(); };
  $('prev').onclick = () => move(-1);
  $('next').onclick = () => move(1);
  addEventListener('pagehide', stop);
  show();
})();
