<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Aditi Singh — Portfolio</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Outfit:wght@200;300;400;500;600&display=swap" rel="stylesheet">
<style>
/* ─────────────────────────────────────────
   ROOT TOKENS  (edit to rebrand)
───────────────────────────────────────── */
:root{
  --night:   #080B12;
  --deep:    #0D1120;
  --panel:   #111827;
  --glass:   rgba(255,255,255,0.04);
  --border:  rgba(255,255,255,0.07);
  --ink:     #F0EEE8;
  --muted:   #8892A4;
  --faint:   #2E3650;
  --gold:    #E8C97A;
  --gold2:   #F5E0A0;
  --teal:    #5ECFBD;
  --rose:    #E87A8C;
  --sky:     #7AB8E8;
  --serif:   'Playfair Display', Georgia, serif;
  --sans:    'Outfit', sans-serif;
}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{
  background:var(--night);
  color:var(--ink);
  font-family:var(--sans);
  font-weight:300;
  overflow-x:hidden;
  cursor:none;
}
a{color:inherit;text-decoration:none;}
::selection{background:rgba(232,201,122,.25);color:var(--gold2);}


/* ── CANVAS BACKGROUND ── */
#bg{position:fixed;inset:0;z-index:0;}

/* ── NOISE GRAIN ── */
body::after{
  content:'';position:fixed;inset:0;z-index:1;pointer-events:none;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.035'/%3E%3C/svg%3E");
  opacity:.4;
}

/* ── WRAPPER ── */
.wrap{position:relative;z-index:2;max-width:1100px;margin:0 auto;padding:0 2.5rem;}

/* ════════════════════════════
   NAV
════════════════════════════ */
nav{
  position:fixed;top:0;left:0;right:0;z-index:100;
  padding:1.4rem 3rem;
  display:flex;align-items:center;justify-content:space-between;
  transition:background .4s,border .4s;
}
nav.scrolled{
  background:rgba(8,11,18,.85);
  backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border);
}
.nav-logo{
  font-family:var(--serif);
  font-size:1.15rem;
  font-weight:700;
  letter-spacing:.04em;
  background:linear-gradient(90deg,var(--gold),var(--gold2));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  opacity:0;animation:fadeD .6s .2s ease forwards;
}
.nav-menu{display:flex;gap:2.5rem;list-style:none;}
.nav-menu a{
  font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;
  color:var(--muted);transition:color .25s;
  opacity:0;animation:fadeD .6s calc(.1s * var(--i)) ease forwards;
}
.nav-menu a:hover{color:var(--gold);}
.nav-cta{
  padding:.5rem 1.4rem;border-radius:100px;
  background:transparent;border:1px solid var(--gold);
  color:var(--gold);font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;
  transition:background .25s,color .25s,transform .25s;
  opacity:0;animation:fadeD .6s .7s ease forwards;
}
.nav-cta:hover{background:var(--gold);color:var(--night);transform:translateY(-2px);}

/* ════════════════════════════
   HERO
════════════════════════════ */
#hero{
  min-height:100vh;display:flex;align-items:center;
  padding:8rem 0 4rem;position:relative;overflow:hidden;
}
.hero-grid{display:grid;grid-template-columns:1fr 420px;gap:4rem;align-items:center;}

.hero-left{}
.hero-tag{
  display:inline-flex;align-items:center;gap:.6rem;
  font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;
  color:var(--teal);
  border:1px solid rgba(94,207,189,.25);
  padding:.35rem .9rem;border-radius:100px;
  margin-bottom:2rem;
  opacity:0;animation:slideR .7s .3s ease forwards;
}
.hero-tag::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--teal);animation:pulse 2s infinite;}

.hero-h1{
  font-family:var(--serif);
  font-size:clamp(3.2rem,6.5vw,5.5rem);
  font-weight:900;
  line-height:1.05;
  letter-spacing:-.03em;
  margin-bottom:1.5rem;
}
.hero-h1 .line{display:block;overflow:hidden;}
.hero-h1 .line span{
  display:block;
  opacity:0;transform:translateY(110%);
  animation:lineUp .9s ease forwards;
}
.hero-h1 .line:nth-child(1) span{animation-delay:.4s;}
.hero-h1 .line:nth-child(2) span{animation-delay:.55s;}
.hero-h1 .line:nth-child(3) span{animation-delay:.7s;}
.hero-h1 .grad{
  background:linear-gradient(135deg,var(--gold) 0%,var(--rose) 50%,var(--sky) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  background-size:200% auto;animation:gradFlow 5s linear infinite;
}
@keyframes gradFlow{to{background-position:200% center;}}

.hero-sub{
  font-size:1.05rem;color:var(--muted);line-height:1.75;
  max-width:460px;margin-bottom:2.5rem;
  opacity:0;animation:fadeD .8s .9s ease forwards;
}
.hero-sub em{color:var(--gold);font-style:normal;font-weight:500;}

.hero-btns{
  display:flex;gap:1rem;flex-wrap:wrap;
  opacity:0;animation:fadeD .8s 1.1s ease forwards;
}
.btn-glow{
  padding:.75rem 2rem;border-radius:100px;
  background:linear-gradient(135deg,var(--gold),#d4aa55);
  color:var(--night);font-weight:600;font-size:.88rem;
  box-shadow:0 0 30px rgba(232,201,122,.3);
  transition:transform .25s,box-shadow .25s;
}
.btn-glow:hover{transform:translateY(-3px);box-shadow:0 0 50px rgba(232,201,122,.5);}
.btn-ghost{
  padding:.75rem 2rem;border-radius:100px;
  background:var(--glass);border:1px solid var(--border);
  color:var(--ink);font-size:.88rem;
  backdrop-filter:blur(10px);
  transition:transform .25s,border-color .25s,background .25s;
}
.btn-ghost:hover{transform:translateY(-3px);border-color:rgba(255,255,255,.2);background:rgba(255,255,255,.07);}

/* HERO RIGHT — animated card stack */
.hero-right{
  opacity:0;animation:slideL .9s .6s ease forwards;
}
.hero-card-stack{position:relative;height:480px;}
.hcard{
  position:absolute;border-radius:20px;padding:2rem;
  border:1px solid var(--border);
  backdrop-filter:blur(12px);
  transition:transform .4s;
}
.hcard-main{
  background:linear-gradient(135deg,rgba(20,28,48,.9),rgba(13,17,32,.9));
  width:320px;top:60px;left:50%;transform:translateX(-50%);
  animation:float 6s ease-in-out infinite;
}
.hcard-a{
  background:rgba(94,207,189,.08);border-color:rgba(94,207,189,.2);
  width:220px;top:20px;left:0;font-size:.85rem;
  animation:float 7s ease-in-out infinite;animation-delay:-2s;
}
.hcard-b{
  background:rgba(232,122,140,.08);border-color:rgba(232,122,140,.2);
  width:200px;bottom:40px;right:0;font-size:.85rem;
  animation:float 5s ease-in-out infinite;animation-delay:-4s;
}
.hcard-c{
  background:rgba(122,184,232,.08);border-color:rgba(122,184,232,.2);
  width:180px;bottom:80px;left:10px;font-size:.82rem;
  animation:float 8s ease-in-out infinite;animation-delay:-1s;
}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-14px);}}
.hcard-main{transform:translateX(-50%) translateY(0)!important;}
.hcard-main:hover{transform:translateX(-50%) translateY(-8px)!important;}

