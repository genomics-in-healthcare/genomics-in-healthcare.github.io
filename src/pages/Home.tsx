import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { siteConfig } from '../data/navigation'
import './Home.css'

const Home: FC = () => {
  const [expanded, setExpanded] = useState(false)
  const [revealing, setRevealing] = useState(false)
  const introRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const heroBackground = siteConfig.static('img/logo/homepage_background_ivory.png')

  const scrollToDetails = (animate = true) => {
    const details = detailsRef.current
    if (!details) return
    details.focus({ preventScroll: true })
    window.scrollTo({
      top: details.getBoundingClientRect().top + window.scrollY - 80,
      behavior: !animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
  }

  useLayoutEffect(() => {
    if (expanded) scrollToDetails(false)
  }, [expanded])

  const revealDetails = useCallback(() => {
    if (expanded || revealing) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setExpanded(true)
    } else {
      setRevealing(true)
    }
  }, [expanded, revealing])

  useEffect(() => {
    if (!revealing) return
    const timer = window.setTimeout(() => {
      setExpanded(true)
      setRevealing(false)
    }, 650)
    return () => window.clearTimeout(timer)
  }, [revealing])

  useEffect(() => {
    const intro = introRef.current
    if (!intro || expanded) return
    let downwardDistance = 0
    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return
      if (revealing) {
        event.preventDefault()
        return
      }
      if (event.deltaY <= 0 || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        downwardDistance = 0
        return
      }
      // Let short screens scroll through the mission before revealing the next section.
      const hero = intro.querySelector<HTMLElement>('.hero-section')
      if (hero && hero.scrollTop + hero.clientHeight < hero.scrollHeight - 2) return
      event.preventDefault()
      downwardDistance += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? intro.clientHeight : 1)
      if (downwardDistance >= 40) revealDetails()
    }
    intro.addEventListener('wheel', handleWheel, { passive: false })
    return () => intro.removeEventListener('wheel', handleWheel)
  }, [expanded, revealing, revealDetails])
  
  const fundingLogos = [
    { src: siteConfig.static('img/logo/hksar.png'), alt: 'Hong Kong SAR' },
    { src: siteConfig.static('img/logo/rgc.png'), alt: 'RGC' },
    { src: siteConfig.static('img/logo/nsfc.png'), alt: 'NSFC' },
    { src: siteConfig.static('img/logo/hkjcct.png'), alt: 'Hong Kong Jockey Club Charities Trust' }
  ]

  return (
    <div className="home-experience" data-expanded={expanded}>
      <div className={`home-intro${revealing ? ' home-intro--revealing' : ''}`} ref={introRef} style={{ backgroundImage: `url('${heroBackground}')` }}>
      {/* Hero Section */}
      <section 
        className="hero-section" 
        style={{
          backgroundImage: `url('${heroBackground}')`
        }}
      >
        <div className="home-intro__text">
          <div className="home-intro__brand">
            <img
              className="home-intro__logo"
              src={siteConfig.static('img/logo/logo.png')}
              alt="JC STEM Lab"
            />
            <div className="home-intro__brand-copy">
              <div className="home-intro__brand-label">Hong Kong JC STEM Lab</div>
              <div className="home-intro__brand-name">Genomics and AI in Healthcare</div>
            </div>
          </div>
          <h1 style={{
            fontSize: '23px',
            fontWeight: 400,
            margin: 0,
            lineHeight: 1.75,
            color: '#334155',
            textShadow: '1px 1px 2px rgba(0,0,0,0.06)',
            textAlign: 'justify',
            textAlignLast: 'left',
            width: '100%',
            display: 'block',
            fontFamily: 'var(--site-font)',
            letterSpacing: '0.02em',
            wordWrap: 'break-word',
            overflowWrap: 'break-word',
            hyphens: 'auto'
          }}>
            Our mission is to <span style={{ color: 'var(--site-link-red)' }}>advance AI and genomic technologies to enable personalized diagnosis and treatment for complex diseases</span>, especially cancer and neuropsychiatric disorders like depression and schizophrenia. We focus on developing and combining AI with biological techniques, including reliable, explainable machine learning and single-cell spatial transcriptomics. Our research is highly interdisciplinary, spanning AI, data science, molecular biology, genetics, genomics, and neuroscience
          </h1>
        </div>
      </section>
      <div className="home-intro__reveal">
        <button
          type="button"
          className="home-intro__arrow"
          aria-label="Explore the laboratory"
          aria-expanded={expanded}
          aria-controls="home-details"
          title="Explore the laboratory"
          onClick={() => expanded ? scrollToDetails() : revealDetails()}
        >
          <span className="home-intro__chevrons" aria-hidden="true">
            <span></span>
          </span>
        </button>
      </div>
      </div>

      <div id="home-details" className="home-details" ref={detailsRef} hidden={!expanded} tabIndex={-1}>

      {/* Main Content */}
      <div className="md-main-content" style={{ marginTop: 0, position: 'relative', zIndex: 2, paddingTop: 0 }}>
        
        {/* Interdisciplinary Research Section */}
        <section className="lab-description-section" style={{ margin: '24px 0 8px 0', position: 'relative' }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            width: '100%',
            maxWidth: '1000px',
            marginLeft: 'auto',
            marginRight: 'auto',
            paddingLeft: 'clamp(16px, 2.5vw, 32px)',
            paddingRight: 'clamp(16px, 2.5vw, 32px)',
            boxSizing: 'border-box'
          }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: 600,
              margin: 0,
              color: '#334155',
              position: 'relative',
              textAlign: 'center',
              lineHeight: 1.75
            }}>
              <span style={{
                position: 'relative',
                zIndex: 1,
                background: '#f8f9fa',
                padding: 0,
                lineHeight: 1.75
              }}>
                Our Laboratory combines:
              </span>
            </h2>
            <ul className="lab-summary-list">
              <li>A computational biology lab (Dry Lab)</li>
              <li>A molecular biology lab (Wet Lab)</li>
            </ul>
          </div>
        </section>

        <section className="lab-facility-card" aria-label="Dry Lab">
          <div className="lab-facility-description">
            <h3><strong>Dry Lab</strong></h3>
            <ul>
              <li>Features a high-performance computing setup, including GPU and CPU clusters, large disk arrays, and filer servers</li>
            </ul>
          </div>
        {/* Dry Lab Images */}
        <div className="lab-images lab-facility-images--dry">
          <img 
            src={siteConfig.static('img/home_server.jpg')}
            alt="Data Center - CPU and GPU clusters" 
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}
          />
          <img 
            src={siteConfig.static('img/home_office.jpg')}
            alt="Office Workspace - Computational Biology Lab" 
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}
          />
        </div>
        </section>

        <section className="lab-facility-card" aria-label="Wet Lab">
        {/* Wet Lab Description */}
        <div className="lab-facility-description">
          <h3><strong>Wet Lab</strong></h3>
          <ul>
            <li>Equipped for molecular biology research and animal study, including high-throughput sequencers</li>
          </ul>
        </div>

        {/* Wet Lab Images */}
        <div className="lab-images lab-facility-images--wet">
          <img 
            src={siteConfig.static('img/home_wet_lab.jpg')}
            alt="Wet Lab - Molecular Biology Research Facility 1" 
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}
          />
          <img 
            src={siteConfig.static('img/home_wet_sequence.jpg')}
            alt="Wet Lab - Molecular Biology Research Facility 2" 
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}
          />
          <img 
            src={siteConfig.static('img/home_wet_equipment.jpg')}
            alt="Wet Lab - Molecular Biology Research Facility 3" 
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}
          />
        </div>
        </section>
      </div>

      {/* Funding Partners Section */}
      <section style={{
        margin: 0,
        position: 'relative',
        background: '#f8f9fa',
        padding: '16px 0'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 clamp(16px, 2.5vw, 32px)',
          boxSizing: 'border-box'
        }}>
          <h2 className="funding-title" style={{
            fontSize: '20px',
            fontWeight: 600,
            margin: '0 0 12px 0',
            color: '#334155',
            textAlign: 'center'
          }}>
            Research Supported By
          </h2>
          <div className="funding-partners" style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px'
          }}>
            {fundingLogos.map((logo, index) => (
              <img 
                key={index}
                src={logo.src} 
                alt={logo.alt} 
                style={{
                  height: '40px',
                  width: 'auto',
                  margin: '2px',
                  display: 'inline-block',
                  filter: 'grayscale(0%)',
                  opacity: 0.9,
                  transition: 'opacity 0.3s ease'
                }}
              />
            ))}
          </div>
        </div>
      </section>
      </div>
    </div>
  )
}

export default Home

