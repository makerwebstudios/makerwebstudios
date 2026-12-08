// One-screen homepage (2026-12-08). What Maker Web Studios does + how to reach Guillermo.
// No prices on the site by decision (decisions/log.md, 2026-12-08). Fits one viewport, no scroll.
const CSS = `
  .op1{--ink:#0F172A;--clay:#FF6B00;--clay-d:#E65A00;--oat:#F6F7F9;--soft:#475569;--line:#E2E8F0;
    min-height:100svh;display:flex;flex-direction:column;background:var(--oat);color:var(--ink);
    font-family:'Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
  .op1 *{box-sizing:border-box;margin:0;padding:0}
  .op1 a{color:inherit}
  .op1 .in{width:100%;max-width:1120px;margin:0 auto;padding:0 clamp(16px,4vw,40px)}
  .op1 header{padding:clamp(14px,3vh,28px) 0 0}
  .op1 .brand{display:flex;align-items:center;gap:10px;font:800 clamp(17px,2vw,20px)/1 'Outfit',sans-serif;letter-spacing:-.015em;text-decoration:none}
  .op1 .brand img{width:clamp(30px,4vh,38px);height:auto}
  .op1 main{flex:1;display:flex;align-items:center;padding:clamp(14px,3vh,40px) 0}
  .op1 .grid{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(14px,2.6vh,40px);align-items:center}
  .op1 .grid>*{min-width:0}
  @media(min-width:900px){.op1 .grid{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:56px}}
  .op1 .ey{font:500 clamp(10.5px,1.5vh,12.5px)/1.3 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--clay-d)}
  .op1 h1{font:800 clamp(30px,min(6.2vw,7vh),64px)/1.02 'Archivo',sans-serif;letter-spacing:-.025em;margin-top:clamp(8px,1.4vh,14px);overflow-wrap:break-word;hyphens:none}
  .op1 h1 span{color:var(--clay)}
  .op1 .sub{font-size:clamp(15px,2.1vh,18.5px);line-height:1.5;color:var(--soft);margin-top:clamp(8px,1.6vh,16px);max-width:46ch}
  .op1 ul{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:clamp(6px,1.2vh,12px) 18px;margin-top:clamp(12px,2.4vh,24px)}
  .op1 li{display:flex;gap:8px;align-items:flex-start;font-size:clamp(13.5px,1.9vh,16px);line-height:1.35;font-weight:600}
  .op1 li::before{content:"";flex:0 0 8px;height:8px;margin-top:.42em;border-radius:2px;background:var(--clay)}
  .op1 .card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:clamp(16px,3vh,30px);box-shadow:0 18px 40px -28px rgba(15,23,42,.35)}
  .op1 .card h2{font:800 clamp(19px,2.8vh,24px)/1.15 'Archivo',sans-serif;letter-spacing:-.015em}
  .op1 .card p{font-size:clamp(13.5px,1.8vh,15px);color:var(--soft);margin-top:6px;line-height:1.45}
  .op1 .acts{display:grid;gap:clamp(8px,1.3vh,12px);margin-top:clamp(12px,2.2vh,20px)}
  .op1 .cta{display:flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 18px;border-radius:999px;
    font:700 clamp(15px,2vh,16.5px)/1.1 'Inter',sans-serif;text-decoration:none;text-align:center;transition:background .15s,transform .15s}
  .op1 .cta svg{width:18px;height:18px;flex:0 0 18px;fill:currentColor}
  .op1 .cta:hover{transform:translateY(-1px)}
  .op1 a.cta.p{background:var(--clay);color:#fff}.op1 a.cta.p:hover{background:var(--clay-d);color:#fff}
  .op1 a.cta.n{background:var(--ink);color:#fff}.op1 a.cta.n:hover{color:#fff;background:#1E293B}
  .op1 a.cta.g{background:#fff;color:var(--ink);border:1.5px solid var(--line)}
  .op1 a.cta.g:hover{border-color:var(--ink);color:var(--ink)}
  .op1 .who{display:flex;gap:10px;align-items:center;margin-top:clamp(10px,1.8vh,16px);padding-top:clamp(10px,1.8vh,16px);border-top:1px solid var(--line);font-size:clamp(12.5px,1.7vh,14px);color:var(--soft);line-height:1.4}
  .op1 .who b{color:var(--ink)}
  .op1 footer{padding:0 0 clamp(12px,2.4vh,22px);font-size:12.5px;color:var(--soft)}
  .op1 footer .in{display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:space-between;align-items:center}
  .op1 footer nav{display:flex;gap:16px}
  .op1 footer a{text-decoration:none;font-weight:600;padding:6px 0}
  .op1 footer a:hover{color:var(--ink)}
  .op1 a:focus-visible{outline:3px solid var(--clay);outline-offset:3px}
  /* small phones: services drop to one compact column, the who-line hides */
  @media(max-width:899px){.op1 .sub{max-width:none}.op1 .who{display:none}.op1 h1{font-size:clamp(28px,8.4vw,44px)}}
  @media(max-width:899px) and (max-height:700px){.op1 .card p{display:none}.op1 .sub{font-size:14.5px}}
  @media(max-width:899px){.op1 .dk{display:none}.op1 ul{grid-template-columns:auto auto;justify-content:start}}
  @media(max-width:420px){.op1 ul{gap:6px 14px}.op1 li{font-size:13px;gap:6px}.op1 li::before{flex-basis:6px;height:6px}.op1 .card{padding:16px}.op1 h1{font-size:clamp(26px,7.6vw,34px)}}
  @media(max-width:899px) and (max-height:680px){.op1 main{padding:10px 0}.op1 .cta{min-height:44px}.op1 .acts{gap:8px;margin-top:10px}.op1 header{padding-top:12px}.op1 ul{gap:4px 12px;margin-top:10px}.op1 .sub{margin-top:6px}.op1 h1{margin-top:6px}}
  @media(max-width:899px) and (max-height:600px){.op1 ul{display:none}}
  @media(max-width:899px) and (min-height:880px){.op1 .who{display:flex}}
  @media(max-height:600px) and (min-width:900px){.op1 .who{display:none}}
`;

