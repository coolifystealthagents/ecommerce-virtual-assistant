import type { Metadata } from 'next';
import Link from 'next/link';
import { OnceHubEmbed } from '@/components/OnceHubEmbed';
import styles from '@/app/conversion.module.css';

export const metadata: Metadata = {
  title: 'Schedule Your Consultation',
  description: 'Choose a time for an ecommerce operations consultation with Ecommerce Virtual Assistant.',
  alternates: { canonical: '/thank-you' },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className={styles.conversionPage}>
      <header className={styles.schedulerHero}>
        <div className={styles.schedulerHeroInner}>
          <div>
            <p className="eyebrow">Official OnceHub scheduler</p>
            <h1 id="scheduler-heading">Choose a consultation time.</h1>
          </div>
          <div>
            <p className={styles.lead}>Select an available time below. Your booking is complete only when OnceHub confirms it.</p>
            <Link className={styles.textLink} href="/contact-us">Return to the consultation form</Link>
          </div>
        </div>
      </header>
      <section className={styles.schedulerSection} aria-labelledby="scheduler-heading">
        <OnceHubEmbed />
      </section>
    </div>
  );
}
