import { HOME_URL, TEMPLATES_URL } from "../utils/navigation";
import { Link } from "./Link";

type Props = {
  isHome: boolean;
};

export function SiteHeader({ isHome }: Props) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href={HOME_URL} className="brand">
          <span className="brand-mark" aria-hidden="true">
            ॐ
          </span>
          मराठी बायोडाटा
        </Link>
        <nav aria-label="मुख्य मेनू">
          <Link href={HOME_URL} aria-current={isHome ? "page" : undefined}>
            मुख्यपृष्ठ
          </Link>
          <Link href={TEMPLATES_URL}>डिझाईन्स</Link>
        </nav>
      </div>
    </header>
  );
}