.card-label{font-size:.65rem;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin-bottom:.5rem;}
.card-value{font-size:1.4rem;font-weight:600;font-family:var(--serif);}
.card-value.gold{color:var(--gold);}
.card-value.teal{color:var(--teal);}
.card-value.rose{color:var(--rose);}
.card-value.sky{color:var(--sky);}
.card-sub{font-size:.8rem;color:var(--muted);margin-top:.2rem;}
.card-avatar{
  width:56px;height:56px;border-radius:50%;
  background:linear-gradient(135deg,var(--gold),var(--rose));
  display:flex;align-items:center;justify-content:center;
  font-size:1.5rem;margin-bottom:1rem;
}
.card-name{font-family:var(--serif);font-size:1.2rem;font-weight:700;margin-bottom:.3rem;}
.card-role{font-size:.82rem;color:var(--teal);}

/* HERO SCROLL HINT */
.scroll-hint{
  position:absolute;bottom:2.5rem;left:50%;transform:translateX(-50%);
  display:flex;flex-direction:column;align-items:center;gap:.5rem;
  opacity:0;animation:fadeD 1s 1.5s ease forwards;
}
.scroll-hint span{font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);}
.scroll-mouse{
  width:22px;height:36px;border:1.5px solid var(--faint);border-radius:12px;
  display:flex;justify-content:center;padding-top:6px;
}
.scroll-dot{width:3px;height:8px;border-radius:2px;background:var(--gold);animation:scrollDot 2s infinite;}
@keyframes scrollDot{0%{transform:translateY(0);opacity:1;}100%{transform:translateY(12px);opacity:0;}}

/* ════════════════════════════
   SECTION BASE
════════════════════════════ */
section{padding:7rem 0;position:relative;}
.sec-eyebrow{
  font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;
  color:var(--gold);display:flex;align-items:center;gap:.75rem;
  margin-bottom:1.25rem;
}
.sec-eyebrow::before{content:'';width:30px;height:1px;background:var(--gold);}
.sec-title{
  font-family:var(--serif);
  font-size:clamp(2rem,4vw,3.2rem);
  font-weight:700;line-height:1.15;letter-spacing:-.02em;
  margin-bottom:1rem;
}
.sec-sub{font-size:.97rem;color:var(--muted);line-height:1.7;max-width:500px;}

/* reveal on scroll */
.reveal{opacity:0;transform:translateY(40px);transition:opacity .7s ease,transform .7s ease;}
.reveal.on{opacity:1;transform:translateY(0);}
.reveal-l{opacity:0;transform:translateX(-40px);transition:opacity .7s ease,transform .7s ease;}
.reveal-l.on{opacity:1;transform:translateX(0);}
.reveal-r{opacity:0;transform:translateX(40px);transition:opacity .7s ease,transform .7s ease;}
.reveal-r.on{opacity:1;transform:translateX(0);}

