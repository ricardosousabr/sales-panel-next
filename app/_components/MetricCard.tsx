interface Props {
  label: string;
  value: number | string;
  color: string;
}

export default function MetricCard({ label, value, color }: Props) {
  return (
    <div className="bg-[#111111] rounded-lg p-[10px_13px] border border-[#222222]">
      <div className="text-[11px] text-slate-400 mb-[3px]">{label}</div>
      <div className={`text-[21px] font-bold ${color}`}>{value}</div>
    </div>
  );
}
