import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'

// عدّل بيانات المناسبة هنا قبل نشر الدعوة.
const event = {
  title: 'ترند العالة',
  date: '2026-12-24',
  time: '17:00', // 24-hour time in Libya.
  venue: 'في المنزل، عين زارة – طريق المشتل',
  dressCode: 'الردي الليبي',
  mapsUrl: '',
  snapchatUrl: 'https://snapchat.com/t/KNST7GSt',
  verse: ['احنى حوشنا حوش اللمه،', 'وفيه الحبايب دائما ملتمّه،', 'والشاهي بلا احباب غير خسارة', 'نرمي براريده ونطفي ناره'],
  invitation: 'بكل محبة، ندعوكم تشاركونا لمتنا على العالة، ونعيشو مع بعض لحظات حلوة على طعم الشاهي ودفي اللمة.',
}

const asset = (name: string) => `${import.meta.env.BASE_URL}invitation/${name}.webp`
const dayStart = new Date(`${event.date}T00:00:00+02:00`)
const eventStart = new Date(`${event.date}T${event.time || '00:00'}:00+02:00`)
const shortDate = event.date.split('-').reverse().join(' / ')
const dateLabel = new Intl.DateTimeFormat('ar-LY-u-ca-gregory-nu-latn', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Tripoli',
}).format(dayStart)
const timeLabel = event.time ? new Intl.DateTimeFormat('ar-LY-u-nu-latn', {
  hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Africa/Tripoli',
}).format(eventStart) : 'الوقت يُحدّد قريبًا'

const paths = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18m-12 4h2m3 0h2"/></>,
  attire: <path d="m8 4-5 4 3 5 2-1v8h8v-8l2 1 3-5-5-4c-1 3-7 3-8 0Zm7 2-7 12m8-6-5 8"/>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  snap: <path d="M12 3c-3 0-4.5 2.1-4.5 5v2c-.9.4-2.6-.9-3 .3-.4 1 2.4 1.5 2.4 2.6 0 1-1.9 3.1-3.9 3.5 0 1 2.2 1 2.8 1.3.4.4.1 1.2.8 1.1 1.1-.1 2-.1 2.8.5.9.6 1.6 1.2 2.6 1.2s1.7-.6 2.6-1.2c.8-.6 1.7-.6 2.8-.5.7.1.4-.7.8-1.1.6-.3 2.8-.3 2.8-1.3-2-.4-3.9-2.5-3.9-3.5 0-1.1 2.8-1.6 2.4-2.6-.4-1.2-2.1.1-3-.3V8c0-2.9-1.5-5-4.5-5Z"/>,
  external: <path d="M8 16 17 7M8 7h9v9"/>,
  down: <path d="m5 9 7 7 7-7"/>,
}

function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Rosette({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} width="32" height="32" viewBox="0 0 40 40" fill="none">
    <path d="m20 2 4.4 7.4 8.3-2.1-2.1 8.3L38 20l-7.4 4.4 2.1 8.3-8.3-2.1L20 38l-4.4-7.4-8.3 2.1 2.1-8.3L2 20l7.4-4.4-2.1-8.3 8.3 2.1L20 2Z" stroke="currentColor" strokeWidth="1.15"/>
    <path d="m20 10 10 10-10 10-10-10 10-10Z" stroke="currentColor" strokeWidth="1.15"/>
    <path d="m20 15 5 5-5 5-5-5 5-5Z" fill="currentColor"/>
  </svg>
}

function Trim({ className = '' }: { className?: string }) {
  const id = useId()
  return <svg aria-hidden="true" viewBox="0 0 800 16" preserveAspectRatio="xMidYMid slice" className={`h-3.5 w-full ${className}`}>
    <defs><pattern id={id} width="42" height="16" patternUnits="userSpaceOnUse">
      <path d="M0 8 10.5 1 21 8 31.5 15 42 8M0 8l10.5 7L21 8l10.5-7L42 8" fill="none" stroke="#c9985a" strokeWidth=".85"/>
      <path d="m10.5 5 4 3-4 3-4-3Zm21 0 4 3-4 3-4-3Z" fill="#c9985a"/>
    </pattern></defs>
    <rect width="800" height="16" fill="#641e27"/><rect width="800" height="16" fill={`url(#${id})`}/>
  </svg>
}