/* ════════════════════════════
   ABOUT
════════════════════════════ */
#about{background:var(--deep);}
.about-wrap{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center;}
.about-img{
  position:relative;aspect-ratio:4/5;max-width:380px;
}
.about-img-frame{
  width:100%;height:100%;
  background:linear-gradient(135deg,var(--panel),#1a2340);
  border-radius:20px;border:1px solid var(--border);
  display:flex;align-items:center;justify-content:center;
  font-size:7rem;overflow:hidden;position:relative;
}
.about-img-frame::after{
  content:'';position:absolute;inset:0;
  background:linear-gradient(to top,var(--deep) 0%,transparent 60%);
}
.about-deco{
  position:absolute;
  width:100%;height:100%;top:16px;left:16px;
  border:1px solid rgba(232,201,122,.2);border-radius:20px;z-index:-1;
}
.about-spin{
  position:absolute;bottom:-20px;right:-20px;z-index:3;
  width:90px;height:90px;border-radius:50%;
  background:linear-gradient(135deg,var(--gold),#a07830);
  display:flex;align-items:center;justify-content:center;
  font-size:.55rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;
  color:var(--night);text-align:center;line-height:1.4;
  animation:spinBadge 12s linear infinite;padding:.5rem;
}
@keyframes spinBadge{to{transform:rotate(360deg);}}

.about-text .sec-title{margin-bottom:1.5rem;}
.about-text p{font-size:.95rem;color:var(--muted);line-height:1.8;margin-bottom:1.1rem;}
.about-text p strong{color:var(--ink);}
.about-text p em{color:var(--gold);font-style:normal;}

.about-stats{
  display:grid;grid-template-columns:repeat(3,1fr);
  gap:1px;background:var(--border);
  border:1px solid var(--border);border-radius:14px;
  overflow:hidden;margin-top:2rem;
}
.astat{
  background:var(--panel);padding:1.2rem 1rem;text-align:center;
  transition:background .25s;
}
.astat:hover{background:rgba(232,201,122,.06);}
.astat-n{
  font-family:var(--serif);font-size:2rem;font-weight:700;
  color:var(--gold);line-height:1;margin-bottom:.3rem;
}
.astat-l{font-size:.7rem;color:var(--muted);letter-spacing:.05em;}

/* ════════════════════════════
   SKILLS
════════════════════════════ */
#skills{background:var(--night);}
.skills-header{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:end;margin-bottom:3.5rem;}
.skill-cats{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;}
.scat{
  background:var(--panel);border:1px solid var(--border);border-radius:16px;
  padding:1.5rem;position:relative;overflow:hidden;
  transition:transform .3s,border-color .3s,background .3s;
}
.scat::before{
  content:'';position:absolute;inset:0;
  background:radial-gradient(circle at 50% 0%,var(--c,.2) 0%,transparent 70%);
  opacity:0;transition:opacity .4s;
}
.scat:hover{transform:translateY(-6px);border-color:rgba(255,255,255,.14);}
.scat:hover::before{opacity:1;}
.scat.c1{--c:rgba(232,201,122,.12);}
.scat.c2{--c:rgba(94,207,189,.12);}
.scat.c3{--c:rgba(232,122,140,.12);}
.scat.c4{--c:rgba(122,184,232,.12);}
.scat.c5{--c:rgba(180,140,230,.12);}
.scat.c6{--c:rgba(232,160,80,.12);}

.scat-icon{font-size:1.75rem;margin-bottom:.9rem;}
.scat-title{
  font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;
  color:var(--muted);margin-bottom:1rem;
}
.stags{display:flex;flex-wrap:wrap;gap:.4rem;}
.stag{
  font-size:.72rem;padding:.28rem .7rem;border-radius:100px;
  background:rgba(255,255,255,.05);color:var(--muted);
  border:1px solid var(--border);
  transition:all .2s;
}
.stag:hover{background:var(--glass);color:var(--ink);border-color:rgba(255,255,255,.15);transform:scale(1.05);}

/* skill bars */
.skill-bars{display:flex;flex-direction:column;gap:1.1rem;}
.sbar-row{}
.sbar-meta{display:flex;justify-content:space-between;margin-bottom:.45rem;}
.sbar-name{font-size:.85rem;font-weight:500;}
.sbar-pct{font-size:.78rem;color:var(--gold);font-family:var(--serif);}
.sbar-track{height:3px;background:var(--faint);border-radius:2px;overflow:hidden;}
.sbar-fill{
  height:100%;border-radius:2px;
  background:linear-gradient(90deg,var(--gold),var(--rose));
  width:0;transition:width 1.4s cubic-bezier(.16,1,.3,1);
}

/* ════════════════════════════
   EXPERIENCE TIMELINE
════════════════════════════ */
#experience{background:var(--deep);}
.exp-layout{display:grid;grid-template-columns:1fr 2fr;gap:4rem;align-items:start;}
.exp-toc{position:sticky;top:8rem;}
.exp-toc-item{
  padding:.6rem 0;border-bottom:1px solid var(--border);
  font-size:.82rem;color:var(--muted);cursor:pointer;
  transition:color .25s,padding-left .25s;
  display:flex;align-items:center;gap:.5rem;
}
.exp-toc-item.act{color:var(--gold);padding-left:.5rem;}
.exp-toc-item.act::before{content:'→';font-size:.8rem;}

.exp-items{}
.exp-card{
  background:var(--panel);border:1px solid var(--border);border-radius:16px;
  padding:2rem;margin-bottom:1.25rem;
  position:relative;overflow:hidden;
  transition:transform .3s,border-color .3s;
}
.exp-card::after{
  content:'';position:absolute;top:0;left:0;width:3px;height:100%;
  background:linear-gradient(to bottom,var(--gold),var(--rose));
  opacity:0;transition:opacity .3s;
}
.exp-card:hover{transform:translateX(6px);border-color:rgba(255,255,255,.1);}
.exp-card:hover::after{opacity:1;}

.exp-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:.9rem;flex-wrap:wrap;gap:.5rem;}
.exp-role{font-family:var(--serif);font-size:1.1rem;font-weight:700;}
.exp-badge{
  font-size:.65rem;letter-spacing:.12em;text-transform:uppercase;
  padding:.25rem .7rem;border-radius:100px;
  background:rgba(232,201,122,.1);color:var(--gold);border:1px solid rgba(232,201,122,.25);
}
.exp-co{font-size:.88rem;color:var(--teal);margin-bottom:.3rem;font-weight:500;}
.exp-date{font-size:.77rem;color:var(--muted);margin-bottom:1rem;}
.exp-desc{font-size:.88rem;color:var(--muted);line-height:1.7;margin-bottom:1rem;}
.exp-chips{display:flex;flex-wrap:wrap;gap:.4rem;}
.chip{
  font-size:.7rem;padding:.22rem .65rem;border-radius:100px;
  background:rgba(122,184,232,.08);color:var(--sky);
  border:1px solid rgba(122,184,232,.2);
  transition:all .2s;
}
.chip:hover{background:rgba(122,184,232,.15);transform:translateY(-2px);}

/* ════════════════════════════
   PROJECTS
════════════════════════════ */
#projects{background:var(--night);}
.proj-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem;}
.proj-card{
  background:var(--panel);border:1px solid var(--border);border-radius:18px;
  overflow:hidden;position:relative;
  transition:transform .35s,box-shadow .35s,border-color .35s;
  display:flex;flex-direction:column;
}
.proj-card:hover{
  transform:translateY(-8px) scale(1.01);
  box-shadow:0 24px 60px rgba(0,0,0,.5);
  border-color:rgba(255,255,255,.12);
}
.proj-vis{
  height:160px;display:flex;align-items:center;justify-content:center;
  font-size:3.5rem;position:relative;overflow:hidden;
}
.pv1{background:linear-gradient(135deg,#1a1040,#3a1870);}
.pv2{background:linear-gradient(135deg,#0a2038,#1a5060);}
.pv3{background:linear-gradient(135deg,#3a0a18,#701830);}
.pv4{background:linear-gradient(135deg,#1a3010,#306018);}
.pv5{background:linear-gradient(135deg,#2a1810,#604020);}
.pv6{background:linear-gradient(135deg,#0a1838,#183070);}
.proj-vis::after{content:'';position:absolute;inset:0;background:rgba(8,11,18,.25);}
.proj-vis .em{position:relative;z-index:1;filter:drop-shadow(0 0 16px rgba(255,255,255,.25));transition:transform .4s;}
.proj-card:hover .proj-vis .em{transform:scale(1.15) rotate(5deg);}
.proj-body{padding:1.5rem;flex:1;display:flex;flex-direction:column;}
.proj-n{font-size:.65rem;letter-spacing:.15em;text-transform:uppercase;color:var(--gold);margin-bottom:.4rem;}
.proj-title{font-family:var(--serif);font-size:1.1rem;font-weight:700;margin-bottom:.6rem;}
.proj-desc{font-size:.82rem;color:var(--muted);line-height:1.6;flex:1;margin-bottom:1.1rem;}
.proj-foot{
  display:flex;align-items:center;justify-content:space-between;
  border-top:1px solid var(--border);padding-top:.9rem;
}
.proj-tags{display:flex;gap:.35rem;flex-wrap:wrap;}
.ptag{font-size:.65rem;padding:.15rem .5rem;border-radius:100px;background:rgba(255,255,255,.05);color:var(--muted);}
.proj-link{
  font-size:.75rem;color:var(--gold);font-weight:600;
  display:flex;align-items:center;gap:.25rem;
  transition:gap .2s,color .2s;
}
.proj-link:hover{gap:.5rem;color:var(--gold2);}

/* ════════════════════════════
   AWARDS  
════════════════════════════ */
#awards{background:var(--deep);}
.awards-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.aw-card{
  border:1px solid var(--border);border-radius:14px;
  padding:1.5rem 1.75rem;
  display:flex;gap:1.25rem;align-items:flex-start;
  position:relative;overflow:hidden;
  transition:transform .3s,border-color .3s;
  background:var(--panel);
}
.aw-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,var(--gold),transparent);
  opacity:0;transition:opacity .3s;
}
.aw-card:hover{transform:translateY(-4px);border-color:rgba(232,201,122,.2);}
.aw-card:hover::before{opacity:1;}
.aw-icon{font-size:2rem;flex-shrink:0;margin-top:.1rem;}
.aw-title{font-size:.97rem;font-weight:600;color:var(--ink);margin-bottom:.2rem;}
.aw-org{font-size:.8rem;color:var(--gold);margin-bottom:.5rem;font-weight:500;}
.aw-desc{font-size:.82rem;color:var(--muted);line-height:1.6;}

/* ════════════════════════════
   CONTACT
════════════════════════════ */
#contact{background:var(--night);overflow:hidden;}
.contact-inner{text-align:center;max-width:680px;margin:0 auto;}
.contact-big{
  font-family:var(--serif);
  font-size:clamp(3rem,7vw,6rem);
  font-weight:900;line-height:1;letter-spacing:-.03em;
  margin-bottom:1.5rem;
}
.contact-big .word{display:inline-block;}
.cgrad{
  background:linear-gradient(135deg,var(--gold),var(--rose),var(--sky));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  background-size:200% auto;animation:gradFlow 4s linear infinite;
}
.contact-sub{font-size:1.05rem;color:var(--muted);line-height:1.7;margin-bottom:3rem;}
.contact-links{display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;margin-bottom:3rem;}
.clink{
  display:flex;align-items:center;gap:.6rem;
  padding:.75rem 1.5rem;border-radius:100px;
  border:1px solid var(--border);
  font-size:.82rem;color:var(--muted);
  background:var(--glass);backdrop-filter:blur(8px);
  transition:all .25s;
}
.clink:hover{border-color:var(--gold);color:var(--gold);transform:translateY(-3px);}
.clink .ci{font-size:1.1rem;}

/* orbs for contact bg */
.orb{
  position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none;
  animation:orbDrift 8s ease-in-out infinite alternate;
}
.orb1{width:500px;height:500px;background:rgba(232,201,122,.07);top:-150px;right:-100px;animation-delay:0s;}
.orb2{width:350px;height:350px;background:rgba(232,122,140,.07);bottom:-100px;left:-80px;animation-delay:-3s;}
.orb3{width:280px;height:280px;background:rgba(94,207,189,.05);top:50%;left:30%;animation-delay:-5s;}
@keyframes orbDrift{from{transform:translate(0,0)scale(1);}to{transform:translate(30px,-30px)scale(1.1);}}

/* ════════════════════════════
   FOOTER
════════════════════════════ */
footer{
  padding:2rem 3rem;
  display:flex;align-items:center;justify-content:space-between;
  border-top:1px solid var(--border);
  font-size:.75rem;color:var(--muted);
  position:relative;z-index:2;
}

/* ════════════════════════════
   GLOBAL KEYFRAMES
════════════════════════════ */
@keyframes fadeD{from{opacity:0;}to{opacity:1;}}
@keyframes slideR{from{opacity:0;transform:translateX(-20px);}to{opacity:1;transform:translateX(0);}}
@keyframes slideL{from{opacity:0;transform:translateX(20px);}to{opacity:1;transform:translateX(0);}}
@keyframes lineUp{from{opacity:0;transform:translateY(110%);}to{opacity:1;transform:translateY(0);}}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.4;transform:scale(1.6);}}

/* ════════════════════════════
   MARQUEE STRIP
════════════════════════════ */
.marquee-strip{
  overflow:hidden;padding:.9rem 0;
  border-top:1px solid var(--border);border-bottom:1px solid var(--border);
  background:var(--panel);position:relative;z-index:2;
}
.marquee-track{
  display:flex;gap:3rem;white-space:nowrap;
  animation:marquee 22s linear infinite;
}
.marquee-track:hover{animation-play-state:paused;}
.mi{
  font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;
  color:rgba(255,255,255,.15);display:flex;align-items:center;gap:.75rem;flex-shrink:0;
}
.mi .dot{color:var(--gold);font-size:1rem;}
@keyframes marquee{from{transform:translateX(0);}to{transform:translateX(-50%);}}

/* ════════════════════════════
   RESPONSIVE
════════════════════════════ */
@media(max-width:1024px){
  .hero-grid{grid-template-columns:1fr;}.hero-right{display:none;}
  .about-wrap{grid-template-columns:1fr;}.about-img{display:none;}
  .proj-grid{grid-template-columns:1fr 1fr;}
  .exp-layout{grid-template-columns:1fr;}.exp-toc{display:none;}
  .skills-header{grid-template-columns:1fr;}
  .skill-cats{grid-template-columns:1fr 1fr;}
}
@media(max-width:640px){
  .wrap{padding:0 1.25rem;}
  nav{padding:1rem 1.5rem;}.nav-menu{display:none;}
  .proj-grid{grid-template-columns:1fr;}
  .awards-grid{grid-template-columns:1fr;}
  .skill-cats{grid-template-columns:1fr;}
  footer{flex-direction:column;gap:.5rem;text-align:center;}
}
</style>
</head>
<body>

<!-- CURSOR -->
<div id="cur"></div>
<div id="cur2"></div>

<!-- CANVAS STARFIELD -->
<canvas id="bg"></canvas>

<!-- NAV -->
<nav id="nav">
  <div class="nav-logo">YN.</div><!-- ✏️ initials -->
  <ul class="nav-menu">
    <li style="--i:1"><a href="#about">About</a></li>
    <li style="--i:2"><a href="#skills">Skills</a></li>
    <li style="--i:3"><a href="#experience">Work</a></li>
    <li style="--i:4"><a href="#projects">Projects</a></li>
    <li style="--i:5"><a href="#awards">Awards</a></li>
  </ul>
  <a href="#contact" class="nav-cta">Hire Me</a>
</nav>

<!-- ════ HERO ════ -->
<section id="hero">
  <div class="wrap">
    <div class="hero-grid">
      <div class="hero-left">
        <div class="hero-tag">✦ Available for opportunities</div><!-- ✏️ -->
        <h1 class="hero-h1">
          <span class="line"><span>Your</span></span>
          <span class="line"><span>Full <span class="grad">Name</span></span></span><!-- ✏️ -->
          <span class="line"><span style="font-size:55%">— engineer &amp; builder</span></span>
        </h1>
        <p class="hero-sub">
          I build things for the web — <em>fast, elegant, thoughtful</em>. CS student at Your University, shipping production code and interesting side projects.<!-- ✏️ -->
        </p>
        <div class="hero-btns">
          <a href="#projects" class="btn-glow">See My Work</a>
          <a href="#contact" class="btn-ghost">Get In Touch</a>
        </div>
      </div>

      <div class="hero-right">
        <div class="hero-card-stack">
          <div class="hcard hcard-a">
            <div class="card-label">Experience</div>
            <div class="card-value teal">4+ Yrs</div>
            <div class="card-sub">Coding since age 14</div>
          </div>
          <div class="hcard hcard-main">
            <div class="card-avatar">👨‍💻</div><!-- ✏️ -->
            <div class="card-name">Your Name</div><!-- ✏️ -->
            <div class="card-role">Full-Stack · ML · Design</div><!-- ✏️ -->
            <br>
            <div style="font-size:.78rem;color:var(--muted);line-height:1.6">Computer Science<br>Your University, 20XX</div><!-- ✏️ -->
          </div>
          <div class="hcard hcard-b">
            <div class="card-label">Projects</div>
            <div class="card-value rose">12+</div>
            <div class="card-sub">Shipped &amp; live</div>
          </div>
          <div class="hcard hcard-c">
            <div class="card-label">Internships</div>
            <div class="card-value sky">5×</div>
            <div class="card-sub">Top tech companies</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="scroll-hint">
    <span>Scroll</span>
    <div class="scroll-mouse"><div class="scroll-dot"></div></div>
  </div>
</section>

<!-- MARQUEE -->
<div class="marquee-strip">
  <div class="marquee-track">
    <span class="mi">React <span class="dot">✦</span></span>
    <span class="mi">Node.js <span class="dot">✦</span></span>
    <span class="mi">Python <span class="dot">✦</span></span>
    <span class="mi">Machine Learning <span class="dot">✦</span></span>
    <span class="mi">AWS <span class="dot">✦</span></span>
    <span class="mi">TypeScript <span class="dot">✦</span></span>
    <span class="mi">UI/UX Design <span class="dot">✦</span></span>
    <span class="mi">Docker <span class="dot">✦</span></span>
    <span class="mi">GraphQL <span class="dot">✦</span></span>
    <span class="mi">PostgreSQL <span class="dot">✦</span></span>
    <!-- duplicate -->
    <span class="mi">React <span class="dot">✦</span></span>
    <span class="mi">Node.js <span class="dot">✦</span></span>
    <span class="mi">Python <span class="dot">✦</span></span>
    <span class="mi">Machine Learning <span class="dot">✦</span></span>
    <span class="mi">AWS <span class="dot">✦</span></span>
    <span class="mi">TypeScript <span class="dot">✦</span></span>
    <span class="mi">UI/UX Design <span class="dot">✦</span></span>
    <span class="mi">Docker <span class="dot">✦</span></span>
    <span class="mi">GraphQL <span class="dot">✦</span></span>
    <span class="mi">PostgreSQL <span class="dot">✦</span></span>
  </div>
</div>

<!-- ════ ABOUT ════ -->
<section id="about">
  <div class="wrap">
    <div class="about-wrap">
      <div class="about-img reveal-l">
        <div class="about-img-frame">👨‍💻</div><!-- ✏️ replace with <img> -->
        <div class="about-deco"></div>
        <div class="about-spin">Open<br>to<br>Work</div><!-- ✏️ -->
      </div>

      <div class="about-text reveal-r">
        <div class="sec-eyebrow">About Me</div>
        <h2 class="sec-title">The person behind<br><em style="font-style:italic;color:var(--gold)">the code.</em></h2>
        <!-- ✏️ YOUR BIO -->
        <p>I'm a <strong>Computer Science student</strong> with a deep love for building — from pixel-perfect UIs to distributed backend systems. I believe software is both an art and an engineering discipline.</p>
        <p>My journey started reverse-engineering games at 14. Today I'm shipping <em>production applications</em> used by thousands, with internship stints at some of the world's most exciting tech companies.</p>
        <p>When I'm not coding you'll find me in open-source, exploring generative art, or brewing the perfect cup of coffee that powers 90% of my commits.</p>

        <div class="about-stats">
          <div class="astat"><div class="astat-n" data-count="4">0</div><div class="astat-l">Years coding</div></div>
          <div class="astat"><div class="astat-n" data-count="12">0</div><div class="astat-l">Projects shipped</div></div>
          <div class="astat"><div class="astat-n" data-count="5">0</div><div class="astat-l">Internships</div></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ════ SKILLS ════ -->
<section id="skills">
  <div class="wrap">
    <div class="skills-header reveal">
      <div>
        <div class="sec-eyebrow">Skills</div>
        <h2 class="sec-title">What I work<br>with daily.</h2>
      </div>
      <div class="skill-bars" id="skillBars">
        <!-- ✏️ edit names and percentages -->
        <div class="sbar-row"><div class="sbar-meta"><span class="sbar-name">Full-Stack Dev</span><span class="sbar-pct">92%</span></div><div class="sbar-track"><div class="sbar-fill" data-w="92"></div></div></div>
        <div class="sbar-row"><div class="sbar-meta"><span class="sbar-name">Machine Learning</span><span class="sbar-pct">80%</span></div><div class="sbar-track"><div class="sbar-fill" data-w="80"></div></div></div>
        <div class="sbar-row"><div class="sbar-meta"><span class="sbar-name">System Design</span><span class="sbar-pct">75%</span></div><div class="sbar-track"><div class="sbar-fill" data-w="75"></div></div></div>
        <div class="sbar-row"><div class="sbar-meta"><span class="sbar-name">UI/UX Design</span><span class="sbar-pct">70%</span></div><div class="sbar-track"><div class="sbar-fill" data-w="70"></div></div></div>
        <div class="sbar-row"><div class="sbar-meta"><span class="sbar-name">DevOps / Cloud</span><span class="sbar-pct">68%</span></div><div class="sbar-track"><div class="sbar-fill" data-w="68"></div></div></div>
      </div>
    </div>

    <div class="skill-cats reveal">
      <!-- ✏️ add/remove category cards -->
      <div class="scat c1"><div class="scat-icon">⚡</div><div class="scat-title">Frontend</div><div class="stags"><span class="stag">React</span><span class="stag">Next.js</span><span class="stag">TypeScript</span><span class="stag">Tailwind</span><span class="stag">Three.js</span></div></div>
      <div class="scat c2"><div class="scat-icon">🛠</div><div class="scat-title">Backend</div><div class="stags"><span class="stag">Node.js</span><span class="stag">Python</span><span class="stag">FastAPI</span><span class="stag">GraphQL</span><span class="stag">Postgres</span></div></div>
      <div class="scat c3"><div class="scat-icon">🤖</div><div class="scat-title">AI / ML</div><div class="stags"><span class="stag">PyTorch</span><span class="stag">HuggingFace</span><span class="stag">LangChain</span><span class="stag">OpenCV</span></div></div>
      <div class="scat c4"><div class="scat-icon">☁️</div><div class="scat-title">Cloud</div><div class="stags"><span class="stag">AWS</span><span class="stag">GCP</span><span class="stag">Docker</span><span class="stag">Kubernetes</span><span class="stag">CI/CD</span></div></div>
      <div class="scat c5"><div class="scat-icon">🎨</div><div class="scat-title">Design</div><div class="stags"><span class="stag">Figma</span><span class="stag">Framer</span><span class="stag">Design Systems</span><span class="stag">Prototyping</span></div></div>
      <div class="scat c6"><div class="scat-icon">🗄</div><div class="scat-title">Databases</div><div class="stags"><span class="stag">MongoDB</span><span class="stag">Redis</span><span class="stag">Supabase</span><span class="stag">Prisma</span></div></div>
    </div>
  </div>
</section>

<!-- ════ EXPERIENCE ════ -->
<section id="experience">
  <div class="wrap">
    <div class="sec-eyebrow reveal">Experience</div>
    <h2 class="sec-title reveal">Where I've worked.</h2>
    <br>
    <div class="exp-layout">
      <div class="exp-toc reveal-l">
        <div class="exp-toc-item act">Google</div>
        <div class="exp-toc-item">Stripe</div>
        <div class="exp-toc-item">Figma</div>
        <div class="exp-toc-item">Luma AI</div>
        <div class="exp-toc-item">MIT CSAIL</div>
      </div>

      <div class="exp-items reveal-r">
        <!-- ✏️ copy this card for each job -->
        <div class="exp-card">
          <div class="exp-top">
            <div class="exp-role">Software Engineering Intern</div>
            <div class="exp-badge">Google</div>
          </div>
          <div class="exp-co">Google Cloud · Mountain View, CA</div>
          <div class="exp-date">Jun 2024 – Sep 2024</div>
          <div class="exp-desc">Built a real-time data pipeline processing 2M+ events/day for Cloud Monitoring. Reduced alert latency by 40% through optimised Pub/Sub architecture. Shipped a new dashboard feature used by 10K+ customers.</div>
          <div class="exp-chips"><span class="chip">Go</span><span class="chip">Pub/Sub</span><span class="chip">BigQuery</span><span class="chip">Kubernetes</span><span class="chip">Angular</span></div>
        </div>

        <div class="exp-card">
          <div class="exp-top">
            <div class="exp-role">Full-Stack Engineering Intern</div>
            <div class="exp-badge">Stripe</div>
          </div>
          <div class="exp-co">Stripe · San Francisco, CA</div>
          <div class="exp-date">Jun 2023 – Aug 2023</div>
          <div class="exp-desc">Redesigned the merchant onboarding flow, cutting time-to-first-payment by 35%. Built a fraud detection microservice using ML that flagged $2M+ in suspicious transactions.</div>
          <div class="exp-chips"><span class="chip">React</span><span class="chip">Ruby on Rails</span><span class="chip">TensorFlow</span><span class="chip">PostgreSQL</span></div>
        </div>

        <div class="exp-card">
          <div class="exp-top">
            <div class="exp-role">Frontend Engineering Intern</div>
            <div class="exp-badge">Figma</div>
          </div>
          <div class="exp-co">Figma · Remote</div>
          <div class="exp-date">Jan 2023 – Apr 2023</div>
          <div class="exp-desc">Contributed to the canvas rendering engine. Improved stroke performance by 25% for large documents and shipped a new vector tool to public beta.</div>
          <div class="exp-chips"><span class="chip">TypeScript</span><span class="chip">WebGL</span><span class="chip">C++</span><span class="chip">Canvas API</span></div>
        </div>

        <div class="exp-card">
          <div class="exp-top">
            <div class="exp-role">ML Engineering Intern</div>
            <div class="exp-badge">Luma AI</div>
          </div>
          <div class="exp-co">Luma AI · San Francisco, CA</div>
          <div class="exp-date">May 2022 – Aug 2022</div>
          <div class="exp-desc">Trained NeRF models for 3D scene reconstruction. Reduced inference time by 60% through quantisation. Built the Python SDK used by 500+ beta users.</div>
          <div class="exp-chips"><span class="chip">Python</span><span class="chip">PyTorch</span><span class="chip">CUDA</span><span class="chip">NeRF</span></div>
        </div>

        <div class="exp-card">
          <div class="exp-top">
            <div class="exp-role">Undergraduate Research Assistant</div>
            <div class="exp-badge">Research</div>
          </div>
          <div class="exp-co">MIT CSAIL · Cambridge, MA</div>
          <div class="exp-date">Sep 2021 – Dec 2022</div>
          <div class="exp-desc">Conducted research on adversarial robustness in large language models. Co-authored a paper accepted at NeurIPS 2022 with 200+ citations.</div>
          <div class="exp-chips"><span class="chip">Python</span><span class="chip">Transformers</span><span class="chip">NLP</span><span class="chip">LaTeX</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ════ PROJECTS ════ -->
<section id="projects">
  <div class="wrap">
    <div class="sec-eyebrow reveal">Projects</div>
    <h2 class="sec-title reveal">Things I've built.</h2>
    <br><br>
    <div class="proj-grid">
      <!-- ✏️ copy cards -->
      <div class="proj-card reveal">
        <div class="proj-vis pv1"><span class="em">🌐</span></div>
        <div class="proj-body">
          <div class="proj-n">001</div>
          <div class="proj-title">NovaDeploy</div>
          <div class="proj-desc">A Vercel-like deployment platform for containerised apps with auto-scaling, custom domains, and real-time build logs. 10K+ monthly deployments.</div>
          <div class="proj-foot">
            <div class="proj-tags"><span class="ptag">Next.js</span><span class="ptag">Docker</span><span class="ptag">AWS</span></div>
            <a href="#" class="proj-link">View ↗</a>
          </div>
        </div>
      </div>

      <div class="proj-card reveal" style="transition-delay:.1s">
        <div class="proj-vis pv2"><span class="em">🧠</span></div>
        <div class="proj-body">
          <div class="proj-n">002</div>
          <div class="proj-title">MindMap AI</div>
          <div class="proj-desc">Converts any document into interactive knowledge graphs with spaced-repetition quizzes. 5K+ students use it to study smarter every day.</div>
          <div class="proj-foot">
            <div class="proj-tags"><span class="ptag">React</span><span class="ptag">OpenAI</span><span class="ptag">D3.js</span></div>
            <a href="#" class="proj-link">View ↗</a>
          </div>
        </div>
      </div>

      <div class="proj-card reveal" style="transition-delay:.2s">
        <div class="proj-vis pv3"><span class="em">🩺</span></div>
        <div class="proj-body">
          <div class="proj-n">003</div>
          <div class="proj-title">MediScan</div>
          <div class="proj-desc">Computer vision system detecting diabetic retinopathy from fundus images with 94% accuracy. Won 1st place at HackMIT 2023 among 400+ teams.</div>
          <div class="proj-foot">
            <div class="proj-tags"><span class="ptag">PyTorch</span><span class="ptag">FastAPI</span><span class="ptag">ResNet</span></div>
            <a href="#" class="proj-link">Paper ↗</a>
          </div>
        </div>
      </div>

      <div class="proj-card reveal" style="transition-delay:.1s">
        <div class="proj-vis pv4"><span class="em">📊</span></div>
        <div class="proj-body">
          <div class="proj-n">004</div>
          <div class="proj-title">DataFlow</div>
          <div class="proj-desc">Open-source ETL pipeline builder with drag-and-drop UI connecting 50+ data sources. 2K+ GitHub stars from the developer community.</div>
          <div class="proj-foot">
            <div class="proj-tags"><span class="ptag">Python</span><span class="ptag">React</span><span class="ptag">Postgres</span></div>
            <a href="#" class="proj-link">GitHub ↗</a>
          </div>
        </div>
      </div>

      <div class="proj-card reveal" style="transition-delay:.2s">
        <div class="proj-vis pv5"><span class="em">🎮</span></div>
        <div class="proj-body">
          <div class="proj-n">005</div>
          <div class="proj-title">Pixelverse</div>
          <div class="proj-desc">Multiplayer browser game with WebSockets supporting 200 concurrent players. Features procedurally generated dungeons and global leaderboards.</div>
          <div class="proj-foot">
            <div class="proj-tags"><span class="ptag">Canvas</span><span class="ptag">Socket.io</span><span class="ptag">Node</span></div>
            <a href="#" class="proj-link">Play ↗</a>
          </div>
        </div>
      </div>

      <div class="proj-card reveal" style="transition-delay:.3s">
        <div class="proj-vis pv6"><span class="em">💰</span></div>
        <div class="proj-body">
          <div class="proj-n">006</div>
          <div class="proj-title">CryptoLens</div>
          <div class="proj-desc">Real-time DeFi portfolio tracker with on-chain analytics, MEV protection alerts, and tax loss harvesting suggestions across 12 chains.</div>
          <div class="proj-foot">
            <div class="proj-tags"><span class="ptag">TypeScript</span><span class="ptag">Ethers.js</span><span class="ptag">Redis</span></div>
            <a href="#" class="proj-link">Live ↗</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ════ AWARDS ════ -->
<section id="awards">
  <div class="wrap">
    <div class="sec-eyebrow reveal">Recognition</div>
    <h2 class="sec-title reveal">Awards &amp; highlights.</h2>
    <br><br>
    <div class="awards-grid">
      <!-- ✏️ copy aw-card blocks -->
      <div class="aw-card reveal"><div class="aw-icon">🥇</div><div><div class="aw-title">1st Place — HackMIT 2023</div><div class="aw-org">MIT · Oct 2023</div><div class="aw-desc">Won among 400+ teams for MediScan, an AI retinal disease detection system with 94% diagnostic accuracy.</div></div></div>
      <div class="aw-card reveal" style="transition-delay:.1s"><div class="aw-icon">📜</div><div><div class="aw-title">NeurIPS 2022 Paper</div><div class="aw-org">Neural Information Processing Systems · Dec 2022</div><div class="aw-desc">Co-authored a paper on adversarial perturbations in transformer attention mechanisms. 200+ citations.</div></div></div>
      <div class="aw-card reveal" style="transition-delay:.1s"><div class="aw-icon">🎓</div><div><div class="aw-title">MIT Presidential Fellowship</div><div class="aw-org">MIT · 2021</div><div class="aw-desc">Awarded to the top 2% of incoming Computer Science students based on academic achievement.</div></div></div>
      <div class="aw-card reveal" style="transition-delay:.2s"><div class="aw-icon">🏆</div><div><div class="aw-title">Google Code Jam Finalist</div><div class="aw-org">Google · 2023</div><div class="aw-desc">Reached top 500 globally out of 30,000+ participants in one of the world's toughest coding contests.</div></div></div>
      <div class="aw-card reveal" style="transition-delay:.2s"><div class="aw-icon">⭐</div><div><div class="aw-title">GitHub Star Developer</div><div class="aw-org">GitHub · 2024</div><div class="aw-desc">Recognised for outstanding open-source contributions. DataFlow reached 2K+ stars and 150+ forks.</div></div></div>
      <div class="aw-card reveal" style="transition-delay:.3s"><div class="aw-icon">🌟</div><div><div class="aw-title">Forbes 30 Under 30 Nominee</div><div class="aw-org">Forbes · 2024</div><div class="aw-desc">Nominated in Technology for developer tools used by 15,000+ engineers and open-source infrastructure work.</div></div></div>
    </div>
  </div>
</section>

<!-- ════ CONTACT ════ -->
<section id="contact" style="position:relative;overflow:hidden;">
  <div class="orb orb1"></div>
  <div class="orb orb2"></div>
  <div class="orb orb3"></div>
  <div class="wrap">
    <div class="contact-inner">
      <div class="sec-eyebrow reveal" style="justify-content:center;">Contact</div>
      <div class="contact-big reveal">
        Let's build<br><span class="cgrad">something</span><br>great.
      </div>
      <p class="contact-sub reveal">I'm always open to exciting opportunities, collaborations, or just a good chat about tech and ideas.</p>
      <div class="contact-links reveal">
        <!-- ✏️ your links -->
        <a href="mailto:you@email.com" class="clink"><span class="ci">✉</span> you@email.com</a>
        <a href="#" class="clink"><span class="ci">💼</span> LinkedIn</a>
        <a href="#" class="clink"><span class="ci">🐙</span> GitHub</a>
        <a href="#" class="clink"><span class="ci">𝕏</span> Twitter</a>
      </div>
      <a href="#" class="btn-glow reveal">Download Résumé ↓</a>
    </div>
  </div>
</section>

<footer>
  <span>© 2025 Your Name</span><!-- ✏️ -->
  <span>Designed &amp; built from scratch ✦</span>
</footer>

<script>
/* ── CURSOR ── */
const cur=document.getElementById('cur'),cur2=document.getElementById('cur2');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cur.style.transform=`translate(${mx-5}px,${my-5}px)`;
});
(function loop(){
  rx+=(mx-rx-18)*.13;ry+=(my-ry-18)*.13;
  cur2.style.transform=`translate(${rx}px,${ry}px)`;
  requestAnimationFrame(loop);
})();
document.querySelectorAll('a,button,.scat,.proj-card,.aw-card,.exp-card,.stag,.chip').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('hovering'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('hovering'));
});

/* ── NAV SCROLL ── */
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',scrollY>60);
});

/* ── CANVAS STARFIELD ── */
const canvas=document.getElementById('bg');
const ctx=canvas.getContext('2d');
let W,H,stars=[];
function resize(){
  W=canvas.width=window.innerWidth;
  H=canvas.height=window.innerHeight;
}
resize();window.addEventListener('resize',resize);
function Star(){
  this.x=Math.random()*W;this.y=Math.random()*H;
  this.r=Math.random()*.9+.1;
  this.vx=(Math.random()-.5)*.12;this.vy=(Math.random()-.5)*.12;
  this.a=Math.random();
}
for(let i=0;i<180;i++)stars.push(new Star());
// a few larger glowing ones
const glows=Array.from({length:6},(_,i)=>({
  x:Math.random()*W,y:Math.random()*H,
  r:Math.random()*2+1,a:Math.random()*.5+.1,
  vx:(Math.random()-.5)*.06,vy:(Math.random()-.5)*.06,
}));

let mouseStarX=W/2,mouseStarY=H/2;
document.addEventListener('mousemove',e=>{mouseStarX=e.clientX;mouseStarY=e.clientY;});

function drawFrame(){
  ctx.clearRect(0,0,W,H);
  // draw connections
  for(let i=0;i<stars.length;i++){
    for(let j=i+1;j<stars.length;j++){
      const dx=stars[i].x-stars[j].x,dy=stars[i].y-stars[j].y;
      const d=Math.sqrt(dx*dx+dy*dy);
      if(d<110){
        ctx.beginPath();
        ctx.strokeStyle=`rgba(232,201,122,${(1-d/110)*.07})`;
        ctx.lineWidth=.4;
        ctx.moveTo(stars[i].x,stars[i].y);
        ctx.lineTo(stars[j].x,stars[j].y);
        ctx.stroke();
      }
    }
    // mouse repel
    const dx=stars[i].x-mouseStarX,dy=stars[i].y-mouseStarY;
    const d=Math.sqrt(dx*dx+dy*dy);
    if(d<120){const f=.3*(1-d/120);stars[i].vx+=dx/d*f;stars[i].vy+=dy/d*f;}
    stars[i].vx*=.99;stars[i].vy*=.99;
    stars[i].x+=stars[i].vx;stars[i].y+=stars[i].vy;
    if(stars[i].x<0)stars[i].x=W;if(stars[i].x>W)stars[i].x=0;
    if(stars[i].y<0)stars[i].y=H;if(stars[i].y>H)stars[i].y=0;
    // draw
    ctx.beginPath();
    ctx.arc(stars[i].x,stars[i].y,stars[i].r,0,Math.PI*2);
    ctx.fillStyle=`rgba(240,238,232,${stars[i].a*.6})`;
    ctx.fill();
  }
  glows.forEach(g=>{
    g.x+=g.vx;g.y+=g.vy;
    if(g.x<0)g.x=W;if(g.x>W)g.x=0;
    if(g.y<0)g.y=H;if(g.y>H)g.y=0;
    const grad=ctx.createRadialGradient(g.x,g.y,0,g.x,g.y,14);
    grad.addColorStop(0,`rgba(232,201,122,${g.a})`);
    grad.addColorStop(1,'transparent');
    ctx.beginPath();ctx.arc(g.x,g.y,14,0,Math.PI*2);
    ctx.fillStyle=grad;ctx.fill();
  });
  requestAnimationFrame(drawFrame);
}
drawFrame();

/* ── SCROLL REVEAL ── */
const revObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on');});
},{threshold:.1});
document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el=>revObs.observe(el));

