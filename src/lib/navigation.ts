/* How it works lives on the homepage as an anchored section, not a page. */
export const HOW_IT_WORKS_HASH = '#how-it-works';

export function scrollToHowItWorks(behavior: ScrollBehavior = 'smooth') {
  document.getElementById('how-it-works')?.scrollIntoView({ behavior });
}
