import { lastDays, useTracker } from './tracker';

export function WeekBars({ days = 7 }: { days?: number }) {
  useTracker();
  const data = lastDays(days);
  const max = Math.max(20, ...data.map(item => item.min));
  return (
    <div className="ur2-chart">
      {data.map(item => (
        <div key={item.day} title={item.day + ' · ' + item.min + ' د'}>
          <span className="ur2-chart-v">{item.min || ''}</span>
          <i style={{ height: Math.round((70 * item.min) / max) + 4 + 'px' }} />
          <small>{item.label}</small>
        </div>
      ))}
    </div>
  );
}

export default WeekBars;
