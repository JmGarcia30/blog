import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>My name is <strong>Jose Miguel Garcia</strong>, but you can call me JM. I'm 20 years old and a student at the University of the Assumption, where I'm working towards my dream of becoming a full-stack developer.</p>
        <p>In my free time, I enjoy playing online games, and I love listening to music. My favorite genre is OPM, and some of my favorite bands are Eraserheads and Parokya ni Edgar. "Ang Huling El Bimbo" by Eraserheads is my absolute favorite song. I also love playing volleyball with my siblings, and my favorite food is fried chicken.</p>
        <p>Five years from now, I see myself working in the field of technology. Achieving my dream of becoming a Full Stack developer. My goals is to spoil my parents and siblings so they can buy whatever they want.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}