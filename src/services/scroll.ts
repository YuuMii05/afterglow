/** Scrolls the page to the top, whether the window scrolls or (mobile build on a computer) the phone column does. */
export function scrollToTop(behavior: ScrollBehavior = 'smooth') {
  const column = document.querySelector<HTMLElement>('.mobile-scroll');
  if (column && column.scrollHeight > column.clientHeight) column.scrollTo({ top: 0, behavior });
  else window.scrollTo({ top: 0, behavior });
}
