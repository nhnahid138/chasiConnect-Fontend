'use client';
import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

type Mode = 'login' | 'register';

function Person({ farmer }: { farmer?: boolean }) {
  const id = farmer ? 'f' : 'i';
  const skin = `url(#${id}s)`, cloth = `url(#${id}c)`;
  const x = farmer ? 86 : 34;
  const sleeve = (sx: number) => `M${sx - 8} 84q8-8 16 0l-2 60h-11z`;
  const hand = (hx: number) => `M${hx - 5} 143h10l1 9q-1 7-3 7l-1-6-1 8h-2v-8l-2 7-2-1v-7l-2 3z`;
  return (
    <svg viewBox="0 0 120 220" aria-label={farmer ? 'Farmer' : 'Investor'} role="img">
      <defs>
        <radialGradient id={`${id}s`} cx=".42" cy=".38" r=".7">
          <stop offset="0" stopColor={farmer ? '#d9a074' : '#f0c29c'} />
          <stop offset="1" stopColor={farmer ? '#9c633f' : '#c2855f'} />
        </radialGradient>
        <linearGradient id={`${id}c`} x1="0" x2="1">
          <stop offset="0" stopColor={farmer ? '#3f9a63' : '#36476a'} />
          <stop offset="1" stopColor={farmer ? '#1d5c39' : '#182238'} />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="215" rx="36" ry="4" fill="#0003" />
      {farmer ? (
        <>
          <path d="M48 188l1 24M72 188l-1 24" stroke="#a96f49" strokeWidth="9" />
          <path d="M43 215q0-6 10-4v5zM77 215q0-6-10-4v5z" fill="#a96f49" />
          <path d="M42 132h36l5 60q-23 6-46 0z" fill="#2d6488" />
          <path d="M50 134l-4 59M60 134v61M70 134l4 59M40 158h41M39 178h43" stroke="#a9d3e8" strokeWidth="1.2" opacity=".7" />
          <path d="M60 140q-7 25-2 52" stroke="#17405c" strokeWidth="3" fill="none" />
        </>
      ) : (
        <>
          <path d="M43 130h34l-4 82h-10l-3-60-3 60H47z" fill="#1b2438" />
          <path d="M46 211h12v5H40q0-4 6-5zM74 211H62v5h18q0-4-6-5z" fill="#14100e" />
        </>
      )}
      <path d="M53 63h14v18q-7 7-14 0z" fill={skin} />
      <path d="M53 68q7 7 14 0v5q-7 5-14 0z" fill="#0002" />
      <path d="M33 86q5-10 20-11l7 7 7-7q15 1 20 11l-9 50H42z" fill={cloth} />
      {farmer ? (
        <>
          <path d="M44 78l10-2 3 30-5 34-11-3 5-31z" fill="#c63d31" />
          <path d="M45 88l11 1M46 100l11 1M43 114l11 2M42 128l11 2M49 79l1 59" stroke="#fbe9d8" strokeWidth="1.3" />
        </>
      ) : (
        <>
          <path d="M52 75l8 45 8-45-8 5z" fill="#fff" />
          <path d="M57 80h6l-1 5 3 27-5 7-5-7 3-27z" fill="#9e2a2a" />
          <path d="M52 75l-9 8 5 7-4 4 16 30zM68 75l9 8-5 7 4 4-16 30z" fill="#23304d" stroke="#4a5b80" strokeWidth=".7" />
        </>
      )}
      <path d={sleeve(farmer ? 34 : 86)} fill={cloth} />
      <path d={hand(farmer ? 33 : 87)} fill={skin} />
      <g className="arm" style={{ transformOrigin: `${x}px 86px` }}>
        <circle cx={x} cy="88" r="8.5" fill={cloth} />
        <path d={sleeve(x)} fill={cloth} />
        <path d={hand(x)} fill={skin} />
      </g>
      {/* face */}
      <path d="M40 46q-6-3-4 5t7 7zM80 46q6-3 4 5t-7 7z" fill={skin} />
      <path d="M41 40q1-19 19-19t19 19q0 18-7 26-6 7-12 7t-12-7q-7-8-7-26z" fill={skin} />
      {farmer && <path d="M43 55q3 17 17 18 14-1 17-18-4 9-9 8-8-4-16 0-5 1-9-8z" fill="#3a2b22" opacity=".8" />}
      <path d="M46 41q5-3 10-1M64 40q5-2 10 1" stroke="#23160f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <g className="eyes">
        <path d="M46 47q5-5 10 0-5 4-10 0zM64 47q5-5 10 0-5 4-10 0z" fill="#fff" />
        <circle cx="51" cy="47" r="2.3" fill="#3b2314" />
        <circle cx="69" cy="47" r="2.3" fill="#3b2314" />
        <path d="M51.8 46.2h.1M69.8 46.2h.1" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M46 47q5-5 10 0M64 47q5-5 10 0" stroke="#23160f" strokeWidth="1.1" fill="none" />
      </g>
      <path d="M60 48l-3 10q3 3 6 0" stroke="#8a5233" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <g className="smile">
        <path d="M52 63q8 3 16 0-3 7-8 7t-8-7z" fill="#8e3f35" />
        <path d="M54 64q6 2 12 0l-2 2h-8z" fill="#fff" />
      </g>
      {farmer ? (
        <>
          <path d="M50 62q5-6 10-2 5-4 10 2-5-2-10 0-5-2-10 0z" fill="#2a1c14" />
          <path d="M24 36Q48 22 60 6q12 16 36 30-36-10-72 0z" fill="#d9ab4e" stroke="#8d6a24" />
          <path d="M60 7L38 30M60 7l-8 22M60 7l8 22M60 7l22 23" stroke="#8d6a24" strokeWidth=".8" />
        </>
      ) : (
        <path d="M40 45q-5-29 22-29 22 1 18 28-2-11-7-16-12 7-28 3-4 5-5 14z" fill="#1d1410" />
      )}
    </svg>
  );
}

