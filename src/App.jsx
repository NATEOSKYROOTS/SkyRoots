import React, { useState, useEffect, useRef } from "react";
import { Rocket, Hammer, TreeDeciduous, Users, ChevronRight, MapPin, Radio, Lock, ShieldAlert, CreditCard, CheckCircle2 } from "lucide-react";
import { SpeedInsights } from "@vercel/speed-insights/react";

// --- Fill these in after you complete PayPal setup ---
// 1) Client ID: from developer.paypal.com > Apps & Credentials (Live app)
// 2) Plan ID: from PayPal Business > Manage Subscriptions > your "Skyroots Pro" plan
const PAYPAL_CLIENT_ID = "AX9T0XMCz8XOd5_v1o1KzlNgLdwryBDx86GKFVUps4MEYU1jc8zeJmDFIC-01UJN9cVg-KsbU99zk_hj";
const PAYPAL_PLAN_ID = "P-66322159PM8844041NJZCDVY";
// -------------------------------------------------------

const pillars = [
  {
    id: "fly",
    label: "Fly",
    icon: Rocket,
    accent: "#4FA3C7",
    blurb: "Guided piloting lessons, from first hover to precision flight.",
    lesson: "Lesson 1 — Your First Hover",
    free: true,
  },
  {
    id: "build",
    label: "Build",
    icon: Hammer,
    accent: "#C99A3E",
    blurb: "Hands-on builds: frames, motors, wiring, and troubleshooting.",
    lesson: "Build Guide — Your First Quadcopter Frame",
    free: false,
  },
  {
    id: "roots",
    label: "Roots",
    icon: TreeDeciduous,
    accent: "#7A9169",
    blurb: "Oral histories, cultural practices, and ancestral knowledge, recorded and passed on.",
    lesson: "Story — Elders of the Riverlands (audio)",
    free: false,
  },
  {
    id: "circle",
    label: "Circle",
    icon: Users,
    accent: "#C1553D",
    blurb: "Local meetups, mentors, and cross-cultural exchange projects.",
    lesson: "This week — Community Build Day, Sat 9am",
    free: false,
  },
];

const waypoints = [
  { x: 60, y: 90 },
  { x: 230, y: 40 },
  { x: 430, y: 120 },
  { x: 620, y: 55 },
];

