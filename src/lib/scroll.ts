export const scrollToTop = (): void => {
  try {
    window.scrollTo(0, 0);
  } catch {
    /* jsdom/oude browsers */
  }
};

/** `behavior: 'smooth'` werkt pas vanaf Safari 15.4; oudere versies krijgen een gewone sprong. */
const supportsSmoothScroll = 'scrollBehavior' in document.documentElement.style;

export const scrollIntoViewGently = (element: Element | null): void => {
  if (!element) return;
  try {
    element.scrollIntoView(supportsSmoothScroll ? { behavior: 'smooth', block: 'nearest' } : false);
  } catch {
    element.scrollIntoView();
  }
};
