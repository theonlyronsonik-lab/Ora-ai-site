import Link from 'next/link'
export default function Header(){
  return (
    <header className='header'>
      <div className='container header-inner'>
        <div className='brand'><img src='/logo.svg' alt='Ora-AI'/><strong>Ora‑AI</strong></div>
        <nav className='nav'>
          <Link href='/'><a>Home</a></Link>
          <Link href='/features'><a style={{marginLeft:12}}>Features</a></Link>
          <Link href='/how'><a style={{marginLeft:12}}>How</a></Link>
          <Link href='/pricing'><a style={{marginLeft:12}}>Pricing</a></Link>
          <Link href='/contact'><a style={{marginLeft:12}}>Contact</a></Link>
        </nav>
      </div>
    </header>
  )
}
