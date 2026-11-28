type ClassValue = string | false | null | undefined;

/**
 * Склеивает CSS-классы, отбрасывая falsy-значения.
 *
 * @example cn('button', isActive && 'button--active')
 */
export const cn = (...classes: ClassValue[]): string =>
  classes.filter(Boolean).join(' ');
