/* ===========================
   SparkleClean – style.css
   Aesthetic: Refined Organic Luxury
   =========================== */

:root {
  --cream: #FAF8F3;
  --white: #FFFFFF;
  --ink: #1A1A2E;
  --ink-soft: #3D3D5C;
  --teal: #2E8B7A;
  --teal-light: #4DB6A3;
  --teal-pale: #E8F5F3;
  --gold: #C9A84C;
  --gold-light: #F5E6C0;
  --soft-grey: #F0EDE7;
  --border: rgba(46, 139, 122, 0.15);

  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'DM Sans', 'Segoe UI', sans-serif;

  --shadow-soft: 0 8px 40px rgba(26, 26, 46, 0.08);
  --shadow-card: 0 4px 24px rgba(26, 26, 46, 0.06);
  --shadow-hover: 0 16px 56px rgba(46, 139, 122, 0.18);

  --radius: 16px;
  --radius-sm: 8px;
  --radius-pill: 999px;

  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; font-size: 16px; }

body {
  font-family: var(--font-body);
  background: var(--cream);
  color: var(--ink);
  line-height: 1.6;
  overflow-x: hidden;
}

img { max-width: 100%; display: block; }
a { text-decoration: none; color: inherit; }
ul { list-style: none; }

/* ====== TYPOGRAPHY ====== */
.section-eyebrow {
  font-family: var(--font-body);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--teal);
  margin-bottom: 12px;
}

.section-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.15;
  color: var(--ink);
}
.section-title em {
  font-style: italic;
  color: var(--teal);
}

.section-header {
  text-align: center;
  margin-bottom: 64px;
}

/* ====== CONTAINER ====== */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ====== BUTTONS ====== */
.btn-primary {
  display: inline-block;
  background: var(--teal);
  color: #fff;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 500;
  padding: 14px 32px;
  border-radius: var(--radius-pill);
  border: none;
  cursor: pointer;
  transition: var(--transition);
  letter-spacing: 0.02em;
}
.btn-primary:hover {
  background: #25756A;
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}
.btn-primary.full-width {
  width: 100%;
  text-align: center;
  font-size: 1rem;
  padding: 16px;
}

.btn-ghost {
  display: inline-block;
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 500;
  padding: 14px 28px;
  border-radius: var(--radius-pill);
  border: 1.5px solid var(--border);
  background: transparent;
  cursor: pointer;
  transition: var(--transition);
}
.btn-ghost:hover {
  border-color: var(--teal);
  color: var(--teal);
  background: var(--teal-pale);
}

/* ====== NAVBAR ====== */
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 40px;
  background: rgba(250, 248, 243, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid transparent;
  transition: var(--transition);
}
.navbar.scrolled {
  border-bottom-color: var(--border);
  padding: 12px 40px;
  box-shadow: var(--shadow-soft);
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--ink);
}
.brand-icon { color: var(--gold); font-size: 1rem; }

.nav-links {
  display: flex;
  gap: 36px;
}
.nav-links a {
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--ink-soft);
  transition: color 0.2s;
  position: relative;
}
.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -3px; left: 0;
  width: 0; height: 1.5px;
  background: var(--teal);
  transition: width 0.25s;
}
.nav-links a:hover { color: var(--teal); }
.nav-links a:hover::after { width: 100%; }

.nav-cta {
  background: var(--teal);
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: 0.88rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}
.nav-cta:hover { background: #25756A; transform: translateY(-1px); }

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}
.hamburger span {
  width: 24px;
  height: 2px;
  background: var(--ink);
  border-radius: 2px;
  transition: var(--transition);
}

