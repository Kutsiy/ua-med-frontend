'use client';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import style from './header.module.css';
import { LocalSwitcher, ChooseCity, AuthButtons } from '@/src/feature';
import { Button, Logo, ShoppingCart } from '@/src/shared/ui';
import { ChevronDown, ClipboardList, HeartPulse } from 'lucide-react';
import { Link } from '@/src/shared/configs';

export function Header() {
  const t = useTranslations('Header');

  return (
    <div className={`${style.header}`}>
      <header className="main-container h-full flex items-center gap-6 py-1">
        <Link href="/">
          <Logo>Ua Med</Logo>
        </Link>
        <nav className="h-full flex-1 flex justify-between items-center">
          <div className="h-10 flex gap-4 items-center">
            <div className="flex gap-2 items-center">
              <Link href="/catalog">
                <Button className="cursor-pointer">
                  <ClipboardList /> {t('catalog')}
                </Button>
              </Link>
              <Button>
                <ChevronDown /> {t('services')}
              </Button>
              <Link href="/health-guide">
                <Button className="cursor-pointer">
                  <HeartPulse /> {t('healthGuide')}
                </Button>
              </Link>
            </div>

            <div>
              <div className="*:cursor-pointer ">
                <LocalSwitcher />
              </div>
            </div>
          </div>

          <div className="h-10 flex gap-4 items-center">
            <ChooseCity />
            <div className="cursor-pointer hidden lg:block">
              <ShoppingCart amount={0} />
            </div>
            <AuthButtons />
          </div>
        </nav>
      </header>
    </div>
  );
}
