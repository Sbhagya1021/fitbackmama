import React, { useState } from 'react';
import './App.css';
import heroImg from './assets/hero-meditation.jpg';
import quoteImg from './assets/quote-banner.jpg';
import matImg from './assets/yoga-mat.jpg';
import logoImg from './assets/fitbackmama-logo.jpg';

const mamaStages = [
  {
    id: 'planning',
    tag: 'Trying to Conceive',
    headline: 'Preparing my body for a healthy pregnancy',
    whyItMatters:
      'Building foundational core strength, pelvic stability, and sustainable energy habits before conception helps your body adapt smoothly to pregnancy.',
    matchClass: '01 - PREPARE: Preconception Fitness',
  },
  {
    id: 'expecting',
    tag: 'Currently Pregnant',
    headline: 'Staying strong & comfortable through each trimester',
    whyItMatters:
      'Pregnancy shifts your posture and center of gravity. Trimester-safe movement eases lower-back tension, builds stamina, and prepares your pelvic floor for birth.',
    matchClass: '02 - NOURISH: Prenatal Movement',
  },
  {
    id: 'newly-postpartum',
    tag: '0–6 Months Postpartum',
    headline: 'Healing gently and reconnecting with my core',
    whyItMatters:
      'Early postpartum recovery is about rebuilding from the inside out—restoring breath-to-pelvic-floor coordination before returning to heavier workouts.',
    matchClass: '03 - REBUILD: Postpartum Recovery',
  },
  {
    id: 'core-gap',
    tag: 'Core & Pelvic Support',
    headline: 'Feeling core weakness, heaviness, or a lingering mom-pooch',
    whyItMatters:
      'Abdominal separation (diastasis recti) and pelvic floor fatigue are common even years after birth—and respond best to targeted deep-core rehab rather than crunches.',
    matchClass: '03 - REBUILD: Postpartum Recovery',
  },
  {
    id: 'low-energy',
    tag: 'Busy & Burned Out',
    headline: 'Short on time, low on sleep, and needing a realistic routine',
    whyItMatters:
      'You do not need hour-long gym sessions to feel strong. Focused 20-minute science-backed sessions boost energy without draining your nervous system.',
    matchClass: '04 - THRIVE: Motherhood & Beyond',
  },
  {
    id: 'level-up',
    tag: 'Ready to Feel Strong',
    headline: 'Past the early baby phase and ready to build lasting strength',
    whyItMatters:
      'Once your foundation is solid, progressive strength training helps you lift, carry, and move through motherhood pain-free and confident.',
    matchClass: '04 - THRIVE: Motherhood & Beyond',
  },
];

const defaultClasses = [
  {
    id: 1,
    step: '01 - PREPARE',
    title: 'Preconception Fitness',
    description:
      'Build strength, mobility and mindful movement habits as you prepare for pregnancy and nurture your wellbeing.',
  },
  {
    id: 2,
    step: '02 - NOURISH',
    title: 'Prenatal Movement',
    description:
      'Support your changing body through pregnancy with thoughtful movement, strength and body awareness.',
  },
  {
    id: 3,
    step: '03 - REBUILD',
    title: 'Postpartum Recovery',
    description:
      'Gradually reconnect with your breath, core and strength as you navigate recovery after childbirth.',
  },
  {
    id: 4,
    step: '04 - THRIVE',
    title: 'Motherhood & Beyond',
    description:
      'Keep growing stronger, improving fitness and making movement a sustainable part of life, at any stage of motherhood.',
  },
];

const testimonials = [
  {
    name: 'Trisca Laghari',
    quote:
      "Boost your product and service's credibility by adding testimonials from your clients. People love recommendations so feedback from others who've tried it is invaluable.",
  },
  {
    name: 'Murad Naser',
    quote:
      "Boost your product and service's credibility by adding testimonials from your clients. People love recommendations so feedback from others who've tried it is invaluable.",
  },
  {
    name: 'Gustav Shaffer',
    quote:
      "Boost your product and service's credibility by adding testimonials from your clients. People love recommendations so feedback from others who've tried it is invaluable.",
  },
  {
    name: 'Stella Ornelas',
    quote:
      "Boost your product and service's credibility by adding testimonials from your clients. People love recommendations so feedback from others who've tried it is invaluable.",
  },
];

