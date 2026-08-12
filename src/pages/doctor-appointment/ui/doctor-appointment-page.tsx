'use client';

import React, { useState } from 'react';
import { Star, Check, CalendarCheck } from 'lucide-react';
import { Button } from '@/src/shared/ui';
import { Link } from '@/src/shared/configs';
import PageHeader from '@/src/widgets/catalog-page-header/catalog-page-header';

const DOCTOR = {
  name: 'Олена Коваленко',
  specialty: 'Сімейний лікар',
  experience: '12 років досвіду',
  rating: 4.9,
  clinic: 'Клініка «Здоров\'я»',
  price: 350,
  img: 'https://media.base44.com/images/public/6a5cd168cf8e2065bbd2cd6d/ba4e749be_generated_fb134cea.png',
};

const TIMES = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

function getNextDays(n: number): Date[] {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });
}

export function DoctorAppointmentPage() {
  const [days] = useState<Date[]>(getNextDays(7));
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [reason, setReason] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [confirmed, setConfirmed] = useState<boolean>(false);

  if (confirmed) {
    return (
      <div>
        <PageHeader
          title="Запис підтверджено"
          crumbs={[{ label: 'Лікарі', href: '/catalog?tab=doctors' }, { label: 'Запис' }]}
        />
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
              <Check className="h-8 w-8" />
            </span>
            <h2 className="mt-4 text-xl font-semibold text-foreground">Ваш запис прийнято!</h2>
            <p className="mt-1 text-sm text-text-muted">
              Ми надіслали підтвердження на ваш номер телефону.
            </p>
            <div className="mx-auto mt-6 max-w-sm rounded-xl border border-border bg-muted/40 p-4 text-left text-sm">
              <p className="font-medium text-foreground">{DOCTOR.name}</p>
              <p className="text-text-muted">
                {DOCTOR.specialty} · {DOCTOR.clinic}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-primary-deep font-medium">
                <CalendarCheck className="h-4 w-4" />
                {days[selectedDay].toLocaleDateString('uk-UA', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}
                , {selectedTime}
              </p>
            </div>
            <Button asChild className="mt-6">
              <Link href="/">Повернутися на головну</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Запис до лікаря"
        subtitle="Оберіть зручний час та підтвердіть бронювання онлайн"
        crumbs={[{ label: 'Лікарі', href: '/catalog?tab=doctors' }, { label: 'Запис' }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
              <img
                src={DOCTOR.img}
                alt={DOCTOR.name}
                className="h-16 w-16 rounded-full border border-border object-cover"
              />
              <div className="min-w-0 flex-1">
                <h2 className="text-base font-semibold text-foreground">{DOCTOR.name}</h2>
                <p className="text-sm font-medium text-primary-deep">{DOCTOR.specialty}</p>
                <div className="data-ribbon mt-1.5 flex items-center text-xs text-text-muted gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-warning text-warning" /> {DOCTOR.rating}
                  </span>
                  <span>{DOCTOR.experience}</span>
                  <span className="truncate">{DOCTOR.clinic}</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground">1. Оберіть дату</h3>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {days.map((d, i) => {
                  const active = i === selectedDay;
                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedDay(i)}
                      className={
                        'flex min-w-[68px] shrink-0 flex-col items-center rounded-xl border px-3 py-2.5 transition-colors cursor-pointer ' +
                        (active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border text-foreground hover:bg-accent')
                      }
                    >
                      <span className="text-xs capitalize">
                        {d.toLocaleDateString('uk-UA', { weekday: 'short' })}
                      </span>
                      <span className="text-lg font-bold">{d.getDate()}</span>
                      <span className="text-[10px] capitalize">
                        {d.toLocaleDateString('uk-UA', { month: 'short' })}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground">2. Оберіть час</h3>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
                {TIMES.map((t) => {
                  const active = t === selectedTime;
                  return (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={
                        'rounded-lg border py-2.5 text-sm font-medium transition-colors cursor-pointer ' +
                        (active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border text-foreground hover:bg-accent')
                      }
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground">
                3. Причина візиту та контакти
              </h3>
              <div className="mt-3 space-y-3">
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={3}
                  placeholder="Коротко опишіть скарги або причину звернення"
                  className="w-full rounded-lg border border-border bg-card px-3 py-2.5 text-sm outline-none focus:border-primary"
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ваше ім'я"
                    className="h-11 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-primary"
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Номер телефону"
                    className="h-11 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>
          </div>

          <aside className="h-fit lg:sticky lg:top-20">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground">Підсумок запису</h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-text-muted">Лікар</dt>
                  <dd className="font-medium text-foreground">{DOCTOR.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-text-muted">Спеціальність</dt>
                  <dd className="font-medium text-foreground">{DOCTOR.specialty}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-text-muted">Дата</dt>
                  <dd className="font-medium text-foreground capitalize">
                    {days[selectedDay].toLocaleDateString('uk-UA', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-text-muted">Час</dt>
                  <dd className="font-medium text-foreground">{selectedTime || '—'}</dd>
                </div>
                <div className="flex justify-between border-t border-border pt-2.5">
                  <dt className="text-text-muted">Вартість</dt>
                  <dd className="font-bold text-primary">{DOCTOR.price} ₴</dd>
                </div>
              </dl>
              <Button
                className="mt-4 w-full gap-1.5 cursor-pointer"
                disabled={!selectedTime || !name || !phone}
                onClick={() => setConfirmed(true)}
              >
                <CalendarCheck className="h-4 w-4" /> Підтвердити запис
              </Button>
              <p className="mt-2 text-center text-xs text-text-muted">
                Натискаючи кнопку, ви погоджуєтесь з умовами
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default DoctorAppointmentPage;