/* ── COUNTER ANIMATION ── */
function animCount(el,target){
  let n=0;const step=target/(1200/16);
  const t=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(t);}el.textContent=Math.floor(n)+'+';},16);
}
let counted=false;
const cObs=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting&&!counted){
    counted=true;
    document.querySelectorAll('[data-count]').forEach(el=>animCount(el,+el.dataset.count));
  }
},{threshold:.5});
const firstStat=document.querySelector('[data-count]');
if(firstStat)cObs.observe(firstStat.closest('.about-stats'));

/* ── SKILL BAR ANIMATION ── */
const barObs=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){
    document.querySelectorAll('.sbar-fill').forEach(b=>{b.style.width=b.dataset.w+'%';});
    barObs.disconnect();
  }
},{threshold:.3});
const barsEl=document.getElementById('skillBars');
if(barsEl)barObs.observe(barsEl);

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}
  });
});

/* ── EXP TOC HIGHLIGHT ── */
const tocItems=document.querySelectorAll('.exp-toc-item');
const expCards=document.querySelectorAll('.exp-card');
const tocObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const idx=[...expCards].indexOf(e.target);
      tocItems.forEach(t=>t.classList.remove('act'));
      if(tocItems[idx])tocItems[idx].classList.add('act');
    }
  });
},{threshold:.6});
expCards.forEach(c=>tocObs.observe(c));
</script>
</body>
</html>
