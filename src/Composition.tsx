import {AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig} from 'remotion';
const BG = '#FFE8D6'; const ACCENT = '#FF4D00'; const DARK = '#1A1A1A';
export const FikraVideo = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const phase = frame < 60 ? 0 : frame < 120 ? 1 : frame < 180 ? 2 : 3;
  const phaseFrame = frame % 60;
  const entrance = spring({frame: phaseFrame, fps, config: {damping: 12}});
  const y = interpolate(entrance, [0,1], [150, 0]);
  const opacity = interpolate(phaseFrame, [0, 10, 50, 60], [0, 1, 1, 0]);
  const contents = [
    {en: 'Designing?', bn: 'ডিজাইন করছেন?', sub: 'বিজনেস কার্ড'},
    {en: 'Solution Here', bn: 'সমাধান আছে', sub: 'সব ডিজাইন এক জায়গায়'},
    {en: 'PRO SERVICE', bn: 'প্রফেশনাল সার্ভিস', sub: 'অভিজ্ঞ ডিজাইনার'},
    {en: 'FAST DELIVERY', bn: 'দ্রুত ডেলিভারি', sub: 'fikra.com.bd'},
  ];
  const cur = contents[phase];
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <div style={{position:'absolute', width:700, height:700, borderRadius:350, border:`50px solid ${ACCENT}`, top:-100, left:-150, opacity:0.12}}/>
      <div style={{position:'absolute', width:500, height:500, borderRadius:250, background:ACCENT, bottom:-50, right:-100}}/>
      <div style={{position:'absolute', top:120, left:60, background:DARK, color:'white', padding:'12px 24px', borderRadius:100}}>FIKRA</div>
      <AbsoluteFill style={{justifyContent:'center', alignItems:'center', opacity}}>
        <div style={{transform:`translateY(${y}px)`, textAlign:'center'}}>
          <div style={{fontSize:28, color:ACCENT, fontWeight:700}}>{cur.en}</div>
          <h1 style={{fontSize:120, fontWeight:900, margin:0}}>{cur.bn}</h1>
          <div style={{marginTop:20, background:'white', padding:'10px 30px', borderRadius:100, border:`3px solid ${DARK}`, display:'inline-block'}}>{cur.sub}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
