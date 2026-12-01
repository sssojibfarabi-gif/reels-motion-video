import {AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig, Easing} from 'remotion';

const BG = '#FFE8D6';
const ACCENT = '#FF4D00';
const DARK = '#1A1A1A';

export const FikraVideo = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const getPhase = () => {
    if (frame < 60) return 0;
    if (frame < 120) return 1;
    if (frame < 180) return 2;
    return 3;
  }
  const phase = getPhase();
  const phaseFrame = frame % 60;

  const entrance = spring({frame: phaseFrame, fps, config: {damping: 12, stiffness: 100}});
  const textY = interpolate(entrance, [0,1], [150, 0]);
  const textScale = interpolate(entrance, [0,1], [0.8, 1]);
  const opacity = interpolate(phaseFrame, [0, 10, 50, 60], [0, 1, 1, 0]);

  const contents = [
    {bengali: 'ডিজাইন করছেন?', english: 'Designing?', sub: 'বিজনেস কার্ড'},
    {bengali: 'সমাধান আছে', english: 'Solution Here', sub: 'সব ডিজাইন এক জায়গায়'},
    {bengali: 'প্রফেশনাল সার্ভিস', english: 'PRO SERVICE', sub: 'অভিজ্ঞ ডিজাইনার'},
    {bengali: 'দ্রুত ডেলিভারি', english: 'FAST DELIVERY', sub: 'fikra.com.bd'},
  ];
  const current = contents[phase];

  const blobScale = interpolate(phaseFrame, [0,30], [1, 1.2], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: 'sans-serif'}}>
      {/* shapes */}
      <div style={{position:'absolute', width:700, height:700, borderRadius:350, border:`50px solid ${ACCENT}`, top:-100, left:-150, transform:`scale(${blobScale})`, opacity:0.12}}/>
      <div style={{position:'absolute', width:500, height:500, borderRadius:250, background:ACCENT, bottom:-50, right:-100, transform:`scale(${blobScale})`}}/>

      {/* top badge */}
      <div style={{position:'absolute', top:120, left:60, background:DARK, color:'white', padding:'12px 24px', borderRadius:100, fontSize:24, letterSpacing:2}}>FIKRA</div>

      <AbsoluteFill style={{justifyContent:'center', alignItems:'center', opacity}}>
        <div style={{transform:`translateY(${textY}px) scale(${textScale})`, textAlign:'center'}}>
          <div style={{fontSize:28, letterSpacing:8, color:ACCENT, fontWeight:700, marginBottom:20}}>{current.english}</div>
          <h1 style={{fontSize:130, fontWeight:900, color:DARK, margin:0, lineHeight:0.9}}>{current.bengali}</h1>
          <div style={{marginTop:30, fontSize:32, background:'white', display:'inline-block', padding:'10px 30px', borderRadius:100, border:`3px solid ${DARK}`}}>{current.sub}</div>
        </div>
      </AbsoluteFill>

      {/* progress bar */}
      <div style={{position:'absolute', bottom:60, left:60, right:60, height:8, background:'rgba(0,0,0,0.1)', borderRadius:10}}>
        <div style={{width:`${(frame/240)*100}%`, height:'100%', background:ACCENT, borderRadius:10}}/>
      </div>
    </AbsoluteFill>
  );
};
