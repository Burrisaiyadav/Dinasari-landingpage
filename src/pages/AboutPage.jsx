import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Users, Award, ShieldCheck, Heart } from 'lucide-react';
import founderImg from '../assets/team/founder.jpg';
import cofounderImg from '../assets/team/cofounder.jpg';
import cardFarmerImg from '../assets/investors/card-farmer.jpg';
import cardWorkerImg from '../assets/investors/card-worker.jpg';
import SEO from '../components/SEO';

const AboutPage = () => {
  const team = [
    {
      name: "Revanth Lokesh",
      role: "Founder & CEO",
      bio: "A passionate entrepreneur dedicated to revolutionizing Indian agriculture through technology. Revanth leads Dinasari with a vision to empower every rural worker with modern tools and resources.",
      image: founderImg
    },
    {
      name: "Vishnu Sai",
      role: "Co-Founder & CTO",
      bio: "A tech enthusiast focused on building scalable solutions for rural India. Vishnu leads the technical development at Dinasari, ensuring the platform remains accessible and efficient for everyone.",
      image: cofounderImg
    }
  ];

  const values = [
    { icon: <ShieldCheck size={24} />, title: "Trust", desc: "Building long-term relationships through transparency and reliability." },
    { icon: <Target size={24} />, title: "Impact", desc: "Measuring success by the positive change we bring to rural lives." },
    { icon: <Heart size={24} />, title: "Empathy", desc: "Understanding the unique challenges of the agricultural workforce." }
  ];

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
            <h1>Revolutionizing Rural <span className="text-gradient">Commerce</span></h1>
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
            <div className="ah-photo-main">
              <img src={cardFarmerImg} alt="Indian farmer in lush green field" />
              <div className="ah-photo-ov" />
              <div className="ah-hud-card">
                <span className="ah-hud-chip">DINASARI AGRITECH</span>
                <p>Connecting traditional wisdom with modern innovation.</p>
              </div>
            </div>
            <div className="ah-photo-float">
              <img src={cardWorkerImg} alt="Rural agricultural workers" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision section-padding">
        <div className="container">
          <div className="grid-2">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card"
            >
              <div className="icon-box mission"><Target size={32} /></div>
              <h2>Our Mission</h2>
              <p>To create a sustainable ecosystem where technology simplifies agricultural operations and enhances the financial well-being of rural communities.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card"
            >
              <div className="icon-box vision"><Eye size={32} /></div>
              <h2>Our Vision</h2>
              <p>To be the world's most trusted platform for rural empowerment, connecting traditional wisdom with modern innovation.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="founders-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="badge">Leadership</span>
            <h2>Meet the <span className="text-gradient">Visionaries</span></h2>
            <p>The driving force behind Dinasari's innovation and impact.</p>
          </div>

          <div className="founders-grid">
            {team.map((member, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="founder-card"
              >
                <div className="founder-image">
                  <img src={member.image} alt={member.name} />
                  <div className="image-overlay"></div>
                </div>
                <div className="founder-info">
                  <h3>{member.name}</h3>
                  <span className="role">{member.role}</span>
                  <p>{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section section-padding">
        <div className="container">
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-item">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .about-page {
          background: #F9FBF9;
        }

        .about-hero {
          padding: 130px 0 96px;
          background: linear-gradient(180deg, #dfe6e1 0%, #eef3ef 58%, #F9FBF9 100%);
          color: var(--text-main);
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
          background: var(--primary);
          border-radius: 50px;
          color: #ffffff;
          font-weight: 700;
          font-size: 12px;
          letter-spacing: .1em;
          text-transform: uppercase;
          margin-bottom: 22px;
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
          background: rgba(255,255,255,.78);
          border: 1px solid rgba(31,138,61,.14);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 14px 20px;
          display: flex;
          flex-direction: column;
          min-width: 126px;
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
          padding-bottom: 28px;
          padding-right: 16px;
        }

        .ah-photo-main {
          position: relative;
          height: 440px;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: 0 30px 70px rgba(16,41,26,.16);
          border: 1px solid rgba(255,255,255,.65);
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
          background: linear-gradient(180deg, transparent 45%, rgba(16,41,26,.78) 100%);
        }

        .ah-hud-card {
          position: absolute;
          left: 20px;
          right: 20px;
          bottom: 20px;
          padding: 16px 18px;
          border-radius: 16px;
          background: rgba(21,102,45,.52);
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
          padding: 3px 10px;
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
          width: 148px;
          height: 170px;
          border-radius: 20px;
          overflow: hidden;
          border: 4px solid #ffffff;
          box-shadow: 0 20px 45px rgba(16,41,26,.2);
        }

        .ah-photo-float img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @media (max-width: 900px) {
          .about-hero { padding: 112px 0 70px; }
          .about-hero-grid { grid-template-columns: 1fr; gap: 38px; }
          .ah-photo-main { height: 340px; }
          .ah-photo-float { width: 112px; height: 130px; top: -12px; }
        }

        .grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .glass-card {
          padding: 60px 40px;
          background: white;
          border-radius: 32px;
          border: 1px solid rgba(31, 138, 61, 0.1);
          box-shadow: 0 20px 40px rgba(0,0,0,0.03);
          transition: transform 0.3s ease;
        }

        .glass-card:hover {
          transform: translateY(-10px);
        }

        .icon-box {
          width: 70px;
          height: 70px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 30px;
        }

        .icon-box.mission { background: rgba(31, 138, 61, 0.1); color: var(--primary); }
        .icon-box.vision { background: rgba(244, 180, 0, 0.1); color: var(--yellow); }

        .glass-card h2 { margin-bottom: 20px; font-size: 28px; }
        .glass-card p { color: var(--text-muted); line-height: 1.8; font-size: 17px; }

        .section-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 80px;
        }

        .section-header h2 { font-size: 42px; margin: 20px 0; }

        .founders-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .founder-card {
          background: white;
          border-radius: 40px;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0,0,0,0.05);
          border: 1px solid rgba(0,0,0,0.03);
        }

        .founder-image {
          height: 500px;
          position: relative;
          overflow: hidden;
          background: #f0f0f0;
        }

        .founder-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 15%; /* Prioritize the head area */
          transition: transform 0.6s ease;
        }

        .founder-card:hover .founder-image img {
          transform: scale(1.05);
        }

        .founder-info {
          padding: 40px;
        }

        .founder-info h3 { font-size: 24px; margin-bottom: 8px; }
        .role { 
          display: block; 
          color: var(--primary); 
          font-weight: 600; 
          margin-bottom: 20px;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-size: 14px;
        }
        .founder-info p { color: var(--text-muted); line-height: 1.7; }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          background: white;
          padding: 60px;
          border-radius: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.02);
        }

        .value-item {
          text-align: center;
          padding: 0 20px;
        }

        .value-icon {
          width: 50px;
          height: 50px;
          background: var(--background);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: var(--primary);
        }

        .value-item h3 { margin-bottom: 12px; }
        .value-item p { color: var(--text-muted); font-size: 15px; }

        @media (max-width: 992px) {
          .about-hero h1 { font-size: 56px; }
          .grid-2, .founders-grid { grid-template-columns: 1fr; gap: 30px; }
          .values-grid { grid-template-columns: 1fr; padding: 40px 24px; }
          .founder-image { height: 400px; }
          .glass-card { padding: 40px 24px; }
        }

        @media (max-width: 640px) {
          .about-hero { padding: 100px 0 60px; }
          .about-hero h1 { font-size: 40px; }
          .about-hero p { font-size: 1rem; }
          .section-header h2 { font-size: 32px; }
          .founder-image { height: 350px; }
          .founder-info { padding: 30px 20px; }
          .section-padding { padding: 60px 0; }
        }
      `}} />
    </div>
  );
};

export default AboutPage;
