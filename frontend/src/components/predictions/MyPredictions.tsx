import PredictionRow from './PredictionRow';

export default function MyPredictionsComponent({ rows }: { rows: any[] }) {
  return <div className="space-y-3">{rows.map((row) => <PredictionRow key={row.id} row={row} />)}</div>;
}
