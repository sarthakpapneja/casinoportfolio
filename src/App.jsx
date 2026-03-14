import { useState, useEffect, useRef } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:'Libre Baskerville',Georgia,serif;background:#061206;color:#e8d8a0;overflow-x:hidden;}

:root{
  --void:#061206;
  --felt:#0a1f0a;
  --felt2:#0d2b0d;
  --gold:#f0b429;
  --gold2:#c8920a;
  --neon:#ff2d55;
  --neon2:#ff6b35;
  --green:#00e676;
  --chrome:#c8c8d0;
  --card:#f5f0e8;
  --ink:#1a1008;
  --text:#e8d8a0;
  --muted:#8a7a50;
  --border:rgba(240,180,41,0.25);
  --glow:0 0 20px rgba(240,180,41,0.5);
  --rglow:0 0 20px rgba(255,45,85,0.6);
}

/* FELT TEXTURE BG */
.casino{
  min-height:100vh;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(240,180,41,0.06) 0%, transparent 60%),
    repeating-linear-gradient(
      45deg,
      transparent,transparent 10px,
      rgba(0,0,0,0.03) 10px,rgba(0,0,0,0.03) 11px
    ),
    var(--void);
  position:relative;
}

/* COINS ANIMATION */
.coin{
  position:fixed;pointer-events:none;z-index:999;
  width:20px;height:20px;border-radius:50%;
  background:radial-gradient(circle at 35% 35%,#ffe066,#f0b429,#a07010);
  border:2px solid #c8920a;
  box-shadow:0 0 8px rgba(240,180,41,0.8);
  animation:coinfall linear forwards;
  font-size:10px;display:flex;align-items:center;justify-content:center;
  color:#a07010;font-weight:700;
}
@keyframes coinfall{
  0%{transform:translateY(-20px) rotate(0deg);opacity:1;}
  100%{transform:translateY(100vh) rotate(720deg);opacity:0;}
}

/* NAV */
.nav{
  position:sticky;top:0;z-index:200;
  background:rgba(6,18,6,0.97);
  backdrop-filter:blur(20px);
  border-bottom:2px solid var(--border);
  padding:0 44px;height:64px;
  display:flex;align-items:center;justify-content:space-between;
}
.nav::after{
  content:'';position:absolute;bottom:-1px;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,var(--gold),var(--neon),var(--gold),transparent);
  animation:navshine 3s ease-in-out infinite alternate;
}
@keyframes navshine{0%{opacity:0.4;}100%{opacity:1;}}
.nav-logo{
  font-family:'Abril Fatface',serif;
  font-size:1.4rem;color:var(--gold);
  text-decoration:none;letter-spacing:0.04em;
  text-shadow:0 0 20px rgba(240,180,41,0.7),0 0 40px rgba(240,180,41,0.3);
  display:flex;align-items:center;gap:10px;
}
.logo-dice{font-size:1.1rem;animation:dicespin 4s linear infinite;}
@keyframes dicespin{0%,100%{content:'🎰';}25%{transform:rotate(5deg);}75%{transform:rotate(-5deg);}}
.nav-ul{display:flex;gap:4px;list-style:none;align-items:center;}
.nav-ul a{
  font-family:'JetBrains Mono',monospace;font-size:0.7rem;
  color:var(--muted);text-decoration:none;
  letter-spacing:0.1em;text-transform:uppercase;
  padding:6px 12px;border:1px solid transparent;
  transition:all 0.2s;
}
.nav-ul a:hover{color:var(--gold);border-color:var(--border);background:rgba(240,180,41,0.06);}
.nav-res{
  color:var(--neon)!important;border-color:rgba(255,45,85,0.4)!important;
  background:rgba(255,45,85,0.08)!important;
}
.nav-res:hover{background:rgba(255,45,85,0.18)!important;}

/* MAIN */
.floor{position:relative;z-index:1;max-width:1080px;margin:0 auto;padding:0 28px 100px;}

/* NEON SECTION SIGN */
.neon-sign{
  text-align:center;padding:56px 0 28px;
  display:flex;flex-direction:column;align-items:center;gap:6px;
}
.ns-sub{font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:var(--muted);letter-spacing:0.22em;text-transform:uppercase;}
.ns-title{
  font-family:'Abril Fatface',serif;
  font-size:clamp(1.8rem,4vw,2.8rem);
  color:var(--neon);
  text-shadow:0 0 10px var(--neon),0 0 30px rgba(255,45,85,0.5),0 0 60px rgba(255,45,85,0.2);
  letter-spacing:0.04em;
  animation:neonflicker 6s ease-in-out infinite;
}
@keyframes neonflicker{
  0%,100%{opacity:1;}
  92%{opacity:1;}93%{opacity:0.7;}94%{opacity:1;}96%{opacity:0.8;}97%{opacity:1;}
}
.ns-rule{
  width:200px;height:2px;
  background:linear-gradient(90deg,transparent,var(--gold),transparent);
  margin-top:4px;
}

/* SLOT MACHINE HERO */
.hero{
  display:flex;flex-direction:column;align-items:center;
  padding:50px 0 60px;
  gap:32px;
}
.hero-top{text-align:center;}
.hero-eyebrow{
  font-family:'JetBrains Mono',monospace;
  font-size:0.68rem;color:var(--gold);
  letter-spacing:0.24em;text-transform:uppercase;
  margin-bottom:10px;
  animation:pulse 2s ease-in-out infinite;
}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.5;}}
.hero-name{
  font-family:'Abril Fatface',serif;
  font-size:clamp(3rem,7vw,5.5rem);
  color:var(--gold);
  line-height:0.92;
  text-shadow:0 0 40px rgba(240,180,41,0.4);
  margin-bottom:10px;
}
.hero-role{
  font-family:'Libre Baskerville',serif;
  font-size:1rem;font-style:italic;
  color:var(--text);margin-bottom:6px;
}
.hero-bio{
  font-size:0.9rem;color:var(--muted);
  line-height:1.82;max-width:500px;margin:0 auto 28px;
}

