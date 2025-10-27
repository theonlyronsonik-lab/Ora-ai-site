import Header from '../components/Header'
import Footer from '../components/Footer'
export default function Features(){
  return (<div><Header /><main className='container' style={{paddingTop:110}}><section className='section'><h2>Features</h2><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,marginTop:12}}><div className='card'><h4>AI Article Writer</h4><p>Generate outlines and full articles.</p></div><div className='card'><h4>Humanizer</h4><p>Make AI text sound natural.</p></div><div className='card'><h4>Prompt Assistant</h4><p>Best prompts for your idea.</p></div></div></section></main><Footer /></div>)}
