import type { RecentSaleDTO } from '../_lib/api';

interface Props {
  sales: RecentSaleDTO[];
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function RecentSales({ sales }: Props) {
  return (
    <div className="bg-[#111111] border border-[#222222] rounded-xl p-[13px]">
      <div className="text-[13px] font-semibold mb-[9px] text-slate-100">Últimas vendas</div>

      {sales.length === 0 ? (
        <div className="text-xs text-slate-500 text-center py-[14px]">Nenhuma venda ainda</div>
      ) : (
        sales.map(sale => (
          <div
            key={`${sale.unitId}-${sale.soldAt}`}
            className="flex justify-between items-center text-xs px-[7px] py-[5px] bg-[#1a1a1a] rounded-md mb-[3px]"
          >
            <div>
              <div className="font-semibold text-slate-100">{sale.buyer}</div>
              <div className="text-[10px] text-slate-500">
                Unid. {sale.unitId} · {formatDate(sale.soldAt)}
              </div>
            </div>
            <div className="text-[11px] font-bold text-green-500">
              R${(sale.price / 1000).toFixed(0)}k
            </div>
          </div>
        ))
      )}
    </div>
  );
}
