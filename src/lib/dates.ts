const zone = 'Asia/Kolkata';
const write = (iso: string, locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { ...options, timeZone: zone }).format(new Date(`${iso}T00:00:00+05:30`));

/** "21 December 2020" */
export const longDate = (iso: string) => write(iso, 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
/** "December 2020", kept on one line. */
export const monthYear = (iso: string) => write(iso, 'en-US', { month: 'long', year: 'numeric' }).replaceAll(' ', '\u00a0');
