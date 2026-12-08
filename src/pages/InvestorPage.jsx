import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, X, Send } from 'lucide-react';
import { db } from '../services/mockDb';
import founderImg from '../assets/team/founder.jpg';
import cofounderImg from '../assets/team/cofounder.jpg';
import cardFarmerImg from '../assets/investors/card-farmer.jpg';
import cardWorkerImg from '../assets/investors/card-worker.jpg';
import cardMachinesImg from '../assets/investors/card-machines.jpg';
import SEO from '../components/SEO';

const ASSETS = {
  video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_025717_906b686d-9a9a-4dea-bab4-ae2454f8390e.mp4',
  heroStill: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_031618_8ce6dca1-972d-429d-8d13-bf0691c37848.png&w=2400&q=88',
  heroCutout: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_031657_baaa3380-5ece-482a-a623-a1838fd7653c.png&w=2400&q=90',
  rockSheet: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025635_82593f6a-1cf7-41c1-94ac-96fb89ebfd1a.png&w=2400&q=85',
  cardLandscape: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025630_9a37a1e0-2547-4973-8160-c75205993914.png&w=1400&q=82',
  cardIsland: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025545_b003e5cc-e68f-4fee-b686-c217a5d81eea.png&w=1400&q=82',
};

const PITCH_DECK_URL =
  'https://1drv.ms/p/c/4e3c54ce99dcc8b1/IQCCyojDg-5IQqhaXNhE70Z2AednVPDaJaL7SBp54lQa0AM?download=1';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const VISION_LINES = [
  ['Building', 'the'],
  ['Digital', 'Backbone', 'of'],
  ['Rural', 'Economy.'],
];

const ACCT_WORDS =
  'Rural India suffers from extreme fragmentation. Farmers lack access to reliable labor, workers lack consistent income, and machinery owners struggle with underutilization.'.split(' ');

const HOTSPOTS = [
  { label: 'Active Farmers', value: '50,000+', left: '12%', top: '58%' },
  { label: 'Jobs Completed', value: '200,000+', left: '33%', top: '41%' },
  { label: 'Villages reached', value: '1,200+', left: '70%', top: '66%' },
  { label: 'GMV Growth', value: '3.5x YoY', left: '83%', top: '47%' },
];

const FEATURES_LIST = [
  { idx: '01', label: '30% Labor Shortage in Peak Season' },
  { idx: '02', label: '40% Machinery Idle Time' },
  { idx: '03', label: 'Zero Digital Credit History' },
  { idx: '04', label: 'Verified Trust Scores & Escrow Payments' },
  { idx: '05', label: 'Smart Supply-Chain Logistics' },
];

const SOLUTION_CARDS = [
  {
    tag: '[Total Market (TAM)]',
    title: '$150B+\nAgricultural Services',
    body: 'Indian Agricultural services market size.',
    bg: cardFarmerImg,
    pos: 'center center',
    size: 'cover',
  },
  {
    tag: '[Serviceable (SAM)]',
    title: '$45B\nRural Commerce',
    body: 'Digitalization of rural commerce & labor.',
    bg: cardWorkerImg,
    pos: 'center center',
    size: 'cover',
  },
  {
    tag: '[Our Target (SOM)]',
    title: '$12B\n5-Year Horizon',
    body: 'Our projected reach in 5 years.',
    bg: cardMachinesImg,
    pos: 'center center',
    size: 'cover',
  },
];

const STATS_DATA = [
  { target: 350, prefix: '$', suffix: 'B+', decimals: 0, comma: false, label: 'Market Size · Addressable Market' },
  { target: 800, prefix: '', suffix: 'M+', decimals: 0, comma: false, label: 'Rural Users · Target Audience' },
  { target: 15, prefix: '', suffix: '+', decimals: 0, comma: false, label: 'Expansion · States by 2027' },
  { target: 1, prefix: '', suffix: 'M+', decimals: 0, comma: false, label: 'Livelihoods · Impact Target' },
];

const ROADMAP_ITEMS = [
  { year: '2026', task: 'Platform Launch & Seed', status: 'Completed' },
  { year: '2027', task: 'Scale to 500+ Villages', status: 'In Progress' },
  { year: '2028', task: 'Series A & Pan-India Scale', status: 'Upcoming' },
  { year: '2029', task: 'Global Expansion & Fintech', status: 'Vision' },
];

const InvestorPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('deck');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState(null);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [activeFeat, setActiveFeat] = useState(null);

  // Refs for scroll-driven DOM updates (zero React re-renders per frame)
  const storyRef = useRef(null);
  const stageRef = useRef(null);
  const camRef = useRef(null);
  const camFRef = useRef(null);
  const plateRef = useRef(null);
  const cvRef = useRef(null);
  const videoRef = useRef(null);
  const fogRef = useRef(null);
  const l0Ref = useRef(null);
  const l1Ref = useRef(null);
  const l2Ref = useRef(null);
  const l3Ref = useRef(null);
  const l4Ref = useRef(null);
  const heroCopyRef = useRef(null);
  const heroLineRef = useRef(null);
  const heroH1Ref = useRef(null);
  const hudRef = useRef(null);
  const capRef = useRef(null);
  const hintRef = useRef(null);
  const rk1Ref = useRef(null);
  const rk3Ref = useRef(null);
  const visionChipRef = useRef(null);
  const visionParaRef = useRef(null);
  const visionWordRefs = useRef([]);
  const acctWordRefs = useRef([]);
  const hsRefs = useRef([]);
  const credRef = useRef(null);
  const cardRef = useRef(null);
  const countNumRef = useRef(null);
  const sparkRef = useRef(null);
  const featRefs = useRef([]);
  const progBarRef = useRef(null);
  const solRef = useRef(null);
  const statRefs = useRef([]);

  const handleOpenModal = (type) => {
    setModalType(type);
    setIsModalOpen(true);
    setIsSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      type: modalType,
      name: e.target[0].value,
      email: e.target[1].value,
      firm: e.target[2].value,
      message: e.target[3].value,
    };

    try {
      const entry = await db.inquiries.add(data);
      setFormData(entry);
      setIsSubmitted(true);
    } catch (_error) {
      alert('Submission failed. Please check if the backend server is running.');
    }
  };

  useEffect(() => {
    const cv = cvRef.current;
    const video = videoRef.current;
    const story = storyRef.current;
    if (!cv || !video || !story) return;

    const ctx = cv.getContext('2d');
    const FPS = 24;
    let NF = 121;
    let frames = new Array(NF);
    let want = 0;
    let shown = -1;
    let busy = false;
    let cachedCount = 0;

    // Offscreen grab canvas 1600x900
    const grab = document.createElement('canvas');
    grab.width = 1600;
    grab.height = 900;
    const gctx = grab.getContext('2d');

    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(cv.clientWidth * dpr));
      const h = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        shown = -1;
      }
    };

    const nearest = (target) => {
      if (frames[target]) return target;
      for (let k = 1; k < NF; k++) {
        if (target - k >= 0 && frames[target - k]) return target - k;
        if (target + k < NF && frames[target + k]) return target + k;
      }
      return -1;
    };

    const drawWant = () => {
      if (busy) return;
      const idx = nearest(want);
      if (idx < 0 || idx === shown) return;
      const blob = frames[idx];
      if (!blob) return;
      busy = true;
      createImageBitmap(blob)
        .then((bmp) => {
          sizeCanvas();
          const cw = cv.width;
          const ch = cv.height;
          const bw = bmp.width;
          const bh = bmp.height;
          const s = Math.max(cw / bw, ch / bh);
          const dw = bw * s;
          const dh = bh * s;
          ctx.clearRect(0, 0, cw, ch);
          ctx.drawImage(bmp, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
          bmp.close();
          shown = idx;
          busy = false;
          if (nearest(want) !== shown) drawWant();
        })
        .catch(() => {
          busy = false;
        });
    };

    // Hero headline fern-overlap placement
    const layoutHero = () => {
      const heroCopy = heroCopyRef.current;
      const heroLine = heroLineRef.current;
      const heroH1 = heroH1Ref.current;
      if (!heroCopy || !heroLine || !heroH1) return;

      const W = window.innerWidth;
      const H = window.innerHeight;

      if (W <= 820) {
        heroCopy.style.top = '';
        heroH1.style.fontSize = '';
        heroLine.style.whiteSpace = '';
        return;
      }

      heroLine.style.whiteSpace = 'nowrap';
      const bw = W * 1.06;
      const bh = H * 1.12;
      const k = Math.max(bw / 1600, bh / 900);
      const fernTop = -0.09 * H + (bh - 900 * k) / 2 + 245 * k + 0.06 * H;
      let fs = Math.min(104, 72 * k);
      heroH1.style.fontSize = `${fs}px`;

      const lineW = heroLine.scrollWidth;
      if (lineW > W * 0.86) {
        fs = fs * ((W * 0.86) / lineW);
        heroH1.style.fontSize = `${fs}px`;
      }

      const blockHeight = heroCopy.offsetHeight;
      heroCopy.style.top = `${fernTop + 0.5 * fs - blockHeight}px`;
    };

    // Frame cache capture from video
    let captureStarted = false;
    const startFrameCache = () => {
      if (captureStarted) return;
      captureStarted = true;
      const dur = video.duration && isFinite(video.duration) ? video.duration : 5.04;
      NF = Math.max(2, Math.round(dur * FPS));
      frames = new Array(NF);

      // Capture frame 0 immediately
      try {
        gctx.drawImage(video, 0, 0, 1600, 900);
        grab.toBlob(
          (blob) => {
            if (blob && !frames[0]) {
              frames[0] = blob;
              cachedCount++;
              drawWant();
            }
          },
          'image/jpeg',
          0.9
        );
      } catch (_e) {
        // Ignore cross-origin or decode race
      }

      if ('requestVideoFrameCallback' in video) {
        const onFrame = (_now, meta) => {
          const i = Math.min(NF - 1, Math.round((meta.mediaTime || 0) * FPS));
          if (i > 0 && !frames[i]) {
            try {
              gctx.drawImage(video, 0, 0, 1600, 900);
              grab.toBlob(
                (blob) => {
                  if (blob && !frames[i]) {
                    frames[i] = blob;
                    cachedCount++;
                    if (i === want) drawWant();
                  }
                },
                'image/jpeg',
                0.86
              );
            } catch (_e) {
              // ignore
            }
          }
          if (!video.ended && cachedCount < NF) {
            video.requestVideoFrameCallback(onFrame);
          }
        };
        video.requestVideoFrameCallback(onFrame);
        video.play().catch(() => {});
      } else {
        // Fallback seeked stepper
        let idx = 1;
        const stepSeek = () => {
          if (idx >= NF) return;
          video.currentTime = Math.min(idx / FPS, dur - 0.01);
        };
        const onSeeked = () => {
          if (!frames[idx]) {
            try {
              gctx.drawImage(video, 0, 0, 1600, 900);
              grab.toBlob(
                (blob) => {
                  if (blob) {
                    frames[idx] = blob;
                    cachedCount++;
                    if (idx === want) drawWant();
                  }
                  idx++;
                  stepSeek();
                },
                'image/jpeg',
                0.86
              );
            } catch (_e) {
              idx++;
              stepSeek();
            }
          } else {
            idx++;
            stepSeek();
          }
        };
        video.addEventListener('seeked', onSeeked);
        stepSeek();
      }
    };

    const onLoadedData = () => startFrameCache();
    if (video.readyState >= 2) {
      startFrameCache();
    } else {
      video.addEventListener('loadeddata', onLoadedData);
    }

    sizeCanvas();
    layoutHero();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(layoutHero);
    }

    const onResize = () => {
      sizeCanvas();
      layoutHero();
      drawWant();
    };
    window.addEventListener('resize', onResize);

    // Pointer state
    let mx = 0;
    let my = 0;
    let sx = 0;
    let sy = 0;
    const onPointerMove = (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Sparkline length
    const spark = sparkRef.current;
    let sparkLen = 280;
    if (spark && typeof spark.getTotalLength === 'function') {
      sparkLen = spark.getTotalLength();
      spark.style.strokeDasharray = `${sparkLen}`;
      spark.style.strokeDashoffset = `${sparkLen}`;
    }

    // Stats count-up one-shot trigger
    let statsDone = false;
    let statsStart = 0;

    // Main rAF loop
    let sp = 0;
    let lastT = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const dt = Math.min(64, now - lastT);
      lastT = now;

      const rect = story.getBoundingClientRect();
      const maxScroll = Math.max(1, story.offsetHeight - window.innerHeight);
      const p = clamp(-rect.top / maxScroll);
      sp += (p - sp) * (1 - Math.pow(0.86, dt / 16.7));
      if (Math.abs(p - sp) < 0.0002) sp = p;

      sx += (mx - sx) * 0.06;
      sy += (my - sy) * 0.06;

      // Video target frame
      const vp = ease(seg(sp, 0.05, 0.7));
      want = Math.round(vp * (NF - 1));
      drawWant();

      // Camera parallax & zoom
      const camTx = `translate3d(${-sx * 18}px, ${-sy * 12 + (1 - vp) * window.innerHeight * 0.06}px, 0) scale(${1 + 0.02 * (1 - vp)})`;
      if (camRef.current) camRef.current.style.transform = camTx;
      if (camFRef.current) camFRef.current.style.transform = camTx;

      // Seamless hand-off from high-res stills to frame 0
      const ho = shown < 0 ? 0 : shown === 0 ? seg(sp, 0.06, 0.105) : 1;
      const stillOp = 1 - ho;
      if (plateRef.current) {
        plateRef.current.style.opacity = `${stillOp}`;
        plateRef.current.style.visibility = stillOp <= 0 ? 'hidden' : 'visible';
      }
      if (camFRef.current) {
        camFRef.current.style.opacity = `${stillOp}`;
        camFRef.current.style.visibility = stillOp <= 0 ? 'hidden' : 'visible';
      }

      // Hero copy & HUD (L0 & L1)
      const h = seg(sp, 0.02, 0.1);
      if (heroCopyRef.current) {
        heroCopyRef.current.style.transform = `translate3d(${-sx * 10}px, ${-h * 80 - sy * 6}px, 0) scale(${1 + h * 0.12})`;
        heroCopyRef.current.style.filter = h > 0 ? `blur(${h * 14}px)` : 'none';
        heroCopyRef.current.style.opacity = `${1 - h}`;
      }
      if (hudRef.current) {
        hudRef.current.style.transform = `translate3d(${sx * 26}px, ${sy * 18 - h * 40}px, 0)`;
        hudRef.current.style.opacity = `${1 - seg(sp, 0.02, 0.08)}`;
      }
      const capOp = 1 - seg(sp, 0.01, 0.05);
      if (capRef.current) capRef.current.style.opacity = `${capOp}`;
      if (hintRef.current) hintRef.current.style.opacity = `${capOp}`;

      if (l0Ref.current) l0Ref.current.style.visibility = h >= 1 ? 'hidden' : 'visible';
      if (l1Ref.current) l1Ref.current.style.visibility = h >= 1 ? 'hidden' : 'visible';

      // Floating rock sprites
      const fp = seg(sp, 0.02, 0.2);
      const fe = fp * fp;
      const updateRock = (el, rx, ry, d) => {
        if (!el) return;
        if (fp >= 1) {
          el.style.visibility = 'hidden';
          return;
        }
        el.style.visibility = 'visible';
        el.style.transform = `translate3d(${rx * fp * 70 + sx * -24 * d}vw, ${ry * fp * 60 + sy * -16 * d}vh, 0) scale(${1 + fe * 1.6 * d})`;
        el.style.filter = fe > 0 ? `blur(${fe * 5 * d}px)` : 'none';
      };
      updateRock(rk1Ref.current, -0.3, -0.6, 1.3);
      updateRock(rk3Ref.current, 1, 0.55, 1.8);

      // Fog bank
      const fg = ease(seg(sp, 0.38, 0.47));
      if (fogRef.current) {
        fogRef.current.style.visibility = fg <= 0 ? 'hidden' : 'visible';
        fogRef.current.style.opacity = `${fg}`;
        fogRef.current.style.transform = `translate3d(${(fg - 1) * 18 + sx * -10}vw, ${sy * -6}px, 0)`;
      }

      // Vision (L2)
      const vIn = seg(sp, 0.16, 0.27);
      const vOut = seg(sp, 0.34, 0.42);
      const vVis = vIn > 0 && vOut < 1;
      if (l2Ref.current) l2Ref.current.style.visibility = vVis ? 'visible' : 'hidden';
      if (vVis) {
        visionWordRefs.current.forEach((wEl, i) => {
          if (!wEl) return;
          const k = clamp(vIn * 1.6 - i * 0.08);
          wEl.style.transform = `translate3d(0, ${(1 - k) * 30 - vOut * 60}px, 0)`;
          wEl.style.filter = `blur(${(1 - k) * 12 + vOut * 14}px)`;
          wEl.style.opacity = `${k * (1 - vOut)}`;
        });
        const vSubOp = clamp(vIn * 2 - 0.6) * (1 - vOut);
        const vLift = `translate3d(0, ${-vOut * 50}px, 0)`;
        if (visionChipRef.current) {
          visionChipRef.current.style.opacity = `${vSubOp}`;
          visionChipRef.current.style.transform = vLift;
        }
        if (visionParaRef.current) {
          visionParaRef.current.style.opacity = `${vSubOp}`;
          visionParaRef.current.style.transform = vLift;
        }
      }

      // Landscape / Accounting & Hotspots (L3)
      const aIn = seg(sp, 0.45, 0.55);
      const aOut = seg(sp, 0.63, 0.68);
      const aVis = aIn > 0 && aOut < 1;
      if (l3Ref.current) l3Ref.current.style.visibility = aVis ? 'visible' : 'hidden';
      if (aVis) {
        const wCount = ACCT_WORDS.length;
        acctWordRefs.current.forEach((wEl, i) => {
          if (!wEl) return;
          const k = clamp(aIn * 2.2 - (i / wCount) * 1.2);
          wEl.style.opacity = `${(0.15 + 0.85 * k) * (1 - aOut)}`;
          wEl.style.filter = `blur(${(1 - k) * 6 + aOut * 10}px)`;
        });
        hsRefs.current.forEach((hsEl, i) => {
          if (!hsEl) return;
          const k = seg(sp, 0.49 + i * 0.02, 0.53 + i * 0.02);
          hsEl.style.transform = `translate3d(${sx * -30}px, ${sy * -20}px, 0) scale(${k * (1 - aOut)})`;
          hsEl.style.visibility = k * (1 - aOut) <= 0 ? 'hidden' : 'visible';
        });
      }

      // Station (L4)
      const sIn = seg(sp, 0.72, 0.82);
      if (l4Ref.current) l4Ref.current.style.visibility = sIn <= 0 ? 'hidden' : 'visible';
      if (sIn > 0) {
        if (credRef.current) {
          credRef.current.style.opacity = `${sIn}`;
          credRef.current.style.transform = `translate3d(0, ${(1 - sIn) * 30}px, 0)`;
          credRef.current.style.filter = sIn < 1 ? `blur(${(1 - sIn) * 8}px)` : 'none';
        }
        const cIn = ease(seg(sp, 0.74, 0.86));
        if (cardRef.current) {
          cardRef.current.style.opacity = `${cIn}`;
          cardRef.current.style.transform = `perspective(1000px) translate3d(${sx * -14}px, ${(1 - cIn) * 60 + sy * -10}px, 0) rotateY(${sx * 8}deg) rotateX(${-sy * 8}deg)`;
        }
        if (countNumRef.current) {
          countNumRef.current.textContent = `${Math.round(150 * seg(sp, 0.76, 0.9))}`;
        }
        if (sparkRef.current) {
          const drawP = seg(sp, 0.77, 0.92);
          sparkRef.current.style.strokeDashoffset = `${sparkLen * (1 - drawP)}`;
        }
        featRefs.current.forEach((fEl, i) => {
          if (!fEl) return;
          const k = ease(seg(sp, 0.76 + i * 0.025, 0.82 + i * 0.025));
          fEl.style.opacity = `${k}`;
          fEl.style.transform = `translateX(${(1 - k) * 40}px)`;
        });
      }

      // Progress bar
      if (progBarRef.current) {
        progBarRef.current.style.transform = `scaleX(${sp})`;
      }

      // Solutions stats count-up
      if (!statsDone && solRef.current) {
        const sRect = solRef.current.getBoundingClientRect();
        if (sRect.top <= window.innerHeight * 0.6) {
          statsDone = true;
          statsStart = now;
        }
      }
      if (statsDone) {
        const t = clamp((now - statsStart) / 1600);
        const et = ease(t);
        STATS_DATA.forEach((st, idx) => {
          const el = statRefs.current[idx];
          if (!el) return;
          const val = st.target * et;
          const formatted = st.decimals > 0 ? val.toFixed(st.decimals) : Math.round(val).toString();
          el.textContent = `${st.prefix}${st.comma ? Number(formatted).toLocaleString() : formatted}${st.suffix}`;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      video.removeEventListener('loadeddata', onLoadedData);
    };
  }, []);

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  };

  let visionWordCounter = 0;

  return (
    <div className="investor-moss-page">
      <SEO
        title="Investors | Dinasari Series A Investment"
        description="Partner with Dinasari. Explore Indian agricultural services market size, our GMV growth, and opportunities to fund digital rural connectivity infrastructure."
      />

      {/* Pinned Scroll Story (Beats 1–4) */}
      <section id="story" ref={storyRef}>
        <div className="stage" ref={stageRef}>
          {/* 1. Camera box */}
          <div className="cam" ref={camRef}>
            <canvas id="cv" ref={cvRef} />
            <img className="plate" ref={plateRef} src={ASSETS.heroStill} alt="Floating moss island" />
            <div className="mist" />
          </div>

          {/* 2. Hidden video source for frame caching */}
          <video
            id="push"
            ref={videoRef}
            src={ASSETS.video}
            muted
            playsInline
            preload="auto"
            crossOrigin="anonymous"
          />

          {/* 3. Fog bank */}
          <div className="fog" ref={fogRef}>
            <div className="f0" />
            <div className="f1" />
            <div className="f2" />
          </div>

          {/* 4. Layer L0: Hero headline behind ferns */}
          <div className="layer" ref={l0Ref}>
            <div className="hero-copy" ref={heroCopyRef}>
              <span className="chip">SERIES A OPPORTUNITY</span>
              <h1 ref={heroH1Ref}>
                <span className="line" ref={heroLineRef}>
                  <span className="rise">Investing in the Future of Rural India.</span>
                </span>
              </h1>
            </div>
          </div>

          {/* 5. Front cut-out (.cam.camF) so ferns overlap bottom of headline */}
          <div className="cam camF" ref={camFRef}>
            <img src={ASSETS.heroCutout} alt="" />
          </div>

          {/* 6. Two floating rock sprites */}
          <div className="rock rk1" ref={rk1Ref}>
            <div className="bob bob1">
              <img
                src={ASSETS.rockSheet}
                alt=""
                style={{
                  width: `${(1200 / 260) * 100}%`,
                  left: `${(-30 / 260) * 100}%`,
                  top: `${(-200 / 295) * 100}%`,
                }}
              />
            </div>
          </div>
          <div className="rock rk3" ref={rk3Ref}>
            <div className="bob bob3">
              <img
                src={ASSETS.rockSheet}
                alt=""
                style={{
                  width: `${(1200 / 265) * 100}%`,
                  left: `${(-895 / 265) * 100}%`,
                  top: `${(-240 / 270) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* 7a. Layer L1: Hero HUD, Caption & Scroll Hint */}
          <div className="layer" ref={l1Ref}>
            <div className="hud" ref={hudRef}>
              <div className="xhair" />
              <div className="hud-box">
                <span className="chip">INSTITUTIONAL OPPORTUNITY</span>
                <pre>{`MARKET SIZE  $350B+\nRURAL USERS  800M+\nEXPANSION    15+ STATES`}</pre>
              </div>
            </div>

            <div className="hero-cap" ref={capRef}>
              <p>
                Dinasari is building the digital infrastructure for the next 100 million farmers. Join us in scaling the operating system for rural commerce.
              </p>
              <div className="hero-cap-actions">
                <a className="moss-btn moss-btn-lime" href={PITCH_DECK_URL} download="Dinasari_Pitch_Deck.pptx">
                  Download Pitch Deck <ArrowRight size={14} />
                </a>
                <button className="moss-btn moss-btn-ghost" onClick={() => handleOpenModal('meeting')}>
                  Book a Meeting <Calendar size={14} />
                </button>
              </div>
            </div>

            <div className="scroll-hint" ref={hintRef}>
              <span className="hint-circle">
                <span className="hint-chev" />
              </span>
              <span>SCROLL TO EXPLORE</span>
            </div>
          </div>

          {/* 7b. Layer L2: Vision (Fly-in) */}
          <div className="layer" ref={l2Ref}>
            <div className="vision">
              <span className="chip" ref={visionChipRef}>
                INSTITUTIONAL OPPORTUNITY
              </span>
              <h2>
                {VISION_LINES.map((line, li) => (
                  <React.Fragment key={li}>
                    {line.map((word, wi) => {
                      const idx = visionWordCounter++;
                      return (
                        <React.Fragment key={wi}>
                          <span
                            className="v-word"
                            ref={(el) => {
                              visionWordRefs.current[idx] = el;
                            }}
                          >
                            {word}
                          </span>{' '}
                        </React.Fragment>
                      );
                    })}
                    {li < VISION_LINES.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h2>
              <p ref={visionParaRef}>
                Dinasari scales productivity in markets that have been offline for centuries. We are creating a new asset class by digitizing rural labour and machinery.
              </p>
            </div>
          </div>

          {/* 7c. Layer L3: Landscape / Accounting & 4 Lime Hotspots */}
          <div className="layer" ref={l3Ref}>
            <p className="acct">
              {ACCT_WORDS.map((word, i) => (
                <React.Fragment key={i}>
                  <span
                    className="a-word"
                    ref={(el) => {
                      acctWordRefs.current[i] = el;
                    }}
                  >
                    {word}
                  </span>{' '}
                </React.Fragment>
              ))}
            </p>

            {HOTSPOTS.map((hs, i) => {
              const isOn = activeHotspot === i;
              return (
                <div
                  key={hs.label}
                  className={`hs ${isOn ? 'on' : ''}`}
                  style={{ left: hs.left, top: hs.top }}
                  ref={(el) => {
                    hsRefs.current[i] = el;
                  }}
                  onClick={() => setActiveHotspot(isOn ? null : i)}
                >
                  <div className="hs-dot">
                    <span className="plus-h" />
                    <span className="plus-v" />
                  </div>
                  <div className="hs-pill">
                    <span>{hs.label}</span>
                    <em>{hs.value}</em>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 7d. Layer L4: Station / Growth Card & 5-row Feature List */}
          <div className="layer" ref={l4Ref}>
            <div className="cred" ref={credRef}>
              <span className="cred-tag">✕ THE DINASARI OS</span>
              <h3>A Fragmented, Low-Trust Ecosystem.</h3>
            </div>

            <div className="carbon-card" ref={cardRef}>
              <h4>
                Total Market
                <br />
                (TAM)
              </h4>
              <div className="cc-note">Growth Roadmap · 2026–2029</div>
              <div className="cc-val">
                $<span ref={countNumRef}>0</span>B+
              </div>
              <span className="cc-tag">3.5x YoY</span>
              <svg className="cc-spark" width="220" height="70" viewBox="0 0 220 70" fill="none">
                <polyline
                  ref={sparkRef}
                  points="0,60 30,55 60,57 90,44 120,46 150,30 180,24 214,10"
                  stroke="#2BAE4F"
                  strokeWidth="2"
                  fill="none"
                />
                <circle cx="90" cy="44" r="2.6" fill="#ffffff" />
                <circle cx="150" cy="30" r="2.6" fill="#ffffff" />
                <circle cx="214" cy="10" r="3.8" fill="#2BAE4F" />
              </svg>
              <div className="cc-foot">2026 · 2027 · 2028 · 2029</div>
            </div>

            <div className="feats">
              {FEATURES_LIST.map((f, i) => {
                const isOn = activeFeat === i;
                return (
                  <div
                    key={f.idx}
                    className={`feat-row ${isOn ? 'on' : ''}`}
                    ref={(el) => {
                      featRefs.current[i] = el;
                    }}
                    onClick={() => setActiveFeat(isOn ? null : i)}
                  >
                    <span className="feat-idx">{f.idx}</span>
                    <span className="feat-lbl">{f.label}</span>
                    <span className="feat-arr">→</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 8. Progress bar */}
          <div className="prog">
            <div className="prog-bar" ref={progBarRef} />
          </div>
        </div>
      </section>

      {/* Beat 5: Solutions white rounded panel sliding up */}
      <section id="sol" ref={solRef}>
        <div className="sol-inner">
          <div className="sol-head">
            <div>
              <span className="chip">THE OPPORTUNITY</span>
              <h2>Ready to Transform Rural Commerce?</h2>
            </div>
            <div className="sol-head-right">
              <p>
                A unified ecosystem connecting all stakeholders with real-time matching, secure payments, and verified trust scores.
              </p>
              <div className="sol-ctas">
                <a className="moss-btn moss-btn-ink" href={PITCH_DECK_URL} download="Dinasari_Pitch_Deck.pptx">
                  Download Pitch Deck <ArrowRight size={15} />
                </a>
                <button className="moss-btn moss-btn-outline" onClick={() => handleOpenModal('meeting')}>
                  Book a Strategy Call <Calendar size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* 3 Tilting Market Cards (TAM / SAM / SOM) */}
          <div className="cards">
            {SOLUTION_CARDS.map((c) => (
              <div
                key={c.tag}
                className="sol-card"
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
              >
                <div
                  className="sol-card-bg"
                  style={{
                    backgroundImage: `url(${c.bg})`,
                    backgroundPosition: c.pos,
                    backgroundSize: c.size,
                  }}
                />
                <div className="sol-card-ov" />
                <div className="sol-card-top">
                  <span className="mono">{c.tag}</span>
                  <span className="sol-card-arrow">→</span>
                </div>
                <div className="sol-card-bot">
                  <h3>
                    {c.title.split('\n').map((line, li) => (
                      <React.Fragment key={li}>
                        {line}
                        {li === 0 && <br />}
                      </React.Fragment>
                    ))}
                  </h3>
                  <p>{c.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Count-up Stats */}
          <div className="stats">
            {STATS_DATA.map((st, idx) => (
              <div key={st.label} className="stat-cell">
                <div
                  className="stat-num"
                  ref={(el) => {
                    statRefs.current[idx] = el;
                  }}
                >
                  {st.prefix}0{st.suffix}
                </div>
                <div className="stat-lbl">{st.label}</div>
              </div>
            ))}
          </div>

          {/* Growth Roadmap + Leadership (original InvestorPage sections styled in Mossline tokens) */}
          <div className="sol-extra">
            <div className="roadmap-box">
              <div className="roadmap-head">
                <span className="chip">GROWTH ROADMAP</span>
                <h3>Proven Scale.</h3>
                <p>
                  Join us in empowering the next billion users. Let&apos;s discuss our vision and roadmap.
                </p>
                <a
                  href={PITCH_DECK_URL}
                  download="Dinasari_Pitch_Deck.pptx"
                  className="moss-btn moss-btn-ink"
                  style={{ marginTop: '20px' }}
                >
                  Request Investor Access <ArrowRight size={15} />
                </a>
              </div>
              <div className="roadmap-timeline">
                {ROADMAP_ITEMS.map((item) => (
                  <div key={item.year} className="rm-row">
                    <div className={`rm-dot ${item.status === 'Completed' ? 'done' : ''}`} />
                    <div>
                      <div className="rm-meta">
                        <span className="rm-year">{item.year}</span>
                        <span className="rm-status">{item.status}</span>
                      </div>
                      <div className="rm-task">{item.task}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="leadership-box">
              <div className="lead-head">
                <span className="chip">LEADERSHIP</span>
                <h3>Driven by Purpose.</h3>
              </div>
              <div className="founders-row">
                <div className="founder-card">
                  <img src={founderImg} alt="Revanth Lokesh" />
                  <h4>Revanth Lokesh</h4>
                  <span className="mono">Founder &amp; CEO</span>
                </div>
                <div className="founder-card">
                  <img src={cofounderImg} alt="Vishnu Sai" />
                  <h4>Vishnu Sai</h4>
                  <span className="mono">Co-Founder &amp; CTO</span>
                </div>
              </div>
              <p className="team-quote">
                &ldquo;We are building a more equitable future for the 800 million people who live in rural India.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Investor Inquiry Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="modal-overlay">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="modal-content"
            >
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>

              {isSubmitted ? (
                <div className="success-message">
                  <div className="success-icon">
                    <Send size={40} />
                  </div>
                  <h2>Request Received!</h2>
                  <p>Our investor relations team will reach out to you within 24 hours.</p>

                  <div className="dev-data-box">
                    <h4>Developer Verification:</h4>
                    <pre>{JSON.stringify(formData, null, 2)}</pre>
                  </div>
                </div>
              ) : (
                <>
                  <div className="modal-header">
                    <span className="chip">
                      {modalType === 'deck' ? 'Pitch Deck Request' : 'Schedule Meeting'}
                    </span>
                    <h2>{modalType === 'deck' ? 'Access the Deck' : 'Book a Call'}</h2>
                    <p>Enter your professional details to proceed.</p>
                  </div>

                  <form className="apply-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="John Doe" required />
                      </div>
                      <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="john@firm.com" required />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Firm / Institution</label>
                      <input type="text" placeholder="Venture Capital / Private Equity" required />
                    </div>

                    <div className="form-group">
                      <label>Message / Specific Interests</label>
                      <textarea placeholder="Tell us what you'd like to discuss..." rows="4" />
                    </div>

                    <button type="submit" className="moss-btn moss-btn-ink submit-btn">
                      {modalType === 'deck' ? 'Get Pitch Deck' : 'Request Meeting'} <Send size={18} />
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .investor-moss-page {
          --ink: var(--text-main, #1A1C19);
          --ink2: var(--text-muted, #5C6259);
          --mist: var(--background, #F9FBF9);
          --paper: var(--background, #F9FBF9);
          --lime: var(--primary, #1F8A3D);
          --lime2: var(--primary-dark, #15662D);
          --glass: rgba(255,255,255,.7);
          --line: rgba(31,138,61,.15);
          --sans: 'Outfit', sans-serif;
          --mono: 'Outfit', sans-serif;
          background: var(--mist);
          color: var(--ink);
          font-family: var(--sans);
          -webkit-font-smoothing: antialiased;
          position: relative;
        }
        .investor-moss-page * {
          box-sizing: border-box;
        }
        .investor-moss-page .mono {
          font-family: var(--mono);
          text-transform: uppercase;
          letter-spacing: .12em;
          font-size: 12px;
          font-weight: 700;
        }
        .investor-moss-page .chip {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 28px;
          padding: 0 14px;
          background: var(--lime);
          color: #ffffff;
          border-radius: 50px;
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: .12em;
          text-transform: uppercase;
          font-weight: 700;
        }

        /* Story & Stage */
        #story {
          position: relative;
          height: 640vh;
          background: #dfe3e0;
        }
        .stage {
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          background: #dfe3e0;
        }
        .cam {
          position: absolute;
          inset: -9% -3% -3%;
          will-change: transform;
        }
        .cam canvas#cv {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
        }
        .cam img.plate {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 2;
          pointer-events: none;
        }
        .cam .mist {
          position: absolute;
          inset: -10%;
          z-index: 3;
          pointer-events: none;
          background:
            radial-gradient(40% 30% at 20% 80%, rgba(255,255,255,.55), transparent 70%),
            radial-gradient(35% 25% at 85% 30%, rgba(255,255,255,.4), transparent 70%);
          animation: mossDrift 18s ease-in-out infinite alternate;
        }
        @keyframes mossDrift {
          to { transform: translate3d(4%, -2%, 0); }
        }
        #push {
          position: absolute;
          width: 2px;
          height: 2px;
          opacity: 0;
          pointer-events: none;
        }

        /* Front Cutout */
        .cam.camF {
          z-index: 4;
          visibility: hidden;
          pointer-events: none;
          -webkit-mask-image: linear-gradient(90deg, transparent 25%, #000 27.5%, #000 71.5%, transparent 74%);
          mask-image: linear-gradient(90deg, transparent 25%, #000 27.5%, #000 71.5%, transparent 74%);
        }
        .cam.camF img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Fog bank */
        .fog {
          position: absolute;
          left: -8vw;
          top: -6vh;
          width: 56vw;
          height: 60vh;
          z-index: 3;
          pointer-events: none;
          visibility: hidden;
          -webkit-mask-image: radial-gradient(ellipse 52% 48% at 46% 46%, #000 44%, rgba(0,0,0,.7) 64%, transparent 100%);
          mask-image: radial-gradient(ellipse 52% 48% at 46% 46%, #000 44%, rgba(0,0,0,.7) 64%, transparent 100%);
        }
        .fog > div { position: absolute; inset: 0; }
        .fog .f0 {
          background: radial-gradient(60% 55% at 40% 45%, #d9dddd, #cfd4d4 60%, #c9cfcf);
          filter: blur(10px);
        }
        .fog .f1 {
          inset: -20%;
          opacity: .55;
          filter: blur(14px);
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='700' height='460'><filter id='n1'><feTurbulence type='fractalNoise' baseFrequency='0.006 0.014' numOctaves='3' seed='4'/><feColorMatrix values='0 0 0 0 0.74 0 0 0 0 0.78 0 0 0 0 0.79 1.4 0 0 0 -0.7'/></filter><rect width='100%' height='100%' filter='url(%23n1)'/></svg>");
          background-size: cover;
          animation: fogA 26s ease-in-out infinite alternate;
        }
        .fog .f2 {
          inset: -20%;
          opacity: .9;
          filter: blur(8px);
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='700' height='460'><filter id='n2'><feTurbulence type='fractalNoise' baseFrequency='0.004 0.009' numOctaves='4' seed='11'/><feColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.92 0 0 0 0 0.92 1.6 0 0 0 -0.55'/></filter><rect width='100%' height='100%' filter='url(%23n2)'/></svg>");
          background-size: cover;
          animation: fogB 19s ease-in-out infinite alternate;
        }
        @keyframes fogA { to { transform: translate3d(6%, 3%, 0) scale(1.08); } }
        @keyframes fogB { to { transform: translate3d(-7%, -2%, 0) scale(1.12); } }

        /* Layers */
        .layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 6;
        }
        .layer > * { pointer-events: auto; }

        /* L0: Hero headline */
        .hero-copy {
          position: absolute;
          left: 0;
          right: 0;
          text-align: center;
          padding: 0 24px;
        }
        .hero-copy h1 {
          font-family: var(--sans);
          font-weight: 800;
          line-height: .95;
          letter-spacing: -.035em;
          margin-top: 18px;
          color: var(--ink);
          font-size: clamp(44px, 6vw, 96px);
        }
        .hero-copy h1 .line {
          display: block;
          overflow: hidden;
          padding-bottom: .06em;
        }
        .hero-copy h1 .rise {
          display: inline-block;
          transform: translateY(105%);
          animation: mossRise 1.1s cubic-bezier(.2, .8, .2, 1) forwards;
        }
        @keyframes mossRise {
          to { transform: translateY(0); }
        }

        /* Floating Rocks */
        .rock {
          position: absolute;
          overflow: hidden;
          z-index: 5;
          pointer-events: none;
        }
        .rock .bob {
          position: absolute;
          inset: 0;
          animation: mossBob 7s ease-in-out infinite alternate;
        }
        .rock .bob img {
          position: absolute;
          max-width: none;
          height: auto;
        }
        .rk1 { left: 4%; top: 13%; width: 7.5vw; aspect-ratio: 260/295; }
        .rk1 .bob1 { animation-duration: 6s; }
        .rk3 { left: 80%; top: 58%; width: 14vw; aspect-ratio: 265/270; }
        .rk3 .bob3 { animation-duration: 8.5s; animation-delay: -3s; }
        @keyframes mossBob {
          from { transform: translateY(-1.2%) rotate(-1.2deg); }
          to { transform: translateY(1.6%) rotate(1.4deg); }
        }

        /* L1: HUD, Caption, Scroll hint */
        .hud {
          position: absolute;
          left: 53.5%;
          top: 62%;
        }
        .xhair {
          position: absolute;
          left: -44px;
          top: 4px;
          width: 22px;
          height: 22px;
        }
        .xhair::before, .xhair::after {
          content: "";
          position: absolute;
          background: #fff;
        }
        .xhair::before { left: 10.5px; top: 0; width: 1px; height: 22px; }
        .xhair::after { top: 10.5px; left: 0; height: 1px; width: 22px; }
        .hud-box {
          position: relative;
        }
        .hud-box::before {
          content: "";
          position: absolute;
          left: -8px;
          top: -8px;
          right: -14px;
          bottom: -10px;
          border: 1px solid rgba(255,255,255,.55);
          pointer-events: none;
          clip-path: polygon(
            0 0, 14px 0, 14px 1px, 1px 1px, 1px 14px, 0 14px,
            0 calc(100% - 14px), 1px calc(100% - 14px), 1px calc(100% - 1px), 14px calc(100% - 1px), 14px 100%, 0 100%,
            calc(100% - 14px) 100%, calc(100% - 14px) calc(100% - 1px), calc(100% - 1px) calc(100% - 1px), calc(100% - 1px) calc(100% - 14px), 100% calc(100% - 14px), 100% 100%,
            100% 14px, calc(100% - 1px) 14px, calc(100% - 1px) 1px, calc(100% - 14px) 1px, calc(100% - 14px) 0, 100% 0
          );
        }
        .hud pre {
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: .12em;
          line-height: 1.65;
          color: #fff;
          text-shadow: 0 1px 6px rgba(0,0,0,.35);
          margin-top: 12px;
        }

        .hero-cap {
          position: absolute;
          left: 34px;
          bottom: 34px;
          max-width: 440px;
          padding-left: 16px;
          border-left: 2px solid var(--lime);
        }
        .hero-cap p {
          font-family: var(--mono);
          font-size: 11.5px;
          line-height: 1.75;
          letter-spacing: .13em;
          text-transform: uppercase;
          color: var(--ink2);
          margin-bottom: 14px;
        }
        .hero-cap-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .moss-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 40px;
          padding: 0 20px;
          border-radius: 50px;
          font-family: var(--sans);
          font-size: 13px;
          letter-spacing: .04em;
          text-transform: none;
          font-weight: 600;
          cursor: pointer;
          border: none;
          text-decoration: none;
          transition: transform .2s ease, background .2s ease, box-shadow .2s ease;
        }
        .moss-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(31,138,61,.18); }
        .moss-btn-lime { background: var(--lime); color: #ffffff; }
        .moss-btn-lime:hover { background: var(--lime2); }
        .moss-btn-ghost { background: rgba(255,255,255,.88); color: var(--ink); border: 1px solid rgba(31,138,61,.2); backdrop-filter: blur(8px); }
        .moss-btn-ink { background: var(--lime); color: #ffffff; }
        .moss-btn-ink:hover { background: var(--lime2); }
        .moss-btn-outline { background: transparent; color: var(--lime); border: 1.5px solid var(--lime); }

        .scroll-hint {
          position: absolute;
          right: 34px;
          bottom: 36px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: .16em;
          color: var(--ink2);
        }
        .hint-circle {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 1.3px solid var(--ink2);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .hint-chev {
          width: 6px;
          height: 6px;
          border-right: 1.3px solid var(--ink2);
          border-bottom: 1.3px solid var(--ink2);
          transform: rotate(45deg);
          animation: hintNudge 1.6s ease-in-out infinite;
        }
        @keyframes hintNudge {
          0%, 100% { transform: translateY(-1px) rotate(45deg); }
          50% { transform: translateY(1px) rotate(45deg); }
        }

        /* L2: Vision */
        .vision {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: min(820px, 90vw);
          color: #fff;
          text-align: center;
        }
        .vision h2 {
          font-family: var(--sans);
          font-weight: 800;
          font-size: clamp(34px, 4.6vw, 70px);
          line-height: 1.04;
          letter-spacing: -.035em;
          margin: 18px 0 20px;
          text-shadow: 0 2px 40px rgba(10,30,15,.55), 0 1px 3px rgba(10,30,15,.3);
        }
        .vision .v-word { display: inline-block; }
        .vision p {
          font-size: 16px;
          line-height: 1.45;
          max-width: 560px;
          margin: 0 auto;
          text-shadow: 0 1px 14px rgba(10,30,15,.7);
        }

        /* L3: Accounting & Hotspots */
        .acct {
          position: absolute;
          left: 34px;
          top: 14vh;
          width: min(560px, 86vw);
          color: var(--ink);
          font-size: clamp(20px, 1.9vw, 29px);
          line-height: 1.16;
          letter-spacing: -.02em;
          text-shadow: 0 0 24px rgba(255,255,255,.8);
        }
        .hs {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }
        .hs-dot {
          position: relative;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--lime);
          flex-shrink: 0;
          transition: transform .25s ease;
          animation: hsPing 2.4s ease-out infinite;
        }
        .hs:hover .hs-dot { transform: scale(1.15); }
        @keyframes hsPing {
          0% { box-shadow: 0 0 0 0 rgba(31,138,61,.7); }
          70% { box-shadow: 0 0 0 14px rgba(31,138,61,0); }
          100% { box-shadow: 0 0 0 0 rgba(31,138,61,0); }
        }
        .plus-h, .plus-v {
          position: absolute;
          background: #ffffff;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
        }
        .plus-h { width: 10px; height: 1.4px; }
        .plus-v { width: 1.4px; height: 10px; }
        .hs-pill {
          display: flex;
          flex-direction: column;
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: .08em;
          text-transform: uppercase;
          font-weight: 700;
          color: var(--ink);
          padding: 7px 12px;
          border-radius: 12px;
          background: rgba(255,255,255,.88);
          border: 1px solid rgba(31,138,61,.15);
          backdrop-filter: blur(8px);
        }
        .hs-pill em {
          font-style: normal;
          color: var(--lime);
          font-weight: 800;
          max-height: 0;
          overflow: hidden;
          transition: max-height .45s ease;
        }
        .hs:hover .hs-pill em,
        .hs.on .hs-pill em { max-height: 20px; }

        /* L4: Station */
        .cred {
          position: absolute;
          left: 34px;
          top: 13vh;
          max-width: 380px;
          color: var(--ink);
          text-shadow: 0 0 24px rgba(255,255,255,.8);
        }
        .cred-tag {
          display: flex;
          width: max-content;
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: .12em;
          text-transform: uppercase;
          font-weight: 700;
          background: var(--lime);
          color: #ffffff;
          padding: 5px 12px;
          border-radius: 50px;
          margin-bottom: 12px;
        }
        .cred h3 {
          font-family: var(--sans);
          font-weight: 800;
          font-size: clamp(22px, 2vw, 30px);
          line-height: 1.08;
          letter-spacing: -.025em;
        }
        .carbon-card {
          position: absolute;
          left: 38%;
          top: 38vh;
          width: 250px;
          padding: 20px;
          border-radius: 24px;
          background: rgba(31, 138, 61, 0.78);
          border: 1px solid rgba(255,255,255,.28);
          backdrop-filter: blur(16px) saturate(1.2);
          color: #fff;
        }
        .carbon-card h4 { font-size: 15px; font-weight: 700; line-height: 1.2; }
        .cc-note {
          font-family: var(--mono);
          font-size: 10px;
          letter-spacing: .1em;
          text-transform: uppercase;
          opacity: .8;
          margin-top: 6px;
        }
        .cc-val {
          font-size: 46px;
          font-weight: 800;
          letter-spacing: -.04em;
          line-height: 1;
          margin: 14px 0 8px;
        }
        .cc-tag {
          position: absolute;
          right: 16px;
          top: 96px;
          background: var(--lime);
          color: #ffffff;
          font-family: var(--mono);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .08em;
          padding: 4px 10px;
          border-radius: 50px;
        }
        .cc-spark { display: block; width: 100%; height: auto; }
        .cc-foot {
          font-family: var(--mono);
          font-size: 10px;
          letter-spacing: .12em;
          opacity: .8;
          margin-top: 4px;
        }

        .feats {
          position: absolute;
          right: 34px;
          top: 30vh;
          width: min(400px, 36vw);
          padding: 8px 18px;
          border-radius: 24px;
          background: rgba(255,255,255,.78);
          border: 1px solid rgba(31,138,61,.12);
          backdrop-filter: blur(14px);
        }
        .feat-row {
          display: grid;
          grid-template-columns: 30px 1fr 16px;
          gap: 8px;
          align-items: center;
          padding: 11px 0;
          border-bottom: 1px solid rgba(31,138,61,.12);
          font-family: var(--mono);
          font-size: 11.5px;
          letter-spacing: .06em;
          text-transform: uppercase;
          font-weight: 600;
          color: var(--ink);
          cursor: pointer;
          transition: color .3s ease, padding-left .3s ease;
        }
        .feat-row:last-child { border-bottom: none; }
        .feat-idx { opacity: .6; color: var(--lime); }
        .feat-arr { transition: transform .3s ease; color: var(--lime); }
        .feat-row:hover, .feat-row.on {
          color: var(--lime);
          padding-left: 6px;
        }
        .feat-row:hover .feat-arr, .feat-row.on .feat-arr {
          transform: translateX(4px);
        }

        /* Progress bar */
        .prog {
          position: absolute;
          left: 50%;
          bottom: 22px;
          transform: translateX(-50%);
          width: 120px;
          height: 2px;
          background: rgba(16,41,26,.18);
          border-radius: 2px;
          z-index: 8;
          overflow: hidden;
        }
        .prog-bar {
          width: 100%;
          height: 100%;
          background: var(--lime2);
          transform-origin: left center;
          transform: scaleX(0);
        }

        /* Beat 5: Solutions white rounded panel */
        #sol {
          position: relative;
          z-index: 5;
          margin-top: -30vh;
          background: #fff;
          border-radius: 22px 22px 0 0;
          padding: 70px 34px 90px;
          box-shadow: 0 -30px 60px rgba(16,41,26,.12);
        }
        .sol-inner { max-width: 1360px; margin: 0 auto; }
        .sol-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 40px;
          flex-wrap: wrap;
        }
        .sol-head h2 {
          font-family: var(--sans);
          font-weight: 800;
          font-size: clamp(34px, 3.9vw, 58px);
          line-height: 1.05;
          letter-spacing: -.035em;
          max-width: 640px;
          margin-top: 20px;
          color: var(--ink);
        }
        .sol-head-right { max-width: 390px; }
        .sol-head-right p { font-size: 15px; line-height: 1.55; color: var(--ink2); margin-bottom: 18px; }
        .sol-ctas { display: flex; flex-wrap: wrap; gap: 10px; }

        .cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-top: 54px;
        }
        .sol-card {
          position: relative;
          height: 440px;
          border-radius: 24px;
          overflow: hidden;
          background: var(--primary-dark, #15662D);
          color: #fff;
          transition: transform .25s ease-out;
        }
        .sol-card-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          transition: transform 1.2s cubic-bezier(.2, .8, .2, 1);
        }
        .sol-card:hover .sol-card-bg { transform: scale(1.07); }
        .sol-card-ov {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(21,102,45,.42), transparent 35%, transparent 55%, rgba(21,102,45,.86));
        }
        .sol-card-top {
          position: absolute;
          top: 18px;
          left: 18px;
          right: 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .sol-card-arrow {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--lime);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          transition: transform .35s ease;
        }
        .sol-card:hover .sol-card-arrow { transform: rotate(-45deg); }
        .sol-card-bot {
          position: absolute;
          bottom: 20px;
          left: 18px;
          right: 18px;
        }
        .sol-card-bot h3 {
          font-family: var(--sans);
          font-size: 26px;
          font-weight: 800;
          letter-spacing: -.03em;
          line-height: 1.08;
        }
        .sol-card-bot p {
          font-size: 14px;
          line-height: 1.45;
          margin-top: 8px;
          color: rgba(255,255,255,.9);
          max-height: 0;
          overflow: hidden;
          transition: max-height .6s ease;
        }
        .sol-card:hover .sol-card-bot p { max-height: 80px; }

        .stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-top: 60px;
          border-top: 1px solid rgba(31,138,61,.15);
        }
        .stat-cell { padding-top: 22px; }
        .stat-num {
          font-size: 46px;
          font-weight: 800;
          letter-spacing: -.04em;
          line-height: 1;
          color: var(--lime);
        }
        .stat-lbl {
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: .08em;
          text-transform: uppercase;
          font-weight: 600;
          color: var(--ink2);
          margin-top: 10px;
        }

        /* Roadmap + Leadership inside white panel */
        .sol-extra {
          margin-top: 80px;
          padding-top: 64px;
          border-top: 1px solid rgba(31,138,61,.15);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 56px;
        }
        .roadmap-box h3, .leadership-box h3 {
          font-family: var(--sans);
          font-size: clamp(26px, 2.5vw, 38px);
          font-weight: 800;
          letter-spacing: -.03em;
          margin: 14px 0 12px;
          color: var(--ink);
        }
        .roadmap-head p { font-size: 15px; color: #4a5a4f; max-width: 420px; line-height: 1.5; }
        .roadmap-timeline {
          margin-top: 32px;
          border-left: 1px solid #d5dcd7;
          padding-left: 22px;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }
        .rm-row { position: relative; }
        .rm-dot {
          position: absolute;
          left: -27px;
          top: 5px;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #c8d2cb;
        }
        .rm-dot.done { background: var(--lime); box-shadow: 0 0 0 4px rgba(31,138,61,.2); }
        .rm-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 3px; }
        .rm-year { font-family: var(--mono); font-size: 12px; font-weight: 800; color: var(--lime); }
        .rm-status { font-family: var(--mono); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--ink2); }
        .rm-task { font-size: 17px; font-weight: 700; color: var(--ink); }

        .founders-row {
          display: flex;
          gap: 28px;
          margin-top: 28px;
        }
        .founder-card {
          background: var(--paper);
          border: 1px solid rgba(31,138,61,.12);
          border-radius: 24px;
          padding: 24px;
          flex: 1;
          text-align: center;
        }
        .founder-card img {
          width: 110px;
          height: 110px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 14px;
          border: 3px solid var(--lime2);
        }
        .founder-card h4 { font-size: 19px; font-weight: 800; color: var(--ink); margin-bottom: 4px; }
        .founder-card span { color: #6a7a6f; }
        .team-quote {
          margin-top: 28px;
          font-size: 18px;
          line-height: 1.45;
          color: var(--ink2);
          font-style: italic;
          border-left: 2px solid var(--lime2);
          padding-left: 16px;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(16,41,26,.45);
          backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .modal-content {
          width: 100%;
          max-width: 580px;
          background: #fff;
          border-radius: 18px;
          padding: 40px;
          position: relative;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 40px 100px rgba(0,0,0,.18);
        }
        .close-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          background: var(--paper);
          border: none;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--ink);
        }
        .modal-header h2 { font-size: 28px; font-weight: 500; letter-spacing: -.03em; margin: 12px 0 6px; color: var(--ink); }
        .modal-header p { font-size: 14px; color: #4a5a4f; margin-bottom: 22px; }
        .apply-form { display: flex; flex-direction: column; gap: 16px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-group label { font-family: var(--mono); font-size: 10.5px; text-transform: uppercase; letter-spacing: .1em; color: var(--ink2); }
        .form-group input, .form-group textarea {
          padding: 12px 14px;
          border-radius: 8px;
          border: 1px solid #d5dcd7;
          background: var(--paper);
          font-family: var(--sans);
          font-size: 14px;
          outline: none;
        }
        .submit-btn { width: 100%; height: 44px; justify-content: center; }
        .success-message { text-align: center; padding: 24px 0; }
        .success-icon {
          width: 68px;
          height: 68px;
          background: rgba(31,138,61,.1);
          color: var(--lime);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 18px;
        }
        .dev-data-box { text-align: left; background: var(--paper); padding: 16px; border-radius: 10px; border: 1px solid #e0e5e0; margin-top: 18px; }
        .dev-data-box h4 { font-family: var(--mono); font-size: 11px; color: #6a7a6f; margin-bottom: 8px; }
        .dev-data-box pre { font-size: 12px; color: var(--ink); overflow-x: auto; }

        /* Responsive <= 820px */
        @media (max-width: 820px) {
          .rk1 { width: 16vw; }
          .rk3 { width: 30vw; top: 70%; }
          .hero-copy { top: 12.5vh; }
          .hero-copy h1 { font-size: clamp(38px, 8vw, 64px); }
          .hud { left: 50%; top: 66%; transform: translateX(-50%); }
          .hero-cap { left: 18px; right: 18px; bottom: 70px; max-width: none; }
          .scroll-hint { right: 18px; bottom: 24px; }
          .cred { left: 18px; top: 11vh; max-width: 80vw; }
          .carbon-card { left: 18px; top: auto; bottom: 6vh; width: 210px; }
          .feats { right: 18px; top: auto; bottom: 6vh; width: 45vw; padding: 4px 10px; }
          .feat-row { font-size: 9.5px; grid-template-columns: 22px 1fr; padding: 8px 0; }
          .feat-arr { display: none; }
          #sol { padding: 50px 18px 70px; }
          .cards { grid-template-columns: 1fr; }
          .sol-card { height: 340px; }
          .stats { grid-template-columns: repeat(2, 1fr); }
          .sol-extra { grid-template-columns: 1fr; }
          .founders-row { flex-direction: column; }
          .form-grid { grid-template-columns: 1fr; }
        }
      `,
        }}
      />
    </div>
  );
};

export default InvestorPage;
