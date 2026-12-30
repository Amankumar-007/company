import styles from './style.module.scss';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import RiseWords from '@/components/ui/RiseWords';
import Rounded from '../../common/RoundedButton';

export default function index() {

    const phrase = "Transforming digital visions into reality. We create innovative web and mobile solutions that elevate your brand. Excellence in every pixel, every line of code.";
    const description = useRef(null);
    const isInView = useInView(description, { once: true, amount: 0.3 })
    return (
        <section ref={description} data-seen={isInView || undefined} className={styles.description}>
            <div className={styles.body}>
                <h2 className={styles.headline}>WHAT WE DO</h2>
                <p>
                    <RiseWords text={phrase} className={styles.mask} />
                </p>
                <p>Our comprehensive services include website development, app creation, SEO marketing, and social media management - all designed to give your business the digital edge it deserves.</p>
                <div data-scroll data-scroll-speed={0.1}>
                    <Link href="/services">
                        <Rounded className={styles.button} >
                            <p>Our Services</p>
                        </Rounded>
                    </Link>
                </div>
            </div>
        </section>
    )
}