function App() {
  const [selectedStage, setSelectedStage] = useState(mamaStages[0]);

  return (
    <div className="fitback-page">
      {/* BLANK WHITE HEADER: 'begin' ON LEFT, LOGO ON RIGHT */}
      <header className="top-navbar">
        <a href="#finder" className="nav-begin-link">
          begin
        </a>

        <a href="#" className="nav-logo-link" aria-label="FitBackMama Home">
          <img src={logoImg} alt="FitBackMama Logo" className="nav-logo-img" />
        </a>
      </header>

      {/* 1. HERO MEDITATION SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="brand-tag light">
              <span className="line"></span>
              <span>FITBACKMAMA | PRE & POSTNATAL FITNESS</span>
            </div>
            <h1>
              Nourish your <br />
              mind, body, <br />
              and soul.
            </h1>
            <p className="hero-subtitle">
              Science-backed movement and mindful guidance for every stage of
              your motherhood journey.
            </p>
            <a href="#classes" className="btn-pill-blue">
              EXPLORE YOUR <br /> JOURNEY
            </a>
          </div>

          <div className="hero-image-collage">
            <div
              className="collage-slice top-slice"
              style={{ backgroundImage: `url(${heroImg})` }}
            ></div>
            <div
              className="collage-slice bottom-slice"
              style={{ backgroundImage: `url(${heroImg})` }}
            ></div>
          </div>
        </div>
      </section>

      {/* 2. FULL-WIDTH QUOTE BANNER */}
      <section
        className="quote-section"
        style={{ backgroundImage: `url(${quoteImg})` }}
      >
        <div className="quote-overlay">
          <div className="container quote-grid">
            <h2 className="quote-left">
              Strength isn’t <br />
              about going back <br />
              to who you were. <br />
              It’s about growing <br />
              into who you are.
            </h2>
            <p className="quote-right">
              We are fully <br />
              committed to <br />
              guiding you in <br />
              this journey.
            </p>
          </div>
        </div>
      </section>

      {/* 3. BEGINNER-FRIENDLY CLASSES */}
      <section className="beginner-section">
        <div className="container beginner-grid">
          <div className="beginner-text">
            <h2>
              Beginner-friendly <br />
              Classes
            </h2>
            <p>
              Begin your journey with science-backed movement designed for every
              stage of motherhood. Move at your own pace, build strength and
              feel confident in your body.
            </p>
          </div>
          <div className="beginner-image-wrap">
            <img
              src={matImg}
              alt="Rolled yoga mat"
              className="quarter-circle-img"
            />
          </div>
        </div>
      </section>

      {/* 4. STAGE FINDER SECTION */}
      <section id="finder" className="finder-section">
        <div className="container">
          <div className="finder-header">
            <span className="finder-eyebrow">PERSONALIZED STARTING POINT</span>
            <h2>Find the right starting place for your body</h2>
            <p>
              Every chapter of motherhood asks for something different. Tap what
              feels closest to your current season to see how we support you.
            </p>
          </div>

          <div className="finder-pills-grid">
            {mamaStages.map((stage) => {
              const isActive = selectedStage.id === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  className={`finder-pill ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedStage(stage)}
                >
                  <span className="pill-badge">{stage.tag}</span>
                  <span className="pill-headline">{stage.headline}</span>
                </button>
              );
            })}
          </div>

          <div className="finder-result-box">
            <div className="result-content">
              <span className="result-label">WHY THIS MATTERS RIGHT NOW</span>
              <h3>{selectedStage.headline}</h3>
              <p>{selectedStage.whyItMatters}</p>
            </div>
            <div className="result-action">
              <span className="result-match-tag">YOUR RECOMMENDED PATH</span>
              <strong>{selectedStage.matchClass}</strong>
              <a href="#classes" className="btn-pill-blue">
                VIEW THIS CLASS
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR CLASSES (4 CARDS) */}
      <section id="classes" className="classes-section">
        <div className="container">
          <h2 className="section-heading white">Our Classes</h2>
          <div className="cards-grid">
            {defaultClasses.map((item) => (
              <div className="class-card" key={item.id}>
                <div className="class-card-top">
                  <span className="class-step">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="class-card-bottom">
                  <button className="btn-outline">GET STARTED</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>  
      
{/* 6. TESTIMONIALS */}
      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <h2 className="section-heading white">What our mamas have to say</h2>
          <div className="testimonials-grid">
            {testimonials.map((t, index) => (
              <div className="testimonial-card" key={index}>
                <p>"{t.quote}"</p>
                <span className="testimonial-name">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* 7. FOOTER / CONTACT */}
      <footer className="footer-section">
        <div className="container">
          <div className="brand-tag dark">
            <span className="line"></span>
            <span>FITBACKMAMA | PRE & POSTNATAL FITNESS</span>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <h4>Main Studio</h4>
              <p>
                123 Anywhere St. <br />
                Any City, ST 12345
              </p>
              <p className="footer-spacer">
                Have a question, want to collaborate or begin your movement
                journey? We'd love to hear from you.
              </p>
              <p className="footer-spacer">
                Email ID : fitbackmama@gmail.com <br />
                Instagram @fitbackmama
              </p>
            </div>

            <div className="footer-col">
              <h4>Find Your Way To Us</h4>
              <p>
                Online coaching & virtual sessions <br />
                By appointment
              </p>
              <p className="footer-spacer">
                Workshops, community meetups & studio sessions <br />
                Coming to your community, one step at a time.
              </p>
            </div>
          </div>

          <div className="follow-pill">
            <span>Follow Us</span>
            <div className="social-icons">
              <a href="#facebook" aria-label="Facebook">f</a>
              <a href="#youtube" aria-label="YouTube">▶</a>
              <a href="#instagram" aria-label="Instagram">◎</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;