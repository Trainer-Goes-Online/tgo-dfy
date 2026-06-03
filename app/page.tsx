import FunnelEffects from "./FunnelEffects";

export default function Page() {
  return (
    <>
        <FunnelEffects />
        <main>
          <div className="live-bar">
            <span className="live-dot">Live</span>
            <span>Akshay is taking on only a handful of coaches this month</span>
            <span className="sep" aria-hidden="true">/</span>
            <span className="live-bar-em">Applications open now</span>
          </div>
          <div className="hero-stack">
            <div className="brand-lockup">
              <img className="tgo-mark" src="/assets/tgo-mark.png" alt="Trainer Goes Online" />
              <img className="logo" src="/assets/logo.png" alt="Done For You Leads Challenge" />
            </div>

          <section className="hero" aria-label="Hero">
            <p className="eyebrow">
              Only for coaches, experts &amp; creators making at least ₹2&nbsp;lakhs/month
            </p>

            <h1 className="headline">
              For the next <span className="em">7&nbsp;days</span>, we&rsquo;ll take over<br className="hero-br" />
              your entire marketing and get you<br className="hero-br" />
              at least <span className="em">7&nbsp;qualified&nbsp;leads</span>.
            </h1>

            <p className="sub">
              <span className="lede">Try it, test it,</span> and let us show you how the next 7&nbsp;days can break a leads problem you&rsquo;ve been stuck with for years.
            </p>
          </section>

          {/* VSL video block ------------------------------------------------ */}
          <div className="vsl-wrap">
            <div className="vsl lux-edge" role="button" tabIndex={0} aria-label="Play introduction video">
              <img className="vsl-thumb" src="/assets/vsl-thumbnail.png" alt="Akshay introducing the 7-day Done For You Leads Challenge" />
              <button className="vsl-play" type="button" aria-label="Play">
                <span className="vsl-ripple" aria-hidden="true"></span>
                <span className="vsl-ripple" aria-hidden="true"></span>
                <span className="vsl-ripple" aria-hidden="true"></span>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 5.5v13a1 1 0 0 0 1.54.84l10.3-6.5a1 1 0 0 0 0-1.68L8.54 4.66A1 1 0 0 0 7 5.5z"/>
                </svg>
              </button>
            </div>
            <div className="vsl-caption">
              <span className="vsl-caption-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.54.84l10.3-6.5a1 1 0 0 0 0-1.68L9.54 4.66A1 1 0 0 0 8 5.5z"/></svg>
              </span>
              <span className="vsl-caption-text">
                <strong>Press play.</strong> Akshay walks you through exactly how the 7&nbsp;days work.
              </span>
              <span className="vsl-caption-badge">
                <span className="vsl-caption-dot" aria-hidden="true"></span>
                Under 5&nbsp;min
              </span>
            </div>
          </div>

          {/* Offer card ----------------------------------------------------- */}
          <section className="offer lux-edge" aria-labelledby="offer-heading" data-om-id="fe96316b:29">
            <header className="offer-header">
              <p className="offer-eyebrow">The offer</p>
              <h2 className="offer-heading" id="offer-heading">Here&rsquo;s what you&rsquo;re getting</h2>
            </header>
            <ul className="offer-list">
              <li className="offer-item">
                <span className="offer-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2.5" y="6" width="14" height="12" rx="2.5"/>
                    <path d="M16.5 10l5-2.5v9L16.5 14"/>
                  </svg>
                </span>
                <span className="offer-copy">
                  <span className="offer-title">Our founder shoots and runs your ad, on camera, with you</span>
                  <span className="offer-sub">Not a freelancer. Akshay is in the room.</span>
                </span>
                <span className="offer-num" aria-hidden="true">01</span>
              </li>
              <li className="offer-item">
                <span className="offer-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 7h7"/><path d="M15 7h5"/><circle cx="13" cy="7" r="2"/>
                    <path d="M4 12h3"/><path d="M11 12h9"/><circle cx="9" cy="12" r="2"/>
                    <path d="M4 17h9"/><path d="M17 17h3"/><circle cx="15" cy="17" r="2"/>
                  </svg>
                </span>
                <span className="offer-copy">
                  <span className="offer-title">The whole campaign is built, run and managed by us</span>
                  <span className="offer-sub">Targeting, setup, daily management. All handled.</span>
                </span>
                <span className="offer-num" aria-hidden="true">02</span>
              </li>
              <li className="offer-item">
                <span className="offer-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>
                  </svg>
                </span>
                <span className="offer-copy">
                  <span className="offer-title">At least 7 qualified leads in 7 days, sent straight to you</span>
                  <span className="offer-sub">Pre-screened, so each one is worth a call.</span>
                </span>
                <span className="offer-num" aria-hidden="true">03</span>
              </li>
              <li className="offer-item">
                <span className="offer-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5.5 4h3l1.5 4-2 1.5a11 11 0 0 0 4.5 4.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3.5 6.2 2 2 0 0 1 5.5 4z"/>
                  </svg>
                </span>
                <span className="offer-copy">
                  <span className="offer-title">You don&rsquo;t lift a finger on marketing</span>
                  <span className="offer-sub">Your only job is to take the calls and close.</span>
                </span>
                <span className="offer-num" aria-hidden="true">04</span>
              </li>
            </ul>
          </section>

          {/* CTA ------------------------------------------------------------ */}
          <div className="cta-wrap">
            <div className="compare" role="group" aria-label="A typical agency versus the 7-Day Challenge">
              <div className="compare-col compare-col--agency">
                <p className="compare-head">A typical agency</p>
                <p className="compare-price">
                  <span className="compare-price-num">₹2&ndash;3 lakh</span>
                  <span className="compare-price-cap">upfront</span>
                </p>
                <ul className="compare-list">
                  <li>A junior you&rsquo;ve never met runs it</li>
                  <li>Locked into a long contract</li>
                  <li>If it doesn&rsquo;t work, the money&rsquo;s gone</li>
                </ul>
              </div>
              <div className="compare-col compare-col--ours">
                <span className="compare-badge">what you pay</span>
                <p className="compare-head">The 7-Day Challenge</p>
                <p className="compare-price">
                  <span className="compare-price-num compare-price-num--lit">₹97</span>
                  <span className="compare-price-cap">to apply</span>
                </p>
                <ul className="compare-list">
                  <li>The founder builds your ad, on camera</li>
                  <li>7 days, no lock-in</li>
                  <li>100% refund if we don&rsquo;t deliver</li>
                </ul>
              </div>
            </div>
            <a className="cta" href="#apply" role="button">
              <span className="cta-label">Apply to test-drive the Challenge for 7&nbsp;days</span>
              <span className="cta-arrow" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h11M11 5.5L15.5 10 11 14.5"/></svg>
              </span>
            </a>
            <p className="cta-microline">Takes 2 minutes. ₹97 to apply, fully refunded if we&rsquo;re not the right fit.</p>
          </div>

          {/* Trust strip ---------------------------------------------------- */}
          <section className="trust" aria-label="Proof points">
            <div className="trust-item">
              <span className="trust-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8.5"/>
                  <path d="M12 7.5V12l3.5 2.2"/>
                </svg>
              </span>
              <span className="trust-num">7</span>
              <span className="trust-label">Years<br />experience</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="9.5" r="3"/>
                  <path d="M3.5 18.5c.6-3 2.9-4.4 5.5-4.4 1.2 0 2.3.3 3.2.9"/>
                  <circle cx="16.5" cy="8.5" r="2.3"/>
                  <path d="M14.9 14.4c2.3-.2 3.9 1.2 4.6 4.1"/>
                </svg>
              </span>
              <span className="trust-num">900+</span>
              <span className="trust-label">Coaches<br />&amp; creators</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>
                  <path d="M7.8 7.8a6 6 0 0 0 0 8.4"/>
                  <path d="M16.2 7.8a6 6 0 0 1 0 8.4"/>
                  <path d="M5 5a10 10 0 0 0 0 14"/>
                  <path d="M19 5a10 10 0 0 1 0 14"/>
                </svg>
              </span>
              <span className="trust-num">50M+</span>
              <span className="trust-label">Audience<br />reached</span>
            </div>
          </section>
          </div>

          {/* ====================================================
               SECTION 2 — What this is
               Plain comprehension. Centered heading, then well-spaced
               body paragraphs. No cards, no icons, no decoration.
               ==================================================== */}
          <section className="section section--light" id="what-this-is" aria-labelledby="what-this-is-heading">
            <div className="section-inner">
              <div className="wtf-headline">
                <img className="wtf-mark" src="/assets/wtf-mark.png" alt="WTF" />
                <h2 className="wtf-heading" id="what-this-is-heading">
                  is the Done-For-You Challenge?
                </h2>
              </div>
              <p className="wtf-intro">Most agency pages make you read for <strong>ten minutes</strong> before you find out what you&rsquo;re buying. Here&rsquo;s the whole thing as a journey &mdash; <span className="em">we run all of it, you just close.</span></p>

              <div className="journey" aria-label="What we do, step by step">
                <span className="journey-line" aria-hidden="true"></span>
                <span className="journey-fill" aria-hidden="true"></span>
                <span className="journey-head" aria-hidden="true"></span>

                <div className="jstep jstep--left">
                  <div className="jstep-card">
                    <span className="jstep-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2.5" y="7.5" width="13" height="9" rx="2.2"/>
                        <path d="M15.5 10.2l5-2.4v8.4l-5-2.4z"/>
                      </svg>
                    </span>
                    <p className="jstep-label">We start</p>
                    <h3 className="jstep-title">We script &amp; shoot your ad</h3>
                    <p className="jstep-text">Akshay gets on camera with you and writes the ad himself &mdash; not a freelancer, not a template.</p>
                  </div>
                  <span className="jstep-node" aria-hidden="true">01</span>
                </div>

                <div className="jstep jstep--right">
                  <span className="jstep-node" aria-hidden="true">02</span>
                  <div className="jstep-card">
                    <span className="jstep-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 3.5l1.7 5.1 5.1 1.7-5.1 1.7L11 17.1l-1.7-5.1L4.2 10.3l5.1-1.7z"/>
                        <path d="M18.4 14.2l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>
                      </svg>
                    </span>
                    <p className="jstep-label">We produce</p>
                    <h3 className="jstep-title">Polished, in 4K</h3>
                    <p className="jstep-text">His team produces it at a quality most agencies don&rsquo;t reach &mdash; refined offer messaging, 4K graphics.</p>
                  </div>
                </div>

                <div className="jstep jstep--left">
                  <div className="jstep-card">
                    <span className="jstep-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="8.3"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>
                      </svg>
                    </span>
                    <p className="jstep-label">We launch</p>
                    <h3 className="jstep-title">Targeted &amp; live</h3>
                    <p className="jstep-text">Targeting, tracking and the lead-capture system &mdash; all built and pushed live for you.</p>
                  </div>
                  <span className="jstep-node" aria-hidden="true">03</span>
                </div>

                <div className="jstep jstep--right">
                  <span className="jstep-node" aria-hidden="true">04</span>
                  <div className="jstep-card">
                    <span className="jstep-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 12.5h3.2l2-6 3.2 12 2.2-7.5 1.4 1.5H21"/>
                      </svg>
                    </span>
                    <p className="jstep-label">We manage</p>
                    <h3 className="jstep-title">Watched daily, all 7 days</h3>
                    <p className="jstep-text">We manage and optimize the campaign every day &mdash; you never open Ads Manager.</p>
                  </div>
                </div>

                <div className="jstep jstep--left jstep--end">
                  <div className="jstep-card">
                    <span className="jstep-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3.5 13.5H8l1.5 2.5h5l1.5-2.5h4.5"/>
                        <path d="M3.5 13.5l1.7-7.2A2 2 0 0 1 7.1 4.7h9.8a2 2 0 0 1 1.9 1.6l1.7 7.2V17a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2z"/>
                      </svg>
                    </span>
                    <p className="jstep-label">You finish</p>
                    <h3 className="jstep-title">Screened leads, in your inbox</h3>
                    <p className="jstep-text">Pre-screened leads land straight with you. The only thing on your plate: <span className="em">talk to them and close.</span></p>
                  </div>
                  <span className="jstep-node jstep-node--end" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9"/></svg>
                  </span>
                </div>
              </div>

              <p className="wtf-close">
                <span className="wtf-close-terms">
                  <span className="wtf-close-num">7 days,</span>
                  <span className="wtf-close-rest">no lock-in contracts and no retainers</span>
                </span>
                <span className="wtf-close-end">Then you decide</span>
              </p>
            </div>
          </section>

          {/* ====================================================
               CREDIBILITY — scale, featured creators, range wall.
               Sits high in the page after "what this is" to
               establish proof of scale before the deeper content.
               ==================================================== */}
          <section className="section section--dark" id="credibility" aria-labelledby="credibility-heading">
            <div className="section-inner">
              <span className="section-eyebrow">the track record</span>
              <h2 className="section-heading" id="credibility-heading" style={{ maxWidth: '36ch' }}>
                The coaches, creators and experts<br />who already trust us
              </h2>

              <div className="stats-row lux-edge">
                <div className="stat">
                  <span className="stat-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="9.5" r="3"/>
                      <path d="M3.5 18.5c.6-3 2.9-4.4 5.5-4.4 1.2 0 2.3.3 3.2.9"/>
                      <circle cx="16.5" cy="8.5" r="2.3"/>
                      <path d="M14.9 14.4c2.3-.2 3.9 1.2 4.6 4.1"/>
                    </svg>
                  </span>
                  <span className="stat-number" data-count="900" data-suffix="+">900+</span>
                  <span className="stat-label">coaches, creators and experts worked with</span>
                </div>
                <div className="stat">
                  <span className="stat-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="8.5"/>
                      <path d="M12 7.5V12l3.5 2.2"/>
                    </svg>
                  </span>
                  <span className="stat-number" data-count="7" data-suffix=" years">7 years</span>
                  <span className="stat-label">doing this, every single day</span>
                </div>
                <div className="stat">
                  <span className="stat-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>
                      <path d="M7.8 7.8a6 6 0 0 0 0 8.4"/>
                      <path d="M16.2 7.8a6 6 0 0 1 0 8.4"/>
                      <path d="M5 5a10 10 0 0 0 0 14"/>
                      <path d="M19 5a10 10 0 0 1 0 14"/>
                    </svg>
                  </span>
                  <span className="stat-number" data-count="50" data-suffix="M+">50M+</span>
                  <span className="stat-label">combined audience across the people we&rsquo;ve worked with</span>
                </div>
              </div>

              <p className="section-closing">This isn&rsquo;t a new experiment. It&rsquo;s what we&rsquo;ve done quietly for <span className="trust-hl">seven years</span>.</p>

              <div className="group-head">
                <div className="group-rule-row">
                  <span className="group-kicker"><span className="group-num">01</span>Featured</span>
                  <span className="group-line" aria-hidden="true"></span>
                  <span className="group-count">4 of 900+</span>
                </div>
                <h3 className="sub-section-heading">Including some of the biggest names in the space</h3>
              </div>

              <div className="creators-row">
                <article className="creator-card">
                  <div className="creator-photo"><img src="/assets/creator-sonia.jpeg" alt="Sonia" style={{ objectPosition: 'center 20%' }} /></div>
                  <div className="creator-info">
                    <div className="creator-meta">
                      <p className="creator-name">Sonia</p>
                      <p className="creator-niche">Women&rsquo;s Health Creator &amp; Coach</p>
                    </div>
                    <span className="creator-pill"><span className="creator-pill-num">2.3M</span><span className="creator-pill-label">followers</span></span>
                  </div>
                </article>
                <article className="creator-card">
                  <div className="creator-photo"><img src="/assets/creator-hirav.jpeg" alt="Hirav" /></div>
                  <div className="creator-info">
                    <div className="creator-meta">
                      <p className="creator-name">Hirav</p>
                      <p className="creator-niche">Fitness Creator &amp; Coach</p>
                    </div>
                    <span className="creator-pill"><span className="creator-pill-num">2M</span><span className="creator-pill-label">followers</span></span>
                  </div>
                </article>
                <article className="creator-card">
                  <div className="creator-photo"><img src="/assets/creator-asveth.png" alt="Asveth" /></div>
                  <div className="creator-info">
                    <div className="creator-meta">
                      <p className="creator-name">Asveth</p>
                      <p className="creator-niche">Athlete &amp; Men&rsquo;s Fitness Coach</p>
                    </div>
                    <span className="creator-pill"><span className="creator-pill-num">700K</span><span className="creator-pill-label">followers</span></span>
                  </div>
                </article>
                <article className="creator-card">
                  <div className="creator-photo"><img src="/assets/creator-arjun.jpeg" alt="Arjun" /></div>
                  <div className="creator-info">
                    <div className="creator-meta">
                      <p className="creator-name">Arjun</p>
                      <p className="creator-niche">Transformation Coach &amp; Creator</p>
                    </div>
                    <span className="creator-pill"><span className="creator-pill-num">500K</span><span className="creator-pill-label">followers</span></span>
                  </div>
                </article>
              </div>

              <div className="group-head">
                <div className="group-rule-row">
                  <span className="group-kicker"><span className="group-num">02</span>The range</span>
                  <span className="group-line" aria-hidden="true"></span>
                  <span className="group-count">a wider range</span>
                </div>
                <h3 className="sub-section-heading">And a real range of experts across very different fields</h3>
              </div>

              <div className="range-grid">
                <article className="range-card">
                  <div className="range-photo"><img src="/assets/range-palak.jpeg" alt="Palak" /></div>
                  <div className="range-info">
                    <p className="range-name">Palak</p>
                    <p className="range-niche">Age Reversal Expert &amp; Creator</p>
                  </div>
                </article>
                <article className="range-card">
                  <div className="range-photo"><img src="/assets/range-saanchi.png" alt="Saanchi" style={{ objectPosition: 'center 18%' }} /></div>
                  <div className="range-info">
                    <p className="range-name">Saanchi</p>
                    <p className="range-niche">Bollywood&rsquo;s Celebrity Nutritionist</p>
                  </div>
                </article>
                <article className="range-card">
                  <div className="range-photo"><img src="/assets/range-sourobh.jpeg" alt="Sourobh" /></div>
                  <div className="range-info">
                    <p className="range-name">Sourobh</p>
                    <p className="range-niche">Knee, Back &amp; Neck Pain Expert</p>
                  </div>
                </article>
                <article className="range-card range-card--noimg">
                  <div className="range-photo"><span className="range-mono" aria-hidden="true">N</span></div>
                  <div className="range-info">
                    <p className="range-name">Nimisha</p>
                    <p className="range-niche">Luxury Interior Designer</p>
                  </div>
                </article>
                <article className="range-card">
                  <div className="range-photo"><img src="/assets/range-govind.png" alt="Govind" style={{ objectPosition: 'center 22%' }} /></div>
                  <div className="range-info">
                    <p className="range-name">Govind</p>
                    <p className="range-niche">International Consciousness Coach</p>
                  </div>
                </article>
                <article className="range-card range-card--noimg">
                  <div className="range-photo"><span className="range-mono" aria-hidden="true">S</span></div>
                  <div className="range-info">
                    <p className="range-name">Satyam</p>
                    <p className="range-niche">Ironman Triathlon Coach</p>
                  </div>
                </article>
                <article className="range-card range-card--noimg">
                  <div className="range-photo"><span className="range-mono" aria-hidden="true">S</span></div>
                  <div className="range-info">
                    <p className="range-name">Smitha</p>
                    <p className="range-niche">Healthcare Communication Coach</p>
                  </div>
                </article>
                <article className="range-card range-card--noimg">
                  <div className="range-photo"><span className="range-mono" aria-hidden="true">S</span></div>
                  <div className="range-info">
                    <p className="range-name">Sonali Badani</p>
                    <p className="range-niche">Relationship Coach</p>
                  </div>
                </article>
              </div>

              <p className="section-closing">From multi-million-follower creators to specialist experts, the same approach <span className="trust-hl">works across all of it</span>.</p>
            </div>
          </section>

          {/* ====================================================
               SECTION 3 — The problem
               Soft contrasting tone. Calm, typographic, no decoration.
               ==================================================== */}
          <section className="section section--soft" id="the-problem" aria-label="The problem">
            <div className="section-inner">
              <img className="problem-graphic" src="/assets/problem-headline.png" alt="You’re good at what you do. So why are the right leads still so hard to reach?" />
              <p className="problem-intro">It usually comes down to one of a few honest reasons.</p>

              <div className="problem-grid">
                <article className="problem-card">
                  <span className="problem-kicker"><svg className="problem-flag" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 22V3.5"/><path d="M5.5 4.5h11l-1.8 3.3 1.8 3.4h-11z"/></svg>Maybe</span>
                  <h3 className="problem-title">The ads dried up</h3>
                  <p className="problem-detail">They worked for you once, then Meta changed something and the leads quietly dried up.</p>
                </article>
                <article className="problem-card">
                  <span className="problem-kicker"><svg className="problem-flag" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 22V3.5"/><path d="M5.5 4.5h11l-1.8 3.3 1.8 3.4h-11z"/></svg>Maybe</span>
                  <h3 className="problem-title">An agency burned you</h3>
                  <p className="problem-detail">You handed over two or three lakhs, got passed to a junior you never met, and watched the money go while the founder was nowhere to be found.</p>
                </article>
                <article className="problem-card">
                  <span className="problem-kicker"><svg className="problem-flag" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 22V3.5"/><path d="M5.5 4.5h11l-1.8 3.3 1.8 3.4h-11z"/></svg>Maybe</span>
                  <h3 className="problem-title">Too risky to try</h3>
                  <p className="problem-detail">You&rsquo;ve never run ads at all. Betting that kind of money on something you can&rsquo;t control never felt worth the risk.</p>
                </article>
                <article className="problem-card">
                  <span className="problem-kicker"><svg className="problem-flag" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 22V3.5"/><path d="M5.5 4.5h11l-1.8 3.3 1.8 3.4h-11z"/></svg>Or maybe</span>
                  <h3 className="problem-title">You&rsquo;ve hit the ceiling</h3>
                  <p className="problem-detail">You&rsquo;ve grown this far on your own audience and referrals, and quietly hit the ceiling of what that can do.</p>
                </article>
              </div>

              <div className="problem-pivot">
                <span className="problem-pivot-kicker">In short</span>
                <p className="problem-pivot-lead">Different roads, <span className="em">same place</span>.</p>
                <p className="problem-pivot-sub">A business that deserves more leads than it&rsquo;s getting, and no reliable way to fix that.</p>
              </div>
              <p className="problem-close">You don&rsquo;t need another person telling you leads are out there. You need to <span className="problem-hl">see qualified leads actually come in</span>, for your business, without betting a fortune to find out.</p>
            </div>
          </section>

          {/* ====================================================
               SECTION 4 — Why this works
               Three reasons, equal visual weight, oversized numerals
               as the visual anchor.
               ==================================================== */}
          <section className="section section--light" id="why-this-works" aria-labelledby="why-this-works-heading">
            <div className="section-inner">
              <span className="section-eyebrow">why it works</span>
              <h2 className="section-heading" id="why-this-works-heading">
                Why this gets you qualified leads, when the last attempt didn&rsquo;t
              </h2>
              <p className="section-intro">Three reasons, and none of them are complicated.</p>

              <div className="why-list">
                <article className="why-row">
                  <span className="why-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2.5" y="7.5" width="13" height="9" rx="2.2"/>
                      <path d="M15.5 10.2l5-2.4v8.4l-5-2.4z"/>
                    </svg>
                  </span>
                  <div className="why-content">
                    <div className="why-kicker">
                      <span className="why-num">01</span>
                      <span className="card-tag">Founder-built</span>
                    </div>
                    <h3 className="why-label">The founder builds the ad himself</h3>
                    <p className="why-body">Not a freelancer, not a junior who started last month. Akshay has spent 7 years running ads in the coaching space, and he personally shoots the ad with you. Behind him, his team produces it at a quality most agencies don&rsquo;t reach, polished 4K graphic ads, refined offer messaging, the production weight that makes the difference between an ad that runs and an ad that converts.</p>
                  </div>
                </article>
                <article className="why-row">
                  <span className="why-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3.5 5.5h17l-6.6 7.7v5l-3.8-2v-3z"/>
                    </svg>
                  </span>
                  <div className="why-content">
                    <div className="why-kicker">
                      <span className="why-num">02</span>
                      <span className="card-tag">Pre-screened</span>
                    </div>
                    <h3 className="why-label">Every lead is screened before it reaches you</h3>
                    <p className="why-body">Most agencies pass you any contact who shows interest. Our process screens every lead through a series of qualifying questions before it ever reaches you, so only the people who genuinely fit what you sell get through. You&rsquo;re not handed random clicks. You&rsquo;re handed people worth your time.</p>
                  </div>
                </article>
                <article className="why-row">
                  <span className="why-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="8.5"/>
                      <path d="M8.3 12.4l2.6 2.6 4.8-5.4"/>
                    </svg>
                  </span>
                  <div className="why-content">
                    <div className="why-kicker">
                      <span className="why-num">03</span>
                      <span className="card-tag">Done-for-you</span>
                    </div>
                    <h3 className="why-label">It&rsquo;s genuinely done for you</h3>
                    <p className="why-body">No dashboard to learn at 11pm. We build it, run it, and manage it daily for the full 7 days. Your work starts when a qualified lead is in your hands.</p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* ====================================================
               SECTION 5 — What you get
               Four deliverable cards in a balanced grid.
               ==================================================== */}
          <section className="section section--soft" id="what-you-get" aria-labelledby="what-you-get-heading">
            <div className="section-inner">
              <span className="section-eyebrow">What&rsquo;s Included</span>
              <h2 className="section-heading" id="what-you-get-heading">
                Everything included in your 7&nbsp;days
              </h2>

              <div className="deliv-grid">
                <article className="deliv-card">
                  <div className="deliv-head">
                    <svg className="deliv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2.5" y="6" width="14" height="12" rx="2"/>
                      <path d="M16.5 10l5-2.5v9L16.5 14"/>
                    </svg>
                    <h3 className="deliv-label">A founder-built ad</h3>
                  </div>
                  <p className="deliv-text">An ad shot by our founder, on camera, with you, and produced by his team in 4K with polished graphics and refined offer messaging.</p>
                </article>

                <article className="deliv-card">
                  <div className="deliv-head">
                    <svg className="deliv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 7h10"/><path d="M18 7h2"/>
                      <circle cx="16" cy="7" r="2"/>
                      <path d="M4 12h2"/><path d="M10 12h10"/>
                      <circle cx="8" cy="12" r="2"/>
                      <path d="M4 17h8"/><path d="M16 17h4"/>
                      <circle cx="14" cy="17" r="2"/>
                    </svg>
                    <h3 className="deliv-label">Full campaign setup</h3>
                  </div>
                  <p className="deliv-text">The targeting, the ad account, and the entire lead-capture system, all handled by our team.</p>
                </article>

                <article className="deliv-card">
                  <div className="deliv-head">
                    <svg className="deliv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="15" rx="2"/>
                      <path d="M3 9h18"/>
                      <path d="M8 3v4"/><path d="M16 3v4"/>
                      <path d="M7 13h3"/><path d="M7 16h6"/>
                    </svg>
                    <h3 className="deliv-label">Daily management</h3>
                  </div>
                  <p className="deliv-text">Seven days of active daily management. We watch the campaign and adjust it while it runs.</p>
                </article>

                <article className="deliv-card">
                  <div className="deliv-head">
                    <svg className="deliv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4.5 12.5l4.5 4.5L20 6"/>
                    </svg>
                    <h3 className="deliv-label">Qualified leads delivered</h3>
                  </div>
                  <p className="deliv-text">Leads delivered straight to you, screened by our system so each one is worth a real conversation.</p>
                </article>
              </div>

              <p className="section-closing">And <span className="close-hl">one straight promise</span> underneath it all, which comes next.</p>
            </div>
          </section>

          {/* ====================================================
               SECTION 6 — The cost, and the refund
               Body copy wrapped around a prominent refund panel
               featuring the big-number "100%" treatment.
               ==================================================== */}
          <section className="section section--dark" id="cost-and-refund" aria-labelledby="cost-and-refund-heading">
            <div className="section-inner">
              <span className="section-eyebrow">the cost</span>
              <h2 className="section-heading" id="cost-and-refund-heading">
                A small fraction of what an agency normally costs
              </h2>

              <div className="section-body">
                <p>A full agency engagement runs into lakhs, paid upfront, locked into a long contract. This is not that.</p>
                <p>The Done-For-You Challenge costs a small fraction of our normal agency fee, for <span className="em">7 days</span>, with only a tiny ad budget on top. It&rsquo;s the low-risk way to see what we do, before there&rsquo;s ever a bigger conversation.</p>
              </div>

              <div className="refund-panel lux-edge" role="group" aria-label="Refund promise">
                <div className="guarantee-seal" aria-hidden="true">
                  <span className="seal-core">
                    <span className="seal-pct">100%</span>
                    <span className="seal-label">money<br />back</span>
                  </span>
                </div>
                <p className="refund-text">
                  If we don&rsquo;t deliver at least <strong>7 qualified leads</strong> in your 7 days, you get a <strong>100% refund</strong>. No forms, no argument, no chasing us for it.
                </p>
              </div>

              <div className="section-body">
                <p>We share exact numbers with the people we select, not on this page. That&rsquo;s deliberate. Akshay builds every ad personally, so we run this for only a handful of coaches at a time, and we want to know it&rsquo;s a real fit before we talk specifics. That&rsquo;s why there&rsquo;s an application, and why it isn&rsquo;t open to everyone.</p>
              </div>
            </div>
          </section>

          {/* ====================================================
               SECTION 7 — Proof
               Three video client-story cards (branded placeholders until
               real thumbnails + URLs land), closed by a specific stat line.
               ==================================================== */}
          <section className="section section--light" id="proof" aria-labelledby="proof-heading">
            <div className="section-inner">
              <span className="section-eyebrow">the proof</span>
              <h2 className="section-heading" id="proof-heading">
                This already works. Here&rsquo;s the proof.
              </h2>

              <div className="case-grid">
                <article className="case-card">
                  <div className="case-video" role="button" tabIndex={0} aria-label="Play client story (coming soon)">
                    <span className="case-vlabel">Client story</span>
                    <span className="case-play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.54.84l10.3-6.5a1 1 0 0 0 0-1.68L9.54 4.66A1 1 0 0 0 8 5.5z"/></svg>
                    </span>
                    <span className="case-runtime">2:38</span>
                  </div>
                  <div className="case-body">
                    <h3 className="case-name">Client name</h3>
                    <div className="case-meta">Coach · City</div>
                    <div className="case-stars" aria-hidden="true">★★★★★</div>
                    <p className="case-quote">A verified client story will sit here once it&rsquo;s approved. Placeholder for now.</p>
                  </div>
                </article>

                <article className="case-card">
                  <div className="case-video" role="button" tabIndex={0} aria-label="Play client story (coming soon)">
                    <span className="case-vlabel">Client story</span>
                    <span className="case-play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.54.84l10.3-6.5a1 1 0 0 0 0-1.68L9.54 4.66A1 1 0 0 0 8 5.5z"/></svg>
                    </span>
                    <span className="case-runtime">3:12</span>
                  </div>
                  <div className="case-body">
                    <h3 className="case-name">Client name</h3>
                    <div className="case-meta">Creator · City</div>
                    <div className="case-stars" aria-hidden="true">★★★★★</div>
                    <p className="case-quote">A verified client story will sit here once it&rsquo;s approved. Placeholder for now.</p>
                  </div>
                </article>

                <article className="case-card">
                  <div className="case-video" role="button" tabIndex={0} aria-label="Play client story (coming soon)">
                    <span className="case-vlabel">Client story</span>
                    <span className="case-play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.54.84l10.3-6.5a1 1 0 0 0 0-1.68L9.54 4.66A1 1 0 0 0 8 5.5z"/></svg>
                    </span>
                    <span className="case-runtime">2:54</span>
                  </div>
                  <div className="case-body">
                    <h3 className="case-name">Client name</h3>
                    <div className="case-meta">Expert · City</div>
                    <div className="case-stars" aria-hidden="true">★★★★★</div>
                    <p className="case-quote">A verified client story will sit here once it&rsquo;s approved. Placeholder for now.</p>
                  </div>
                </article>
              </div>

              <p className="section-closing">Across 7 years and 900+ coaches and creators, the same approach, founder-built ads and filtered lead forms, is what brings in qualified leads. The Challenge is that approach in a 7-day window, so you can see it for yourself.</p>
            </div>
          </section>

          {/* ====================================================
               SECTION 8 — Who this is for, and who it isn't
               Two visually distinct groups: a solid "for you" set
               and a quieter dashed "not for you" set.
               ==================================================== */}
          <section className="section section--soft" id="fit" aria-labelledby="fit-heading">
            <div className="section-inner">
              <span className="section-eyebrow">who it&rsquo;s for</span>
              <h2 className="section-heading" id="fit-heading">
                Who the Done-For-You Challenge is for?
              </h2>
              <p className="section-intro">
                This isn&rsquo;t open to everyone. We run it for a small number of coaches, creators and experts at a time, and it works best for one of these three.
              </p>

              <div className="personas">
                <img className="persona-img" src="/assets/persona-coaches.png" alt="Coaches — You run a coaching business that’s already working, and you want a steady, reliable flow of qualified leads coming in." />
                <img className="persona-img" src="/assets/persona-creators.png" alt="Creators — You’ve built a real audience, and now you want to turn that reach into a steady flow of qualified leads for your business." />
                <img className="persona-img" src="/assets/persona-experts.png" alt="Experts — You’re known for being genuinely good at your work, but most of your clients still come from referrals. You want a way to reach people who don’t already know you." />
              </div>

              <div className="notfit-panel" role="group" aria-label="Please don’t apply if">
                <span className="notfit-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.6l9.6 16.8H2.4z"/><path d="M12 9.4v4.6"/><path d="M12 17.4h.01"/></svg>
                </span>
                <p className="notfit-title">Please don&rsquo;t apply if</p>
                <ul className="notfit-list">
                  <li className="notfit-item">
                    <span className="notfit-num" aria-hidden="true">1</span>
                    <span>You don&rsquo;t have an offer that&rsquo;s already selling</span>
                  </li>
                  <li className="notfit-item">
                    <span className="notfit-num" aria-hidden="true">2</span>
                    <span>You&rsquo;re not yet at consistent monthly revenue</span>
                  </li>
                  <li className="notfit-item">
                    <span className="notfit-num" aria-hidden="true">3</span>
                    <span>You want someone to close the leads for you too. We bring you people worth calling. The calling stays with you.</span>
                  </li>
                </ul>
              </div>

              <p className="section-closing">We&rsquo;re honest about who this is for, because the Challenge only works when it&rsquo;s a genuine fit. That&rsquo;s the entire reason there&rsquo;s an application.</p>
            </div>
          </section>

          {/* ====================================================
               SECTION 8b — Inside your 7 days : day-by-day timeline
               A spec-sheet contract of what the team actually does each
               day. Orange Archivo Black day-numerals glow on the dark
               spotlight stage; Geist Mono DAY labels carry the brand voice.
               ==================================================== */}
          <section className="section section--dark" id="inside-7-days" aria-labelledby="inside-7-days-heading">
            <div className="section-inner">
              <span className="section-eyebrow">the 7 days</span>
              <h2 className="section-heading" id="inside-7-days-heading">
                What your <span className="em">7&nbsp;days</span> actually look like
              </h2>
              <p className="section-intro">
                No black box. Here&rsquo;s exactly what we&rsquo;re doing on your behalf, day by day, while you stay focused on closing.
              </p>

              <ol className="timeline" role="list">
                <li className="tl-row" role="listitem">
                  <span className="tl-num" aria-hidden="true">01</span>
                  <div className="tl-body">
                    <div className="tl-head">
                      <p className="tl-title">We script and shoot your ad</p>
                      <span className="tl-pill">Kickoff</span>
                    </div>
                    <p className="tl-text">Our founder gets on camera with you and writes the ad himself. Not a freelancer, not a template.</p>
                  </div>
                </li>
                <li className="tl-row" role="listitem">
                  <span className="tl-num" aria-hidden="true">02</span>
                  <div className="tl-body">
                    <div className="tl-head">
                      <p className="tl-title">Campaign built and launched</p>
                      <span className="tl-pill">Build</span>
                    </div>
                    <p className="tl-text">Targeting, tracking and a filtered lead form, all set up and pushed live the same day.</p>
                  </div>
                </li>
                <li className="tl-row" role="listitem">
                  <span className="tl-num" aria-hidden="true">03</span>
                  <div className="tl-body">
                    <div className="tl-head">
                      <p className="tl-title">Running, and reading the data</p>
                      <span className="tl-pill">Live</span>
                    </div>
                    <p className="tl-text">Your ads are live. We watch the first numbers land and read what the early signal is telling us.</p>
                  </div>
                </li>
                <li className="tl-row" role="listitem">
                  <span className="tl-num" aria-hidden="true">04</span>
                  <div className="tl-body">
                    <div className="tl-head">
                      <p className="tl-title">Daily, hands-on management</p>
                      <span className="tl-pill">Optimize</span>
                    </div>
                    <p className="tl-text">We cut what isn&rsquo;t working, push budget behind what is, and adjust while the campaign runs.</p>
                  </div>
                </li>
                <li className="tl-row" role="listitem">
                  <span className="tl-num" aria-hidden="true">05</span>
                  <div className="tl-body">
                    <div className="tl-head">
                      <p className="tl-title">First qualified leads land</p>
                      <span className="tl-pill">Leads</span>
                    </div>
                    <p className="tl-text">Pre-screened leads start arriving straight to you, each one actually worth a call.</p>
                  </div>
                </li>
                <li className="tl-row" role="listitem">
                  <span className="tl-num" aria-hidden="true">06</span>
                  <div className="tl-body">
                    <div className="tl-head">
                      <p className="tl-title">Tighten and scale</p>
                      <span className="tl-pill">Scale</span>
                    </div>
                    <p className="tl-text">As leads flow, we refine targeting and creative to keep the quality high.</p>
                  </div>
                </li>
                <li className="tl-row tl-row--final" role="listitem">
                  <span className="tl-num" aria-hidden="true">07</span>
                  <div className="tl-body">
                    <div className="tl-head">
                      <p className="tl-title">At least 7 qualified leads, in your hands</p>
                      <span className="tl-pill tl-pill--end">Handover</span>
                    </div>
                    <p className="tl-text">You finish the week with the leads delivered and a clear picture of what a full engagement looks like.</p>
                  </div>
                </li>
              </ol>

              <p className="section-closing">Seven days of <span className="em">founder-built, fully-managed</span> marketing, and at the end of it, real leads, not a dashboard to learn.</p>
            </div>
          </section>

          {/* ====================================================
               SECTION 9 — How to apply : 4-step process flow
               ==================================================== */}
          <section className="section section--light" id="how" aria-labelledby="how-heading">
            <div className="section-inner">
              <span className="section-eyebrow">the process</span>
              <h2 className="section-heading" id="how-heading">
                How it works from here
              </h2>

              <div className="flow" role="list">
                <span className="flow-rail" aria-hidden="true"></span>

                <div className="fstep" role="listitem">
                  <span className="fstep-node" aria-hidden="true">01</span>
                  <div className="fstep-card">
                    <span className="fstep-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3.5" width="14" height="17" rx="2.2"/><path d="M9 8h6M9 12h6M9 16h3.5"/></svg>
                    </span>
                    <p className="fstep-label">Apply</p>
                    <p className="fstep-detail">Fill out a short application, about 2 minutes, and tell us about your business.</p>
                  </div>
                </div>

                <div className="fstep" role="listitem">
                  <span className="fstep-node" aria-hidden="true">02</span>
                  <div className="fstep-card">
                    <span className="fstep-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2.2"/><path d="M2.5 10h19"/><path d="M6.5 14.5h3"/></svg>
                    </span>
                    <p className="fstep-label">Pay ₹97 to apply</p>
                    <p className="fstep-detail">It&rsquo;s small on purpose, it tells us you&rsquo;re serious, and it&rsquo;s fully refunded if we&rsquo;re not the right fit.</p>
                  </div>
                </div>

                <div className="fstep" role="listitem">
                  <span className="fstep-node" aria-hidden="true">03</span>
                  <div className="fstep-card">
                    <span className="fstep-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M8.5 14l2.4 2.4 4.6-4.8"/></svg>
                    </span>
                    <p className="fstep-label">Book your call</p>
                    <p className="fstep-detail">If it looks like a fit, you book a call with our team. That&rsquo;s where we walk through the exact numbers and how your 7 days would run.</p>
                  </div>
                </div>

                <div className="fstep fstep--end" role="listitem">
                  <span className="fstep-node" aria-hidden="true">04</span>
                  <div className="fstep-card">
                    <span className="fstep-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c2.8 1.9 4.3 4.7 4.3 7.7 0 .8-.1 1.6-.3 2.3L12 16.5l-4-3.5c-.2-.7-.3-1.5-.3-2.3C7.7 7.7 9.2 4.9 12 3z"/><circle cx="12" cy="9.3" r="1.5"/><path d="M8.6 15.4l-1.8 3.8 3-1.1M15.4 15.4l1.8 3.8-3-1.1"/></svg>
                    </span>
                    <p className="fstep-label">Your Challenge begins</p>
                    <p className="fstep-detail">If we&rsquo;re a match, your Done-For-You Challenge starts.</p>
                  </div>
                </div>
              </div>

              <p className="section-closing">The ₹97 is the only thing you pay today. Everything else is a conversation, after you&rsquo;re selected.</p>
            </div>
          </section>

          {/* ====================================================
               SECTION 10 — About the founder
               Two-part block: photo placeholder + composed text.
               ==================================================== */}
          <section className="section section--dark" id="founder" aria-labelledby="founder-heading">
            <div className="section-inner">
              <span className="section-eyebrow">the founder</span>
              <h2 className="section-heading" id="founder-heading">
                Who&rsquo;s actually building your ad
              </h2>

              <div className="founder">
                <div className="founder-photo lux-edge">
                  <img className="founder-img" src="/assets/founder.webp" alt="Akshay Paliwal, founder of Trainer Goes Online" />
                  <a className="founder-ig" href="https://instagram.com/akshaypaliwal" target="_blank" rel="noopener noreferrer" aria-label="Akshay on Instagram, 15K followers">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none"/>
                    </svg>
                    <span className="founder-ig-handle">@akshaypaliwal</span>
                  </a>
                  <div className="founder-info">
                    <p className="founder-cardline">
                      <span className="founder-card-name">Akshay Paliwal</span>
                      <span className="founder-card-role">Co-Founder &amp; CEO, TrainerGoesOnline</span>
                    </p>
                  </div>
                </div>
                <div className="founder-text">
                  <div className="founder-body">
                    <p>Most agency founders sell you the deal and then disappear. You never really see them again once the contract is signed. That&rsquo;s the exact thing that&rsquo;s burned a lot of good coaches.</p>
                    <p>Akshay runs this differently. He personally shoots the ad with you, on camera, because 7 years in the coaching space have taught him the ad works better when the person who understands the space is the one making it. When you do the Challenge, <span className="hl">the founder isn&rsquo;t a name on a contract</span>. He&rsquo;s the person making your campaign.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================
               SECTION 11 — FAQ
               Native <details> accordion. Six Q&A pairs.
               ==================================================== */}
          <section className="section section--light" id="faq" aria-labelledby="faq-heading">
            <div className="section-inner">
              <span className="section-eyebrow">before you ask</span>
              <h2 className="section-heading" id="faq-heading">
                Honest answers to what you&rsquo;re probably thinking
              </h2>

              <div className="faq">
                <details className="faq-item" open>
                  <summary>
                    <span>Why is this so much cheaper than your full agency fee?<span className="faq-most-asked">Most asked</span></span>
                    <svg className="faq-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>
                  </summary>
                  <p className="faq-answer">Because it&rsquo;s meant to be. We&rsquo;d rather show you what we do than tell you. A small, low-risk Challenge is how we like to introduce ourselves. If it works and you want to go further, that&rsquo;s a conversation, not a catch.</p>
                </details>
                <details className="faq-item">
                  <summary>
                    <span>What if I don&rsquo;t get enough leads?</span>
                    <svg className="faq-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>
                  </summary>
                  <p className="faq-answer">If we don&rsquo;t deliver at least 7 qualified leads in the 7 days, you get a full refund. The delivery is on us.</p>
                </details>
                <details className="faq-item">
                  <summary>
                    <span>What if the leads aren&rsquo;t good quality?</span>
                    <svg className="faq-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>
                  </summary>
                  <p className="faq-answer">Every lead is screened by our system before it reaches you. We also confirm what &ldquo;qualified&rdquo; means for your business on the call, so you&rsquo;re not guessing.</p>
                </details>
                <details className="faq-item">
                  <summary>
                    <span>How much time do I have to put in?</span>
                    <svg className="faq-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>
                  </summary>
                  <p className="faq-answer">Almost none on the marketing side. We handle the campaign end to end. Your job is to call the leads.</p>
                </details>
                <details className="faq-item">
                  <summary>
                    <span>What happens after the 7 days?</span>
                    <svg className="faq-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>
                  </summary>
                  <p className="faq-answer">You keep your leads and you decide. No lock-in. If you want to keep going with us, we&rsquo;ll talk. If not, that&rsquo;s completely fine.</p>
                </details>
                <details className="faq-item">
                  <summary>
                    <span>Why do I have to apply and pay ₹97?</span>
                    <svg className="faq-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>
                  </summary>
                  <p className="faq-answer">Akshay builds every ad personally, so we can only take a handful of coaches at a time. The application makes sure it&rsquo;s a real fit, and the ₹97 is a small seriousness check, fully refunded if we&rsquo;re not right for you.</p>
                </details>
              </div>
            </div>
          </section>

          {/* ====================================================
               SECTION 12 — Final CTA
               Calm, decisive closing block.
               ==================================================== */}
          <section className="section section--dark finale" id="final-cta" aria-labelledby="final-cta-heading">
            <span className="finale-grid" aria-hidden="true"></span>
            <div className="section-inner finale-inner">
              <span className="finale-eyebrow">The only step left</span>
              <h2 className="finale-h2" id="final-cta-heading">
                7&nbsp;days. Real leads. <span className="em">See it for yourself.</span>
              </h2>
              <span className="finale-orn" aria-hidden="true">✦</span>
              <div className="finale-body">
                <p>You already have an offer that sells. The Challenge puts it in front of the right people for seven days, with Akshay building the ads on camera with you. If we don&rsquo;t deliver at least <span className="hl">seven qualified leads</span>, you get every rupee back.</p>
              </div>

              <div className="finale-terms" role="list" aria-label="What's included">
                <span role="listitem">Founder-built ads</span>
                <span role="listitem">Pre-screened leads</span>
                <span role="listitem">Refund if we miss</span>
              </div>

              <div className="cta-wrap">
                <a className="cta" href="#apply" role="button">
                  <span className="cta-label">Apply to test-drive the Challenge for 7&nbsp;days</span>
                  <span className="cta-arrow" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h11M11 5.5L15.5 10 11 14.5"/></svg>
                  </span>
                </a>
                <p className="finale-guarantee">
                  <span className="finale-seal" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9"/></svg>
                  </span>
                  ₹97 to apply, refunded in full if we&rsquo;re not the right fit
                </p>
              </div>
            </div>

            <div className="colophon">
              <span className="colophon-line">© 2026 Trainer Goes Online &middot; 7-Day Done-For-You Leads Challenge</span>
              <span className="colophon-orn" aria-hidden="true">✦</span>
              <nav className="colophon-nav" aria-label="Footer">
                <a href="#apply">Apply</a>
                <a href="#faq">FAQ</a>
                <a href="https://instagram.com/akshaypaliwal" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
              </nav>
            </div>
          </section>
        </main>
    </>
  );
}
