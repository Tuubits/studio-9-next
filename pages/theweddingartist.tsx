import Image from 'next/image';
import Link from 'next/link';
import { Merienda } from 'next/font/google';
import SeoHead from '../components/SeoHead';
import { SITE_URL } from '../lib/catalog';
import styles from '../styles/WeddingArtist.module.css';
import logo from '../public/wedding-artist/logo.webp';
import couple from '../public/wedding-artist/couple.webp';
import weddingParty from '../public/wedding-artist/wedding-party.webp';
import cake from '../public/wedding-artist/cake.webp';
import bouquet from '../public/wedding-artist/bouquet.webp';
import rose from '../public/wedding-artist/rose.webp';

// Close to the brush lettering on the printed flyer.
const lettering = Merienda({ subsets: ['latin'], weight: ['700', '900'] });

const EMAIL = 'studio9inc@mac.com';
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('The Wedding Artist')}`;

const reasons = [
  'Booking a live wedding artist gives you and your guests a unique interactive entertainment experience.',
  'Original fine art provides a custom heirloom keepsake.',
  'Watching a blank paper transform throughout the night fascinates guests of all ages, giving non-dancers, grandparents, and kids something exciting to watch during your unique event!',
  'A live illustrator can sketch individual or couple portraits in real time so attendees leave with custom art.',
  'You can use high-resolution scans of your finished wedding art for your thank-you notes, giving guests a memorable look at the final art.',
];

// Reached from the printed flyer and cards (and search); no page on the site links here on purpose.
export default function TheWeddingArtist() {
  return (
    <div data-theme="light" className={`${styles.page} ${lettering.className}`}>
      <SeoHead
        title="The Wedding Artist | Christopher Aaron Kreader"
        description="Live wedding art by Christopher Aaron Kreader: original paintings of the couple and wedding party, live sketches for guests, giclée prints and digital scans."
        path="/theweddingartist"
        image={`${SITE_URL}/wedding-artist/social.jpg`}
      />

      <nav className={styles.nav} aria-label="The Wedding Artist">
        <a href="#about">About the Wedding Artist</a>
        <a href={MAILTO}>Contact Me</a>
      </nav>

      <main>
        <header className={styles.hero}>
          <h1>
            <Image src={logo} alt="The Wedding Artist" preload sizes="(min-width: 768px) 620px, 92vw" />
          </h1>
          <p className={styles.offer}>
            The <strong>first three</strong> wedding couples to book <strong>the wedding artist</strong> this year get{' '}
            <strong className={styles.nowrap}>25% off</strong>
          </p>
        </header>

        <section className={styles.options} aria-labelledby="options-heading">
          <div>
            <h2 id="options-heading">Options include:</h2>
            <ul>
              <li>original art of the wedding couple (variable sizes)*</li>
              <li>original artwork of the wedding party*</li>
              <li>live sketch art for guests</li>
              <li>high-quality giclée prints of the artwork</li>
              <li>high-quality digital scans for sharing</li>
            </ul>
            <p className={styles.note}>*Allow 2-6 weeks for final art and prints (based on season &amp; options).</p>
            <p>The wedding artist is local; however, travel options are available.</p>
          </div>
          <Image
            src={couple}
            alt="Watercolor and ink painting of a bride and groom gazing at each other"
            className={styles.art}
            preload
            sizes="(min-width: 768px) 560px, 92vw"
          />
        </section>

        <section aria-labelledby="reasons-heading">
          <div className={styles.reasons}>
            <h2 id="reasons-heading">Reasons to Book Now:</h2>
            {/* Before the list so the text can wrap around it on wide screens. */}
            <div className={styles.spots}>
              <Image src={bouquet} alt="" sizes="220px" />
              <Image src={cake} alt="" sizes="270px" />
              <Image src={rose} alt="" sizes="150px" />
            </div>
            <ul>
              {reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>
          <Image
            src={weddingParty}
            alt="Watercolor and ink painting of a bride and groom with five bridesmaids in a garden"
            className={styles.art}
            sizes="(min-width: 1100px) 1000px, 92vw"
          />
        </section>

        <section id="about" className={styles.about} aria-labelledby="about-heading">
          <h2 id="about-heading">About the Wedding Artist</h2>
          {/* TODO: replace with the real bio before publishing. */}
          <p>[Bio goes here]</p>
        </section>

        <section className={styles.contact} aria-label="Contact">
          <p>Contact Christopher Aaron Kreader to plan your wedding artist:</p>
          <a className={styles.button} href={MAILTO}>
            Contact Me
          </a>
          <p className={styles.details}>
            <a href="tel:+18478583043">847.858.3043</a>
            <a href={MAILTO}>{EMAIL}</a>
          </p>
        </section>
      </main>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} <Link href="/">Studio 9 Inc</Link>
      </footer>
    </div>
  );
}