/* ====== HERO ====== */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 120px 80px 80px;
  position: relative;
  overflow: hidden;
  gap: 40px;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
}
.blob-1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, var(--teal-light), transparent 70%);
  top: -100px; right: -100px;
  animation: floatBlob 8s ease-in-out infinite;
}
.blob-2 {
  width: 400px; height: 400px;
  background: radial-gradient(circle, var(--gold-light), transparent 70%);
  bottom: -80px; left: -80px;
  animation: floatBlob 10s ease-in-out infinite reverse;
}
.blob-3 {
  width: 300px; height: 300px;
  background: radial-gradient(circle, var(--teal-pale), transparent 70%);
  top: 40%; right: 30%;
  animation: floatBlob 12s ease-in-out infinite 2s;
}

@keyframes floatBlob {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-30px) scale(1.05); }
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(46,139,122,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(46,139,122,0.04) 1px, transparent 1px);
  background-size: 50px 50px;
}

.hero-content {
  position: relative;
  z-index: 1;
  flex: 1;
  max-width: 580px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--teal);
  background: var(--teal-pale);
  padding: 6px 16px;
  border-radius: var(--radius-pill);
  margin-bottom: 24px;
}

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2.8rem, 6vw, 4.5rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--ink);
  margin-bottom: 24px;
}
.hero-title em {
  font-style: italic;
  color: var(--teal);
}

.hero-sub {
  font-size: 1.08rem;
  color: var(--ink-soft);
  line-height: 1.7;
  max-width: 480px;
  margin-bottom: 40px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 56px;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 32px;
}
.stat { text-align: center; }
.stat-num {
  display: block;
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  color: var(--teal);
}
.stat-label {
  display: block;
  font-size: 0.78rem;
  color: var(--ink-soft);
  letter-spacing: 0.05em;
}
.stat-divider {
  width: 1px;
  height: 40px;
  background: var(--border);
}

/* Hero Visual */
.hero-visual {
  position: relative;
  z-index: 1;
  flex: 0 0 auto;
}

.hero-card {
  position: relative;
  background: var(--white);
  border-radius: 28px;
  padding: 32px;
  box-shadow: 0 24px 80px rgba(26,26,46,0.12);
  width: 380px;
}

.hero-img {
  width: 100%;
  height: 280px;
  object-fit: contain;
  background: var(--teal-pale);
  border-radius: 20px;
}

.floating {
  animation: floatCard 5s ease-in-out infinite;
}
@keyframes floatCard {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}

.badge {
  position: absolute;
  background: var(--white);
  border-radius: var(--radius-pill);
  padding: 8px 16px;
  font-size: 0.82rem;
  font-weight: 500;
  box-shadow: 0 8px 24px rgba(26,26,46,0.12);
  white-space: nowrap;
}
.badge-top { top: 16px; right: -20px; }
.badge-bottom { bottom: 80px; left: -20px; color: var(--teal); }

/* ====== SERVICES ====== */
.services {
  padding: 100px 0;
  background: var(--white);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.service-card {
  background: var(--cream);
  border-radius: var(--radius);
  padding: 36px 30px;
  border: 1.5px solid transparent;
  transition: var(--transition);
  position: relative;
  opacity: 0;
  transform: translateY(30px);
}
.service-card.visible {
  opacity: 1;
  transform: translateY(0);
}
.service-card:hover {
  border-color: var(--teal);
  box-shadow: var(--shadow-hover);
  transform: translateY(-4px);
}

.service-card.featured {
  background: var(--teal);
  color: #fff;
}
.service-card.featured .service-link {
  color: var(--gold-light);
}
.service-card.featured p {
  color: rgba(255,255,255,0.85);
}
.service-card.featured .service-features li {
  color: rgba(255,255,255,0.85);
}
.service-card.featured .service-features li::before {
  color: var(--gold-light);
}
.service-card.featured h3 {
  color: #fff;
}

.featured-tag {
  position: absolute;
  top: -12px; left: 50%;
  transform: translateX(-50%);
  background: var(--gold);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 5px 18px;
  border-radius: var(--radius-pill);
}

.service-icon {
  font-size: 2rem;
  margin-bottom: 16px;
}

.service-card h3 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 12px;
  color: var(--ink);
}

