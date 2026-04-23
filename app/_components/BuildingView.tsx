import type { UnitDTO, Status } from '../_lib/api';
import { STATUS_LABEL, UNIT_BG } from '../_lib/constants';

const FLOORS = 10;
const UNIT_NAMES = ['A', 'B', 'C', 'D'] as const;

interface Props {
  unitsById: Record<string, UnitDTO>;
  selected: string | null;
  onSelect: (id: string) => void;
  salesPct: number;
}

export default function BuildingView({ unitsById, selected, onSelect, salesPct }: Props) {

  return (
    <div className="bg-[#111111] rounded-xl p-4 border border-[#222222]">
      <div className="text-xs text-slate-400 mb-3 font-medium">
        🏢 Clique em um apartamento para ver os detalhes
      </div>

      <div className="flex flex-col gap-[7px]">
        {Array.from({ length: FLOORS }, (_, i) => FLOORS - i).map(floor => (
          <div key={floor} className="flex gap-[7px] items-center">
            <div className="text-[10px] text-slate-500 w-6 text-right shrink-0 font-medium">
              {floor}º
            </div>
            {UNIT_NAMES.map(name => {
              const id = `${floor}${name}`;
              const unit = unitsById[id];
              if (!unit) {
                return <div key={id} className="flex-1 h-[42px] rounded-[7px] bg-[#222222] animate-pulse" />;
              }
              return (
                <UnitButton
                  key={id}
                  unit={unit}
                  floor={floor}
                  name={name}
                  isSelected={selected === id}
                  onClick={() => onSelect(id)}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex gap-[14px] mt-3 flex-wrap">
        {(['AVAILABLE', 'SOLD', 'RESERVED'] as Status[]).map(s => (
          <div key={s} className="flex items-center gap-[5px] text-xs text-slate-400">
            <div className={`w-[13px] h-[13px] rounded-[3px] shrink-0 ${UNIT_BG[s]}`} />
            {STATUS_LABEL[s]}
          </div>
        ))}
      </div>

      <div className="h-2 bg-[#1a1a1a] rounded mt-[7px] overflow-hidden">
        <div
          className="h-full bg-green-500 rounded transition-[width] duration-[400ms]"
          style={{ width: `${salesPct}%` }}
        />
      </div>
      <div className="flex justify-between text-[11px] text-slate-500 mt-[3px]">
        <span>Progresso de vendas</span>
        <span>{salesPct}%</span>
      </div>
    </div>
  );
}

interface UnitButtonProps {
  unit: UnitDTO;
  floor: number;
  name: string;
  isSelected: boolean;
  onClick: () => void;
}

function UnitButton({ unit, floor, name, isSelected, onClick }: UnitButtonProps) {
  return (
    <button
      onClick={onClick}
      style={
        isSelected
          ? { boxShadow: '0 0 0 3px #ffffff, 0 3px 10px rgba(0,0,0,0.6)' }
          : { boxShadow: '0 2px 5px rgba(0,0,0,0.5)' }
      }
      className={[
        'flex-1 h-[42px] rounded-[7px] flex flex-col items-center justify-center gap-[2px]',
        'border-0 cursor-pointer transition-transform duration-[120ms] relative isolate',
        UNIT_BG[unit.status],
        isSelected ? 'z-[2] scale-105' : 'z-0 hover:scale-105 hover:z-[1]',
      ].join(' ')}
    >
      <span className="text-[8px] text-white/90 font-normal leading-none">{floor}º andar</span>
      <span className="text-[13px] text-white font-extrabold leading-none">{name}</span>
    </button>
  );
}
