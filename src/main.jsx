
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

import {
  Menu,
  X,
  MessageCircle,
  Instagram,
  ArrowUpRight,
  ChevronRight,
  Sparkles,
  Heart,
  Flower2,
  MapPin,
  Award,
  BadgeCheck,
  Phone,
  ArrowRight
} from "lucide-react";

import "./styles.css";

// UPDATE THESE DETAILS
const WHATSAPP_NUMBER = "918010698451";
const INSTAGRAM_URL = "https://www.instagram.com/shraddha_mekup_artist_11/";

// Original photos stored in public/images
const localImage = (filename) => encodeURI(`/images/${filename}`);
const brandLogo = localImage("Shraddha Beauty Studio Logo.png");

const heroImage = localImage("WhatsApp Image 2026-12-16 at 3.03.21 PM (2).jpeg");

const services = [
  {
    title: "Bridal Makeup",
    description: "Your once-in-a-lifetime look",
    image: localImage("WhatsApp Image 2026-12-16 at 3.03.22 PM.jpeg"),
    icon: <Sparkles />
  },
  {
    title: "Engagement Makeup",
    description: "A beautiful look for your big day",
    image: localImage("WhatsApp Image 2026-12-16 at 3.03.23 PM (1).jpeg"),
    icon: <Heart />
  },
  {
    title: "Party Makeup",
    description: "A polished look for every celebration",
    image: localImage("WhatsApp Image 2026-12-16 at 3.03.20 PM.jpeg"),
    icon: <Sparkles />
  },
  {
    title: "Hair Styling",
    description: "A polished finish for your occasion",
    image: localImage("WhatsApp Image 2026-12-16 at 3.03.21 PM (3).jpeg"),
    icon: <Heart />
  }
];

