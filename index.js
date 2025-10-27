import Header from '../components/Header'
import Footer from '../components/Footer'
import {useRef,useEffect} from 'react'
export default function Home(){
  const tref = useRef(null)
  useEffect(()=>{const words=['Rewrite.','Humanize.','Inspire.'];let i=0;function type(w,cb){const el=tref.current;if(!el) return;el.textContent='';let j=0;function tick(){if(j<=w.length){el.textContent=w.substring(0,j);j++;setTimeout(tick,60)}else setTimeout(cb,700)}tick()}function run(){type(words[i],()=>{i=(i+1)%words.length;run()})}setTimeout(()=>{if(tref.current) run()},300)},[])
  return (<div><Header /><main className='container'><section className='hero'><div style={{height:24}}/><div style={{display:'flex',gap:24,alignItems:'center'}}><div style={{flex:1}}><h1 className='hero-title'>Ora‑AI — Redefining Creativity with AI</h1><p className='hero-sub'>Your intelligent writing partner — <strong ref={tref}>Rewrite.</strong></p><div style={{marginTop:16}}><a className='btn-primary' href='/features'>Explore Features</a></div></div><div style={{width:380}}><div className='card'><strong>Live preview</strong><p style={{color:'#cfc3ff'}}>Concise intro optimized for engagement.</p></div></div></div></section></main><Footer /></div>)}
