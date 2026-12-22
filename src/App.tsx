import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Heart, Music2, Pause, Play, RotateCcw, Volume2, VolumeX, Sparkles, ChevronDown } from 'lucide-react';
import { config } from './config';

type Scene = 'intro' | 'year' | 'letter' | 'surprises' | 'celebrate' | 'final';
declare global { interface Window { YT?: any; onYouTubeIframeAPIReady?: () => void } }

export default function App() {
  const [scene, setScene] = useState<Scene>('intro');
  const [started, setStarted] = useState(false);
  const [musicReady, setMusicReady] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [volume, setVolume] = useState(55);
  const [muted, setMuted] = useState(false);
  const [openCard, setOpenCard] = useState<number | null>(null);
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const [typing, setTyping] = useState(true);
  const playerRef = useRef<any>(null);
  const playerHostRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const initPlayer = useCallback(() => {
    if (!window.YT?.Player || playerRef.current) return;
    playerRef.current = new window.YT.Player(playerHostRef.current, {
      height: '200', width: '200', videoId: config.youtubeVideoId,
      playerVars: { autoplay: 0, controls: 0, playsinline: 1, rel: 0, modestbranding: 1 },
      events: {
        onReady: (event: any) => { setMusicReady(true); setMusicError(false); event.target.setVolume(volume); },
        onStateChange: (event: any) => setMusicPlaying(event.data === window.YT?.PlayerState?.PLAYING),
        onError: () => setMusicError(true)
      }
    });
  }, [volume]);

  useEffect(() => {
    if (window.YT?.Player) { initPlayer(); return; }
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script'); script.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(script);
    }
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { previous?.(); initPlayer(); };
    return () => { window.onYouTubeIframeAPIReady = previous; };
  }, [initPlayer]);

  useEffect(() => { if (playerRef.current?.setVolume) playerRef.current.setVolume(muted ? 0 : volume); }, [volume, muted]);
  useEffect(() => {
    if (scene === 'letter' && visibleParagraphs < config.letter.length && typing) {
      const timer = window.setTimeout(() => setVisibleParagraphs(v => Math.min(v + 1, config.letter.length)), shouldReduceMotion ? 30 : 1500);
      return () => window.clearTimeout(timer);
    }
  }, [scene, visibleParagraphs, typing, shouldReduceMotion]);

  const startExperience = () => {
    setStarted(true);
    if (playerRef.current?.playVideo) { playerRef.current.playVideo(); }
    else setMusicError(true);
    setScene('year');
  };
  const toggleMusic = () => {
    if (!playerRef.current) { setMusicError(true); return; }
    if (musicPlaying) playerRef.current.pauseVideo(); else playerRef.current.playVideo();
  };
  const goToLetter = () => { setVisibleParagraphs(0); setTyping(true); setScene('letter'); };
  const skipTyping = () => { setTyping(false); setVisibleParagraphs(config.letter.length); };
  const replay = () => { setScene('intro'); setStarted(false); setOpenCard(null); setVisibleParagraphs(0); setTyping(true); };

  const yearTarget = new Date(2027, 0, 1, 0, 0, 0).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(id); }, []);
  const remaining = Math.max(0, yearTarget - now);
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  return <main className="app-shell">
    <div className="sky" aria-hidden="true"><div className="stars"/><div className="glow glow-one"/><div className="glow glow-two"/><div className="shooting-star"/></div>
    <div className="grain" aria-hidden="true" />
    <div className="player-host" ref={playerHostRef} aria-hidden="true" />
    <header className="topbar"><span className="brand">JAMEELA <i>✦</i> 2027</span><div className="music-control">
      <button className="icon-button" onClick={toggleMusic} aria-label={musicPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}>{musicPlaying ? <Pause size={16}/> : <Play size={16}/>}</button>
      <button className="icon-button volume-toggle" onClick={() => setMuted(v => !v)} aria-label="كتم الصوت">{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}</button>
      <input aria-label="مستوى الصوت" type="range" min="0" max="100" value={volume} onChange={e => setVolume(Number(e.target.value))}/>
    </div></header>

    <AnimatePresence mode="wait">
      {scene === 'intro' && <motion.section key="intro" className="scene intro" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,y:-18}} transition={{duration:1}}>
        <motion.div className="intro-ornament" initial={{scale:.5,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:1.5}}><span>✧</span></motion.div>
        <motion.p className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.6}}>A LITTLE SURPRISE FOR YOU</motion.p>
        <motion.h1 className="hero-name" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.8,duration:1}}>جميلة</motion.h1>
        <motion.div className="gold-line" initial={{scaleX:0}} animate={{scaleX:1}} transition={{delay:1.2,duration:1}} />
        <motion.p className="intro-copy" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.5}}>{config.introLine}</motion.p>
        <motion.button className="primary-button" onClick={startExperience} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:1.9}} whileTap={{scale:.97}}>افتحي مفاجأتكِ <Heart size={17} fill="currentColor"/></motion.button>
        <p className="micro-note">صُنعت بحب لبداية سنة جديدة</p>
      </motion.section>}

      {scene === 'year' && <motion.section key="year" className="scene year-scene" initial={{opacity:0,scale:.98}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:.8}}>
        <motion.p className="eyebrow" initial={{opacity:0}} animate={{opacity:1}}>A NEW CHAPTER BEGINS</motion.p>
        <motion.h2 className="year-number" initial={{opacity:0,scale:.7,filter:'blur(12px)'}} animate={{opacity:1,scale:1,filter:'blur(0px)'}} transition={{duration:1.2}}>2027</motion.h2>
        <p className="year-message">{config.shortLine}</p>
        {remaining > 0 ? <div className="countdown" aria-label="الوقت المتبقي لبداية 2027">
          {[['يوم',days],['ساعة',hours],['دقيقة',minutes],['ثانية',seconds]].map(([label,value]) => <div className="count-unit" key={label}><strong>{String(value).padStart(2,'0')}</strong><span>{label}</span></div>)}
        </div> : <p className="welcome-2027">أهلاً بأجمل بداية ✨</p>}
        <div className="envelope-wrap"><button className="envelope" onClick={goToLetter} aria-label="افتحي الرسالة"><span className="envelope-back"/><span className="envelope-letter"><Heart size={23}/></span><span className="envelope-front"/><span className="envelope-seal">♥</span></button><span className="envelope-hint">اضغطي على الظرف حتى تفتحين رسالتج</span></div>
      </motion.section>}

      {scene === 'letter' && <motion.section key="letter" className="scene letter-scene" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:.7}}>
        <p className="eyebrow">A LETTER FROM THE HEART</p><h2 className="section-title">إلى جميلتي <span>♡</span></h2>
        <div className="letter-card"><div className="card-corner">✧</div>
          {config.letter.slice(0,visibleParagraphs).map((paragraph,index)=><motion.p className="letter-paragraph" key={index} initial={shouldReduceMotion?false:{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.7}}>{paragraph}</motion.p>)}
          {visibleParagraphs < config.letter.length && <div className="typing-dots" aria-label="جاري إظهار الرسالة"><i/><i/><i/></div>}
          <div className="letter-actions">{visibleParagraphs < config.letter.length ? <button className="text-button" onClick={skipTyping}>عرض الرسالة كاملة <ArrowLeft size={15}/></button> : <button className="primary-button small" onClick={()=>setScene('surprises')}>وبعد عندي إلك مفاجأة <Sparkles size={16}/></button>}{visibleParagraphs < config.letter.length && <button className="text-button" onClick={()=>setTyping(v=>!v)}>{typing?'إيقاف الحركة':'متابعة الحركة'}</button>}</div>
        </div>
      </motion.section>}

      {scene === 'surprises' && <motion.section key="surprises" className="scene surprise-scene" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
        <p className="eyebrow">THREE LITTLE THOUGHTS</p><h2 className="section-title">وبعد عندي إلك مفاجأة...</h2><p className="section-subtitle">كل بطاقة بيها كلمة صغيرة من القلب.</p>
        <div className="surprise-grid">{config.surprises.map((card,index)=><motion.button key={card.title} className={`surprise-card ${openCard===index?'is-open':''}`} onClick={()=>setOpenCard(openCard===index?null:index)} whileTap={{scale:.97}} layout>
          <span className="card-number">0{index+1}</span><span className="surprise-icon">{index===0?'✧':index===1?'♡':'∞'}</span><strong>{card.title}</strong><AnimatePresence>{openCard===index && <motion.span className="surprise-text" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}>{card.text}</motion.span>}</AnimatePresence><span className="card-tap">{openCard===index?'اضغطي للإغلاق':'اضغطي حتى تكتشفين'}</span>
        </motion.button>)}</div>
        <button className="primary-button" onClick={()=>setScene('celebrate')}>للحظة الأجمل <Sparkles size={16}/></button>
      </motion.section>}

      {scene === 'celebrate' && <motion.section key="celebrate" className="scene celebrate-scene" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} exit={{opacity:0}}>
        <div className="celebration-orbit"><span>✦</span><span>✧</span><span>·</span><span>✧</span><span>✦</span></div>
        <p className="eyebrow">A WISH FOR YOUR YEAR</p><h2 className="year-number celebration-number">2027</h2><p className="celebrate-line">2027.. يا رب تكون سنة تشبه جمال قلبج.</p>
        <button className="primary-button" onClick={()=>setScene('final')}>كمّلي المفاجأة <Heart size={16} fill="currentColor"/></button>
      </motion.section>}

      {scene === 'final' && <motion.section key="final" className="scene final-scene" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
        <motion.div className="final-heart" animate={shouldReduceMotion?{}:{scale:[1,1.08,1]}} transition={{duration:2.2,repeat:Infinity}}><Heart size={35} fill="currentColor"/></motion.div>
        <p className="eyebrow">WITH LOVE, ALWAYS</p><h2 className="final-line">كل سنة وإنتِ أجمل أقداري.</h2><p className="final-name">جميلتي.. جميلة <span>❤️</span></p><p className="final-subline">وكل سنة تجي، أتمنى أكون وياج.</p>
        <button className="outline-button" onClick={replay}><RotateCcw size={16}/> إعادة التجربة</button>
      </motion.section>}
    </AnimatePresence>

    {scene !== 'intro' && <button className="back-to-top" onClick={()=>setScene(scene==='final'?'surprises':scene==='celebrate'?'surprises':scene==='surprises'?'letter':scene==='letter'?'year':'intro')} aria-label="رجوع"><ChevronDown size={18}/></button>}
    {musicError && <div className="music-notice" role="status">قد لا يسمح YouTube بالتشغيل حالياً. جرّبي زر التشغيل بالأعلى أو افتحي الأغنية من <a href={config.songUrl} target="_blank" rel="noreferrer">هنا</a>.</div>}
    {!musicReady && started && !musicError && <div className="music-notice">جاري تجهيز مشغّل الأغنية… إذا ما اشتغلت، اضغطي زر التشغيل بالأعلى.</div>}
    <footer className="footer"><span>JAMEELA 2027</span><span>MADE WITH <Heart size={10} fill="currentColor"/> IN MIND</span></footer>
  </main>;
}