function Scene() {
  return (
    <svg className="scene" viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fc9ee" /><stop offset=".7" stopColor="#fde8bd" />
        </linearGradient>
        <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9c95a" /><stop offset="1" stopColor="#4f8a34" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset=".25" stopColor="#fff3b0" /><stop offset="1" stopColor="#ffd45a00" />
        </radialGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0h800v600H0z" />
      <circle cx="520" cy="300" r="120" fill="url(#glow)" />
      <g fill="#fff" opacity=".8">
        <path d="M130 130q8-30 40-22 20-28 48-4 34-2 34 26zM560 90q6-20 28-15 16-20 34-3 24 0 24 18z" />
      </g>
      <path fill="#9cbf8a" d="M0 390q130-70 270-15 150-75 300-5 120-55 230 0v230H0z" />
      <path fill="#5e9450" d="M0 420q20-45 55-22 25-45 60-8 45-25 60 20 80-5 140 15t150 0q30-42 65-14 30-45 66-6 40-28 60 8 60-12 144 0v187H0z" />
      {/* tin-roof house */}
      <path fill="#a9744c" d="M598 392h74v48h-74z" />
      <path fill="#b4533a" d="M584 397l24-32h54l24 32z" />
      <path fill="#4a2f1c" d="M626 408h18v32h-18z" />
      <path fill="url(#land)" d="M0 435q400-25 800 0v165H0z" />
      {/* paddy rows */}
      <g stroke="#e6c755" strokeWidth="5" strokeDasharray="2 9" opacity=".75">
        <path d="M400 432L-120 600M400 432L80 600M400 432L260 600M400 432L540 600M400 432L720 600M400 432L920 600" />
      </g>
      <path fill="#8a6442" d="M0 565q400-22 800 0v35H0z" />
    </svg>
  );
}

