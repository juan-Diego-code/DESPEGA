import type { AnchorHTMLAttributes, MouseEvent } from 'react';

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string;
  onNavigate: (path: string) => void;
};

export function AppLink({ to, onNavigate, onClick, target, ...props }: AppLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || target === '_blank'
    ) return;

    event.preventDefault();
    onNavigate(to);
  }

  return <a {...props} href={to} target={target} onClick={handleClick} />;
}