function Artwork({ name, className, onError }: { name: string; className: string; onError?: () => void }) {
  return <img src={asset(name)} alt="" draggable={false} onError={(e) => {
    e.currentTarget.style.display = 'none'
    onError?.()
  }} className={className} />
}

function Envelope({ opened, revealed, onOpen }: { opened: boolean; revealed: boolean; onOpen: () => void }) {
  const trigger = useRef<HTMLButtonElement>(null)
  const greeting = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (revealed && document.activeElement === trigger.current) {
      greeting.current?.focus({ preventScroll: true })
    }
  }, [revealed])

  return <div
    className={`group relative isolate mx-auto aspect-[1.62] w-full text-wine transition-transform duration-700 [perspective:1050px] ${opened ? 'translate-y-[clamp(3.25rem,12svh,6rem)]' : ''}`}
  >
    <span aria-hidden="true" className="absolute inset-x-[6%] bottom-0 h-8 rounded-[50%] bg-wine/35 blur-xl" />
    <span aria-hidden="true" className="absolute inset-0 rounded-[3px] bg-[#57141d] shadow-[0_19px_36px_-18px_#39121b]" />
    <span aria-hidden="true" className={`absolute inset-x-0 top-0 z-10 block h-[69%] origin-top bg-[linear-gradient(145deg,#852936,#59131f)] transition-transform duration-700 [clip-path:polygon(0_0,100%_0,100%_4%,50%_100%,0_4%)] ${opened ? '[transform:rotateX(-172deg)]' : ''}`} />
    <Artwork name="envelope-flap" className={`absolute inset-x-0 top-0 z-10 h-[69%] w-full origin-top transition-transform duration-700 ${opened ? '[transform:rotateX(-172deg)]' : ''}`} />
    <div id="envelope-greeting" aria-hidden={!revealed} className={`absolute inset-x-[9%] bottom-[86%] z-20 origin-bottom rounded-t-md border border-[#b9844c] bg-[linear-gradient(130deg,#fff9e9_15%,#fbeacb_75%,#f2d6aa)] px-3 pt-4 pb-6 text-center shadow-[0_16px_26px_-12px_#3f131eaa,inset_0_0_0_4px_#fff5e1,inset_0_0_0_5px_#d8ad7c] transition-[transform,opacity] duration-700 ease-out ${opened ? 'opacity-100 motion-safe:delay-250 [transform:translateY(0)_rotateX(6deg)]' : 'pointer-events-none opacity-0 [transform:translateY(86%)_rotateX(-22deg)_scale(.92)]'}`}>
      <Rosette className="mx-auto mb-1 size-5 text-copper sm:size-7" />
      <h2 ref={greeting} tabIndex={revealed ? -1 : undefined} className="font-display text-[clamp(1.15rem,5.6vw,1.9rem)] leading-tight font-bold focus-visible:outline-2 focus-visible:outline-offset-2">يا هلا بيك في لمّة العالة اجواء شوية بنكهة ليبية </h2>
      <p className="mt-2 text-base leading-snug">الشاهي على النار، واللّمة ما تحلاش إلا بيك.</p>
      <p className="mt-1 text-[clamp(1.05rem,4vw,1.25rem)] leading-tight font-bold">تنوّرينا فيها بحضورك</p>
    </div>
    <span aria-hidden="true" className="absolute inset-0 z-30 rounded-b-[3px] bg-[linear-gradient(150deg,#74202e,#4f111a)] [clip-path:polygon(0_0,32%_40%,68%_40%,100%_0,100%_100%,0_100%)]" />
    <Artwork name="envelope-pocket" className="absolute inset-0 z-30 h-full w-full" />
    <span aria-hidden="true" className={`absolute inset-0 z-40 rounded-[3px] bg-[#611b25] transition-[opacity,translate] duration-300 ${opened ? 'pointer-events-none opacity-0' : 'motion-safe:group-hover:-translate-y-1'}`}>
      <span className="absolute inset-0 bg-[linear-gradient(160deg,#922f40,#501018)] [clip-path:polygon(0_0,100%_0,50%_82%)]" />
      <Artwork name="envelope-closed" className="absolute inset-0 h-full w-full" />
      <span className="absolute top-[65%] left-1/2 grid size-[clamp(26px,9vw,43px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#fbce83] bg-[radial-gradient(circle_at_30%_25%,#f3ce8c,#b17a37_75%)] text-[#57202b] shadow-[0_3px_8px_#24080c,0_0_0_3px_#a8733a]">
        <Rosette className="size-[64%]" />
      </span>
    </span>
    <button ref={trigger} type="button" aria-label="اضغط على الظرف لرؤية الدعوة" aria-controls="envelope-greeting" aria-expanded={revealed} aria-disabled={opened} tabIndex={revealed ? -1 : undefined} onClick={onOpen} className={`absolute inset-0 z-50 rounded-sm ${opened ? 'pointer-events-none' : 'cursor-pointer'}`}>
      <span aria-hidden="true" className={`absolute top-full left-1/2 mt-3 grid min-h-11 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 place-items-center rounded-full border border-[#bc8f63] bg-[#fff4df] px-4 text-base font-bold shadow-[0_4px_12px_#6c341322] transition-opacity duration-300 ${opened ? 'opacity-0' : ''}`}>
        اضغط على الظرف لرؤية الدعوة
      </span>
    </button>
    {revealed && <a href="#invitation" className="absolute top-full left-1/2 z-50 mt-3 inline-flex min-h-11 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-[#b08356] bg-[#fff5e3] px-4 py-1.5 text-center text-base font-bold shadow-[0_3px_0_#cda57a,0_10px_20px_-10px_#6c341366] transition-transform motion-safe:hover:-translate-y-0.5">
      مرّري لرؤية باقي تفاصيل الدعوة <Icon name="down" size={16} />
    </a>}
  </div>
}

