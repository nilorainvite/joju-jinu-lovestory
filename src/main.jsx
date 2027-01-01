import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, CalendarDays, Clock3, Music2, Volume2, VolumeX, Heart, ArrowDown, Navigation, Share2, Sparkles } from 'lucide-react';
import './style.css';

const MAP_URL = 'https://maps.app.goo.gl/ZYkgJQoNWFPSYtAW6?g_st=iw';
const EVENT_DATE = new Date('2027-01-04T23:30:00+05:30');
const photos = [
  { src: '/images/couple-walk.webp', alt: 'Joju and Jinu walking hand in hand in a green garden', className: 'photo-tall' },
  { src: '/images/couple-closeup.jpg', alt: 'A close and tender moment between Joju and Jinu', className: 'photo-close' },
  { src: '/images/couple-river-wide.jpg', alt: 'Joju and Jinu sitting beside a quiet stream', className: 'photo-wide' },
  { src: '/images/couple-by-river.jpg', alt: 'Joju and Jinu standing together by the water', className: 'photo-tall' },
  { src: '/images/couple-portrait.jpg', alt: 'Joju and Jinu holding a bouquet of white flowers', className: 'photo-portrait' },
  { src: '/images/couple-flowers.jpg', alt: 'Joju and Jinu sharing a happy moment with flowers', className: 'photo-portrait' },
];
function countdown(){ const diff = Math.max(0, EVENT_DATE.getTime() - Date.now()); return { days: Math.floor(diff/86400000), hours: Math.floor(diff/3600000)%24, minutes: Math.floor(diff/60000)%60, seconds: Math.floor(diff/1000)%60 }; }
function App(){
  const [opened,setOpened] = useState(false); const [playing,setPlaying] = useState(false); const [muted,setMuted] = useState(false); const [left,setLeft] = useState(countdown()); const audio = useRef(null);
  useEffect(()=>{ const id=setInterval(()=>setLeft(countdown()),1000); return ()=>clearInterval(id); },[]);
  const openInvitation = () => {
    setOpened(true);
    const player = audio.current;
    if (!player) return;
    player.volume = 1;
    player.muted = false;
    const start = player.play();
    if (start && typeof start.then === 'function') {
      start.then(() => setPlaying(true)).catch((error) => {
        console.warn('Music playback was blocked:', error);
        setPlaying(false);
      });
    }
  };
  const toggleMusic = async()=>{ if(!audio.current) return; try { if(playing){audio.current.pause();setPlaying(false);} else {await audio.current.play();setPlaying(true);} } catch {setPlaying(false);} };
  const share = async()=>{ const data={title:'Joju & Jinu — Engagement',text:'Join us to celebrate the engagement of Joju & Jinu on 4 January 2027 at 11:30 PM.',url:window.location.href}; if(navigator.share){try{await navigator.share(data)}catch{}} else if(navigator.clipboard){await navigator.clipboard.writeText(data.text+' '+data.url); alert('Invitation text copied.');} };
  return <>
    <audio ref={audio} src="/song.mp3" loop preload="auto" onEnded={()=>setPlaying(false)} />
    {opened && <div className="petal-global" aria-hidden="true">{Array.from({length:30},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${i*-0.83}s`,animationDuration:`${9+(i%6)*1.5}s`,width:`${7+(i%4)*3}px`,height:`${12+(i%4)*4}px`}}/>)}</div>}
    <button className="music-control" onClick={toggleMusic} aria-label={playing?'Pause music':'Play music'}><Music2 size={17}/><span>{playing?'Pause music':'Play our song'}</span>{playing?<Volume2 size={16}/>:<VolumeX size={16}/>}</button>
    <AnimatePresence>
      {!opened && <motion.div className="intro intro-cinematic" initial={{opacity:1}} exit={{opacity:0,scale:1.04,filter:'blur(8px)'}} transition={{duration:1.15,ease:[.22,.61,.36,1]}}>
        <motion.div className="intro-photo" initial={{scale:1.12}} animate={{scale:1}} transition={{duration:2.2,ease:'easeOut'}} />
        <div className="intro-vignette" />
        <motion.div className="intro-frame" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{delay:.25,duration:1.1}} />
        <div className="intro-content cinematic-content">
          <motion.p className="eyebrow intro-kicker" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.45}}>A MOMENT TO REMEMBER</motion.p>
          <motion.div className="intro-flourish" initial={{scaleX:0}} animate={{scaleX:1}} transition={{delay:.75,duration:1}} />
          <motion.p className="script intro-prelude" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.8,duration:1}}>With love, we invite you to</motion.p>
          <motion.h1 className="intro-names" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:1.05,duration:1.15}}>Joju <i>&</i> Jinu</motion.h1>
          <motion.p className="intro-date" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.45}}>04 · 01 · 2027 <span>—</span> 11:30 PM</motion.p>
          <motion.button className="open-button cinematic-open" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:1.7}} onClick={openInvitation}><span className="open-dot"/> STEP INTO OUR STORY <span className="open-arrow">↗</span></motion.button>
          <motion.p className="intro-footnote" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2}}>KALLARACKAL AUDITORIUM · VELLAYAMKUDY</motion.p>
        </div>
      </motion.div>}
    </AnimatePresence>
    <main className={opened?'site site-visible':'site'}>
      <section className="hero">
        <div className="hero-image"/>
        <div className="hero-shade"/>
        <div className="hero-copy">
          <div className="eyebrow light">TOGETHER WITH THEIR FAMILIES</div>
          <p className="script hero-script">A promise, a beginning, a forever</p>
          <h1>Joju <span>&</span><br/>Jinu</h1>
          <div className="hero-rule"><i/></div>
          <p className="hero-date">MONDAY <b>·</b> 04 JANUARY 2027 <b>·</b> 11:30 PM</p>
          <p className="hero-invite">joyfully invite you to celebrate their engagement</p>
          <a href="#celebration" className="scroll-cue">DISCOVER OUR DAY <ArrowDown size={15}/></a>
        </div>
        <span className="hero-vertical">A CELEBRATION OF LOVE · 2027</span>
      </section>
      <section className="welcome section-pad" id="celebration">
        <div className="ornament">✳</div><p className="eyebrow">WITH FULL HEARTS</p>
        <h2>Two hearts.<br/><em>One beautiful</em> beginning.</h2>
        <p className="welcome-text">Some moments become memories. Some promises become a lifetime. We would be delighted to have you with us as we take this special step together.</p>
        <div className="signature script">Joju & Jinu</div>
      </section>
      <section className="gallery-section">
        <div className="gallery-heading"><p className="eyebrow">LITTLE MOMENTS, BIG LOVE</p><h2>Our favourite <em>kind of forever.</em></h2></div>
        <div className="editorial-gallery">
          {photos.map((p,i)=><motion.figure key={p.src} className={`editorial-photo editorial-photo-${i+1}`} initial={{opacity:0,y:30,scale:.98}} whileInView={{opacity:1,y:0,scale:1}} viewport={{once:true,amount:.12}} transition={{duration:.75,delay:(i%3)*.1}}>
            <img src={p.src} alt={p.alt} loading="lazy"/>
            <figcaption><span>JOJU & JINU</span><b>0{i+1}</b></figcaption>
          </motion.figure>)}
          <div className="gallery-side-note"><span className="gallery-line"/><span>THE LITTLE THINGS<br/>WE WANT TO REMEMBER</span><span className="gallery-side-script script">Moments in bloom</span></div>
        </div>
      </section>
      <section className="countdown-section section-pad"><p className="eyebrow">THE MOMENT IS GETTING CLOSER</p><h2>Counting down to <em>our day</em></h2><div className="countdown">{Object.entries(left).map(([label,value])=><div className="count-cell" key={label}><strong>{String(value).padStart(2,'0')}</strong><span>{label}</span></div>)}</div><p className="count-note">Until Monday, 4 January 2027 · 11:30 PM IST</p></section>
      <section className="event-section">
        <div className="event-photo"/><div className="event-panel"><p className="eyebrow">SAVE THE DATE</p><h2>The <em>celebration</em></h2><div className="event-detail"><CalendarDays/><div><span>WHEN</span><strong>Monday, 04 January 2027</strong></div></div><div className="event-detail"><Clock3/><div><span>TIME</span><strong>11:30 PM</strong></div></div><div className="event-detail"><MapPin/><div><span>WHERE</span><strong>Kallarackal Auditorium</strong><small>Vellayamkudy</small></div></div><a className="map-button" href={MAP_URL} target="_blank" rel="noreferrer"><Navigation size={16}/> GET DIRECTIONS</a><p className="reception-note">Reception to follow</p></div>
      </section>
      <section className="closing section-pad"><div className="closing-flower">✿</div><p className="eyebrow">YOUR PRESENCE IS OUR PRESENT</p><h2>Come share in<br/><em>our happiness.</em></h2><p>We look forward to celebrating this special beginning with you. Your love and blessings will make our day even more meaningful.</p><div className="closing-names script">Joju & Jinu</div><button className="share-button" onClick={share}><Share2 size={16}/> SHARE THE INVITATION</button></section>
      <section className="story-credit">
        <div className="naithan-lockup" role="img" aria-label="Naithan Wedding Stories">
          <svg className="naithan-emblem" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="51" fill="none" stroke="currentColor" strokeWidth="2"/>
            <path d="M60 9 C91 27 100 43 111 60 C91 93 77 101 60 111 C29 93 20 77 9 60 C29 27 43 19 60 9Z" fill="none" stroke="currentColor" strokeWidth="2"/>
            <path d="M60 9 C38 38 38 82 60 111 M9 60 C38 38 82 38 111 60 M9 60 C38 82 82 82 111 60 M60 9 C82 38 82 82 60 111" fill="none" stroke="currentColor" strokeWidth="2"/>
            <path d="M60 27 C80 41 80 79 60 93 C40 79 40 41 60 27Z M27 60 C41 40 79 40 93 60 C79 80 41 80 27 60Z" fill="none" stroke="currentColor" strokeWidth="2"/>
            <circle cx="60" cy="60" r="12" fill="none" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <span className="naithan-wordmark">NAITHAN</span>
          <span className="naithan-submark">WEDDING STORIES</span>
        </div>
        
        <p className="eyebrow">THE ART OF KEEPING MOMENTS</p>
        <h2>Beautifully captured.<br/><em>Forever remembered.</em></h2>
        <p className="story-credit-copy">Weaving elegance into every moment, your celebrations immortalized by Naithan Wedding Stories.</p>
        <a className="story-instagram" href="https://www.instagram.com/naithanweddingstory" target="_blank" rel="noopener noreferrer" aria-label="Explore Naithan Wedding Story on Instagram"><span className="story-instagram-icon">◎</span> EXPLORE NAITHAN WEDDING STORY <span aria-hidden="true">↗</span></a>
        <a className="story-phone" href="tel:+918075269110">For enquiries · +91 80752 69110</a>
      </section>
      <footer><span className="footer-mark">N</span><span>MADE WITH LOVE BY <b>NILORA</b></span><span>© 2027 JOJU & JINU</span></footer>
    </main>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
