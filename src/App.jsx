import { useState, useEffect, useRef } from 'react'
import './App.css'

const HERO_SLIDES = [
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    alt: 'Students connecting on campus',
    tag: 'Verified Vendor',
    title: 'Campus Essentials & Fits',
    price: 'From ₦5,000',
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    alt: 'Curated student fashion and streetwear',
    tag: 'Trending Now',
    title: 'Student Fashion & Thrift',
    price: 'Under ₦25,000',
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Students using laptops and tech accessories',
    tag: 'Fast Pickup',
    title: 'Tech & Study Gear',
    price: 'Campus Pickup',
  },
]

const NAV_ITEMS = [
  { id: 'categories', label: 'Categories' },
  { id: 'vendors', label: 'Stores' },
  { id: 'how-it-works', label: 'How It Works' },
]

const CATEGORIES = [
  {
    id: 'fashion',
    title: 'Fashion & Apparel',
    subtitle: 'Streetwear, thrift, sneakers & custom fits',
    count: '42 items',
    image:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'tech',
    title: 'Tech & Accessories',
    subtitle: 'Chargers, earbuds, laptops & gadgets',
    count: '28 items',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'beauty',
    title: 'Beauty & Grooming',
    subtitle: 'Skincare, wigs, perfumes & self-care',
    count: '35 items',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'food',
    title: 'Food & Snacks',
    subtitle: 'Small chops, meals, drinks & dorm snacks',
    count: '19 items',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'books',
    title: 'Books & Stationery',
    subtitle: 'Textbooks, lab manuals & study essentials',
    count: '24 items',
    image:
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dorm',
    title: 'Hostel & Living',
    subtitle: 'Desk lamps, organizers & room decor',
    count: '16 items',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
  },
]

