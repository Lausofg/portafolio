const events = [
  { title: 'Research first', description: 'I start every project with empathy, interviews, and user insights.' },
  { title: 'Define the problem', description: 'I translate findings into clear goals, patterns, and design direction.' },
  { title: 'Design intentionally', description: 'I create interfaces that balance usability, brand, and craftsmanship.' },
  { title: 'Deliver with care', description: 'I build polished experiences with front-end attention to detail.' },
];

export function AboutTimeline() {
  return (
    <div className="flow-root rounded-[2rem] border border-borderSoft bg-white p-8 shadow-soft">
      <div className="space-y-8">
        {events.map((event, index) => (
          <div key={event.title} className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">{index + 1}</div>
              {index !== events.length - 1 && <div className="mt-2 h-full w-px bg-borderSoft" />}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-text">{event.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
