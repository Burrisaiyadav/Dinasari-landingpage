import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';
import founderImg from '../assets/team/founder.jpg';
import cofounderImg from '../assets/team/cofounder.jpg';
import aboutHeroMain from '../assets/about/hero-main.jpg';
import aboutHeroInset from '../assets/about/hero-inset.jpg';
import SEO from '../components/SEO';

const AboutPage = () => {
  const heroCardRef = useRef(null);

  const team = [
    {
      name: 'Revanth Lokesh',
      role: 'Founder & CEO',
      bio: 'A passionate entrepreneur dedicated to revolutionizing Indian agriculture through technology. Revanth leads Dinasari with a vision to empower every rural worker with modern tools and resources.',
      image: founderImg,
    },
    {
      name: 'Vishnu Sai',
      role: 'Co-Founder & CTO',
      bio: 'A tech enthusiast focused on building scalable solutions for rural India. Vishnu leads the technical development at Dinasari, ensuring the platform remains accessible and efficient for everyone.',
      image: cofounderImg,
    },
  ];

  const values = [
    {
      num: '01',
      icon: <ShieldCheck size={24} />,
      title: 'Trust',
      desc: 'Building long-term relationships through transparency and reliability.',
    },
    {
      num: '02',
      icon: <Target size={24} />,
      title: 'Impact',
      desc: 'Measuring success by the positive change we bring to rural lives.',
    },
    {
      num: '03',
      icon: <Heart size={24} />,
      title: 'Empathy',
      desc: 'Understanding the unique challenges of the agricultural workforce.',
    },
  ];

  const handleHeroTilt = (e) => {
    const el = heroCardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };

  const resetHeroTilt = () => {
    if (heroCardRef.current) {
      heroCardRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    }
  };

  return (
    <div className="about-page">
      <SEO
        title="About Us | Dinasari Agritech"
        description="Learn about Dinasari Agritech's mission, vision, values, and the leadership team driving rural empowerment and digitizing agricultural services."
      />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-mist" />
        <div className="container about-hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
            className="hero-content"
          >
            <span className="badge">Our Journey</span>
            <h1>
              Revolutionizing Rural <span className="text-gradient">Commerce</span>
            </h1>
            <p className="about-hero-sub">
              Dinasari Agritech is more than a platform; it&apos;s a movement to empower the backbone of India—our farmers and rural workers.
            </p>
            <div className="about-hero-metrics">
              <div className="ah-metric">
                <strong>50,000+</strong>
                <span>Farmers</span>
              </div>
              <div className="ah-metric">
                <strong>1,200+</strong>
                <span>Villages</span>
              </div>
              <div className="ah-metric">
                <strong>100%</strong>
                <span>Rural Focus</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
            className="about-hero-visual"
          >
            <div
              className="ah-photo-main"
              ref={heroCardRef}
              onPointerMove={handleHeroTilt}
              onPointerLeave={resetHeroTilt}
            >
              <img src={aboutHeroMain} alt="Lush emerald terraced crop fields at sunrise" />
              <div className="ah-photo-ov" />
              <div className="ah-hud-card">
                <span className="ah-hud-chip">DINASARI AGRITECH</span>
                <p>Connecting traditional wisdom with modern innovation.</p>
              </div>
            </div>
            <div className="ah-photo-float">
              <img src={aboutHeroInset} alt="Farmer hands holding fresh green seedlings" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision — Asymmetric Bento */}
      <section className="mission-vision section-padding">
        <div className="container">
          <div className="mv-grid">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mv-card mv-mission"
            >
              <div className="mv-top">
                <div className="icon-box mission-dark">
                  <Target size={28} />
                </div>
                <span className="mv-num">01 / MISSION</span>
              </div>
              <h2>Our Mission</h2>
              <p>
                To create a sustainable ecosystem where technology simplifies agricultural operations and enhances the financial well-being of rural communities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mv-card mv-vision"
            >
              <div className="mv-top">
                <div className="icon-box vision-light">
                  <Eye size={28} />
                </div>
                <span className="mv-num light">02 / VISION</span>
              </div>
              <h2>Our Vision</h2>
              <p>
                To be the world&apos;s most trusted platform for rural empowerment, connecting traditional wisdom with modern innovation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founders Section — Editorial Horizontal Cards */}
      <section className="founders-section section-padding">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="badge">Leadership</span>
              <h2>
                Meet the <span className="text-gradient">Visionaries</span>
              </h2>
            </div>
            <p className="section-sub">
              The driving force behind Dinasari&apos;s innovation and impact.
            </p>
          </div>

          <div className="founders-grid">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="founder-card"
              >
                <div className="founder-image">
                  <img src={member.image} alt={member.name} />
                  <div className="image-overlay" />
                </div>
                <div className="founder-info">
                  <span className="role-pill">{member.role}</span>
                  <h3>{member.name}</h3>
                  <p>{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values — Dark Emerald Bento Panel */}
      <section className="values-section">
        <div className="container">
          <div className="values-panel">
            <div className="values-grid">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="value-item"
                >
                  <div className="value-top">
                    <div className="value-icon">{v.icon}</div>
                    <span className="value-num">{v.num}</span>
                  </div>
                  <h3>
                    {v.title} <ArrowUpRight size={18} className="val-arrow" />
                  </h3>
                  <p>{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .about-page {
          background: var(--background, #F9FBF9);
          font-family: 'Outfit', sans-serif;
          color: var(--text-main, #1A1C19);
        }

        /* Hero */
        .about-hero {
          padding: 130px 0 96px;
          background: linear-gradient(180deg, rgba(31, 138, 61, 0.08) 0%, rgba(43, 174, 79, 0.04) 55%, var(--background, #F9FBF9) 100%);
          position: relative;
          overflow: hidden;
        }

        .about-mist {
          position: absolute;
          inset: -10%;
          pointer-events: none;
          background:
            radial-gradient(42% 32% at 18% 75%, rgba(255,255,255,.65), transparent 70%),
            radial-gradient(36% 28% at 84% 24%, rgba(31,138,61,.08), transparent 70%);
          animation: aboutMistDrift 16s ease-in-out infinite alternate;
        }

        @keyframes aboutMistDrift {
          to { transform: translate3d(3%, -2%, 0); }
        }

        .about-hero-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 56px;
          align-items: center;
        }

        .hero-content {
          text-align: left;
          max-width: 620px;
        }

        .badge {
          display: inline-block;
          padding: 6px 16px;
          background: var(--primary, #1F8A3D);
          border-radius: 50px;
          color: #ffffff;
          font-weight: 700;
          font-size: 12px;
          letter-spacing: .1em;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .about-hero h1 {
          font-size: clamp(2.6rem, 4.8vw, 4.3rem);
          font-weight: 800;
          letter-spacing: -.035em;
          margin-bottom: 22px;
          line-height: 1.04;
          color: var(--text-main);
        }

        .about-hero-sub {
          font-size: 1.15rem;
          color: var(--text-muted);
          line-height: 1.6;
          padding-left: 16px;
          border-left: 2px solid var(--primary);
          margin-bottom: 34px;
        }

        .about-hero-metrics {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .ah-metric {
          background: rgba(255,255,255,.82);
          border: 1px solid rgba(31,138,61,.14);
          backdrop-filter: blur(10px);
          border-radius: 18px;
          padding: 14px 20px;
          display: flex;
          flex-direction: column;
          min-width: 126px;
          transition: transform .25s ease;
        }

        .ah-metric:hover {
          transform: translateY(-3px);
        }

        .ah-metric strong {
          font-size: 1.55rem;
          font-weight: 800;
          color: var(--primary);
          line-height: 1.1;
        }

        .ah-metric span {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .08em;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .about-hero-visual {
          position: relative;
          padding-bottom: 24px;
          padding-right: 18px;
        }

        .ah-photo-main {
          position: relative;
          height: 450px;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: 0 30px 70px rgba(16,41,26,.16);
          border: 1px solid rgba(255,255,255,.7);
          transition: transform .25s ease-out;
        }

        .ah-photo-main img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 1s cubic-bezier(.2,.8,.2,1);
        }

        .ah-photo-main:hover img {
          transform: scale(1.04);
        }

        .ah-photo-ov {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 45%, rgba(21,102,45,.82) 100%);
        }

        .ah-hud-card {
          position: absolute;
          left: 20px;
          right: 20px;
          bottom: 20px;
          padding: 16px 18px;
          border-radius: 16px;
          background: rgba(31,138,61,.78);
          border: 1px solid rgba(255,255,255,.26);
          backdrop-filter: blur(14px);
          color: #ffffff;
        }

        .ah-hud-chip {
          display: inline-block;
          background: var(--primary);
          color: #ffffff;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .12em;
          padding: 4px 10px;
          border-radius: 50px;
          margin-bottom: 6px;
        }

        .ah-hud-card p {
          font-size: 14px;
          line-height: 1.4;
          color: rgba(255,255,255,.92);
          margin: 0;
        }

        .ah-photo-float {
          position: absolute;
          right: 0;
          top: -18px;
          width: 152px;
          height: 176px;
          border-radius: 22px;
          overflow: hidden;
          border: 4px solid #ffffff;
          box-shadow: 0 20px 45px rgba(16,41,26,.2);
        }

        .ah-photo-float img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Mission & Vision */
        .mv-grid {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: 28px;
        }

        .mv-card {
          border-radius: 32px;
          padding: 48px 42px;
          transition: transform .3s ease, box-shadow .3s ease;
        }

        .mv-card:hover {
          transform: translateY(-6px);
        }

        .mv-mission {
          background: linear-gradient(135deg, var(--primary, #1F8A3D) 0%, var(--primary-dark, #15662D) 100%);
          color: #ffffff;
          box-shadow: 0 24px 55px rgba(31,138,61,.22);
        }

        .mv-vision {
          background: #ffffff;
          border: 1px solid rgba(31,138,61,.14);
          box-shadow: 0 20px 45px rgba(0,0,0,.04);
        }

        .mv-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
        }

        .mv-num {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .14em;
          padding: 6px 12px;
          border-radius: 50px;
          background: rgba(255,255,255,.14);
          color: #ffffff;
        }

        .mv-num.light {
          background: rgba(31,138,61,.08);
          color: var(--primary);
        }

        .icon-box {
          width: 60px;
          height: 60px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-box.mission-dark {
          background: rgba(43,174,79,.24);
          color: #ffffff;
        }

        .icon-box.vision-light {
          background: rgba(31,138,61,.1);
          color: var(--primary);
        }

        .mv-card h2 {
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -.02em;
          margin-bottom: 16px;
        }

        .mv-mission p {
          color: rgba(255,255,255,.86);
          line-height: 1.75;
          font-size: 17px;
        }

        .mv-vision p {
          color: var(--text-muted);
          line-height: 1.75;
          font-size: 17px;
        }

        /* Founders */
        .section-header-split {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 32px;
          flex-wrap: wrap;
          margin-bottom: 54px;
        }

        .section-header-split h2 {
          font-size: clamp(2.1rem, 3.6vw, 3.1rem);
          font-weight: 800;
          letter-spacing: -.03em;
          line-height: 1.08;
        }

        .section-sub {
          font-size: 17px;
          color: var(--text-muted);
          max-width: 360px;
          line-height: 1.5;
        }

        .founders-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }

        .founder-card {
          display: grid;
          grid-template-columns: 220px 1fr;
          background: #ffffff;
          border-radius: 28px;
          overflow: hidden;
          border: 1px solid rgba(31,138,61,.1);
          box-shadow: 0 20px 50px rgba(0,0,0,.04);
          transition: transform .3s ease, box-shadow .3s ease;
        }

        .founder-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 28px 60px rgba(21,102,45,.1);
        }

        .founder-image {
          position: relative;
          overflow: hidden;
          min-height: 310px;
          background: #eef3ef;
        }

        .founder-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 15%;
          transition: transform .6s ease;
        }

        .founder-card:hover .founder-image img {
          transform: scale(1.06);
        }

        .image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 55%, rgba(16,41,26,.35) 100%);
        }

        .founder-info {
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .role-pill {
          display: inline-block;
          width: max-content;
          padding: 4px 12px;
          border-radius: 50px;
          background: rgba(31,138,61,.09);
          color: var(--primary);
          font-weight: 700;
          font-size: 11px;
          letter-spacing: .1em;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .founder-info h3 {
          font-size: 24px;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: -.02em;
        }

        .founder-info p {
          color: var(--text-muted);
          line-height: 1.65;
          font-size: 15px;
        }

        /* Core Values */
        .values-section {
          padding: 20px 0 110px;
        }

        .values-panel {
          background: linear-gradient(135deg, var(--primary, #1F8A3D) 0%, var(--primary-dark, #15662D) 100%);
          border-radius: 36px;
          padding: 54px 48px;
          box-shadow: 0 30px 70px rgba(31,138,61,.18);
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .value-item {
          background: rgba(255,255,255,.07);
          border: 1px solid rgba(255,255,255,.14);
          backdrop-filter: blur(12px);
          border-radius: 24px;
          padding: 32px 28px;
          color: #ffffff;
          transition: transform .3s ease, background .3s ease;
        }

        .value-item:hover {
          transform: translateY(-6px);
          background: rgba(255,255,255,.12);
        }

        .value-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .value-icon {
          width: 48px;
          height: 48px;
          background: var(--primary-light, #2BAE4F);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
        }

        .value-num {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: .12em;
          color: rgba(255,255,255,.55);
        }

        .value-item h3 {
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .val-arrow {
          opacity: .6;
          transition: transform .3s ease, opacity .3s ease;
        }

        .value-item:hover .val-arrow {
          transform: translate(3px, -3px);
          opacity: 1;
        }

        .value-item p {
          color: rgba(255,255,255,.78);
          font-size: 15px;
          line-height: 1.6;
        }

        @media (max-width: 960px) {
          .about-hero { padding: 112px 0 70px; }
          .about-hero-grid, .mv-grid, .founders-grid { grid-template-columns: 1fr; }
          .founder-card { grid-template-columns: 1fr; }
          .founder-image { height: 320px; }
          .ah-photo-main { height: 340px; }
          .ah-photo-float { width: 116px; height: 134px; top: -12px; }
          .values-panel { padding: 34px 22px; border-radius: 26px; }
          .values-grid { grid-template-columns: 1fr; }
        }
      `,
        }}
      />
    </div>
  );
};

export default AboutPage;