function Heading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return <div className="text-center">
    <div className="mb-2 flex items-center justify-center gap-3 text-sm font-semibold text-copper"><span className="h-px w-7 bg-current" />{eyebrow}<span className="h-px w-7 bg-current" /></div>
    <h2 className="font-display text-4xl leading-[1.2] font-bold text-wine sm:text-5xl">{children}</h2>
  </div>
}

function Countdown() {
  const remaining = () => Math.max(0, Math.ceil((eventStart.getTime() - Date.now()) / 1000))
  const [seconds, setSeconds] = useState(remaining)
  useEffect(() => {
    if (!remaining()) return
    const ticker = window.setInterval(() => {
      const value = remaining()
      setSeconds(value)
      if (value === 0) window.clearInterval(ticker)
    }, 1000)
    return () => window.clearInterval(ticker)
  }, [])
  const units = [
    { label: 'يوم', value: Math.floor(seconds / 86400) },
    { label: 'ساعة', value: Math.floor(seconds / 3600) % 24 },
    { label: 'دقيقة', value: Math.floor(seconds / 60) % 60 },
    { label: 'ثانية', value: seconds % 60 },
  ]

  return <section id="countdown" aria-labelledby="countdown-title" className="scroll-mt-5 px-4 pb-18 sm:px-8 sm:pb-24">
    <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#922e3e] bg-[radial-gradient(ellipse_at_top,#792937,#47141e_75%)] px-3 py-10 text-center text-[#fff0d7] shadow-[0_20px_45px_-28px_#48131e] sm:px-8 sm:py-13">
      <Rosette className="pointer-events-none absolute -top-16 -right-16 -z-10 size-50 text-[#b87c54]/25 sm:size-64" />
      <Rosette className="pointer-events-none absolute -bottom-16 -left-16 -z-10 size-50 text-[#b87c54]/25 sm:size-64" />
      <p className="mb-2 text-sm font-semibold text-[#f0c98f]">نعدّوا الأيام للّمة</p>
      <h2 id="countdown-title" className="font-display text-3xl font-bold sm:text-5xl">قدّاش باقي على المناسبة؟</h2>
      <div role="timer" aria-label="الوقت المتبقي للمناسبة" className="mx-auto mt-7 grid max-w-lg grid-cols-4 gap-2 sm:gap-4">
        {units.map(({ label, value }) => <div key={label} className="rounded-lg border border-[#dcaa7660] bg-[#561b26] px-1 py-3 shadow-[inset_0_1px_0_#ebb88450,0_5px_0_#351019] sm:py-4">
          <div className="font-display text-[clamp(1.55rem,6vw,3rem)] leading-none font-semibold tabular-nums" dir="ltr">{String(value).padStart(2, '0')}</div>
          <div className="mt-2 text-sm text-[#f0c98f]">{label}</div>
        </div>)}
      </div>
      <p className="mt-7 text-sm text-[#f9dfbc]">{seconds > 0 ? (event.time ? 'العدّاد بتوقيت ليبيا' : 'العدّاد لبداية يوم المناسبة بتوقيت ليبيا') : 'وصل موعد المناسبة'}</p>
    </div>
  </section>
}

