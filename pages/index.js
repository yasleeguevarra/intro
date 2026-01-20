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

        <p><b>When you think about a "perfect" website, are you more drawn to how it (UI/UX, animations, layouts) or how it (databases, user authentication, logic)? Explain why.</b></p>

        <p>I'm attracted to how a website appears and feels since a clean design and smooth interactions provide an enhanced first impression and user experience.</p>   
        
        <p><b>Are there specific technologies or frameworks you are eager to learn (e.g., React, Tailwind CSS, Node.js, Next.js)?</b></p>
        
        <p>For me, I’m eager to learn React and Next.js since they are widely used for building fast, modern, and scalable websites.</p>
        
        <p><b>What is one specific feature you’ve seen on a modern website that you’ve always wondered how to build?</b></p>
        
        <p>The feature I wondered how to build is real-time notifications that update instantly without needing to refresh the page.</p>
        
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}