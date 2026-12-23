/** Shared field rules for the wedding and corporate enquiry forms. */

/** 10 to 15 digits, with an optional + and spaces, dots, dashes or brackets between them. */
export const PHONE_PATTERN = '(?:[\\s.\\(\\)\\+\\-]*[0-9]){10,15}\\s*';
export const PHONE_HINT = 'Enter a 10-digit mobile number, or include your country code.';

/** At least one character that is not a space. */
export const NOT_BLANK_PATTERN = '.*\\S.*';

/** Today as YYYY-MM-DD in the guest's own time zone (toISOString() is UTC, a day behind in India until 05:30). */
export const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