const SAMPLE_STORES = [
  {
    id: 1,
    name: 'MAKJ Style',
    category: 'Clothing Brand',
    image: '/makj img.jpeg',
    bio: 'Wear the vision, own the look. Branded streetwear tees, polos, and everyday campus fits available now.',
    tag: 'Verified Student',
  },
  {
    id: 2,
    name: 'Clerv',
    category: 'Clothing Brand',
    image: '/clev img.webp',
    bio: 'Fitted graphic tees and signature campus wear in clean black and white drops. Ready to order.',
    tag: 'Verified Student',
  },
  {
    id: 3,
    name: 'Hue & Hang',
    category: 'Stickers & Portraits',
    image: '/uches img.jpeg',
    bio: 'Customizable wall stickers, posters, portraits, frames, lights, and room decor in any shape or size.',
    tag: 'Verified Student',
  },
  {
    id: 4,
    name: 'Phareelicious Cravings',
    category: 'Snacks & Drinks',
    image: '/phareelicious img.jpeg',
    bio: 'You crave it, we make it. Freshly bottled drinks, plantain chips, chin chin, and crunchy campus snacks.',
    tag: 'Verified Student',
  },
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [activeNav, setActiveNav] = useState('categories')
  const [modalMode, setModalMode] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState(null)

  const heroRef = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [isPaused])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setMousePos({ x, y })
  }

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rotateX: -y * 9,
      rotateY: x * 9,
    })
  }

  const handleCardMouseLeave = () => {
    setIsPaused(false)
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  const activeSlide = HERO_SLIDES[currentSlide]

  return (
    <div className="app">
      {/* ===== FULL-WIDTH LIQUID GLASS NAVBAR ===== */}
      <header className="navbar">
        <span className="glass-spin-rim" aria-hidden="true" />
        <span className="glass-wave" aria-hidden="true" />
        <span className="glass-plane" aria-hidden="true" />

        <a href="#home" className="nav-brand">
          <img
            src="/WhatsApp Image 2026-12-18 at 14.05.07.jpeg"
            alt="Wigwe Market Logo"
            className="nav-logo"
          />
          <span className="nav-title">
            Wigwe<span>Market.</span>
          </span>
        </a>

        <nav className="nav-links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeNav === item.id ? 'active' : ''}
              onClick={() => setActiveNav(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="nav-login-btn"
            onClick={() => setModalMode('signin')}
          >
            Sign In
          </button>
          <button
            className="nav-signup-btn"
            onClick={() => setModalMode('signup')}
          >
            Sign Up
          </button>
          <button
            className="nav-sell-btn"
            onClick={() => setModalMode('info')}
          >
            Info
          </button>
        </div>
      </header>

      {/* ===== FULL-WIDTH INTERACTIVE SPLIT HERO ===== */}
      <main id="home">
        <section
          className="hero"
          ref={heroRef}
          onMouseMove={handleHeroMouseMove}
          style={{
            '--mouse-x': `${mousePos.x}%`,
            '--mouse-y': `${mousePos.y}%`,
          }}
        >
          <div className="hero-glow" aria-hidden="true" />

          <div className="hero-left">
            <h1>
              Buy &amp; Sell at Wigwe
              <span className="headline-accent">
                Without Getting Scammed
              </span>
            </h1>

            <p className="hero-subtitle">
              Real stock, clear ₦ prices, and verified student sellers only.
              No buried WhatsApp DMs, no guessing if it&apos;s still available.
            </p>
          </div>

          <div className="hero-right">
            <div
              className="media-frame"
              onMouseEnter={() => setIsPaused(true)}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
            >
              <div className="slide-bars">
                {HERO_SLIDES.map((_, index) => (
                  <button
                    key={index}
                    className={`slide-bar ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`View slide ${index + 1}`}
                  >
                    <span
                      className={`slide-bar-fill ${
                        index === currentSlide && !isPaused ? 'animating' : ''
                      } ${index < currentSlide ? 'done' : ''}`}
                    />
                  </button>
                ))}
              </div>

              {HERO_SLIDES.map((slide, index) => (
                <div
                  key={index}
                  className={`slide-item ${index === currentSlide ? 'active' : ''}`}
                >
                  {slide.type === 'video' ? (
                    <video
                      src={slide.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="slide-media"
                    />
                  ) : (
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="slide-media"
                    />
                  )}
                </div>
              ))}

              <div className="media-scrim" />

              <div className="floating-card">
                <div>
                  <span className="floating-tag">
                    {isPaused ? 'Paused · Hovering' : activeSlide.tag}
                  </span>
                  <h3>{activeSlide.title}</h3>
                </div>
                <span className="floating-price">{activeSlide.price}</span>
              </div>

              <div className="frame-arrows">
                <button onClick={prevSlide} aria-label="Previous slide">
                  ‹
                </button>
                <button onClick={nextSlide} aria-label="Next slide">
                  ›
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PROMO VIDEO ===== */}
        <section className="wm-promo-section">
          <video
            src="/20261218-1617-07.8034263.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: '100%',
              maxWidth: '1000px',
              display: 'block',
              margin: '0 auto',
              borderRadius: '14px',
              aspectRatio: '16 / 9',
              objectFit: 'cover',
            }}
          />
        </section>

        {/* ===== MODULE 2: BROWSE BY CATEGORY ===== */}
        <section id="categories" className="categories-section">
          <div className="section-header">
            <div>
              <h2>
                Shop by <span className="headline-accent-inline">Category</span>
              </h2>
              <p className="section-subtitle">
                Pick a lane to explore verified student listings on campus.
              </p>
            </div>

            {selectedCategory && (
              <button
                className="reset-filter-btn"
                onClick={() => setSelectedCategory(null)}
              >
                Clear Filter ×
              </button>
            )}
          </div>

          <div className="categories-grid">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  className={`category-card ${isSelected ? 'selected' : ''}`}
                  onClick={() =>
                    setSelectedCategory(isSelected ? null : category.id)
                  }
                >
                  <img
                    src={category.image}
                    alt={category.title}
                    className="category-bg"
                  />
                  <div className="category-overlay" />

                  <div className="category-content">
                    <span className="category-count">{category.count}</span>
                    <h3>{category.title}</h3>
                    <p>{category.subtitle}</p>
                    <span className="category-cta">
                      {isSelected ? 'Selected ✓' : 'Explore →'}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        {/* ===== MODULE 3: SAMPLE STUDENT STORES ===== */}
        <section className="wm-stores-section" id="vendors">
          <div className="wm-container">
            <div className="wm-section-header">
              <span className="wm-eyebrow">Campus Vendors</span>
              <h2>Student Stores</h2>
              <p>
                Shop directly from verified Wigwe student brands—from clothing drops
                and custom room art to freshly made campus snacks.
              </p>
            </div>

            <div className="wm-stores-grid">
              {SAMPLE_STORES.map((store) => (
                <article className="wm-store-card" key={store.id}>
                  <div className="wm-store-img-wrap">
                    <img
                      src={store.image}
                      alt={store.name}
                      className="wm-store-img"
                    />
                    <span className="wm-store-badge">{store.tag}</span>
                  </div>

                  <div className="wm-store-body">
                    <span className="wm-store-category">{store.category}</span>
                    <h3>{store.name}</h3>
                    <p className="wm-store-bio">{store.bio}</p>

                    <div className="wm-store-footer">
                      <button
                        type="button"
                        className="wm-store-link"
                        onClick={() => setModalMode('signin')}
                      >
                        Visit Store →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="wm-vendor-note">
              <strong>Buying from student vendors:</strong> Every store on Wigwe Marketplace
              is run by a verified student. Always confirm item availability and inspect
              your order at a safe public campus spot before completing payment.
            </div>
          </div>
        </section>

        {/* ===== MODULE 4: HOW IT WORKS ===== */}
        <section className="wm-how-section" id="how-it-works">
          <div className="wm-container">
            <div className="wm-section-header">
              <span className="wm-eyebrow">Simple &amp; Safe</span>
              <h2>How Wigwe Marketplace Works</h2>
              <p>
                No more chasing unverified WhatsApp DMs. Everything happens in three clear steps.
              </p>
            </div>

            <div className="wm-how-grid">
              <div className="wm-how-card">
                <span className="wm-step-num">01</span>
                <h3>Verify Your Student Account</h3>
                <p>
                  Sign up using your Wigwe University details. Only verified students can
                  list products or message sellers, keeping outsiders and scammers out.
                </p>
              </div>

              <div className="wm-how-card">
                <span className="wm-step-num">02</span>
                <h3>List or Browse Real Stock</h3>
                <p>
                  Sellers post clear photos, fixed ₦ prices, and exact item conditions.
                  Buyers filter by category or store without guessing if something is sold out.
                </p>
              </div>

              <div className="wm-how-card">
                <span className="wm-step-num">03</span>
                <h3>Meet on Campus &amp; Trade Safely</h3>
                <p>
                  Lock in your order, meet at a public spot on campus to inspect the item,
                  and complete your transfer with peace of mind.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="wm-footer">
        <div className="wm-container wm-footer-grid">
          <div className="wm-footer-brand">
            <h3>
              Wigwe<span>Market</span>
            </h3>
            <p>
              Built for Wigwe University students to buy and sell safely without getting scammed.
            </p>
          </div>

          <div className="wm-footer-col">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#categories">Categories</a>
            <a href="#vendors">Student Stores</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <div className="wm-footer-col">
            <h4>Trust &amp; Safety</h4>
            <a href="#vendors">Buyer Tips</a>
            <a href="#how-it-works">Verification</a>
            <a href="mailto:support@wigwemarket.edu">Report an Issue</a>
          </div>
        </div>

        <div className="wm-container wm-footer-bottom">
          <span>© {new Date().getFullYear()} Wigwe Marketplace. Campus student initiative.</span>
        </div>
      </footer>

      {/* ===== INTERACTIVE MODAL ===== */}
      {modalMode && (
        <div className="modal-backdrop" onClick={() => setModalMode(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setModalMode(null)}
              aria-label="Close modal"
            >
              ×
            </button>

            <h2>
              {modalMode === 'sell'
                ? 'Become a Verified Vendor'
                : modalMode === 'signup'
                  ? 'Create Your Account'
                  : 'Sign in to WigweMarket'}
            </h2>
            <p>
              {modalMode === 'sell'
                ? 'Apply with your Wigwe University email and matric number to open your campus store.'
                : modalMode === 'signup'
                  ? 'Register with your student details to browse, add to cart, and track orders.'
                  : 'Use your student account to track orders, save carts, and manage your store.'}
            </p>

            <form
              className="modal-form"
              onSubmit={(e) => {
                e.preventDefault()
                setModalMode(null)
              }}
            >
              {modalMode === 'signup' && (
                <input type="text" placeholder="Full name" required />
              )}

              <input
                type="email"
                placeholder="student@wigweuniversity.edu.ng"
                required
              />

              {(modalMode === 'sell' || modalMode === 'signup') && (
                <input
                  type="text"
                  placeholder="Matric number (e.g. WU/2024/...)"
                  required
                />
              )}

              <input type="password" placeholder="Password" required />

              <button type="submit" className="btn-primary modal-submit">
                {modalMode === 'sell'
                  ? 'Submit Application'
                  : modalMode === 'signup'
                    ? 'Create Account'
                    : 'Sign In'}
              </button>
            </form>

            {modalMode === 'signin' && (
              <p className="modal-switch">
                New here?{' '}
                <button
                  type="button"
                  onClick={() => setModalMode('signup')}
                >
                  Create an account
                </button>
              </p>
            )}

            {modalMode === 'signup' && (
              <p className="modal-switch">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setModalMode('signin')}
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App