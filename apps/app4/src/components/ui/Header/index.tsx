import type { Category } from '@/types/category';
import Link from 'next/link';
import MenuHeaderLarge from './MenuHeaderLarge';
const Header = ({
  dataCategory,
  menuTop,
}: {
  dataCategory: Category[];
  menuTop?: any;
}) => {
  return (
    <header className="mb-5 overflow-hidden">
      <div className="mb-5 relative">
        {menuTop && (
          <Link href="/" className="block">
            {menuTop?.items[0]?.label}
            asc{' '}
          </Link>
        )}
        <MenuHeaderLarge dataCategory={dataCategory} />
      </div>
    </header>
  );
};

export default Header;
