export default function Page(){
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <span className="badge">GENYON — Day & Night biological system</span>
          <h1>GENYON is not a supplement. It’s an <i>organic algorithm</i>.</h1>
          <p className="sub">Science, AI & nature — evolving inside your body.</p>
          <div className="cta">
            <a className="btn btnP" href="#pre">Pre‑order Now</a>
            <a className="btn btnG" href="#b2b">B2B Partner — NDA</a>
          </div>
        </div>
      </section>

      {/* FRASCOS */}
      <section className="section">
        <div className="container">
          <figure className="center">
            <img src="/bottles.jpg" alt="GENYON SlimPro + ResetPro" />
          </figure>
        </div>
      </section>

      {/* DAY & NIGHT */}
      <section className="section">
        <div className="container grid two">
          <div className="card">
            <h2 style={{marginTop:0}}>SlimPro — Morning Formula</h2>
            <p className="sub" style={{margin:'6px 0 14px'}}>GLP‑1 natural activation for accelerated weight loss.</p>
            <ul>
              <li><b>Activate GLP‑1 (satiety)</b> — lower appetite & cravings</li>
              <li><b>Metabolic acceleration</b> — EGCG + Capsiate® thermogenesis</li>
              <li><b>Block sugars & fat</b> — Berberine HCl + Eriocitrin</li>
              <li><b>Satiety signal</b> — satiogenic peptides + 1 g glucomannan (EFSA)</li>
              <li><b>Human data</b> — Morosil® abdominal fat ↓; Bioperine® absorption ↑</li>
            </ul>
          </div>
          <div className="card">
            <h2 style={{marginTop:0}}>ResetPro — Night Formula</h2>
            <p className="sub" style={{margin:'6px 0 14px'}}>Microbiome regeneration & deep anti‑inflammation.</p>
            <ul>
              <li><b>Rebuild microbiota</b> — B. longum BB536 + inulin/FOS</li>
              <li><b>Repair gut barrier</b> — L‑glutamine (TR) + microencapsulated butyrate</li>
              <li><b>Anti‑inflammation system‑wide</b> — Curcumin NovaSOL®, Quercetin phytosome, Resveratrol</li>
              <li><b>Night recovery</b> — sirtuin activation; better metabolism & sleep</li>
              <li><b>Immune & hormonal support</b> — Zinc bisglycinate</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PREORDER CTA */}
      <section id="pre" className="section">
        <div className="container">
          <div className="card" style={{textAlign:'center'}}>
            <h3 style={{marginTop:0}}>Ready to activate your GLP‑1 — naturally?</h3>
            <p className="sub">Join the priority list. We'll notify you before the first production batch ships.</p>
            <form action="https://formspree.io/f/xbjwzqyz" method="POST" style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
              <input name="email" type="email" required placeholder="Your best email"
                     style={{padding:'12px 14px',borderRadius:12,border:'1px solid var(--stroke)',background:'transparent',color:'var(--ink)'}}/>
              <button className="btn btnP" type="submit">Join the list</button>
            </form>
          </div>
        </div>
      </section>

      {/* B2B SECTION */}
      <section id="b2b" className="section">
        <div className="container">
          <div className="card">
            <h3 style={{marginTop:0}}>B2B Partner — NDA</h3>
            <p className="sub">For distributors, clinics, labs and investors — request our technical dossier under NDA.</p>
            <form action="https://formspree.io/f/xbjwzqyz" method="POST" style={{display:'grid',gap:12,maxWidth:680}}>
              <input name="name" placeholder="Company / Contact" required
                     style={{padding:'12px 14px',borderRadius:12,border:'1px solid var(--stroke)',background:'transparent',color:'var(--ink)'}}/>
              <input name="email" type="email" placeholder="Work email" required
                     style={{padding:'12px 14px',borderRadius:12,border:'1px solid var(--stroke)',background:'transparent',color:'var(--ink)'}}/>
              <textarea name="message" rows={4} placeholder="Tell us about you / market"
                        style={{padding:'12px 14px',borderRadius:12,border:'1px solid var(--stroke)',background:'transparent',color:'var(--ink)'}}/>
              <button className="btn btnP" type="submit">Request NDA + Dossier</button>
            </form>
          </div>
        </div>
      </section>

      <footer>
        <div className="container" style={{display:'flex',justifyContent:'space-between',gap:12,flexWrap:'wrap'}}>
          <span>© {new Date().getFullYear()} GENYON</span>
          <span>GMP • ISO • 100% Natural • Vegetable capsules</span>
        </div>
      </footer>
    </main>
  );
}