// The Bridal Circle — landing experience

const { useState, useEffect, useRef, useCallback } = React;

/* ============== HERO ============== */
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="shell">
        <div className="hero-grid">
          <div>
            <div className="eyebrow eyebrow-accent" style={{ marginBottom: 32 }}>
              ✦ The Bridal Circle ・ Atelier Nº 01
            </div>
            <h1 className="display h1">
              See your<br/>wedding<br/><em>before</em> it<br/>happens.
            </h1>
          </div>
          <div className="hero-meta">
            <div className="fineprint">Bespoke Wedding Visuals — By Invitation</div>
            <p className="lede">
              A private atelier where brides and couples are guided through
              an editorial visualisation of their wedding day — the look,
              the light, the feeling — long before the first fitting.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="#apply" className="btn btn-fill">Begin your circle</a>
              <a href="#experience" className="btn">View the experience →</a>
            </div>
          </div>
        </div>

        <div className="hero-image-row">
          <ImagePlaceholder ratio="3 / 4.4" tag="Bridal Portrait — Côte d'Azur" />
          <ImagePlaceholder ratio="4 / 3" tag="Wedding Vision Bespoke — Florence" wide />
          <ImagePlaceholder ratio="3 / 4" tag="Atelier Reference" />
        </div>
      </div>
    </section>
  );
}

function ImagePlaceholder({ ratio = "3/4", tag = "Bridal Visual", wide = false }) {
  return (
    <div className="bride-img grain" style={{ aspectRatio: ratio }}>
      <div className="bride-placeholder">
        <div className="tag">{tag}</div>
      </div>
    </div>
  );
}

/* ============== MARQUEE ============== */
function Marquee() {
  const phrases = [
    "Bespoke Bridal Visuals",
    "Editorial Concept Direction",
    "By Invitation Only",
    "Atelier Of The Bridal Circle",
    "Crafted In Confidence",
    "Bespoke Bridal Visuals",
    "Editorial Concept Direction",
    "By Invitation Only",
    "Atelier Of The Bridal Circle",
    "Crafted In Confidence",
  ];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {phrases.map((p, i) => <span key={i}>{p}</span>)}
      </div>
    </div>
  );
}

