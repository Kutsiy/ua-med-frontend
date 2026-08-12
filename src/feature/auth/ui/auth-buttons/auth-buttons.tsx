'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/src/shared';
import { User } from 'lucide-react';
import { useState } from 'react';

export function AuthButtons() {
  const t = useTranslations('Header');
  const [isAuth] = useState(false);

  return (
    <div className="lg:flex items-center gap-2 hidden">
      {!isAuth ? (
        <>
          <Button className="cursor-pointer">
            <User />
            {t('login')}
          </Button>

          <Button variant="ghost" className="cursor-pointer">
            {t('register')}
          </Button>
        </>
      ) : (
        <Button className="cursor-pointer">
          <User /> {t('city')}
        </Button>
      )}
    </div>
  );
}