/* SLOT MACHINE */
.slot-machine{
  background:linear-gradient(160deg,#2a1f0a,#1a1208,#2a1f0a);
  border:3px solid var(--gold2);
  border-radius:20px;
  padding:24px 28px;
  width:420px;
  box-shadow:
    0 0 0 1px rgba(240,180,41,0.1),
    0 8px 40px rgba(0,0,0,0.6),
    inset 0 1px 0 rgba(240,180,41,0.3),
    0 0 60px rgba(240,180,41,0.1);
  position:relative;
}
.sm-top{
  background:var(--neon);
  border-radius:8px 8px 0 0;
  padding:8px;text-align:center;
  font-family:'Abril Fatface',serif;
  font-size:1rem;color:#fff;
  letter-spacing:0.1em;
  text-shadow:0 0 10px rgba(255,255,255,0.5);
  margin:-24px -28px 20px;
  box-shadow:0 0 20px rgba(255,45,85,0.5);
}
.reels-wrap{
  background:#000;
  border:2px solid rgba(240,180,41,0.3);
  border-radius:8px;
  padding:12px;
  display:flex;gap:10px;
  margin-bottom:18px;
  box-shadow:inset 0 4px 20px rgba(0,0,0,0.8);
}
.reel{
  flex:1;height:100px;
  background:linear-gradient(180deg,#000 0%,#0a0a0a 100%);
  border:1px solid rgba(240,180,41,0.2);
  border-radius:6px;
  overflow:hidden;
  position:relative;
  display:flex;align-items:center;justify-content:center;
}
.reel::before,.reel::after{
  content:'';position:absolute;left:0;right:0;height:24px;z-index:2;
}
.reel::before{top:0;background:linear-gradient(180deg,#000,transparent);}
.reel::after{bottom:0;background:linear-gradient(0deg,#000,transparent);}
.reel-strip{
  display:flex;flex-direction:column;align-items:center;
  gap:0;
  transition:transform 0s;
}
.reel-strip.spinning{
  animation:reelspin var(--dur,0.8s) cubic-bezier(0.25,0.46,0.45,0.94) forwards;
}
@keyframes reelspin{
  0%{transform:translateY(0);}
  30%{transform:translateY(-200px);}
  60%{transform:translateY(-100px);}
  80%{transform:translateY(-180px);}
  100%{transform:translateY(var(--stop,0px));}
}
.reel-item{
  height:100px;width:100%;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  font-size:2.2rem;
  line-height:1;
  flex-shrink:0;
}
.reel-item span{
  font-family:'JetBrains Mono',monospace;
  font-size:0.52rem;color:var(--gold);
  letter-spacing:0.1em;margin-top:4px;
}
.reel-highlight{
  position:absolute;top:50%;left:0;right:0;height:100px;
  transform:translateY(-50%);
  border-top:2px solid var(--gold);
  border-bottom:2px solid var(--gold);
  box-shadow:0 0 14px rgba(240,180,41,0.3);
  pointer-events:none;z-index:3;
}
.sm-display{
  background:#000;border:1px solid rgba(240,180,41,0.25);
  border-radius:6px;padding:12px 16px;margin-bottom:16px;
  display:flex;justify-content:space-between;align-items:center;
}
.sm-disp-item{text-align:center;}
.sm-disp-l{font-family:'JetBrains Mono',monospace;font-size:0.5rem;color:var(--muted);letter-spacing:0.14em;text-transform:uppercase;margin-bottom:4px;}
.sm-disp-v{font-family:'Abril Fatface',serif;font-size:1.1rem;color:var(--gold);text-shadow:0 0 10px rgba(240,180,41,0.5);}
.sm-credits{
  background:rgba(0,230,118,0.08);border:1px solid rgba(0,230,118,0.3);
  border-radius:4px;padding:6px 12px;
  font-family:'JetBrains Mono',monospace;font-size:0.72rem;
  color:var(--green);letter-spacing:0.1em;text-align:center;
}
.pull-btn{
  width:100%;margin-top:14px;
  background:linear-gradient(160deg,var(--neon),#c0001f);
  color:#fff;border:none;
  font-family:'Abril Fatface',serif;
  font-size:1.1rem;letter-spacing:0.08em;
  padding:16px;border-radius:8px;cursor:pointer;
  box-shadow:0 4px 20px rgba(255,45,85,0.4),inset 0 1px 0 rgba(255,255,255,0.2);
  transition:all 0.18s;
  position:relative;overflow:hidden;
}
.pull-btn:hover{transform:translateY(-2px);box-shadow:0 6px 28px rgba(255,45,85,0.6);}
.pull-btn:active{transform:translateY(1px);}
.pull-btn:disabled{opacity:0.6;cursor:not-allowed;transform:none;}
.pull-btn::before{
  content:'';position:absolute;top:-50%;left:-60%;width:40%;height:200%;
  background:rgba(255,255,255,0.15);transform:skewX(-20deg);
  animation:sheen 3s ease-in-out infinite;
}
@keyframes sheen{0%,100%{left:-60%;}50%{left:120%;}}

.hero-ctas{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:8px;}
.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 26px;border-radius:4px;font-family:'JetBrains Mono',monospace;font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;transition:all 0.2s;cursor:pointer;border:none;}
.btn-gold{background:rgba(240,180,41,0.12);color:var(--gold);border:1px solid rgba(240,180,41,0.4);}
.btn-gold:hover{background:rgba(240,180,41,0.22);box-shadow:var(--glow);}
.btn-red{background:rgba(255,45,85,0.1);color:var(--neon);border:1px solid rgba(255,45,85,0.35);}
.btn-red:hover{background:rgba(255,45,85,0.2);box-shadow:var(--rglow);}

/* PANEL */
.panel{
  background:linear-gradient(135deg,rgba(13,43,13,0.95),rgba(8,26,8,0.98));
  border:1px solid var(--border);
  border-radius:8px;padding:44px 52px;
  position:relative;overflow:hidden;
}
.panel::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:0.5;}
.corner{position:absolute;font-size:1.2rem;opacity:0.12;color:var(--gold);}
.c-tl{top:14px;left:18px;} .c-tr{top:14px;right:18px;}
.c-bl{bottom:14px;left:18px;} .c-br{bottom:14px;right:18px;}

/* STATS BAR */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--border);border:1px solid var(--border);border-radius:4px;overflow:hidden;margin-top:28px;}
.stat{background:rgba(13,43,13,0.9);padding:14px 10px;text-align:center;}
.stat-l{font-family:'JetBrains Mono',monospace;font-size:0.52rem;color:var(--gold);letter-spacing:0.15em;text-transform:uppercase;margin-bottom:5px;opacity:0.7;}
.stat-v{font-family:'Abril Fatface',serif;font-size:1rem;color:#fff;}

/* PROFILE */
.profile-grid{display:grid;grid-template-columns:1.1fr 1fr;gap:44px;align-items:start;}
.profile-txt p{font-size:0.94rem;line-height:1.9;color:var(--text);margin-bottom:14px;}
.profile-txt strong{color:var(--gold);}
.chip-card{border:1px solid var(--border);border-radius:6px;overflow:hidden;background:rgba(0,0,0,0.3);}
.chip-hdr{background:rgba(240,180,41,0.12);border-bottom:1px solid var(--border);padding:10px 18px;font-family:'JetBrains Mono',monospace;font-size:0.58rem;color:var(--gold);letter-spacing:0.18em;text-transform:uppercase;}
.chip-row{display:flex;border-bottom:1px solid rgba(240,180,41,0.08);padding:10px 18px;gap:10px;}
.chip-row:last-child{border-bottom:none;}
.chip-k{font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:var(--muted);min-width:110px;letter-spacing:0.06em;}
.chip-v{font-size:0.84rem;color:var(--text);}
.chip-v.hot{color:var(--gold);font-weight:700;}
.chip-v.go{color:var(--green);}

/* PROJECTS — SLOT CARDS */
.proj-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
.proj{
  background:rgba(0,0,0,0.35);
  border:1px solid var(--border);
  border-radius:6px;padding:20px;
  position:relative;overflow:hidden;
  display:flex;flex-direction:column;gap:8px;
  transition:all 0.22s;
}
.proj::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--gold),var(--neon),var(--gold));opacity:0;transition:opacity 0.3s;}
.proj:hover{border-color:rgba(240,180,41,0.5);transform:translateY(-3px);box-shadow:0 8px 32px rgba(0,0,0,0.4),0 0 20px rgba(240,180,41,0.06);}
.proj:hover::before{opacity:1;}
.proj-suit{position:absolute;top:12px;right:14px;font-size:1.1rem;opacity:0.18;color:var(--gold);}
.proj-num{font-family:'JetBrains Mono',monospace;font-size:0.5rem;color:var(--neon);letter-spacing:0.16em;}
.proj-cat{font-size:0.57rem;color:var(--gold);letter-spacing:0.1em;text-transform:uppercase;border:1px solid var(--border);border-radius:2px;padding:2px 6px;width:fit-content;background:rgba(240,180,41,0.06);}
.proj-title{font-family:'Abril Fatface',serif;font-size:1.05rem;color:#fff;line-height:1.2;}
.proj-desc{font-size:0.75rem;color:var(--muted);line-height:1.72;flex:1;}
.tech{display:flex;flex-wrap:wrap;gap:4px;}
.tech span{font-family:'JetBrains Mono',monospace;font-size:0.56rem;color:var(--gold);background:rgba(240,180,41,0.07);border:1px solid rgba(240,180,41,0.2);border-radius:2px;padding:2px 6px;}
.plinks{display:flex;gap:12px;margin-top:3px;}
.plink{font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:var(--neon);text-decoration:none;letter-spacing:0.04em;transition:all 0.18s;border-bottom:1px solid transparent;}
.plink:hover{border-bottom-color:var(--neon);color:#fff;}

/* SKILLS — POKER CHIPS */
.skills-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;}
.sk-block{background:rgba(0,0,0,0.3);border:1px solid var(--border);border-radius:6px;padding:18px 20px;}
.sk-hdr{display:flex;align-items:center;gap:10px;margin-bottom:14px;}
.sk-chip{
  width:28px;height:28px;border-radius:50%;
  background:radial-gradient(circle at 35% 35%,rgba(255,255,255,0.2),rgba(0,0,0,0.3));
  border:3px solid var(--gold2);
  flex-shrink:0;
  box-shadow:0 0 8px rgba(240,180,41,0.3);
}
.sk-cat{font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:var(--gold);letter-spacing:0.14em;text-transform:uppercase;}
.sk-tags{display:flex;flex-wrap:wrap;gap:6px;}
.sk-tag{font-family:'Libre Baskerville',serif;font-size:0.75rem;color:var(--text);background:rgba(240,180,41,0.06);border:1px solid rgba(240,180,41,0.18);border-radius:3px;padding:4px 10px;transition:all 0.18s;}
.sk-tag:hover{background:rgba(240,180,41,0.14);border-color:var(--gold);color:#fff;}

/* EXPERIENCE */
.exp-tl{display:flex;flex-direction:column;}
.tl-item{padding:20px 0 20px 32px;border-left:2px solid rgba(240,180,41,0.2);position:relative;}
.tl-item::before{content:'♠️';position:absolute;left:-11px;top:22px;background:var(--felt2);color:var(--gold);font-size:0.9rem;padding:0 2px;line-height:1;}
.exp-role{font-family:'Abril Fatface',serif;font-size:1.05rem;color:#fff;}
.exp-co{font-family:'Libre Baskerville',serif;font-size:0.88rem;color:var(--neon);font-style:italic;font-weight:400;}
.exp-per{display:inline-block;font-family:'JetBrains Mono',monospace;font-size:0.56rem;color:var(--gold);letter-spacing:0.1em;margin:5px 0 10px;background:rgba(240,180,41,0.07);border:1px solid var(--border);padding:3px 10px;border-radius:2px;}
.exp-ul{list-style:none;}
.exp-ul li{font-size:0.82rem;color:var(--muted);line-height:1.76;padding-left:16px;position:relative;margin-bottom:4px;}
.exp-ul li::before{content:'◆';position:absolute;left:0;color:var(--gold);font-size:0.5rem;top:5px;}

/* RESEARCH — JACKPOT */
.jackpot{
  border:2px solid var(--gold);
  border-radius:8px;overflow:hidden;
  box-shadow:0 0 30px rgba(240,180,41,0.15);
}
.jp-banner{
  background:linear-gradient(90deg,var(--gold2),var(--gold),var(--gold2));
  padding:12px 28px;
  display:flex;align-items:center;justify-content:space-between;
}
.jp-banner-title{font-family:'Abril Fatface',serif;font-size:1.1rem;color:var(--void);letter-spacing:0.06em;}
.jp-banner-tag{font-family:'JetBrains Mono',monospace;font-size:0.6rem;color:var(--void);letter-spacing:0.14em;background:rgba(0,0,0,0.15);padding:3px 10px;border-radius:2px;}
.jp-body{padding:28px;background:rgba(0,0,0,0.3);}
.jp-title{font-family:'Abril Fatface',serif;font-size:1.2rem;color:#fff;line-height:1.32;margin-bottom:10px;}
.jp-authors{font-size:0.82rem;color:var(--gold);font-style:italic;margin-bottom:10px;}
.jp-meta{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;}
.jp-meta span{font-family:'JetBrains Mono',monospace;font-size:0.58rem;color:var(--muted);background:rgba(240,180,41,0.06);border:1px solid var(--border);padding:3px 9px;border-radius:2px;}
.jp-abs{font-size:0.84rem;line-height:1.86;color:var(--text);border-left:3px solid var(--gold);padding-left:14px;margin-bottom:14px;font-style:italic;}
.jp-kws{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:18px;}
.jp-kw{font-family:'JetBrains Mono',monospace;font-size:0.58rem;color:var(--neon);border:1px solid rgba(255,45,85,0.3);border-radius:2px;padding:3px 8px;background:rgba(255,45,85,0.06);}

/* CONTACT */
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;}
.contact-intro{font-size:0.92rem;color:var(--muted);line-height:1.82;margin-bottom:28px;font-style:italic;}
.cf{display:flex;flex-direction:column;gap:13px;}
.fi{font-family:'Libre Baskerville',serif;font-size:0.88rem;background:rgba(0,0,0,0.3);border:1px solid var(--border);border-radius:4px;padding:11px 15px;color:var(--text);outline:none;transition:all 0.2s;width:100%;}
.fi::placeholder{color:var(--muted);font-style:italic;}
.fi:focus{border-color:var(--gold);box-shadow:0 0 14px rgba(240,180,41,0.1);}
.fta{font-family:'Libre Baskerville',serif;font-size:0.88rem;background:rgba(0,0,0,0.3);border:1px solid var(--border);border-radius:4px;padding:11px 15px;color:var(--text);outline:none;transition:all 0.2s;width:100%;resize:vertical;min-height:115px;}
.fta::placeholder{color:var(--muted);font-style:italic;}
.fta:focus{border-color:var(--gold);box-shadow:0 0 14px rgba(240,180,41,0.1);}
.fsub{font-family:'Abril Fatface',serif;font-size:0.9rem;letter-spacing:0.06em;background:linear-gradient(135deg,var(--gold2),var(--gold));color:var(--void);border:none;border-radius:4px;padding:12px 28px;cursor:pointer;transition:all 0.2s;align-self:flex-start;box-shadow:0 4px 16px rgba(240,180,41,0.3);}
.fsub:hover{transform:translateY(-2px);box-shadow:0 6px 24px rgba(240,180,41,0.5);}
.fsub:disabled{opacity:0.5;cursor:not-allowed;transform:none;}
.fst-ok{font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--green);letter-spacing:0.06em;}
.fst-err{font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--neon);}
.socials{display:flex;flex-direction:column;}
.soc-link{display:flex;align-items:center;gap:14px;text-decoration:none;color:var(--text);font-size:0.86rem;padding:13px 0;border-bottom:1px solid rgba(240,180,41,0.08);transition:all 0.2s;}
.soc-link:last-child{border-bottom:none;}
.soc-link:hover{color:var(--gold);padding-left:5px;}
.soc-icon{width:32px;height:32px;background:rgba(240,180,41,0.08);border:1px solid var(--border);border-radius:4px;display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:var(--gold);flex-shrink:0;}

/* FOOTER */
.foot{text-align:center;padding:44px 28px;position:relative;z-index:1;}
.foot-chips{display:flex;justify-content:center;gap:8px;margin-bottom:16px;}
.foot-chip{width:16px;height:16px;border-radius:50%;border:2px solid;opacity:0.4;}
.foot p{font-family:'JetBrains Mono',monospace;font-size:0.66rem;color:var(--muted);letter-spacing:0.12em;}
.foot span{color:var(--gold);}

@media(max-width:820px){
  .nav{padding:0 18px;}
  .nav-ul li:not(:last-child):not(:nth-last-child(2)){display:none;}
  .panel{padding:32px 22px;}
  .slot-machine{width:100%;max-width:400px;}
  .proj-grid{grid-template-columns:1fr;}
  .profile-grid{grid-template-columns:1fr;}
  .skills-grid{grid-template-columns:1fr;}
  .contact-grid{grid-template-columns:1fr;}
  .stats{grid-template-columns:repeat(2,1fr);}
}
`;

const SUITS = ["♠️", "♥️", "♦️", "♣️"];
const REELS_SYMBOLS = [
  [{ icon: "🤖", label: "AI/ML" }, { icon: "☁️", label: "Cloud" }, { icon: "🔐", label: "Security" }, { icon: "📊", label: "Data" }, { icon: "🌐", label: "Web" }],
  [{ icon: "⚡", label: "Full-Stack" }, { icon: "🧠", label: "Research" }, { icon: "🎯", label: "8.67 CGPA" }, { icon: "🔬", label: "XAI" }, { icon: "🚀", label: "Engineer" }],
  [{ icon: "🏆", label: "VIT Chennai" }, { icon: "💎", label: "B.Tech CSE" }, { icon: "🌟", label: "Class 2026" }, { icon: "📡", label: "Post-Quantum" }, { icon: "🎰", label: "Available" }],
];
const JACKPOT_INDICES = [2, 2, 2]; // 🔐 Research / 🧠 Research / 📡 Post-Quantum — thematic jackpot

const PROJECTS = [
  { suit: "♠️", n: "01", cat: "AI / Medical Imaging", title: "Gastro-XAI", desc: "Explainable AI system for gastrointestinal disease classification and polyp segmentation with Grad-CAM visualisations and automated report generation.", tech: ["Python", "PyTorch", "Flask", "React", "Grad-CAM"], gh: "https://github.com/sarthakpapneja/Gastro-XAI", live: null },
  { suit: "♥️", n: "02", cat: "AI / ML Auditing", title: "ModelAuditAI", desc: "Production-grade ML audit system evaluating models for Performance, Fairness, Drift, Overfitting, and Leakage. Comprehensive model health reports.", tech: ["TypeScript", "React", "Python", "FastAPI", "AI/ML"], gh: "https://github.com/sarthakpapneja/ML-Auditor", live: null },
  { suit: "♦️", n: "03", cat: "AI / NLP", title: "Resume Analyzer", desc: "Intelligent resume parsing tool providing actionable insights, skill gap analysis, and ATS compatibility scoring for job seekers.", tech: ["TypeScript", "React", "Python", "NLP"], gh: "https://github.com/sarthakpapneja/resume-analyzer", live: null },
  { suit: "♣️", n: "04", cat: "Full-Stack / FinTech", title: "Finance Track", desc: "MERN stack finance tracker with transaction management, balance calculation, data visualisation, and a responsive dashboard.", tech: ["JavaScript", "React", "Node.js", "MongoDB", "Express"], gh: "https://github.com/sarthakpapneja/Finance-Track", live: null },
  { suit: "♠️", n: "05", cat: "AI / FinTech", title: "Regulatory Reporting Assistant", desc: "AI-powered assistant for regulatory compliance and financial reporting, streamlining complex workflows with intelligent automation.", tech: ["Python", "Flask", "AI/ML"], gh: "https://github.com/sarthakpapneja/Regulatory-Reporting-Assistant", live: null },
  { suit: "♥️", n: "06", cat: "Computer Vision", title: "RoadVision VMS", desc: "Vehicle Management System leveraging computer vision for road monitoring, traffic analysis, and automated vehicle tracking.", tech: ["Python", "Computer Vision", "Deep Learning"], gh: "https://github.com/sarthakpapneja/RoadVision-VMS", live: null },
  { suit: "♦️", n: "07", cat: "Web Development", title: "School Website", desc: "Full-featured school website with dynamic content, event management, video integration, and a modern responsive design.", tech: ["JavaScript", "React", "Vite", "CSS"], gh: "https://github.com/sarthakpapneja/school-website-", live: "https://school-website-murex-seven.vercel.app/" },
  { suit: "♣️", n: "08", cat: "Database Systems", title: "Bank Security System", desc: "Bank management application ensuring data segregation and integrity through Role-Based Access Control (RBAC).", tech: ["Python", "MySQL", "RBAC"], gh: "https://github.com/sarthakpapneja/banksecuritysystem", live: null },
  { suit: "♠️", n: "09", cat: "Data Science", title: "Table Detection Model", desc: "Encoder-decoder deep learning model (TableNet-inspired) for table detection with integrated OCR for tabular data extraction.", tech: ["Deep Learning", "Python", "OCR", "VGG-19"], gh: null, live: "https://colab.research.google.com/drive/1xpn7qXNKuUoMzCklZjbyLiv23v8SheIN?usp=sharing" },
];

const SKILLS = [
  { cat: "Core Concepts", tags: ["Computer Architecture", "AI", "DBMS", "OS", "Computer Networks", "OOP"] },
  { cat: "Languages", tags: ["C", "C++", "Java", "JavaScript", "Python", "TypeScript"] },
  { cat: "Web / Tools", tags: ["ReactJS", "Next.js", "Tailwind CSS", "HTML", "CSS", "Figma", "Flask", "FastAPI", "Node.js"] },
  { cat: "AI / ML", tags: ["PyTorch", "Deep Learning", "Computer Vision", "NLP", "Grad-CAM", "XAI", "Streamlit"] },
  { cat: "Data Tools", tags: ["SQL", "PowerBI", "Excel", "Tableau", "MySQL", "MongoDB"] },
  { cat: "Cloud & Infra", tags: ["AWS EC2", "IAM", "VPC", "S3", "RDS", "CloudFront"] },
];

const EXP = [
  { role: "Cloud Intern", co: "Velocis Systems, Noida", period: "June 2025 – July 2025", bullets: ["Worked with AWS and Google Cloud: EC2, IAM, VPC, RDS, CloudFront, Load Balancer.", "Supported enterprise-grade solutions in fast-paced project environments."] },
  { role: "Operations Member", co: "Android Club, VIT Chennai", period: "June 2023 – Present", bullets: ["Organised and executed club events; delivered a UI/UX seminar session.", "Collaborated with project teams to ensure timely task execution.", "Drove operational improvements through leadership and process enhancements."] },
  { role: "UI/UX Member", co: "Microsoft Innovations Club, VIT Chennai", period: "September 2023 – November 2023", bullets: ["Optimised event interfaces using advanced UI principles.", "Boosted user access by 30% and reduced event registration time by 20%."] },
  { role: "Core Developer", co: "Smart India Hackathon", period: "Various", bullets: ["Represented institution as core developer in national-level competition."] },
];

const RKW = ["Post-Quantum Cryptography", "SPHINCS+", "IPFS", "Verifiable Credentials", "Decentralized Notary", "Quantum-Resistant Security"];

const CHIP_COLORS = ["#e63946", "#2196f3", "#4caf50", "#ff9800", "#9c27b0", "#00bcd4", "#f0b429"];

function SlotMachine() {
  const [spinning, setSpinning] = useState(false);
  const [pulled, setPulled] = useState(false);
  const [current, setCurrent] = useState([2, 2, 2]);
  const [coins, setCoins] = useState([]);
  const [credits, setCredits] = useState(100);
  const [msg, setMsg] = useState("PULL TO REVEAL");

  const spawnCoins = () => {
    const newCoins = Array.from({ length: 24 }, (_, i) => ({
      id: Date.now() + i,
      left: `${20 + Math.random() * 60}%`,
      dur: `${0.8 + Math.random() * 1.2}s`,
      delay: `${Math.random() * 0.6}s`,
    }));
    setCoins(c => [...c, ...newCoins]);
    setTimeout(() => setCoins([]), 3000);
  };

  const pull = () => {
    if (spinning) return;
    setSpinning(true);
    setMsg("SPINNING...");
    setCredits(c => c - 5);

    // Animate to jackpot after delay
    setTimeout(() => {
      setCurrent(JACKPOT_INDICES);
      setSpinning(false);
      setPulled(true);
      setMsg("🎰 JACKPOT — SARTHAK PAPNEJA 🎰");
      setCredits(c => c + 500);
      spawnCoins();
    }, 2200);
  };

  return (
    <div style={{ position: "relative" }}>
      {coins.map(c => (
        <div key={c.id} className="coin" style={{ left: c.left, top: "80px", animationDuration: c.dur, animationDelay: c.delay }}>$</div>
      ))}
      <div className="slot-machine">
        <div className="sm-top">🎰 THE SARTHAK MACHINE — PLAY TO MEET THE ENGINEER 🎰</div>

        <div className="reels-wrap">
          {REELS_SYMBOLS.map((reel, ri) => (
            <div className="reel" key={ri}>
              <div className="reel-highlight" />
              <div className={`reel-strip ${spinning ? "spinning" : ""}`} style={{ "--dur": `${0.8 + ri * 0.3}s`, "--stop": "0px" }}>
                {reel.map((s, si) => (
                  <div className="reel-item" key={si} style={{ opacity: !spinning && si === current[ri] ? 1 : 0.3 }}>
                    <span style={{ fontSize: "2.4rem" }}>{s.icon}</span>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="sm-display">
          <div className="sm-disp-item"><div className="sm-disp-l">Credits</div><div className="sm-disp-v" style={{ color: credits > 100 ? "#00e676" : "#f0b429" }}>{credits}</div></div>
          <div className="sm-disp-item"><div className="sm-disp-l">Bet</div><div className="sm-disp-v">5</div></div>
          <div className="sm-disp-item"><div className="sm-disp-l">Wins</div><div className="sm-disp-v" style={{ color: "#ff2d55" }}>{pulled ? 1 : 0}</div></div>
        </div>

        <div className="sm-credits" style={{ color: msg.includes("JACKPOT") ? "#f0b429" : "#00e676", animation: msg.includes("JACKPOT") ? "pulse 0.5s ease-in-out infinite" : "none" }}>
          {msg}
        </div>

        <button className="pull-btn" onClick={pull} disabled={spinning}>
          {spinning ? "⟳ SPINNING..." : pulled ? "🎰 PULL AGAIN" : "🎰 PULL THE LEVER"}
        </button>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const submit = async (e) => {
    e.preventDefault(); setStatus("sending");
    try {
      const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ access_key: "d9743274-bd82-40a7-9d2b-b6b785c6c275", subject: "New Contact from Portfolio", from_name: "Portfolio Contact Form", ...form }) });
      if (r.ok) { setStatus("ok"); setForm({ name: "", email: "", message: "" }); } else setStatus("err");
    } catch { setStatus("err"); }
  };

  return (<>
    <style>{CSS}</style>
    <div className="casino">

      {/* NAV */}
      <nav className="nav">
        <a href="#" className="nav-logo">
          <span className="logo-dice">🎰</span>
          SP. CASINO
        </a>
        <ul className="nav-ul">
          <li><a href="#about">Profile</a></li>
          <li><a href="#projects">Tables</a></li>
          <li><a href="#skills">Chips</a></li>
          <li><a href="#experience">Log</a></li>
          <li><a href="#contact">Cash Out</a></li>
          <li><a href="https://drive.google.com/file/d/1u3hQLi61BAbKneym4_QYbEXHYJYvHuio/view?usp=sharing" target="_blank" className="nav-res">Résumé</a></li>
        </ul>
      </nav>

      <div className="floor">

        {/* HERO */}
        <section className="hero" id="hero">
          <div className="hero-top">
            <div className="hero-eyebrow">◆ Welcome to the Floor ◆</div>
            <div className="hero-name">Sarthak Papneja</div>
            <div className="hero-role">Aspiring Software Engineer — AI · Cloud · Full-Stack</div>
            <div className="hero-bio">Building scalable solutions with a focus on AI-driven applications, secure systems, and cloud architecture. Pull the lever to see what you win.</div>
          </div>

          <SlotMachine />

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-gold">♠️ View Projects</a>
            <a href="#contact" className="btn btn-red">💰 Cash Out / Contact</a>
          </div>
        </section>

        {/* PROFILE */}
        <section id="about">
          <div className="neon-sign">
            <span className="ns-sub">◆ Player Profile ◆</span>
            <div className="ns-title">About the House</div>
            <div className="ns-rule" />
          </div>
          <div className="panel">
            <div className="corner c-tl">♠️</div><div className="corner c-tr">♥️</div>
            <div className="corner c-bl">♣️</div><div className="corner c-br">♦️</div>
            <div className="profile-grid">
              <div className="profile-txt">
                <p>I am a Computer Science Engineering student at <strong>VIT University, Chennai</strong> (2022–2026) with a CGPA of <strong>8.67</strong>. My passion lies in solving complex problems — whether it's developing secure banking systems, creating AI models for data extraction, or building full-stack web applications.</p>
                <p>I have hands-on experience in full-stack development, cloud computing (AWS), data analytics, and AI/ML. I'm also a published researcher in <strong>post-quantum cryptography</strong>. I enjoy working in fast-paced environments and collaborating with teams to deliver impactful solutions.</p>
                <div className="stats">
                  <div className="stat"><div className="stat-l">Institution</div><div className="stat-v" style={{ fontSize: "0.85rem" }}>VIT Chennai</div></div>
                  <div className="stat"><div className="stat-l">Degree</div><div className="stat-v" style={{ fontSize: "0.85rem" }}>B.Tech CSE</div></div>
                  <div className="stat"><div className="stat-l">CGPA</div><div className="stat-v" style={{ color: "#f0b429" }}>8.67</div></div>
                  <div className="stat"><div className="stat-l">Class of</div><div className="stat-v" style={{ color: "#00e676" }}>2026</div></div>
                </div>
              </div>
              <div className="chip-card">
                <div className="chip-hdr">🎰 Player Card — High Roller</div>
                <div className="chip-row"><span className="chip-k">Name</span><span className="chip-v">Sarthak Papneja</span></div>
                <div className="chip-row"><span className="chip-k">Base</span><span className="chip-v">VIT Chennai</span></div>
                <div className="chip-row"><span className="chip-k">Speciality</span><span className="chip-v">AI/ML · Cloud · Web</span></div>
                <div className="chip-row"><span className="chip-k">Rating</span><span className="chip-v hot">8.67 / 10</span></div>
                <div className="chip-row"><span className="chip-k">Research</span><span className="chip-v hot">Post-Quantum Crypto</span></div>
                <div className="chip-row"><span className="chip-k">IELTS</span><span className="chip-v">8.0 Overall</span></div>
                <div className="chip-row"><span className="chip-k">Status</span><span className="chip-v go">◉ Available 2026</span></div>
                <div className="chip-row"><span className="chip-k">Email</span><span className="chip-v" style={{ fontSize: "0.73rem" }}>sarthakpapneja01@gmail.com</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <div className="neon-sign">
            <span className="ns-sub">◆ 9 Active Tables ◆</span>
            <div className="ns-title">The Project Floor</div>
            <div className="ns-rule" />
          </div>
          <div className="panel">
            <div className="corner c-tl">♠️</div><div className="corner c-tr">♥️</div>
            <div className="corner c-bl">♣️</div><div className="corner c-br">♦️</div>
            <div className="proj-grid">
              {PROJECTS.map(p => (
                <div className="proj" key={p.title}>
                  <div className="proj-suit">{p.suit}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="proj-num">TABLE {p.n}</span>
                    <span className="proj-cat">{p.cat}</span>
                  </div>
                  <div className="proj-title">{p.title}</div>
                  <p className="proj-desc">{p.desc}</p>
                  <div className="tech">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
                  <div className="plinks">
                    {p.gh && <a href={p.gh} target="_blank" className="plink">⌥ GitHub</a>}
                    {p.live && <a href={p.live} target="_blank" className="plink">↗️ Live</a>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <div className="neon-sign">
            <span className="ns-sub">◆ Full Stack ◆</span>
            <div className="ns-title">Chip Collection</div>
            <div className="ns-rule" />
          </div>
          <div className="panel">
            <div className="corner c-tl">♠️</div><div className="corner c-tr">♥️</div>
            <div className="corner c-bl">♣️</div><div className="corner c-br">♦️</div>
            <div className="skills-grid">
              {SKILLS.map((s, i) => (
                <div className="sk-block" key={s.cat}>
                  <div className="sk-hdr">
                    <div className="sk-chip" style={{ borderColor: CHIP_COLORS[i % CHIP_COLORS.length], boxShadow: `0 0 10px ${CHIP_COLORS[i % CHIP_COLORS.length]}66` }} />
                    <div className="sk-cat">{s.cat}</div>
                  </div>
                  <div className="sk-tags">{s.tags.map(t => <span key={t} className="sk-tag">{t}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE + RESEARCH */}
        <section id="experience">
          <div className="neon-sign">
            <span className="ns-sub">◆ VIP Section ◆</span>
            <div className="ns-title">High Roller Log</div>
            <div className="ns-rule" />
          </div>
          <div className="panel">
            <div className="corner c-tl">♠️</div><div className="corner c-tr">♥️</div>
            <div className="corner c-bl">♣️</div><div className="corner c-br">♦️</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "52px" }}>
              <div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "var(--gold)", letterSpacing: "0.18em", marginBottom: "20px", opacity: 0.7, textTransform: "uppercase" }}>Field Operations</div>
                <div className="exp-tl">
                  {EXP.map(e => (
                    <div className="tl-item" key={e.co}>
                      <div className="exp-role">{e.role}</div>
                      <div className="exp-co">@ {e.co}</div>
                      <span className="exp-per">{e.period}</span>
                      <ul className="exp-ul">{e.bullets.map(b => <li key={b}>{b}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "var(--neon)", letterSpacing: "0.18em", marginBottom: "20px", opacity: 0.85, textTransform: "uppercase" }}>The Jackpot — Research</div>
                <div className="jackpot">
                  <div className="jp-banner">
                    <span className="jp-banner-title">🎰 JACKPOT PUBLICATION</span>
                    <span className="jp-banner-tag">PEER REVIEWED · 2026</span>
                  </div>
                  <div className="jp-body">
                    <div className="jp-title">Q-Notary: A Decentralized, Quantum-Resistant Notary for Verifiable Collaborative Workflows</div>
                    <div className="jp-authors">Sarthak Papneja · Romit Gupta · Dr. Neelanarayanan V</div>
                    <div className="jp-meta">
                      <span>IJVRA · Vol 4, Issue 1</span>
                      <span>January 2026</span>
                      <span>DOI: 10.13140/RG.2.2.35802.20169</span>
                    </div>
                    <p className="jp-abs">Long-lived digital records face quantum computing threats. Q-Notary presents a decentralised, post-quantum secure framework integrating SPHINCS+, IPFS, and W3C Verifiable Credentials for tamper-evident notarisations and collaborative approvals.</p>
                    <div className="jp-kws">{RKW.map(k => <span key={k} className="jp-kw">{k}</span>)}</div>
                    <a href="https://www.researchgate.net/publication/399985730_Q-Notary_A_Decentralized_Quantum-Resistant_Notary_for_Verifiable_Collaborative_Workflows" target="_blank" className="btn btn-gold" style={{ fontSize: "0.72rem", padding: "9px 20px" }}>↗️ View on ResearchGate</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="neon-sign">
            <span className="ns-sub">◆ Cashier's Cage ◆</span>
            <div className="ns-title">Cash Out</div>
            <div className="ns-rule" />
          </div>
          <div className="panel" style={{ borderColor: "rgba(255,45,85,0.3)" }}>
            <div className="corner c-tl" style={{ color: "var(--neon)" }}>♠️</div><div className="corner c-tr" style={{ color: "var(--neon)" }}>♥️</div>
            <div className="corner c-bl" style={{ color: "var(--neon)" }}>♣️</div><div className="corner c-br" style={{ color: "var(--neon)" }}>♦️</div>
            <p className="contact-intro">I'm currently looking for new opportunities. Whether you have a question or just want to say hi — the cashier's window is open. Place your bet.</p>
            <div className="contact-grid">
              <form className="cf" onSubmit={submit}>
                <input className="fi" placeholder="Your name..." value={form.name} onChange={e => upd("name", e.target.value)} required />
                <input className="fi" type="email" placeholder="Your email..." value={form.email} onChange={e => upd("email", e.target.value)} required />
                <textarea className="fta" placeholder="Your message..." value={form.message} onChange={e => upd("message", e.target.value)} required />
                <button type="submit" className="fsub" disabled={status === "sending"}>{status === "sending" ? "Dealing..." : "💰 Cash Out — Send"}</button>
                {status === "ok" && <p className="fst-ok">✔ Message received. You win! Expect a reply soon.</p>}
                {status === "err" && <p className="fst-err">✘ Lost connection. Try emailing directly.</p>}
              </form>
              <div className="socials">
                <a href="mailto:sarthakpapneja01@gmail.com" className="soc-link"><span className="soc-icon">✉</span>sarthakpapneja01@gmail.com</a>
                <a href="https://www.linkedin.com/in/sarthak-papneja-485118232/" target="_blank" className="soc-link"><span className="soc-icon">in</span>LinkedIn</a>
                <a href="https://github.com/sarthakpapneja" target="_blank" className="soc-link"><span className="soc-icon">GH</span>GitHub</a>
                <a href="https://www.researchgate.net/profile/Sarthak-Papneja" target="_blank" className="soc-link"><span className="soc-icon" style={{ fontSize: "0.56rem" }}>RG</span>ResearchGate</a>
                <a href="https://drive.google.com/file/d/1u3hQLi61BAbKneym4_QYbEXHYJYvHuio/view?usp=sharing" target="_blank" className="soc-link"><span className="soc-icon">↓</span>Résumé</a>
              </div>
            </div>
          </div>
        </section>

      </div>

      <footer className="foot">
        <div className="foot-chips">
          {CHIP_COLORS.map((c, i) => <div key={i} className="foot-chip" style={{ background: c, borderColor: c }} />)}
        </div>
        <p>Designed & Built by <span>Sarthak Papneja</span> · SP. Casino · The House Always Hires 🎰</p>
      </footer>
    </div>
  </>);
}
