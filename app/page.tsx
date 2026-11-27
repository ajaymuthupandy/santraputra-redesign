import Image from "next/image";
import { ArrowRight, ArrowUpRight, Footprints, MapPin } from "lucide-react";
import Header, { bookingUrl } from "@/components/Header";
import HeroScene from "@/components/HeroScene";
import ElementsSwitcher from "@/components/ElementsSwitcher";
import StayGallery from "@/components/StayGallery";
import SiteMotion from "@/components/SiteMotion";
import FooterHeight from "@/components/FooterHeight";

export default function Home() {
  return (
    <>
      <SiteMotion />
      <Header />
      <main>
        <section id="home" className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">
              <span className="hero-title-mask"><span className="hero-title-line">Santra Putra</span></span>
              <span className="hero-title-mask"><span className="hero-title-line hero-title-second">Guesthouse</span></span>
            </h1>
            <p className="hero-intro">A family-run Balinese guesthouse on an elevated hill in Penestanan Kaja, Ubud.</p>
            <p className="hero-place"><MapPin aria-hidden="true" /> West of the Campuhan River</p>
            <p className="hero-since">The traveler&apos;s home <em>since 1989</em></p>
            <a className="button button-dark hero-action" href={bookingUrl} target="_blank" rel="noreferrer">
              Book now <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero-scene">
            <div className="scene-canvas"><HeroScene /></div>
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="about-layout">
            <div className="about-copy">
              <h2 id="about-title">A family home,<br /><em>rooted in Ubud.</em></h2>
              <p>Welcome to Santra Putra Guesthouse, on an elevated hill in Penestanan Kaja, west of the Campuhan River and the town of Ubud.</p>
              <p>Managed and operated by Wayan Karja&apos;s family since 1989, our 18 rooms each have a distinct personality, with views of lush gardens or rice fields.</p>
              <p>The family lives on the premises, offering a glimpse of traditional Balinese ways and a more personal view of Ubud and Bali.</p>
              <div className="about-signature">
                <Image src="/images/home-01.png" width={448} height={448} alt="" />
                <span><strong>Wayan Karja&apos;s family</strong><small>Your hosts at Santra Putra</small></span>
              </div>
            </div>
            <div className="about-photo about-family relative overflow-hidden" data-reveal>
              <Image src="/images/about-03.webp" alt="Wayan Karja's family at Santra Putra Guesthouse" fill unoptimized quality={90} sizes="(max-width: 1023px) 100vw, 24vw" data-parallax />
            </div>
            <div className="about-photo about-gate relative overflow-hidden" data-reveal>
              <Image src="/images/home-03.webp" alt="The carved stone entrance to Santra Putra" fill unoptimized quality={90} sizes="(max-width: 1023px) 100vw, 32vw" data-parallax />
            </div>
          </div>
        </section>

        <section id="elements" className="elements-section" aria-labelledby="elements-title">
          <ElementsSwitcher />
        </section>

        <section id="stay" className="stay-section" aria-labelledby="stay-title">
          <StayGallery />
        </section>

        <section id="experience" className="experience-section" aria-labelledby="experience-title">
          <div className="experience-photo relative overflow-hidden" data-reveal>
            <Image src="/images/home-10.webp" alt="Preparing traditional Balinese offerings at Santra Putra" fill unoptimized quality={90} sizes="(max-width: 1023px) 100vw, 58vw" data-parallax />
          </div>
          <div className="experience-copy">
            <h2 id="experience-title">Traditional<br />Balinese ways,<br /><em>modern-day world.</em></h2>
            <p>Cultural immersion with our family and local community gives you a more personal view of Ubud and Bali.</p>
            <div className="experience-detail">
              <p>Our studio is a creative hub for cross-disciplinary artists. The grounds host workshops and residential courses ranging from yoga to painting throughout the year.</p>
              <a href="#stay" className="text-link">Explore the studio <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="location" className="location-section" aria-labelledby="location-title">
          <div className="location-map" data-reveal>
            <iframe
              title="Map showing Santra Putra Guesthouse in Penestanan Kaja, Ubud"
              src="https://www.google.com/maps?q=Santra+Putra+Guesthouse,+Jl.+Pacekan+18,+Penestanan+Kaja,+Ubud,+Bali&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="location-copy">
            <h2 id="location-title">Find your way<br /><em>to Penestanan.</em></h2>
            <p className="location-address">Jl. Pacekan 18, Penestanan Kaja,<br />Sayan, Ubud — Bali</p>
            <div className="arrival-note">
              <h3><Footprints aria-hidden="true" /> How to find us</h3>
              <p>Our place does not have car access. If you come by car, navigate to Gg. Pacekan No.6, then walk until you arrive at house number 18.</p>
            </div>
            <div className="location-actions">
              <a className="button button-dark" href="https://maps.app.goo.gl/9KwbLknZFNnGZ94B6" target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight aria-hidden="true" /></a>
              <a className="text-link" href="https://maps.app.goo.gl/JXyhFRjW3yuhZHJh9" target="_blank" rel="noreferrer">Start at Gg. Pacekan No.6 <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="booking" className="booking-section" aria-labelledby="booking-title">
          <div className="booking-photo relative overflow-hidden" data-reveal>
            <Image src="/images/rooms-11.webp" alt="A bright guest room at Santra Putra" fill unoptimized quality={90} sizes="(max-width: 1023px) 100vw, 44vw" />
          </div>
          <div className="booking-copy">
            <h2 id="booking-title">Reserve<br /><em>your home.</em></h2>
            <p>We&apos;d love to hear from you.</p>
            <a className="button button-light" href="https://secure.guestpro.net/santraputra/room-type" target="_blank" rel="noreferrer">Book now <ArrowUpRight aria-hidden="true" /></a>
            <div className="booking-contact">
              <a href="tel:+6281337854799">+62 813 3785 4799</a>
              <a href="mailto:santraputra@gmail.com">santraputra@gmail.com</a>
            </div>
          </div>
        </section>
      </main>

      <FooterHeight>
        <div className="footer-main">
          <a href="#home" className="footer-brand">
            <Image src="/images/home-01.png" width={448} height={448} alt="" />
            <span>Santra Putra <em>Guesthouse</em><small>The traveler&apos;s home since 1989</small></span>
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#stay">Stay & Explore</a>
            <a href="#location">Location</a>
            <a href={bookingUrl} target="_blank" rel="noreferrer">Book now</a>
          </nav>
          <address className="footer-contact">
            <a href="tel:+6281337854799">+62 813 3785 4799</a>
            <a href="mailto:santraputra@gmail.com">santraputra@gmail.com</a>
            <a href="https://maps.app.goo.gl/9KwbLknZFNnGZ94B6" target="_blank" rel="noreferrer">Penestanan Kaja, Ubud — Bali</a>
          </address>
        </div>
        <div className="footer-bottom"><span>© Santra Putra Guesthouse</span><span>Balinese hospitality, family-run since 1989.</span></div>
      </FooterHeight>
    </>
  );
}
