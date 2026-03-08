import { useState, useEffect, useRef } from "react";

const CLUB_NAME = "The Slow Lane ATL";
const TAGLINE = "Run your own race. We'll be right beside you.";

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef({});
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.15 }
    );
    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  const registerRef = (id) => (el) => {
    sectionRefs.current[id] = el;
  };

  const isVisible = (id) => visibleSections.has(id);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const faqs = [
    {
      q: "I've never run before. Can I still come?",
      a: "Absolutely. We use run/walk intervals, and the whole group moves at a conversational pace. If you can walk, you can do this.",
    },
    {
      q: "How fast do you run?",
      a: "12\u201315 minute miles with built-in walk breaks. If you can hold a conversation, you're at the right pace. If you're out of breath, we all slow down.",
    },
    {
      q: "I'm coming back from an injury. Is this safe?",
      a: "We prioritize injury prevention above everything else. Walk breaks are always available, and there's zero pressure to push through pain. Listen to your body \u2014 we'll be right there with you.",
    },
    {
      q: "Do I need to sign up or pay anything?",
      a: "Nope. Just show up at the park on Saturday at 9am. It's free and always will be.",
    },
    {
      q: "What if I'm the slowest person there?",
      a: "Then you set the pace. That's the rule. We run together, and together means everyone.",
    },
    {
      q: "Is this one of those clubs where everyone's taking selfies?",
      a: "No. We're here to run, walk, talk, and enjoy being outside. You won't be anyone's content.",
    },
  ];

  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div
      style={{
        fontFamily: "'Source Serif 4', 'Georgia', serif",
        color: "#2c2c2c",
        background: "#faf8f4",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,300;1,8..60,400&family=DM+Sans:wght@400;500;600&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        .hero-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 60% at 20% 80%, rgba(76, 132, 62, 0.08) 0%, transparent 70%),
            radial-gradient(ellipse 60% 50% at 80% 20%, rgba(184, 156, 102, 0.06) 0%, transparent 70%),
            radial-gradient(ellipse 100% 80% at 50% 50%, rgba(76, 132, 62, 0.03) 0%, transparent 60%);
        }

        .hero-title {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 700;
          color: #2a4a2a;
          letter-spacing: -0.02em;
          line-height: 1.05;
          margin-bottom: 1.2rem;
          opacity: 0;
          animation: fadeUp 1s ease-out 0.3s forwards;
        }

        .hero-tagline {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: clamp(1.1rem, 2.5vw, 1.5rem);
          font-weight: 300;
          font-style: italic;
          color: #4a6340;
          max-width: 500px;
          line-height: 1.5;
          opacity: 0;
          animation: fadeUp 1s ease-out 0.6s forwards;
        }

        .hero-details {
          margin-top: 2.5rem;
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          justify-content: center;
          opacity: 0;
          animation: fadeUp 1s ease-out 0.9s forwards;
        }

        .hero-detail {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          color: #3a5230;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .hero-detail-separator {
          color: #4a6340;
          font-size: 0.6rem;
          align-self: center;
        }

        .hero-scroll-hint {
          position: absolute;
          bottom: 2rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #7a7a6e;
          opacity: 0;
          animation: fadeIn 1s ease-out 1.5s forwards;
        }

        .section {
          padding: 5rem 2rem;
          max-width: 720px;
          margin: 0 auto;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .section.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .section-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #5a7248;
          margin-bottom: 1rem;
        }

        .section-title {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 600;
          color: #2a4a2a;
          line-height: 1.2;
          margin-bottom: 1.5rem;
        }

        .section-body {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #4a4a42;
          font-weight: 300;
        }

        .section-body p {
          margin-bottom: 1.2rem;
        }

        .divider {
          width: 60px;
          height: 2px;
          background: linear-gradient(90deg, #8fa07e, transparent);
          margin: 4rem auto;
        }

        .principles-grid {
          display: grid;
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .principle-card {
          padding: 1.8rem;
          background: rgba(76, 132, 62, 0.03);
          border-left: 3px solid #8fa07e;
          border-radius: 0 8px 8px 0;
        }

        .principle-title {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          color: #2a4a2a;
          margin-bottom: 0.5rem;
        }

        .principle-desc {
          font-size: 1rem;
          line-height: 1.7;
          color: #3d3d38;
          font-weight: 300;
        }

        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .detail-card {
          text-align: center;
          padding: 2rem 1.5rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.02);
        }

        .detail-big {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #2a4a2a;
          margin-bottom: 0.3rem;
        }

        .detail-small {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.8rem;
          color: #5e5e52;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-weight: 500;
        }

        .faq-item {
          border-bottom: 1px solid rgba(76, 132, 62, 0.12);
          padding: 1.2rem 0;
          cursor: pointer;
          user-select: none;
        }

        .faq-question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          font-weight: 500;
          color: #2a4a2a;
          line-height: 1.4;
        }

        .faq-arrow {
          font-size: 1.2rem;
          color: #4a6340;
          transition: transform 0.3s ease;
          flex-shrink: 0;
          margin-left: 1rem;
        }

        .faq-arrow.open {
          transform: rotate(180deg);
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, padding 0.3s ease;
          font-size: 1rem;
          line-height: 1.7;
          color: #3d3d38;
          font-weight: 300;
        }

        .faq-answer.open {
          max-height: 300px;
          padding-top: 1rem;
        }

        .contact-form {
          margin-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .form-input {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          padding: 1rem 1.2rem;
          border: 1.5px solid #c0c0b0;
          border-radius: 8px;
          background: white;
          color: #2c2c2c;
          outline: none;
          transition: border-color 0.3s ease;
          resize: vertical;
        }

        .form-input:focus {
          border-color: #4a6340;
        }

        .form-input::placeholder {
          color: #767668;
        }

        .form-button {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 1rem 2rem;
          background: #2a4a2a;
          color: #faf8f4;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.15s ease;
          align-self: flex-start;
        }

        .form-button:hover {
          background: #3a5e3a;
          transform: translateY(-1px);
        }

        .form-button:active {
          transform: translateY(0);
        }

        .success-message {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          color: #4a7a4a;
          background: rgba(76, 132, 62, 0.08);
          padding: 1.2rem 1.5rem;
          border-radius: 8px;
          margin-top: 1rem;
        }

        .footer {
          text-align: center;
          padding: 3rem 2rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          color: #6e6e62;
          border-top: 1px solid rgba(76, 132, 62, 0.08);
        }

        .footer a {
          color: #3a5a30;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h1 className="hero-title">{CLUB_NAME}</h1>
          <p className="hero-tagline">{TAGLINE}</p>
          <div className="hero-details">
            <span className="hero-detail">Saturdays at 9am</span>
            <span className="hero-detail-separator">{"\u25CF"}</span>
            <span className="hero-detail">Atlanta, GA</span>
            <span className="hero-detail-separator">{"\u25CF"}</span>
            <span className="hero-detail">All paces welcome</span>
          </div>
        </div>
        <div className="hero-scroll-hint">Scroll to learn more</div>
      </section>

      <div className="divider" />

      {/* WHAT WE'RE ABOUT */}
      <section
        id="about"
        ref={registerRef("about")}
        className={`section ${isVisible("about") ? "visible" : ""}`}
      >
        <div className="section-label">What we're about</div>
        <h2 className="section-title">A run club for people who'd rather talk than race.</h2>
        <div className="section-body">
          <p>
            This club started because the running world can feel like it's only for fast people.
            Every club was pace-obsessed, every post was a Strava screenshot, and showing up
            meant trying to keep up with people who were already out of sight.
          </p>
          <p>
            We believe that run/walk progression matters more than speed. That if you're out
            of breath, you're going too fast. That the best runs are the ones where you
            learn someone's name and hear their story.
          </p>
          <p>
            This is a space where slow is the point, walk breaks are built in,
            and nobody cares about your mile time.
          </p>
        </div>
      </section>

      <div className="divider" />

      {/* PRINCIPLES */}
      <section
        id="principles"
        ref={registerRef("principles")}
        className={`section ${isVisible("principles") ? "visible" : ""}`}
      >
        <div className="section-label">Our principles</div>
        <h2 className="section-title">What makes us different</h2>
        <div className="principles-grid">
          {[
            {
              title: "Conversational pace, always",
              desc: "If you can't hold a conversation, we all slow down. That's the rule, and it's the only pace rule we have.",
            },
            {
              title: "Walk breaks are built in",
              desc: "We run in intervals with 1\u20132 minute walk breaks. Walking isn't a backup plan \u2014 it's part of the program.",
            },
            {
              title: "Injury prevention over everything",
              desc: "We warm up, we cool down, and we listen to our bodies. Longevity matters more than any single run.",
            },
            {
              title: "Community, not content",
              desc: "We're here for each other, not for an audience. You won't be anyone's backdrop or B-roll.",
            },
          ].map((p, i) => (
            <div className="principle-card" key={i}>
              <div className="principle-title">{p.title}</div>
              <div className="principle-desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* THE DETAILS */}
      <section
        id="details"
        ref={registerRef("details")}
        className={`section ${isVisible("details") ? "visible" : ""}`}
      >
        <div className="section-label">The details</div>
        <h2 className="section-title">What to expect on Saturday</h2>
        <div className="section-body">
          <p>
            We meet at the park every Saturday at 9am. We start with a walk together,
            ease into a run/walk rhythm at a 12\u201315 minute mile pace, and finish with
            a cooldown and conversation. The whole thing takes about 50 minutes.
          </p>
          <p>
            No sign-up. No fee. No experience required. Just show up in whatever shoes
            you have and bring some water.
          </p>
        </div>
        <div className="details-grid">
          <div className="detail-card">
            <div className="detail-big">9:00 AM</div>
            <div className="detail-small">Every Saturday</div>
          </div>
          <div className="detail-card">
            <div className="detail-big">12\u201315</div>
            <div className="detail-small">Min/mile pace</div>
          </div>
          <div className="detail-card">
            <div className="detail-big">~50 min</div>
            <div className="detail-small">Total time</div>
          </div>
          <div className="detail-card">
            <div className="detail-big">Free</div>
            <div className="detail-small">Always</div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* FAQ */}
      <section
        id="faq"
        ref={registerRef("faq")}
        className={`section ${isVisible("faq") ? "visible" : ""}`}
      >
        <div className="section-label">Questions</div>
        <h2 className="section-title">Things people ask us</h2>
        <div style={{ marginTop: "1.5rem" }}>
          {faqs.map((faq, i) => (
            <div
              className="faq-item"
              key={i}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === i ? null : i); }}}
              role="button"
              tabIndex={0}
              aria-expanded={openFaq === i}
            >
              <div className="faq-question">
                {faq.q}
                <span className={`faq-arrow ${openFaq === i ? "open" : ""}`} aria-hidden="true">
                  &#x25BE;
                </span>
              </div>
              <div className={`faq-answer ${openFaq === i ? "open" : ""}`} role="region">
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* CONTACT */}
      <section
        id="contact"
        ref={registerRef("contact")}
        className={`section ${isVisible("contact") ? "visible" : ""}`}
      >
        <div className="section-label">Get in touch</div>
        <h2 className="section-title">Questions? Just say hey.</h2>
        <div className="section-body">
          <p>
            Whether you're thinking about coming to your first run or just want to
            know more, drop a message. No pressure, no sales pitch.
          </p>
        </div>
        {submitted ? (
          <div className="success-message">
            Thanks for reaching out! I'll get back to you soon.
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              className="form-input"
              type="text"
              placeholder="Your name"
              aria-label="Your name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              className="form-input"
              type="email"
              placeholder="Your email"
              aria-label="Your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <textarea
              className="form-input"
              rows={4}
              placeholder="What's on your mind?"
              aria-label="Your message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            />
            <button type="submit" className="form-button">
              Send message
            </button>
          </form>
        )}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p style={{ marginBottom: "0.5rem" }}>
          {CLUB_NAME} &middot; Atlanta, Georgia
        </p>
        <p>
          Find us on{" "}
          <a href="#" target="_blank" rel="noopener">
            Instagram
          </a>{" "}
          &middot;{" "}
          <a href="#" target="_blank" rel="noopener">
            Meetup
          </a>
        </p>
      </footer>
    </div>
  );
}