const css = `
.au{--sky:#efebd8;--card:#f8f5e9;--ink:#1c2b1a;--go:#2f5d2b;--field:#cde77f;--w:170px;--gap:80px;--hx:52px;--hy:-74px;--cs:.6;min-height:100vh;min-height:100dvh;overflow-x:hidden;overflow-y:auto;background:linear-gradient(var(--sky) 72%,var(--field) 72%);color:var(--ink);font-family:'Baloo 2',system-ui,sans-serif}
.stage{position:relative;width:100%;min-height:100vh;min-height:100dvh;display:flex}
.auth-brand{position:absolute;z-index:5;top:12px;left:20px;width:170px;height:114px}.auth-brand img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 8px 10px #16351f24)}
.au form{position:relative;z-index:2;flex:1;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,420px);justify-content:center;align-content:center;gap:16px;padding:32px calc(var(--w) + 24px);background:radial-gradient(130% 32% at 50% 108%,var(--field) 60%,#0000 61%),radial-gradient(60% 40% at 85% 8%,#ffc21f33,#0000),var(--card);transform-origin:50% 100%;animation:pop .5s 2.15s cubic-bezier(.2,1,.3,1) both}
.au h1{margin:0;font-size:clamp(2rem,5vw,3rem);line-height:1.1;color:var(--go)}.au p{margin:-8px 0 4px;font-size:1.05rem;opacity:.8}
.tabs{display:flex;gap:6px}
.au button{font:inherit;font-size:1.05rem;font-weight:800;border:0;border-radius:999px;padding:13px;cursor:pointer;background:var(--go);color:var(--card);box-shadow:0 8px 16px #16351f33}
.tabs button{flex:1;background:transparent;color:var(--go);border:2px solid var(--go)}
.tabs button[aria-pressed=true]{background:var(--go);color:var(--card)}
.au label{display:grid;gap:2px;font-size:.9rem}
.au input,.au select{font:inherit;font-size:16px;padding:13px 16px;border-radius:16px;border:1.5px solid #16351f40;background:#cde77f33;color:inherit}.au :focus-visible{outline:3px solid var(--go);outline-offset:2px}
.au select option{background:var(--card)}
.au .error{margin:0;border-radius:16px;background:#c0392b18;padding:12px 16px;color:#9f3027;font-size:.95rem}
.man{position:absolute;bottom:0;width:var(--w);z-index:3}
.man svg,.man img{display:block;width:100%;overflow:visible}
.scene{position:absolute;inset:0;width:100%;height:100%}
.left{left:0;animation:goL 2.8s both}
.right{right:0;animation:goR 2.8s both}
.left svg,.left img{animation:tug .2s 1.75s 2 ease-in-out}
.left .arm{animation:armL 2.8s both}
.right .arm{animation:armR 2.8s both}
.eyes{transform-box:fill-box;transform-origin:center;animation:blink 3.2s infinite}
.right .eyes{animation-delay:.6s}
.smile{transform-box:fill-box;transform-origin:50% 0;animation:grin 3s ease-in-out infinite}
.case{position:absolute;bottom:4px;left:50%;width:150px;height:76px;margin-left:-75px;z-index:4;transform-origin:50% 100%;animation:give 2.8s both,gone .25s 2.55s forwards}
.box,.lid{position:absolute;inset:0;border-radius:12px;background:#7a4a24;border:4px solid #4e2d14}
.box{display:grid;place-items:center;font-size:2.4rem;font-weight:800;color:#ffd24a}
.box::before{content:'';position:absolute;top:-20px;width:46px;height:14px;border:5px solid #4e2d14;border-bottom:0;border-radius:10px 10px 0 0}
.lid{transform-origin:50% 0;animation:open .22s 2.05s both}
.coin{position:absolute;left:62px;top:0;width:26px;height:26px;border-radius:50%;background:#ffc21f;color:#7a5200;text-align:center;font-weight:800;opacity:0;animation:fly .6s 2.1s ease-out}
@keyframes goL{0%{left:-200px}24%,78%{left:calc(50% - var(--w) - var(--gap))}100%{left:max(2vw,calc(50% - 250px - var(--w)))}}
@keyframes goR{0%{right:-200px}24%,78%{right:calc(50% - var(--w) - var(--gap))}100%{right:max(2vw,calc(50% - 250px - var(--w)))}}
@keyframes armL{0%,24%{transform:rotate(0)}36%,58%{transform:rotate(-55deg)}64%{transform:rotate(-20deg)}68%{transform:rotate(-55deg)}72%{transform:rotate(-15deg)}76%{transform:rotate(-55deg)}100%{transform:rotate(0)}}
@keyframes armR{0%,48%{transform:rotate(55deg)}58%,100%{transform:rotate(0)}}
@keyframes give{0%{left:calc(100% + 80px);transform:translateY(var(--hy)) scale(var(--cs))}24%,36%{left:calc(50% + var(--hx));transform:translateY(var(--hy)) scale(var(--cs))}48%,56%{left:calc(50% - var(--hx));transform:translateY(var(--hy)) scale(var(--cs))}66%,100%{left:50%;transform:none}}
@keyframes tug{50%{transform:translateX(-9px) rotate(-5deg)}}
@keyframes open{to{transform:translateY(-4px) scaleY(-.6)}}
@keyframes fly{15%{opacity:1}100%{opacity:0;transform:translate(var(--x),-190px) rotate(360deg)}}
@keyframes pop{from{opacity:0;transform:translateY(-40px) scale(.05);border-radius:40px}}@keyframes gone{to{opacity:0;visibility:hidden}}
@keyframes blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes grin{50%{transform:scale(1.15,1.4)}}
@media(max-width:700px){.au{--w:100px;--gap:50px;--hx:33px;--hy:-33px;--cs:.45}.auth-brand{top:8px;left:8px;width:124px;height:83px}.au form{padding:24px 20px 200px;gap:12px}}
@media(prefers-reduced-motion:reduce){.au *{animation:none!important}.coin,.case{display:none}}
`;