const Ico = {
  phone: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>,
  mail: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5z"/></svg>,
  cal: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14z"/></svg>,
};

const OnePage = () => (
  <div className="op1">
    <style>{CSS}</style>
    <header>
      <div className="in">
        <a className="brand" href="/"><img src="/logos/Maker Logo - 300 x 300 px - Official.png" alt="" width="38" height="38" />Maker Web Studios</a>
      </div>
    </header>
    <main>
      <div className="in grid">
        <section aria-labelledby="h">
          <div className="ey"><span className="dk">Websites &amp; Google &middot; </span>Rio Grande Valley, TX &middot; English / Español</div>
          <h1 id="h">Your business should work <span>as hard as you do.</span></h1>
          <p className="sub">I build modern websites and set up your Google presence so customers can find you, trust you, and reach you.</p>
          <ul>
            <li>Mobile-first websites</li>
            <li>Google Business Profile</li>
            <li>Found on Google search</li>
            <li>Online ordering &amp; forms</li>
            <li>Analytics &amp; tracking</li>
            <li>English &amp; Spanish</li>
            <li>Enterprise applications</li>
            <li>Custom software builds</li>
          </ul>
        </section>
        <aside className="card" aria-labelledby="c">
          <h2 id="c">Let&rsquo;s talk.</h2>
          <p>Call, text, or email. A free first conversation, no pressure.</p>
          <div className="acts">
            <a className="cta p" href="tel:+15126359629">{Ico.phone}Call or text (512) 635-9629</a>
            <a className="cta n" href="mailto:hello@makerwebstudios.com">{Ico.mail}hello@makerwebstudios.com</a>
            <a className="cta g" href="https://calendly.com/hello-makerwebstudios/30min" target="_blank" rel="noopener">{Ico.cal}Book a free call</a>
          </div>
          <div className="who"><span><b>Guillermo Aristi</b>, founder. 16 years running a manufacturing company before building websites.</span></div>
        </aside>
      </div>
    </main>
    <footer>
      <div className="in">
        <span>&copy; 2026 Maker Web Studios</span>
        <nav aria-label="Footer">
          <a href="https://www.linkedin.com/company/makerwebstudios/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="/privacy/">Privacy</a>
        </nav>
      </div>
    </footer>
  </div>
);

export default OnePage;
