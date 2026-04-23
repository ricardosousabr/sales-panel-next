import type { Metadata } from 'next';
import type React from 'react';
import SalesPanel from './_components/SalesPanel';
import { api } from './_lib/api';

export const metadata: Metadata = {
  title: 'ConstruPrime — Edifício Aurora',
  description: 'Painel de vendas — Edifício Aurora',
};

export default async function Home() {
  let props: React.ComponentProps<typeof SalesPanel>;
  try {
    const [units, metrics, recentSales] = await Promise.all([
      api.units.list(),
      api.dashboard.metrics(),
      api.dashboard.recentSales(),
    ]);
    props = { units, metrics, recentSales };
  } catch {
    props = {
      units: [],
      metrics: { sold: 0, available: 0, reserved: 0, revenue: 0 },
      recentSales: [],
      initialError: 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.',
    };
  }
  return <SalesPanel {...props} />;
}
