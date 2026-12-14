// נתוני דמה (mock data) – הקישורים כאן קבועים בקוד לצורך פיתוח בלבד.
// באפליקציה אמיתית getLinks() תביא את הקישורים מהשרת, שיקרא אותם ממסד נתונים.
// Mock data: in a real application getLinks() will fetch the links from a server
// that reads them from a database. The rest of the code reads links only through getLinks().

export const mockLinks = [
  {
    title: 'MDN Web Docs',
    url: 'https://developer.mozilla.org/he/',
    category: 'לימוד',
    description: 'התיעוד המקיף ביותר ל-HTML, CSS ו-JavaScript.',
  },
  {
    title: 'javascript.info',
    url: 'https://javascript.info/',
    category: 'לימוד',
    description: 'מדריך JavaScript מודרני מהבסיס ועד נושאים מתקדמים.',
  },
  {
    title: 'web.dev',
    url: 'https://web.dev/learn',
    category: 'לימוד',
    description: 'קורסים חינמיים על ביצועים, נגישות ועיצוב רספונסיבי.',
  },
  {
    title: 'GitHub',
    url: 'https://github.com/',
    category: 'כלים',
    description: 'אחסון קוד, ניהול גרסאות ושיתוף פעולה על פרויקטים.',
  },
  {
    title: 'Can I use',
    url: 'https://caniuse.com/',
    category: 'כלים',
    description: 'בדיקת תמיכת דפדפנים בתכונות של HTML, CSS ו-JavaScript.',
  },
  {
    title: 'Regex101',
    url: 'https://regex101.com/',
    category: 'כלים',
    description: 'כתיבה ובדיקה של ביטויים רגולריים עם הסבר מפורט.',
  },
  {
    title: 'Stack Overflow',
    url: 'https://stackoverflow.com/questions/tagged/javascript',
    category: 'קהילה',
    description: 'שאלות ותשובות של מפתחים מכל העולם.',
  },
  {
    title: 'DEV Community',
    url: 'https://dev.to/',
    category: 'קהילה',
    description: 'מאמרים ודיונים שנכתבים על ידי מפתחים.',
  },
  {
    title: 'GitHub Discussions',
    url: 'https://github.com/orgs/community/discussions',
    category: 'קהילה',
    description: 'פורום הקהילה הרשמי של GitHub לשאלות ורעיונות.',
  },
  {
    title: 'האתר הראשון שלי',
    url: 'https://matanbuchnik.github.io/my-first-site-/',
    category: 'אישי',
    description: 'האתר הראשון שבניתי ופרסמתי ב-GitHub Pages.',
  },
  {
    title: 'הפרופיל האישי שלי ב-github',
    url: 'https://github.com/matanbuchnik',
    category: 'אישי',
    description: 'כל המאגרים והפרויקטים שלי ב-GitHub.',
  },
  {
    title: 'מאגר הפרויקט ״my links"',
    url: 'https://github.com/matanbuchnik/my-links',
    category: 'אישי',
    description: 'קוד המקור של דף הקישורים הזה.',
  },
];

export async function getLinks() {
  return mockLinks;
}