function PayPalSubscribeButton({ onSubscribed }) {
  const containerRef = useRef(null);
  const [sdkFailed, setSdkFailed] = useState(false);
  const [sdkReady, setSdkReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const scriptId = "paypal-sdk-script";

    const renderButton = () => {
      if (cancelled || !containerRef.current || !window.paypal) return;
      containerRef.current.innerHTML = "";
      window.paypal
        .Buttons({
          style: { shape: "pill", color: "blue", layout: "vertical", label: "subscribe" },
          createSubscription: (data, actions) =>
            actions.subscription.create({ plan_id: PAYPAL_PLAN_ID }),
          onApprove: () => onSubscribed(),
        })
        .render(containerRef.current);
      setSdkReady(true);
    };

    if (window.paypal) {
      renderButton();
      return;
    }

    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&vault=true&intent=subscription`;
      script.onload = renderButton;
      script.onerror = () => !cancelled && setSdkFailed(true);
      document.body.appendChild(script);
    } else {
      script.addEventListener("load", renderButton);
    }

    const timeout = setTimeout(() => {
      if (!cancelled && !window.paypal) setSdkFailed(true);
    }, 4000);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [onSubscribed]);

  if (sdkFailed || PAYPAL_CLIENT_ID === "YOUR_PAYPAL_CLIENT_ID") {
    return (
      <a
        href="https://paypal.me/NateoSkyRoots/9AUD?country.x=AU&locale.x=en_AU"
        target="_blank"
        rel="noopener noreferrer"
        onClick={onSubscribed}
        className="w-full flex items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-sm uppercase tracking-wide"
        style={{ background: "#C99A3E", color: "#10192B" }}
      >
        <CreditCard size={16} /> Pay $9 with PayPal
      </a>
    );
  }

  return <div ref={containerRef} className={sdkReady ? "" : "opacity-50 text-xs font-mono"} />;
}

export default function SkyrootsApp() {
  const [active, setActive] = useState("fly");
  const [subscribed, setSubscribed] = useState(false);
  const [reportSent, setReportSent] = useState(false);
  const activePillar = pillars.find((p) => p.id === active);
  const isLocked = !activePillar.free && !subscribed;

  return (
    <div
      style={{ fontFamily: "'Space Grotesk', sans-serif", background: "#10192B" }}
      className="min-h-screen w-full text-[#EFE9DB]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Space+Grotesk:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Fraunces', serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
        .contour {
          background-image: repeating-radial-gradient(circle at 20% 10%, transparent 0, transparent 38px, rgba(239,233,219,0.035) 39px, rgba(239,233,219,0.035) 40px);
        }
      `}</style>

      {/* NAV */}
      <header className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-[#EFE9DB1A]">
        <div className="flex items-center gap-2">
          <Radio size={18} color="#C99A3E" />
          <span className="font-display text-xl tracking-wide">Skyroots</span>
        </div>
        <nav className="hidden sm:flex gap-8 font-mono text-xs uppercase tracking-widest text-[#EFE9DB99]">
          <a href="#pillars" className="hover:text-[#EFE9DB]">Program</a>
          <a href="#lesson" className="hover:text-[#EFE9DB]">Today</a>
          <a href="#pricing" className="hover:text-[#EFE9DB]">Pricing</a>
          <a href="#report" className="hover:text-[#EFE9DB]">Report</a>
          <a href="#join" className="hover:text-[#EFE9DB]">Join</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="contour relative px-6 sm:px-10 pt-14 pb-20 overflow-hidden">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#C99A3E] mb-4">
          Build the craft. Carry the story.
        </p>
        <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] max-w-3xl mb-6">
          Learn to fly, build, and remember where you come from.
        </h1>
        <p className="max-w-xl text-[#EFE9DBB3] text-base sm:text-lg mb-10">
          Skyroots pairs hands-on drone and engineering lessons with the
          culture, faith traditions, and ancestral stories of the people
          learning them — one flight path, four grounded skills.
        </p>

        {/* flight path connecting the four pillars */}
        <div className="relative w-full max-w-3xl h-[140px] mb-4 hidden sm:block">
          <svg viewBox="0 0 680 140" className="w-full h-full">
            <path
              d={`M ${waypoints[0].x} ${waypoints[0].y} Q 150 10 ${waypoints[1].x} ${waypoints[1].y} T ${waypoints[2].x} ${waypoints[2].y} T ${waypoints[3].x} ${waypoints[3].y}`}
              fill="none"
              stroke="#EFE9DB55"
              strokeWidth="1.5"
              strokeDasharray="2 6"
            />
            {waypoints.map((w, i) => (
              <circle key={i} cx={w.x} cy={w.y} r={4} fill={pillars[i].accent} />
            ))}
          </svg>
        </div>

        <div id="pillars" className="grid grid-cols-1 sm:grid-cols-4 gap-4 max-w-3xl">
          {pillars.map((p) => {
            const Icon = p.icon;
            const isActive = active === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className="text-left rounded-2xl p-4 border transition-colors"
                style={{
                  borderColor: isActive ? p.accent : "#EFE9DB22",
                  background: isActive ? `${p.accent}1A` : "transparent",
                }}
              >
                <Icon size={20} color={p.accent} />
                <div className="font-display text-lg mt-3">{p.label}</div>
                <div className="text-xs text-[#EFE9DB99] mt-1 leading-snug">
                  {p.blurb}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* TODAY'S LESSON */}
      <section id="lesson" className="px-6 sm:px-10 py-14 border-t border-[#EFE9DB1A]">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#EFE9DB99] mb-3">
          Continue where you left off
        </p>
        <div
          className="rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border"
          style={{ borderColor: `${activePillar.accent}55`, background: `${activePillar.accent}12` }}
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest mb-2 flex items-center gap-2" style={{ color: activePillar.accent }}>
              {activePillar.label}
              {activePillar.free && (
                <span className="rounded-full px-2 py-0.5 text-[10px]" style={{ background: activePillar.accent, color: "#10192B" }}>
                  Free lesson
                </span>
              )}
            </div>
            <div className="font-display text-2xl mb-2">{activePillar.lesson}</div>
            <div className="text-sm text-[#EFE9DBB3] flex items-center gap-1">
              {isLocked ? (
                <>
                  <Lock size={14} /> Unlocks with Skyroots Pro
                </>
              ) : (
                <>
                  <MapPin size={14} /> Available offline · 12 min
                </>
              )}
            </div>
          </div>
          {isLocked ? (
            <a
              href="#pricing"
              className="shrink-0 flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm uppercase tracking-wide border"
              style={{ borderColor: activePillar.accent, color: activePillar.accent }}
            >
              Unlock for $9/mo <Lock size={16} />
            </a>
          ) : (
            <button
              className="shrink-0 flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm uppercase tracking-wide"
              style={{ background: activePillar.accent, color: "#10192B" }}
            >
              Continue <ChevronRight size={16} />
            </button>
          )}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-6 sm:px-10 py-14 border-t border-[#EFE9DB1A]">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#EFE9DB99] mb-3">
          Simple pricing
        </p>
        <h2 className="font-display text-2xl sm:text-3xl mb-8">
          Try Fly, Lesson 1, free. Unlock everything for $9/month.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">
          {/* Free tier */}
          <div className="rounded-2xl p-6 border border-[#EFE9DB22]">
            <div className="font-mono text-xs uppercase tracking-widest text-[#EFE9DB99] mb-2">Free</div>
            <div className="font-display text-3xl mb-4">$0</div>
            <ul className="space-y-2 text-sm text-[#EFE9DBB3] mb-6">
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Lesson 1 — Your First Hover</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Browse the Roots story archive</li>
              <li className="flex items-center gap-2 text-[#EFE9DB55]"><Lock size={14} /> Build guides &amp; full flight course</li>
              <li className="flex items-center gap-2 text-[#EFE9DB55]"><Lock size={14} /> Teach &amp; crisis-response tools</li>
            </ul>
          </div>

          {/* Pro tier */}
          <div className="rounded-2xl p-6 border-2 relative" style={{ borderColor: "#C99A3E" }}>
            <div className="absolute -top-3 right-6 rounded-full px-3 py-1 text-[10px] font-mono uppercase" style={{ background: "#C99A3E", color: "#10192B" }}>
              Most useful
            </div>
            <div className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: "#C99A3E" }}>
              Skyroots Pro
            </div>
            <div className="font-display text-3xl mb-4">
              $9<span className="text-base text-[#EFE9DB99]">/month</span>
            </div>
            <ul className="space-y-2 text-sm text-[#EFE9DBB3] mb-6">
              <li className="flex items-center gap-2"><CheckCircle2 size={14} color="#C99A3E" /> Everything in Free</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} color="#C99A3E" /> Full Fly &amp; Build course library</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} color="#C99A3E" /> Teacher tools — run your own sessions</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} color="#C99A3E" /> UAV incident &amp; crisis-awareness reporting</li>
            </ul>

            {subscribed ? (
              <div className="flex items-center gap-2 text-sm rounded-full px-4 py-2 border" style={{ borderColor: "#C99A3E", color: "#C99A3E" }}>
                <CheckCircle2 size={16} /> You're subscribed
              </div>
            ) : (
              <PayPalSubscribeButton onSubscribed={() => setSubscribed(true)} />
            )}
            <p className="text-[10px] text-[#EFE9DB66] mt-3 leading-snug">
              {PAYPAL_CLIENT_ID === "YOUR_PAYPAL_CLIENT_ID"
                ? "Showing the manual PayPal.me link until a real Client ID and Plan ID are added at the top of this file — swap those in after finishing PayPal setup."
                : "Real recurring PayPal subscription button. Note: unlocking here still just flips local demo state — a backend webhook is needed to verify payment and grant access for real."}
            </p>
          </div>
        </div>
      </section>

      {/* REPORT & RESPOND */}
      <section id="report" className="px-6 sm:px-10 py-14 border-t border-[#EFE9DB1A]">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#EFE9DB99] mb-3 flex items-center gap-2">
          <ShieldAlert size={14} /> UAV problem &amp; crisis awareness
        </p>
        <h2 className="font-display text-2xl sm:text-3xl mb-3">
          Spot an unsafe flight, an environmental hazard, or a community in crisis?
        </h2>
        <p className="text-[#EFE9DBB3] max-w-xl mb-6 text-sm">
          Pro members trained through Skyroots can log what they find here.
          Reports are organized so a local chapter can route them on to the
          right regulator, emergency service, or partner charity for your
          region — those partnerships are set up chapter by chapter, not
          automatically, so response times depend on what's connected in
          your area.
        </p>

        {!subscribed ? (
          <div className="flex items-center gap-2 text-sm rounded-2xl px-5 py-4 border border-[#EFE9DB22] text-[#EFE9DB99] max-w-xl">
            <Lock size={16} /> Reporting tools unlock with Skyroots Pro.
          </div>
        ) : reportSent ? (
          <div className="flex items-center gap-2 text-sm rounded-2xl px-5 py-4 border max-w-xl" style={{ borderColor: "#7A9169", color: "#7A9169" }}>
            <CheckCircle2 size={16} /> Logged. Your chapter coordinator will follow up.
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setReportSent(true); }}
            className="max-w-xl space-y-3"
          >
            <select className="w-full rounded-lg bg-transparent border border-[#EFE9DB33] px-4 py-3 text-sm">
              <option>Unsafe or reckless flight</option>
              <option>Environmental hazard</option>
              <option>Community / humanitarian concern</option>
              <option>Other</option>
            </select>
            <input
              type="text"
              placeholder="Location (suburb, region, or coordinates)"
              className="w-full rounded-lg bg-transparent border border-[#EFE9DB33] px-4 py-3 text-sm placeholder:text-[#EFE9DB66]"
            />
            <textarea
              placeholder="What did you observe?"
              rows={3}
              className="w-full rounded-lg bg-transparent border border-[#EFE9DB33] px-4 py-3 text-sm placeholder:text-[#EFE9DB66]"
            />
            <button
              type="submit"
              className="rounded-full px-6 py-3 font-mono text-sm uppercase tracking-wide"
              style={{ background: "#C1553D", color: "#10192B" }}
            >
              Log report
            </button>
          </form>
        )}
      </section>

      {/* JOIN */}
      <section id="join" className="px-6 sm:px-10 py-14 border-t border-[#EFE9DB1A]">
        <h2 className="font-display text-2xl sm:text-3xl mb-3">Bring Skyroots to your community</h2>
        <p className="text-[#EFE9DBB3] max-w-xl mb-6">
          Start a local circle, contribute a story from your own elders, or
          volunteer to teach a build session. Every pillar is open to
          contributors from any background.
        </p>
        <button className="rounded-full px-6 py-3 font-mono text-sm uppercase tracking-wide border border-[#EFE9DB55] hover:bg-[#EFE9DB1A]">
          Get involved
        </button>
      </section>

      <footer className="px-6 sm:px-10 py-8 border-t border-[#EFE9DB1A] font-mono text-xs text-[#EFE9DB66]">
        Skyroots — Fly · Build · Roots · Circle
      </footer>
      <SpeedInsights />
    </div>
  );
}