type Props = { mode?: Mode; farmerSrc?: string; investorSrc?: string };

export default function AuthPage({ mode: start = 'login', farmerSrc, investorSrc }: Props) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(start);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const reg = mode === 'register';

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const result = await response.json();
      if (!response.ok) {
        const message = Array.isArray(result.message) ? result.message.join(' ') : result.message;
        throw new Error(message || 'Could not complete your request. Please try again.');
      }
      if (reg) {
        router.push('/login');
        return;
      }
      const role = result.data?.user?.role?.toLowerCase();
      router.push(role ? `/${role}/dashboard` : '/');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <main className="au">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;800&display=swap" />
      <style>{css}</style>
      <div className="stage">
        <div className="auth-brand"><Image src="/cashiconnect-logo.png" alt="cashiConnect logo" width={255} height={170} priority /></div>
        <Scene />
        <form onSubmit={submit}>
          <h1>{reg ? 'Join cashiConnect' : 'Welcome back'}</h1>
          <p>{reg ? 'Create an account to fund a field or list your farm.' : 'Log in to follow your crop projects.'}</p>
          <div className="tabs">
            <button type="button" aria-pressed={!reg} onClick={() => setMode('login')}>Log in</button>
            <button type="button" aria-pressed={reg} onClick={() => setMode('register')}>Register</button>
          </div>
          {reg && (
            <>
              <label>Full name<input name="full_name" autoComplete="name" maxLength={100} required /></label>
              <label>Phone number<input name="phone" type="tel" autoComplete="tel" minLength={8} maxLength={16} pattern="\+?[0-9]{8,15}" required /></label>
              <label>I am a
                <select name="role" defaultValue="Farmer" required><option value="Farmer">Farmer</option><option value="Investor">Investor</option><option value="Landowner">Landowner</option></select>
              </label>
            </>
          )}
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Password<input name="password" type="password" minLength={reg ? 6 : undefined} pattern={reg ? '(?=.*[A-Z])(?=.*[0-9]).{6,}' : undefined} title={reg ? 'Use at least 6 characters, including one uppercase letter and one number.' : undefined} autoComplete={reg ? 'new-password' : 'current-password'} required /></label>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" disabled={loading}>{loading ? 'Please wait…' : reg ? 'Create account' : 'Log in'}</button>
        </form>
        <div className="man left">{farmerSrc ? <img src={farmerSrc} alt="Farmer" /> : <Person farmer />}</div>
        <div className="case" aria-hidden="true">
          <div className="lid" />
          <div className="box">৳</div>
          {[-110, -60, -20, 30, 70, 115].map(x => (
            <span key={x} className="coin" style={{ ['--x' as string]: `${x}px` }}>৳</span>
          ))}
        </div>
        <div className="man right">{investorSrc ? <img src={investorSrc} alt="Investor" /> : <Person />}</div>
      </div>
    </main>
  );
}
