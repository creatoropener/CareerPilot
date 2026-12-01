import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { navigate } from '../lib/navigation';
import { pageFor } from '../lib/route';

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

/**
 * A normal link that changes page without a reload. Opening in a new tab, copying the address and
 * modifier-clicks all keep working because it is a real <a href>.
 */
export function Link({ to, onClick, ...rest }: Props) {
  function handle(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || rest.target === '_blank') return;
    event.preventDefault();
    if (pageFor(window.location.pathname) === pageFor(to)) window.scrollTo({ top: 0 });
    else navigate(to);
  }
  return <a href={to} {...rest} onClick={handle} />;
}
