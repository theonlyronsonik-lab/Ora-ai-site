import Header from '../components/Header'
import Footer from '../components/Footer'
export default function How(){
  return (<div><Header /><main className='container' style={{paddingTop:110}}><section className='section'><h2>How it works</h2><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,marginTop:12}}><div className='card'><h4>1. Brief</h4><p>Paste a topic or upload a draft.</p></div><div className='card'><h4>2. Mode</h4><p>Choose tone: Marketing, Casual, Technical.</p></div><div className='card'><h4>3. Enhance</h4><p>Get edits, prompts, and final copy.</p></div></div></section></main><Footer /></div>)}