.service-card p {
  font-size: 0.9rem;
  color: var(--ink-soft);
  line-height: 1.65;
  margin-bottom: 20px;
}

.service-features {
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.service-features li {
  font-size: 0.85rem;
  color: var(--ink-soft);
  display: flex;
  align-items: center;
  gap: 8px;
}
.service-features li::before {
  content: '✓';
  color: var(--teal);
  font-weight: 700;
  font-size: 0.8rem;
}

.service-link {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--teal);
  transition: gap 0.2s;
  display: inline-flex;
  gap: 4px;
}
.service-link:hover { gap: 8px; }

/* ====== ABOUT ====== */
.about {
  padding: 100px 0;
  background: var(--cream);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.about-card-wrap {
  position: relative;
  padding-bottom: 48px;
}

.about-img-card {
  background: var(--teal-pale);
  border-radius: 24px;
  overflow: hidden;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.about-img-card img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 32px;
}

.about-badge-card {
  position: absolute;
  bottom: 0; right: 0;
  background: var(--white);
  border-radius: var(--radius);
  padding: 20px 28px;
  box-shadow: var(--shadow-soft);
  text-align: center;
}
.badge-stat {
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--teal);
  line-height: 1;
}
.badge-label {
  font-size: 0.8rem;
  color: var(--ink-soft);
  margin-top: 4px;
}

.about-text {
  font-size: 0.98rem;
  color: var(--ink-soft);
  line-height: 1.75;
  margin-bottom: 20px;
}

.about-pillars {
  margin-top: 36px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.pillar {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.pillar-icon {
  font-size: 1.5rem;
  width: 48px; height: 48px;
  background: var(--teal-pale);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.pillar strong { display: block; font-size: 0.95rem; margin-bottom: 2px; }
.pillar p { font-size: 0.85rem; color: var(--ink-soft); }

/* ====== TESTIMONIALS ====== */
.testimonials {
  padding: 100px 0;
  background: var(--ink);
  overflow: hidden;
}
.testimonials .section-eyebrow { color: var(--teal-light); }
.testimonials .section-title { color: var(--white); }

.testimonial-track {
  display: flex;
  gap: 24px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding-bottom: 8px;
}
.testimonial-track::-webkit-scrollbar { display: none; }

.testimonial-card {
  flex: 0 0 calc(33.333% - 16px);
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: var(--radius);
  padding: 36px 32px;
  scroll-snap-align: start;
  transition: var(--transition);
}
.testimonial-card:hover {
  background: rgba(255,255,255,0.09);
  border-color: rgba(77,182,163,0.3);
}

.review-text {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.05rem;
  color: rgba(255,255,255,0.9);
  line-height: 1.7;
  margin-bottom: 28px;
}

.reviewer {
  display: flex;
  align-items: center;
  gap: 12px;
}
.avatar {
  width: 44px; height: 44px;
  background: var(--teal);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}
.reviewer strong { display: block; font-size: 0.9rem; color: #fff; }
.reviewer span { font-size: 0.78rem; color: rgba(255,255,255,0.5); }
.stars { margin-left: auto; font-size: 0.8rem; }

.testimonial-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 32px;
}
.dot {
  width: 8px; height: 8px;
  background: rgba(255,255,255,0.2);
  border-radius: 50%;
  cursor: pointer;
  transition: var(--transition);
}
.dot.active {
  background: var(--teal-light);
  width: 24px;
  border-radius: 4px;
}

/* ====== CONTACT ====== */
.contact {
  padding: 100px 0;
  background: var(--white);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 80px;
  align-items: start;
}

.contact-sub {
  font-size: 0.98rem;
  color: var(--ink-soft);
  margin: 20px 0 36px;
  line-height: 1.7;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.9rem;
  color: var(--ink-soft);
}
.contact-item span:first-child { font-size: 1.1rem; }

/* Form */
.contact-form-wrap {
  background: var(--cream);
  border-radius: 24px;
  padding: 40px;
  position: relative;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}
.form-group label {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--ink-soft);
  letter-spacing: 0.03em;
}
.form-group input,
.form-group select,
.form-group textarea {
  background: var(--white);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px 16px;
  font-family: var(--font-body);
  font-size: 0.9rem;
  color: var(--ink);
  outline: none;
  transition: border-color 0.2s;
  resize: vertical;
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--teal);
}
.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #B0ADB5;
}

