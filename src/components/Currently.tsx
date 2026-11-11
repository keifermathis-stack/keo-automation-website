import { useEffect, useState } from 'react';
import { currentlyItems, buildingSleepDetail } from '@/data/content';

type TaskId = 'building' | 'job' | 'training';

function getActiveTask(): TaskId {
  // US Central time (CST/CDT both UTC-5 or UTC-6; Intl handles DST automatically)
  const now = new Date();
  const centralHour = parseInt(
    now.toLocaleString('en-US', { timeZone: 'America/Chicago', hour: '2-digit', hour12: false }),
    10,
  );
  const centralMinute = parseInt(
    now.toLocaleString('en-US', { timeZone: 'America/Chicago', minute: '2-digit', hour12: false }),
    10,
  );
  const minutesSinceMidnight = centralHour * 60 + centralMinute;

  if (minutesSinceMidnight >= 0 && minutesSinceMidnight < 8 * 60) return 'building'; // 12AM–8AM
  if (minutesSinceMidnight >= 8 * 60 && minutesSinceMidnight < 15 * 60) return 'job'; // 8AM–3PM
  if (minutesSinceMidnight >= 15 * 60 && minutesSinceMidnight < 17 * 60) return 'training'; // 3PM–5PM
  return 'building'; // 5PM–12AM
}

function isSleepHours(): boolean {
  const now = new Date();
  const centralHour = parseInt(
    now.toLocaleString('en-US', { timeZone: 'America/Chicago', hour: '2-digit', hour12: false }),
    10,
  );
  return centralHour >= 0 && centralHour < 8;
}

const taskIdMap: Record<string, TaskId> = {
  c1: 'building',
  c2: 'job',
  c3: 'training',
};

export default function Currently() {
  const [activeTask, setActiveTask] = useState<TaskId>('building');
  const [sleeping, setSleeping] = useState(false);

  useEffect(() => {
    const update = () => {
      setActiveTask(getActiveTask());
      setSleeping(isSleepHours());
    };
    update();
    const interval = setInterval(update, 60000); // re-check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-keo-black grain py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="reveal flex items-center gap-3 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-keo-amber opacity-60 animate-ping-slow" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-keo-amber" />
              </span>
              <span className="text-[11px] tracking-widest3 uppercase text-keo-amber">
                Live
              </span>
            </div>
            <h2 className="reveal reveal-delay-1 font-display text-4xl md:text-5xl text-keo-white leading-tight max-w-xs">
              A live read<span className="text-keo-amber">.</span>
            </h2>
            <p className="reveal reveal-delay-2 text-sm text-keo-dim mt-6 font-light max-w-xs">
              What's happening right now, updated automatically as the day moves.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ul>
              {currentlyItems.map((item, i) => {
                const taskId = taskIdMap[item.id];
                const isActive = taskId === activeTask;
                const detail =
                  taskId === 'building' && sleeping ? buildingSleepDetail : item.detail;

                return (
                  <li
                    key={item.id}
                    className={`reveal reveal-delay-${Math.min(i + 1, 4)} currently-item flex items-baseline justify-between py-5 md:py-6 transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-40'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 md:gap-8">
                      <span className="text-[11px] tracking-widest2 uppercase text-keo-dim w-6">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-2 w-2 rounded-full transition-colors duration-500 ${
                            isActive
                              ? 'bg-keo-amber animate-pulse-slow'
                              : 'bg-keo-muted'
                          }`}
                        />
                        <span className="font-display text-2xl md:text-3xl text-keo-white">
                          {item.label}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 justify-end max-w-[55%]">
                      <span className="text-xs md:text-sm text-keo-mid font-light text-right">
                        {detail}
                      </span>
                      <span
                        className={`text-[10px] tracking-widest2 uppercase whitespace-nowrap transition-colors duration-500 ${
                          isActive ? 'text-keo-amber' : 'text-keo-dim'
                        }`}
                      >
                        {isActive ? 'Active' : 'Standby'}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