export default function App() {
  const [opened, setOpened] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [cardFailed, setCardFailed] = useState(false)
  const scrollTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(scrollTimer.current), [])

  function openEnvelope() {
    if (opened) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setOpened(true)
    if (reducedMotion) setRevealed(true)
    else scrollTimer.current = window.setTimeout(() => setRevealed(true), 975)
  }

  const details: { icon: keyof typeof paths; title: string; text: string; href?: string; action?: string }[] = [
    { icon: 'calendar', title: 'التاريخ والوقت', text: dateLabel },
    { icon: 'pin', title: 'مكان اللمة', text: event.venue || (event.mapsUrl ? 'شوفوا مكان اللمة على الخريطة' : 'الموقع يُعلن قريبًا'), href: event.mapsUrl, action: 'افتح الخريطة' },
    { icon: 'attire', title: 'الزي', text: event.dressCode },
    { icon: 'snap', title: 'فلتر سناب', text: event.snapchatUrl ? 'خلّوا للحظة ذكرى' : 'رابط الفلتر قريبًا', href: event.snapchatUrl, action: 'افتح الفلتر' },
  ]

  return (
    <>
      <main>
        <section aria-labelledby="hero-title" className="relative isolate grid min-h-[max(100svh,28rem)] place-items-center overflow-hidden bg-[#f7eddb] px-5 text-center">
          <div aria-hidden="true" className="absolute inset-0 -z-30 opacity-65 mix-blend-multiply" style={{ backgroundImage: `url(${asset('linen')})` }} />
          <Artwork name="cover" className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-fill md:hidden" />
          <Artwork name="woven-baskets" className="pointer-events-none absolute top-0 left-0 -z-20 hidden w-[34%] max-w-[485px] mix-blend-multiply md:block" />
          <Artwork name="tea-illustration" className="pointer-events-none absolute right-0 bottom-0 -z-20 hidden w-[37%] max-w-[510px] mix-blend-multiply md:block" />
          <div className={`absolute top-[12%] right-[7%] left-[47%] transition-opacity duration-300 md:inset-x-0 md:top-[8%] ${opened ? 'opacity-0' : ''}`}>
            <h1 id="hero-title" className="font-display text-[clamp(1.65rem,6.2vw,5rem)] leading-tight font-bold text-wine">{event.title}</h1>
            <time dateTime={event.date} dir="ltr" className="text-base font-bold text-copper">{shortDate}</time>
          </div>
          <div className="w-full max-w-[min(450px,65svh)]">
            <Envelope opened={opened} revealed={revealed} onOpen={openEnvelope} />
          </div>
        </section>

        {revealed && <>
        <section id="invitation" tabIndex={-1} aria-labelledby="card-title" className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-[#eddfc8] px-3 py-14 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-copper" style={{ backgroundImage: `url(${asset('linen')})` }}>
          <Artwork name="majlis" className="absolute inset-0 -z-10 h-full w-full object-fill md:hidden" />
          <Artwork name="majlis" className="absolute inset-x-0 top-0 -z-10 hidden h-[31%] w-full object-cover object-top md:block" />
          <Artwork name="majlis" className="absolute inset-x-0 bottom-0 -z-10 hidden h-[38%] w-full object-cover object-bottom md:block" />
          <article className={`relative isolate grid aspect-[675/1042] w-[min(100%,416px)] place-items-center text-center text-[#fff2db] drop-shadow-[0_12px_12px_#3d161c50] ${cardFailed ? 'rounded-[30%] bg-[#640e14]/90' : ''}`}>
            <Artwork name="carved-card" className="absolute inset-0 -z-10 h-full w-full opacity-[.83]" onError={() => setCardFailed(true)} />
            <div className="w-[74%] py-16">
              <Rosette className="mx-auto mb-1 size-5 text-[#ffd5a3] sm:mb-3 sm:size-8" />
              <h2 id="card-title" className="font-display text-[clamp(1.9rem,7vw,3.25rem)] leading-tight font-bold">{event.title}</h2>
              <p className="mt-2 font-display text-[clamp(1rem,4.6vw,1.4rem)] leading-[1.35] font-semibold text-[#fff0d7] sm:mt-4">
                {event.verse.map((line) => <span key={line} className="block">{line}</span>)}
              </p>
              <span aria-hidden="true" className="mx-auto my-3 block h-px w-10 bg-[#ffd5a3] sm:my-5" />
              <p className="text-sm leading-[1.75] sm:text-base">{event.invitation}</p>
            </div>
          </article>
        </section>

        <section id="details" aria-label="تفاصيل اللمة" className="scroll-mt-5 px-4 py-12 sm:px-8 sm:py-16">
          <Heading eyebrow="خلّوا الموعد في البال">تفاصيل اللمة</Heading>
          <div className="mx-auto mt-7 grid max-w-5xl gap-4 sm:mt-9 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {details.map(({ icon, title, text, href, action }) => <article key={title} className="flex min-h-44 flex-col items-center justify-center rounded-xl border border-[#d9ba92] bg-[linear-gradient(145deg,#fffaf0,#f8e8cf)] px-3 py-5 text-center shadow-[inset_0_1px_0_#ffffff,0_5px_0_#e6cfac,0_14px_24px_-15px_#60232b95] transition-transform motion-safe:hover:[transform:perspective(700px)_translateY(-4px)_rotateX(3deg)] sm:min-h-51">
              <div className="mb-3 grid size-11 place-items-center rounded-full border border-[#d6aa72] bg-[radial-gradient(circle_at_30%_20%,#fff2d7,#f0c991)] text-wine shadow-[inset_0_1px_0_#fff9e4,0_3px_0_#cca06b]"><Icon name={icon} /></div>
              <h3 className="font-display text-2xl font-bold text-wine">{title}</h3>
              <p className="mt-1 text-sm font-medium text-[#654735]">{text}</p>
              {href ? <a href={href} target="_blank" rel="noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-wine underline underline-offset-4">{action}<Icon name="external" size={14} /></a> : icon === 'calendar' ? <p className="mt-1 text-sm text-copper">{timeLabel}</p> : null}
            </article>)}
          </div>
        </section>

        <Countdown />
        </>}
      </main>

      {revealed && <footer className="relative bg-[#f0e2cb] px-4 pt-8 pb-7 text-center text-wine">
        <Trim className="absolute inset-x-0 top-0" />
        <Rosette className="mx-auto mb-1 size-6 text-copper" />
        <p className="font-display text-xl font-bold">{event.title}</p>
        <time dateTime={event.date} dir="ltr" className="mt-1 inline-block text-sm text-copper">{shortDate}</time>
      </footer>}
    </>
  )
}