.form-note {
  text-align: center;
  font-size: 0.78rem;
  color: var(--ink-soft);
  margin-top: 12px;
  opacity: 0.7;
}

.form-success {
  display: none;
  text-align: center;
  padding: 40px;
}
.form-success.show { display: block; animation: fadeIn 0.5s; }
.success-icon {
  font-size: 3rem;
  color: var(--teal);
  margin-bottom: 16px;
}
.form-success h3 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: var(--ink);
  margin-bottom: 10px;
}
.form-success p {
  color: var(--ink-soft);
  font-size: 0.95rem;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

/* ====== FOOTER ====== */
.footer {
  background: var(--ink);
  color: rgba(255,255,255,0.7);
  padding: 64px 0 0;
}

.footer-inner {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 48px;
  padding-bottom: 48px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.footer-brand .brand-name {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: #fff;
  margin-left: 6px;
}
.footer-brand p {
  margin-top: 12px;
  font-size: 0.85rem;
  line-height: 1.6;
}

.footer-links strong {
  display: block;
  color: #fff;
  font-size: 0.88rem;
  letter-spacing: 0.05em;
  margin-bottom: 16px;
}
.footer-links a {
  display: block;
  font-size: 0.85rem;
  color: rgba(255,255,255,0.55);
  margin-bottom: 10px;
  transition: color 0.2s;
}
.footer-links a:hover { color: var(--teal-light); }

.footer-social strong {
  display: block;
  color: #fff;
  font-size: 0.88rem;
  letter-spacing: 0.05em;
  margin-bottom: 16px;
}
.social-icons {
  display: flex;
  gap: 12px;
}
.social-icons a {
  width: 38px; height: 38px;
  background: rgba(255,255,255,0.08);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 700;
  color: rgba(255,255,255,0.6);
  transition: var(--transition);
}
.social-icons a:hover {
  background: var(--teal);
  color: #fff;
}

.footer-bottom {
  text-align: center;
  padding: 20px 0;
  font-size: 0.8rem;
  color: rgba(255,255,255,0.3);
}

/* ====== SCROLL ANIMATIONS ====== */
.fade-up {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.fade-up.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ====== RESPONSIVE ====== */
@media (max-width: 1100px) {
  .hero { padding: 120px 40px 80px; }
  .hero-card { width: 320px; }
  .services-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 900px) {
  .about-grid,
  .contact-grid { grid-template-columns: 1fr; gap: 48px; }
  .about-visual { display: none; }
  .footer-inner { grid-template-columns: 1fr 1fr; gap: 32px; }
  .testimonial-card { flex: 0 0 85%; }
}

@media (max-width: 768px) {
  .navbar { padding: 16px 24px; }
  .nav-links, .nav-cta { display: none; }
  .hamburger { display: flex; }
  .nav-links.open {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 64px; left: 0; right: 0;
    background: var(--cream);
    padding: 24px;
    gap: 24px;
    border-bottom: 1px solid var(--border);
    box-shadow: var(--shadow-soft);
  }
  .hero {
    flex-direction: column;
    padding: 100px 24px 60px;
    text-align: center;
    justify-content: center;
  }
  .hero-stats { justify-content: center; }
  .hero-actions { justify-content: center; }
  .hero-visual { display: none; }
  .services-grid { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
  .contact-form-wrap { padding: 28px 20px; }
  .footer-inner { grid-template-columns: 1fr; gap: 28px; }
}