/* ============== TIERS ============== */
function Tiers() {
  const tiers = [
    {
      n: "01",
      name: <>Bridal <em>Preview</em></>,
      desc: "An intimate first chapter — a curated visual study of the bride alone. Her dress silhouette, her styling, her aesthetic — rendered with editorial care.",
      list: ["8 bespoke bridal portraits", "2 silhouette directions", "Hair & beauty mood study", "Personal styling notes"],
      price: "€490",
      lbl: "From",
    },
    {
      n: "02",
      name: <>Wedding Vision <em>Bespoke</em></>,
      desc: "Our signature. A complete creative direction for the couple and the day itself — from first look to last dance, the entire wedding rendered as a single editorial story.",
      list: ["Bridal & groom portrait series", "Ceremony & reception mood", "Florals, table & space concept", "Curated palette & moodboard", "Planner-ready deck"],
      price: "€2,400",
      lbl: "From",
      signature: true,
    },
    {
      n: "03",
      name: <>Eva Creative <em>Experience</em></>,
      desc: "The full circle. Wedding Vision Bespoke is paired with cinematic videography by Eva Creative — the vision, then the memory, told as one continuous love letter.",
      list: ["Includes Wedding Vision Bespoke", "Cinematic wedding film", "Editorial photography direction", "Full creative supervision", "Heirloom presentation"],
      price: "By Request",
      lbl: "Investment",
    },
  ];

  return (
    <section className="section" id="experience">
      <div className="shell">
        <div className="section-head">
          <div className="section-num">II ・ The Experience</div>
          <div className="section-title-row">
            <h2 className="section-title">Three chapters,<br/>one <em>circle</em>.</h2>
            <p className="lede" style={{ maxWidth: "32ch" }}>
              Each experience is invitation-only and crafted entirely around
              your aesthetic, your story, and the kind of bride you wish to be.
            </p>
          </div>
        </div>

        <div className="tiers">
          {tiers.map((t) => (
            <article key={t.n} className={"tier" + (t.signature ? " tier-signature" : "")}>
              {t.signature && <div className="tier-badge">✦ Signature</div>}
              <div className="tier-num">Chapter {t.n}</div>
              <h3 className="tier-name">{t.name}</h3>
              <p className="tier-desc">{t.desc}</p>
              <ul className="tier-list">
                {t.list.map((li, i) => <li key={i}>{li}</li>)}
              </ul>
              <div className="tier-price">
                <span className="lbl">{t.lbl}</span>
                <span className="amt">{t.price}</span>
              </div>
              <a href="#apply" className="btn" style={{ alignSelf: "flex-start" }}>
                Begin chapter {t.n} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== VISION (interactive) ============== */
function Vision() {
  const [photo, setPhoto] = useState(null); // dataURL
  const [thumbIdx, setThumbIdx] = useState(0);
  const [mood, setMood] = useState("Coastal Romantic");
  const [phase, setPhase] = useState("idle"); // idle | generating | ready
  const [split, setSplit] = useState(50);
  const fileRef = useRef(null);
  const stageRef = useRef(null);
  const dragging = useRef(false);

  const moods = ["Coastal Romantic", "Tuscan Villa", "Parisian Atelier", "Nordic Soft", "Andalusian Sun"];

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      setPhoto(r.result);
      setPhase("idle");
    };
    r.readAsDataURL(f);
  };

  const generate = () => {
    setPhase("generating");
    setTimeout(() => setPhase("ready"), 2400);
  };

  const onMove = useCallback((clientX) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setSplit(pct);
  }, []);

  useEffect(() => {
    const m = (e) => dragging.current && onMove(e.clientX);
    const t = (e) => dragging.current && e.touches[0] && onMove(e.touches[0].clientX);
    const u = () => (dragging.current = false);
    window.addEventListener("mousemove", m);
    window.addEventListener("mouseup", u);
    window.addEventListener("touchmove", t);
    window.addEventListener("touchend", u);
    return () => {
      window.removeEventListener("mousemove", m);
      window.removeEventListener("mouseup", u);
      window.removeEventListener("touchmove", t);
      window.removeEventListener("touchend", u);
    };
  }, [onMove]);

  return (
    <section className="section" id="vision" style={{ background: "var(--bg-2)" }}>
      <div className="shell">
        <div className="section-head">
          <div className="section-num">III ・ The Vision</div>
          <div className="section-title-row">
            <h2 className="section-title">A glimpse <em>before</em><br/>the aisle.</h2>
            <p className="lede" style={{ maxWidth: "36ch" }}>
              Share a reference of yourself, choose the world you imagine,
              and watch the first frame of your wedding story take form.
            </p>
          </div>
        </div>

        <div className="vision">
          <div className="vision-left">
            <div
              className={"upload-zone" + (photo ? " is-active" : "")}
              onClick={() => fileRef.current?.click()}
            >
              <div className="upload-row">
                <div className="upload-icon">
                  {photo ? "✓" : "+"}
                </div>
                <div>
                  <div className="upload-text-main">
                    {photo ? "Reference received" : "Upload your reference"}
                  </div>
                  <div className="upload-text-sub">
                    {photo ? "Tap to replace · JPG / PNG" : "A clear portrait · Quietly handled"}
                  </div>
                </div>
                <button className="btn" type="button">{photo ? "Replace" : "Choose"}</button>
              </div>
              <input ref={fileRef} type="file" accept="image/*" onChange={onFile} hidden />
            </div>

            <div>
              <div className="field-label">
                <span>Or select a sample bride</span>
                <span>04 references</span>
              </div>
              <div className="thumb-strip">
                {[0,1,2,3].map(i => (
                  <div
                    key={i}
                    className={"thumb" + (thumbIdx === i && !photo ? " is-selected" : "")}
                    onClick={() => { setThumbIdx(i); setPhoto(null); setPhase("idle"); }}
                    style={{
                      backgroundImage: `repeating-linear-gradient(${i*30+90}deg, transparent 0 14px, rgba(200,168,120,0.${i+1}) 14px 15px), linear-gradient(180deg, var(--ink-3), var(--ink-2))`
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="field-label">
                <span>The world you imagine</span>
                <span>Mood</span>
              </div>
              <div className="style-row">
                {moods.map(m => (
                  <button
                    key={m}
                    className={"chip" + (mood === m ? " is-on" : "")}
                    onClick={() => { setMood(m); if (phase === "ready") setPhase("idle"); }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button
                className="btn btn-fill btn-large"
                onClick={generate}
                disabled={phase === "generating"}
                style={{ flex: 1 }}
              >
                {phase === "generating" ? "Composing your vision…" :
                 phase === "ready" ? "Re-render the vision" :
                 "Reveal your wedding"}
              </button>
            </div>

            <p className="fineprint" style={{ marginTop: 4 }}>
              ✦ Your reference is processed privately and never stored.
            </p>
          </div>

          <div className="preview">
            <div className="preview-header">
              <div className="lbl"><span className="dot"></span>Atelier Preview</div>
              <div className="lbl">{mood}</div>
            </div>
            <div className="preview-stage" ref={stageRef}>
              <div
                className="compare-side compare-before"
                style={photo ? { backgroundImage: `url(${photo})` } : {}}
              />
              {phase === "ready" && (
                <>
                  <div
                    className="compare-side compare-after"
                    style={{ "--split": `${split}%` }}
                  />
                  <span className="compare-tag before">Today</span>
                  <span className="compare-tag after">Your wedding</span>
                  <div
                    className="compare-handle"
                    style={{ "--split": `${split}%` }}
                    onMouseDown={() => (dragging.current = true)}
                    onTouchStart={() => (dragging.current = true)}
                  />
                  <div
                    className="compare"
                    onMouseDown={(e) => { dragging.current = true; onMove(e.clientX); }}
                    onTouchStart={(e) => { dragging.current = true; if (e.touches[0]) onMove(e.touches[0].clientX); }}
                  />
                </>
              )}
              {phase !== "ready" && (
                <div style={{
                  position: "absolute", inset: 0, display: "grid", placeItems: "center",
                  fontFamily: "var(--f-display)", fontStyle: "italic",
                  color: "var(--fg-muted)", fontSize: 22, padding: 24, textAlign: "center"
                }}>
                  {phase === "idle" && !photo && "Your reference will rest here"}
                  {phase === "idle" && photo && "Press 'Reveal your wedding' to begin"}
                </div>
              )}
              <div className={"gen-overlay" + (phase === "generating" ? " is-on" : "")}>
                <div className="gen-inner">
                  <div className="gen-spinner"></div>
                  <div className="gen-text">Composing your vision…</div>
                  <div className="gen-sub">Light · Silhouette · Atmosphere</div>
                </div>
              </div>
            </div>
            <div className="preview-footer">
              <span>Atelier Nº 01 / Frame 01</span>
              <div className="meta">
                <span>{phase === "ready" ? "Ready" : phase === "generating" ? "Rendering" : "Awaiting"}</span>
                <span>·</span>
                <span>{mood}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== GALLERY ============== */
function Gallery() {
  const items = [
    { cls: "gal-1", tag: "Ana ・ Coastal Sicily" },
    { cls: "gal-2", tag: "Mira ・ Atelier Light" },
    { cls: "gal-3", tag: "Olivia ・ Tuscan Villa" },
    { cls: "gal-4", tag: "Elena ・ Parisian Salon" },
    { cls: "gal-5", tag: "Sofia & Andrei ・ Provence" },
    { cls: "gal-6", tag: "Camille ・ Nordic Soft" },
  ];
  return (
    <section className="section" id="atelier">
      <div className="shell">
        <div className="section-head">
          <div className="section-num">IV ・ The Atelier</div>
          <div className="section-title-row">
            <h2 className="section-title">Brides we've already <em>seen</em>.</h2>
            <a href="#apply" className="btn btn-ghost">View the full archive</a>
          </div>
        </div>

        <div className="gallery">
          {items.map((it, i) => (
            <div key={i} className={"bride-img grain " + it.cls}>
              <div className="bride-placeholder">
                <div className="tag">{it.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== APPLY ============== */
function Apply() {
  const [tier, setTier] = useState("Wedding Vision Bespoke");
  const [season, setSeason] = useState("Spring 2026");
  const [submitted, setSubmitted] = useState(false);

  const tiers = ["Bridal Preview", "Wedding Vision Bespoke", "Eva Creative Experience"];
  const seasons = ["Spring 2026", "Summer 2026", "Autumn 2026", "Winter 2026 / 27", "Beyond"];

  return (
    <section className="section" id="apply">
      <div className="shell">
        <div className="section-head">
          <div className="section-num">V ・ The Invitation</div>
          <div className="section-title-row">
            <h2 className="section-title">Begin your <em>circle</em>.</h2>
            <p className="lede" style={{ maxWidth: "32ch" }}>
              We accept a small number of brides each season. Share a few
              private notes and we will reply within forty-eight hours.
            </p>
          </div>
        </div>

        <div className="apply">
          <aside className="apply-aside">
            <div className="apply-quote">
              "She left our first session with the certainty of a bride who
              already knew her dress, her colour, the slope of her own light."
              <div className="fineprint" style={{ marginTop: 18 }}>— Atelier Notes, Vol. III</div>
            </div>
            <div className="steps">
              <div className="step">
                <div className="n">01</div>
                <div>
                  <div className="t">Send your invitation</div>
                  <div className="s">A few private notes, no pressure</div>
                </div>
              </div>
              <div className="step">
                <div className="n">02</div>
                <div>
                  <div className="t">A quiet conversation</div>
                  <div className="s">A 30-min call with the atelier</div>
                </div>
              </div>
              <div className="step">
                <div className="n">03</div>
                <div>
                  <div className="t">Your first frame</div>
                  <div className="s">Delivered within seven days</div>
                </div>
              </div>
            </div>
          </aside>

          <div>
            {submitted ? (
              <div className="form-grid">
                <div className="success-card">
                  <div className="glyph">✦</div>
                  <h3 className="display h3" style={{ margin: 0 }}>
                    Your invitation is <em>received</em>.
                  </h3>
                  <p className="lede" style={{ textAlign: "center", margin: "0 auto" }}>
                    The atelier will reply within forty-eight hours, by hand.
                    Until then — be still, and dream a little.
                  </p>
                  <button className="btn" onClick={() => setSubmitted(false)}>
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form
                className="form-grid"
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              >
                <div className="field">
                  <label>First name <span className="req">✦</span></label>
                  <input required placeholder="Eleonora" />
                </div>
                <div className="field">
                  <label>Last name</label>
                  <input placeholder="di Marco" />
                </div>
                <div className="field">
                  <label>Your email <span className="req">✦</span></label>
                  <input required type="email" placeholder="eleonora@" />
                </div>
                <div className="field">
                  <label>Partner's name</label>
                  <input placeholder="Andrei" />
                </div>
                <div className="field field-full">
                  <label>Wedding location <span className="req">✦</span></label>
                  <input required placeholder="A villa above Lake Como, mid-September" />
                </div>
                <div className="field field-full">
                  <label>Which experience calls to you</label>
                  <div className="field-options">
                    {tiers.map(t => (
                      <button
                        key={t} type="button"
                        className={"opt" + (tier === t ? " is-on" : "")}
                        onClick={() => setTier(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="field field-full">
                  <label>Season</label>
                  <div className="field-options">
                    {seasons.map(s => (
                      <button
                        key={s} type="button"
                        className={"opt" + (season === s ? " is-on" : "")}
                        onClick={() => setSeason(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="field field-full">
                  <label>Tell us your story</label>
                  <textarea rows={4} placeholder="The feeling of the day, the light you imagine, the music you can almost hear…" />
                </div>
                <div className="form-submit-row">
                  <div className="fineprint">
                    By invitation only — replies within 48 hours
                  </div>
                  <button className="btn btn-fill btn-large" type="submit">
                    Send your invitation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== FOOTER ============== */
function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <div className="footer-mark">The<br/>Bridal<br/>Circle<span>.</span></div>
            <p className="lede" style={{ marginTop: 24, maxWidth: "32ch" }}>
              A bespoke atelier for brides and couples who wish to see
              the feeling of their wedding before they live it.
            </p>
          </div>
          <div className="footer-col">
            <h5>Atelier</h5>
            <ul>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#vision">Vision</a></li>
              <li><a href="#atelier">Atelier</a></li>
              <li><a href="#apply">Invitation</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Studios</h5>
            <ul>
              <li>Florence ・ IT</li>
              <li>Paris ・ FR</li>
              <li>Côte d'Azur ・ FR</li>
              <li>By appointment</li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Quietly</h5>
            <ul>
              <li>hello@thebridalcircle</li>
              <li>Instagram</li>
              <li>Pinterest</li>
              <li>Press</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 The Bridal Circle ・ A creative atelier</span>
          <span>In quiet partnership with Eva Creative</span>
        </div>
      </div>
    </footer>
  );
}

/* ============== NAV ============== */
function Nav() {
  return (
    <nav className="nav">
      <div className="shell nav-inner">
        <div className="nav-mark">The Bridal Circle<span>.</span></div>
        <div className="nav-links">
          <a href="#experience">Experience</a>
          <a href="#vision">Vision</a>
          <a href="#atelier">Atelier</a>
          <a href="#apply">Invitation</a>
        </div>
        <div className="nav-cta">
          <a href="#apply" className="btn">Begin your circle</a>
        </div>
      </div>
    </nav>
  );
}

/* ============== TWEAKS ============== */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "onyx"
}/*EDITMODE-END*/;

function Tweaks() {
  const [tweaks, setTweak] = window.useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.documentElement.dataset.theme = tweaks.theme;
  }, [tweaks.theme]);

  return (
    <window.TweaksPanel title="Tweaks">
      <window.TweakSection title="Atmosphere">
        <window.TweakRadio
          label="Theme"
          value={tweaks.theme}
          options={[
            { value: "onyx", label: "Onyx" },
            { value: "ivory", label: "Ivory" },
            { value: "champagne", label: "Champagne" },
          ]}
          onChange={(v) => setTweak("theme", v)}
        />
      </window.TweakSection>
    </window.TweaksPanel>
  );
}

/* ============== APP ============== */
function App() {
  // initial theme
  useEffect(() => {
    document.documentElement.dataset.theme = TWEAK_DEFAULTS.theme;
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <Tiers />
      <Vision />
      <Gallery />
      <Apply />
      <Footer />
      <Tweaks />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
