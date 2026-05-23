import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

export default function OddsChart({ data }: { data: Array<{ time: string; home: number; draw: number; away: number }> }) {
  return (
    <div className="h-72 w-full rounded-xl border border-navy-mid bg-navy-dark p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="#004060" />
          <XAxis dataKey="time" stroke="#C8B9A8" />
          <YAxis stroke="#C8B9A8" />
          <Tooltip contentStyle={{ background: '#002438', border: '1px solid #004060', color: '#F1E2D1' }} />
          <Line type="monotone" dataKey="home" stroke="#F1E2D1" dot={false} />
          <Line type="monotone" dataKey="draw" stroke="#C8B9A8" dot={false} />
          <Line type="monotone" dataKey="away" stroke="#36BA98" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
