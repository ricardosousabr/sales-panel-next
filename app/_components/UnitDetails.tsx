'use client';

import { useState, useEffect, type ReactNode } from 'react';
import type { UnitDTO } from '../_lib/api';
import { STATUS_LABEL, BADGE_CLS } from '../_lib/constants';

interface Props {
  unit: UnitDTO | null;
  busy: boolean;
  buyerName: string;
  onBuyerNameChange: (value: string) => void;
  onSell: () => void;
  onRelease: () => void;
  onCancel: () => void;
}

export default function UnitDetails({
  unit,
  busy,
  buyerName,
  onBuyerNameChange,
  onSell,
  onRelease,
  onCancel,
}: Props) {
  const [confirmPending, setConfirmPending] = useState<'release' | 'cancel' | null>(null);

  useEffect(() => { setConfirmPending(null); }, [unit?.id]);

  return (
    <div className="bg-[#111111] border border-[#222222] rounded-xl p-[13px]">
      <div className="text-[13px] font-semibold mb-[9px] text-slate-100">Detalhes da unidade</div>

      {unit ? (
        <>
          <DetailRow label="Unidade" value={unit.id} />
          <DetailRow label="Andar" value={`${unit.floor}º andar`} />
          <DetailRow label="Área" value={`${unit.area} m²`} />
          <DetailRow label="Preço" value={`R$ ${unit.price.toLocaleString('pt-BR')}`} />
          <DetailRow
            label="Status"
            value={
              <span className={`inline-block px-[9px] py-[2px] rounded-full text-[11px] font-semibold ${BADGE_CLS[unit.status]}`}>
                {STATUS_LABEL[unit.status]}
              </span>
            }
          />
          {unit.buyer && <DetailRow label="Comprador" value={unit.buyer} />}

          <div className="mt-3 flex flex-col gap-2">
            {(unit.status === 'AVAILABLE' || unit.status === 'RESERVED') && (
              <>
                <input
                  type="text"
                  placeholder="Nome do comprador"
                  value={buyerName}
                  onChange={e => onBuyerNameChange(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && onSell()}
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg text-[13px] text-slate-100 placeholder:text-slate-600 outline-none focus:border-slate-500"
                />
                <button
                  onClick={onSell}
                  disabled={busy || !buyerName.trim()}
                  className={`w-full py-[9px] border-0 rounded-lg text-[13px] font-semibold cursor-pointer text-white transition-opacity disabled:opacity-40 disabled:cursor-not-allowed ${
                    unit.status === 'RESERVED' ? 'bg-green-500' : 'bg-red-500'
                  }`}
                >
                  {busy ? 'Aguarde...' : unit.status === 'RESERVED' ? 'Confirmar venda' : 'Registrar venda'}
                </button>
              </>
            )}

            {unit.status === 'RESERVED' && (
              confirmPending === 'release' ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => { setConfirmPending(null); onRelease(); }}
                    disabled={busy}
                    className="flex-1 py-2 bg-red-900 text-red-200 border border-red-700 rounded-lg text-[13px] font-semibold cursor-pointer disabled:opacity-40"
                  >
                    Sim, liberar
                  </button>
                  <button
                    onClick={() => setConfirmPending(null)}
                    className="flex-1 py-2 bg-transparent text-slate-400 border border-[#333] rounded-lg text-[13px] cursor-pointer"
                  >
                    Não
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmPending('release')}
                  disabled={busy}
                  className="w-full py-2 bg-transparent text-red-300 border border-red-500 rounded-lg text-[13px] cursor-pointer font-medium hover:bg-red-950 transition-colors disabled:opacity-40"
                >
                  Liberar unidade
                </button>
              )
            )}

            {unit.status === 'SOLD' && (
              confirmPending === 'cancel' ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => { setConfirmPending(null); onCancel(); }}
                    disabled={busy}
                    className="flex-1 py-[9px] bg-slate-700 rounded-lg text-[13px] font-semibold cursor-pointer text-white disabled:opacity-40"
                  >
                    Sim, cancelar
                  </button>
                  <button
                    onClick={() => setConfirmPending(null)}
                    className="flex-1 py-[9px] bg-transparent text-slate-400 border border-[#333] rounded-lg text-[13px] cursor-pointer"
                  >
                    Não
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmPending('cancel')}
                  disabled={busy}
                  className="w-full py-[9px] border-0 bg-slate-600 rounded-lg text-[13px] font-semibold cursor-pointer text-white disabled:opacity-40"
                >
                  {busy ? 'Aguarde...' : 'Cancelar venda'}
                </button>
              )
            )}
          </div>
        </>
      ) : (
        <div className="text-xs text-slate-500 text-center py-[14px]">Selecione um apartamento</div>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex justify-between text-xs py-[5px] border-b border-[#222222] last:border-b-0">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-100">{value}</span>
    </div>
  );
}
