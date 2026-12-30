import BouncyText from '@/components/ui/BouncyText';
import './timeline.css';

const stages = [
  { name: 'Discovery', weeks: 'Week 1', from: 1, span: 1, color: '#FFD8C2', tasks: ['Market and competitor analysis', 'Project scope and tech stack', 'Timeline and resource planning', 'Wireframes and user flows'] },
  { name: 'UX/UI design', weeks: 'Weeks 2–3', from: 2, span: 2, color: '#D9D2FF', tasks: ['Visual exploration and branding', 'UI design'] },
  { name: 'Development', weeks: 'Weeks 4–6', from: 4, span: 3, color: '#C3F53C', tasks: ['Front-end development', 'Back-end development and third-party services'] },
  { name: 'Testing', weeks: 'Week 7', from: 7, span: 1, color: '#F8E27C', tasks: ['Test and validate with users'] },
  { name: 'Launch', weeks: 'Week 8', from: 8, span: 1, color: '#A9F2C6', tasks: ['Production deployment', 'Performance monitoring', 'Go-live support'] },
];

/** The eight project weeks as bars, each stage starting where the last one ends. */
export default function ProjectTimeline() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:col-span-7 lg:text-6xl"><BouncyText>From first call to launch in eight weeks</BouncyText></h2>
        <p className="text-lg leading-relaxed text-zinc-700 lg:col-span-5">
          At TwoFloww, we value your time and understand how urgent your launch is. This is the plan we use to deliver a complete project in two months.
        </p>
      </div>
      <ol className="timeline">
        {stages.map((s) => (
          <li key={s.name} style={{ '--from': s.from, '--span': s.span }}>
            <div className="timeline-bar" style={{ backgroundColor: s.color }}>
              <h3 className="font-display text-2xl font-bold tracking-tight lg:text-xl xl:text-[1.4rem]">{s.name}</h3>
              <p className="font-medium">{s.weeks}</p>
            </div>
            <ul>{s.tasks.map((t) => <li key={t}>{t}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
