/**
 * The single source of truth for the project's font.
 * Change `family` here to update both the Google Fonts request and every UI font.
 */
const family = 'Work Sans';
const weights = '100..900';

export const typography = {
  family,
  weights,
  fontFamily: `"${family}", Arial, sans-serif`,
  stylesheet: `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replaceAll('%20', '+')}:wght@${weights}&display=swap`,
};
