'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../_lib/api';
import type { UnitDTO, MetricsDTO, RecentSaleDTO } from '../_lib/api';
import Header from './Header';
import ErrorBanner from './ErrorBanner';
import MetricCard from './MetricCard';
import BuildingView from './BuildingView';
import UnitDetails from './UnitDetails';
import RecentSales from './RecentSales';

interface Props {
  units: UnitDTO[];
  metrics: MetricsDTO;
  recentSales: RecentSaleDTO[];
  initialError?: string;
}

export default function SalesPanel({ units, metrics, recentSales, initialError }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(initialError ?? null);
  const [buyerName, setBuyerName] = useState('');

  const unitsById = Object.fromEntries(units.map(u => [u.id, u]));
  const selectedUnit = selected ? unitsById[selected] : null;
  const salesPct = Math.round((metrics.sold / (units.length || 40)) * 100);

  function runAction(fn: () => Promise<UnitDTO>) {
    setError(null);
    startTransition(async () => {
      try {
        await fn();
        router.refresh();
      } catch {
        setError('Erro ao processar ação.');
      }
    });
  }

  function handleSelect(id: string) {
    setSelected(id);
    setBuyerName('');
  }

  function handleSell() {
    if (!selected || !buyerName.trim()) return;
    const id = selected;
    const name = buyerName.trim();
    setBuyerName('');
    runAction(() => api.units.sell(id, name));
  }

  return (
    <div className="min-h-screen bg-black text-slate-100 p-4 font-sans">
      <Header />

      {error && (
        <ErrorBanner
          message={error}
          onRetry={() => { setError(null); router.refresh(); }}
        />
      )}

      <div className="grid grid-cols-4 gap-2 mb-5">
        <MetricCard label="Vendidas" value={metrics.sold} color="text-red-500" />
        <MetricCard label="Disponíveis" value={metrics.available} color="text-green-500" />
        <MetricCard label="Reservadas" value={metrics.reserved} color="text-amber-500" />
        <MetricCard
          label="Receita"
          value={`R$${(metrics.revenue / 1000000).toFixed(1)}M`}
          color="text-green-500"
        />
      </div>

      <div className="grid grid-cols-[1fr_250px] gap-4 items-start">
        <BuildingView
          unitsById={unitsById}
          selected={selected}
          onSelect={handleSelect}
          salesPct={salesPct}
        />

        <div className="flex flex-col gap-[10px]">
          <UnitDetails
            unit={selectedUnit}
            busy={isPending}
            buyerName={buyerName}
            onBuyerNameChange={setBuyerName}
            onSell={handleSell}
            onRelease={() => { if (selected) runAction(() => api.units.release(selected)); }}
            onCancel={() => { if (selected) runAction(() => api.units.cancel(selected)); }}
          />
          <RecentSales sales={recentSales} />
        </div>
      </div>
    </div>
  );
}