const galleryImages = [
  {
    src: localImage("WhatsApp Image 2026-12-16 at 3.03.21 PM (1).jpeg"),
    alt: "Shraddha receiving an award certificate at a makeup event",
    label: "Award Recognition"
  },
  {
    src: localImage("WhatsApp Image 2026-12-16 at 3.03.23 PM.jpeg"),
    alt: "Shraddha celebrating her makeup artistry award with her mentor",
    label: "Award Ceremony"
  },
  {
    src: localImage("WhatsApp Image 2026-12-16 at 3.03.21 PM (2).jpeg"),
    alt: "Bridal makeup look in a red wedding outfit"
  },
  {
    src: localImage("WhatsApp Image 2026-12-16 at 3.03.23 PM (1).jpeg"),
    alt: "Traditional bridal makeup in a green saree"
  },
  {
    src: localImage("WhatsApp Image 2026-12-16 at 3.03.22 PM.jpeg"),
    alt: "A client wearing a festive red saree makeup look"
  },
  {
    src: localImage("WhatsApp Image 2026-12-16 at 3.03.21 PM (3).jpeg"),
    alt: "Shraddha styling a client's bridal hairstyle"
  },
  {
    src: localImage("WhatsApp Image 2026-12-16 at 3.03.22 PM (2).jpeg"),
    alt: "Shraddha creating a decorative bridal bun hairstyle"
  }
];

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "Home",
    "Services",
    "Gallery",
    "Contact"
  ];

  return (
    <div className="website">

      {/* NAVBAR */}

      <header className="navbar">

        <a href="#home" className="logo" aria-label="Shraddha Beauty Studio home">
          <img className="logo-image" src={brandLogo} alt="Shraddha Beauty Studio logo" fetchPriority="high" />
          <span className="logo-text">
            <strong>SHRADDHA</strong>
            <small>BEAUTY STUDIO</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav id="main-navigation" className={menuOpen ? "nav-links active" : "nav-links"}>

          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

          <span className="nav-location"><MapPin size={14} /> Newasa, Ahilyanagar</span>

          <a
            className="nav-book"
            href={whatsappLink("Hi Shraddha, I want to book an appointment.")}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} />
            Book on WhatsApp
          </a>

        </nav>
      </header>


      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-image">
          <img src={heroImage} alt="Bridal makeup by Shraddha Beauty Studio" fetchPriority="high" />
        </div>

        <div className="hero-content">

          <p className="hero-label">
            MAKEUP ARTIST · NEWASA, AHILYANAGAR
          </p>

          <h1>Your day,<br /><span>your glow.</span></h1>

          <p className="hero-marathi">
            तुमच्या खास दिवसासाठी सुंदर, तुमच्यासारखाच खास लुक.
          </p>

          <p className="hero-description">
            Bridal, engagement, party makeup and hair styling—thoughtfully created for your features, outfit and celebration.
          </p>

          <div className="hero-actions">
            <a
              className="primary-button"
              href={whatsappLink("Hi Shraddha, I would like to enquire about makeup. My event date is: ____. My location is: ____.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Check your date
              <ArrowUpRight size={17} />
            </a>

            <a className="hero-secondary" href="#gallery">
              See real looks <ArrowRight size={16} />
            </a>
          </div>

          <div className="hero-proof"><Award size={16} /><span>Award recognised</span><i /> <BadgeCheck size={16} /><span>Professionally trained</span></div>

          <a className="hero-location" href="https://maps.google.com/?q=Newasa%2C+Ahilyanagar" target="_blank" rel="noreferrer">
            <MapPin size={15} /> Serving Newasa & nearby areas
          </a>

        </div>

      </section>

      <section className="trust-strip" aria-label="Business highlights">
        <div><Award /><span><b>Award recognised</b><small>Work worth celebrating</small></span></div>
        <div><BadgeCheck /><span><b>Makeup · Hair · Skin</b><small>Professional training</small></span></div>
        <div><MapPin /><span><b>Newasa, Ahilyanagar</b><small>Local appointments</small></span></div>
      </section>


      {/* ABOUT SECTION */}

      <section className="about section" id="about">
        <div className="about-photo-wrap">
          <img
            className="about-photo"
            src={localImage("WhatsApp Image 2026-12-16 at 3.03.20 PM (1).jpeg")}
            alt="Shraddha preparing a bride's makeup"
            loading="lazy"
          />
          <div className="about-photo-note"><Award size={18} /><span><b>Recognised for my work</b><small>Every look, made with care</small></span></div>
        </div>
        <div className="about-copy">
          <p className="section-subtitle">MEET YOUR MAKEUP ARTIST</p>
          <h2>Beauty that still feels <span>like you.</span></h2>
          <p className="about-description">
            I’m Shraddha, a makeup artist based in Newasa. I love creating thoughtful bridal, occasion and hair looks that complement you—not cover you up.
          </p>
          <p className="about-local">तुमचा लुक, तुमची पसंती—प्रत्येक गोष्ट आधी बोलून आणि ठरवून.</p>
          <a className="text-link" href={whatsappLink("Hi Shraddha, I would like to discuss a look for my event.")} target="_blank" rel="noreferrer">
            Let’s plan your look <ArrowRight size={16} />
          </a>
        </div>
      </section>


      {/* SERVICES SECTION */}

      <section className="services section" id="services">

        <div className="section-heading">

          <p className="section-subtitle">WHAT I OFFER</p>

          <h2>Looks for every occasion</h2>

          <div className="heading-decoration">
            <span></span>
            <Flower2 size={20} />
            <span></span>
          </div>

          <p>
            Tell me what you’re celebrating and we’ll plan a look that feels right for you.
          </p>

        </div>


        <div className="services-grid">

          {services.map((service) => (

            <a
              className="service-card"
              href={whatsappLink(
                `Hi Shraddha, I am interested in ${service.title}. Please share details.`
              )}
              target="_blank"
              rel="noreferrer"
              key={service.title}
            >

              <div className="service-image">
                <img src={service.image} alt={service.title} loading="lazy" decoding="async" />
              </div>

              <div className="service-details">

                <div className="service-icon">
                  {service.icon}
                </div>

                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <span className="service-enquire">Enquire <ChevronRight size={16} /></span>

              </div>

            </a>

          ))}

        </div>

      </section>


      {/* QUOTE SECTION */}

      <section className="quote-section">
        <div>
          <p className="section-subtitle">YOUR DATE, YOUR LOOK</p>
          <h2>Planning a special day?</h2>
          <p>Share your event date and location—get a quick reply on availability.</p>
        </div>
        <a className="quote-cta" href={whatsappLink("Hi Shraddha, please check availability for my event. Date: ____. Location: ____.")} target="_blank" rel="noreferrer">
          Check availability <ArrowUpRight size={17} />
        </a>
      </section>


      {/* GALLERY SECTION */}

      <section className="gallery section" id="gallery">

        <div className="section-heading">

          <p className="section-subtitle">OUR PORTFOLIO</p>

          <h2>Our Gallery</h2>

          <div className="heading-decoration">
            <span></span>
            <Flower2 size={20} />
            <span></span>
          </div>

          <p>
            A collection of beautiful moments and transformations.
          </p>

        </div>


        <div className="gallery-grid">

          {galleryImages.map(({ src, alt, label }) => (

            <a
              href={label ? src : INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="gallery-image"
              key={src}
            >

              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
              />

              {label && <span className="gallery-label">{label}</span>}

              <div className="gallery-overlay">
                {label ? <span>View award</span> : <Instagram size={22} />}
              </div>

            </a>

          ))}

        </div>


        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="outline-button"
        >
          View Instagram Portfolio
          <ArrowUpRight size={16} />
        </a>

      </section>


      {/* SIMPLE BOOKING FLOW */}

      <section className="booking-flow section">
        <div className="section-heading">
          <p className="section-subtitle">SIMPLE & PERSONAL</p>
          <h2>Booking is easy</h2>
          <p>Just send a WhatsApp message to get started.</p>
        </div>
        <div className="booking-steps">
          <article><span>01</span><div><h3>Tell me about your event</h3><p>Share the date, location and the look you have in mind.</p></div></article>
          <article><span>02</span><div><h3>Discuss your look</h3><p>We’ll talk through your occasion, outfit and makeup preferences.</p></div></article>
          <article><span>03</span><div><h3>Confirm your appointment</h3><p>Check availability and booking details directly with Shraddha.</p></div></article>
        </div>
      </section>


      {/* CONTACT SECTION */}

      <section className="contact-section" id="contact">

        <p className="section-subtitle">LET'S PLAN YOUR LOOK</p>

        <h2>
          Your date is special.
          <span>Let’s make you glow.</span>
        </h2>

        <p>
          Bridal · Engagement · Party · Hair styling<br />Newasa, Ahilyanagar & nearby areas
        </p>

        <div className="contact-actions">
          <a
            className="primary-button"
            href={whatsappLink("Hi Shraddha, I would like to enquire about makeup booking. My event date is: ____. My location is: ____.")}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            Enquire on WhatsApp
            <ArrowUpRight size={17} />
          </a>
          <a className="contact-call" href="tel:+918010698451"><Phone size={17} /> Call Shraddha</a>
        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="logo footer-logo">
          <img className="logo-image" src={brandLogo} alt="Shraddha Beauty Studio logo" />
          <span className="logo-text">
            <strong>SHRADDHA</strong>
            <small>BEAUTY STUDIO</small>
          </span>
        </a>

        <p>Makeup · Hair · Skin | Newasa, Ahilyanagar</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={13} /> Instagram</a>
          <a href="tel:+918010698451">+91 80106 98451</a>
        </div>

        <small>
          © {new Date().getFullYear()} Shraddha Beauty Studio.
          All rights reserved.
        </small>

      </footer>


      {/* FLOATING WHATSAPP BUTTON */}

      <a
        className="floating-whatsapp"
        href={whatsappLink("Hi Shraddha! I want to know about your makeup services.")}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={25} />
      </a>

      <div className="mobile-booking-bar">
        <a className="mobile-call" href="tel:+918010698451"><Phone size={18} /> Call</a>
        <a className="mobile-whatsapp" href={whatsappLink("Hi Shraddha, please check availability for my event. Date: ____. Location: ____.")} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> Book on WhatsApp
        </a>
      </div>

    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
