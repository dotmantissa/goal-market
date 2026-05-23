import { ResponsiveContainer, BarChart, XAxis, YAxis, Bar, Cell } from 'recharts';

export default function AgentAccuracyChart({
  data
}: {
  data: Array<{ label: string; correct: boolean }>;
}) {
  return (
    <div className="h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="label" stroke="#C8B9A8" />
          <YAxis hide />
          <Bar dataKey={() => 1}>
            {data.map((item, idx) => <Cell key={idx} fill={item.correct ? '#36BA98' : '#E63946'} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
