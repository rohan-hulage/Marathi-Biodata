import type { ComponentPropsWithoutRef, MouseEvent } from "react";
import { navigate } from "../utils/navigation";

type Props = ComponentPropsWithoutRef<"a"> & { href: string };

/** A normal link that changes page without reloading, so form data is kept. */
export function Link({ href, ...rest }: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle "open in new tab" and similar clicks
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };

  return <a href={href} onClick={handleClick} {...rest} />;
}
