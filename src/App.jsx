import { useState } from 'react'
import logo from './assets/logo.svg'
import './intro.css'
import WaveBackground from './components/WaveBackground'

const gradient = 'bg-gradient-to-r from-gleba-blue via-gleba-pink to-gleba-orange'

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
    {children}
  </svg>
)

const icons = {
  web: (
    <Icon>
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12h19" />
        <path d="M12 2.5c2.6 2.6 4 5.8 4 9.5s-1.4 6.9-4 9.5c-2.6-2.6-4-5.8-4-9.5s1.4-6.9 4-9.5Z" />
      </g>
    </Icon>
  ),
  instagram: (
    <Icon>
      <g fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
      </g>
      <circle cx="17.2" cy="6.8" r="1.3" fill="currentColor" />
    </Icon>
  ),
  whatsapp: (
    <Icon>
      <path
        fill="currentColor"
        d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2Zm5.8 14.07c-.25.7-1.45 1.33-2 1.4-.52.07-1.17.1-1.9-.12a16 16 0 0 1-1.72-.64c-3.03-1.31-5-4.37-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.57c.18 0 .43-.07.67.52.25.6.85 2.09.93 2.24.07.15.12.33.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.09 1.31 2.39 1.46.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z"
      />
    </Icon>
  ),
  facebook: (
    <Icon>
      <path
        fill="currentColor"
        d="M24 12a12 12 0 1 0-13.9 11.85v-8.39H7.08V12h3.02V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.52c-1.49 0-1.96.93-1.96 1.88V12h3.34l-.53 3.47h-2.81v8.39A12 12 0 0 0 24 12Z"
      />
    </Icon>
  ),
}

const links = [
  { id: 'web', label: 'gleba.ar', href: 'https://gleba.ar', name: 'Sitio web' },
    {
    id: 'instagram',
    label: 'estudio.gleba',
    href: 'https://www.instagram.com/estudio.gleba/',
    name: 'Instagram',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/5491164739883',
    name: 'WhatsApp',
  },
  {
    id: 'facebook',
    label: 'Estudio Gleba',
    href: 'https://www.facebook.com/profile.php?id=61597175966357',
    name: 'Facebook',
  },
]

export default function App() {
  const [mostrarSplash, setMostrarSplash] = useState(true)

  return (
    <div className="intro">
      <WaveBackground />

      {mostrarSplash && (
        <div
          className="splash"
          aria-hidden="true"
          onAnimationEnd={(e) => {
            if (e.animationName === 'splashOut') setMostrarSplash(false)
          }}
        >
          <div className="logo-wrap">
            <img src={logo} alt="" className="logo" />
          </div>
        </div>
      )}

      <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-16">
        
        <img
          src={logo}
          alt="Estudio Gleba"
          className="page-logo relative -top-4 mb-5 h-auto w-20 sm:-top-6 sm:mb-6 sm:w-24"
        />

        <h1 className="text-center font-display text-[2rem] font-normal leading-tight sm:text-4xl">
          <span className="mask">
            <span style={{ '--i': 0 }}>Puedes seguirnos en</span>
          </span>
          <span className="mask">
            <span style={{ '--i': 1 }}>nuestras redes</span>
          </span>
        </h1>

        <div className={`rule mt-5 h-[2px] w-36 rounded-full ${gradient}`} />

        <ul className="mt-12 flex flex-col gap-5">
          {links.map(({ id, label, href, name }, n) => (
            <li key={id} style={{ '--n': n }}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}: ${label}`}
                className="group flex items-center gap-4"
              >
                <span className="ico flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-200 group-hover:scale-110">
                  {icons[id]}
                </span>

                <span
                  className={`pill rounded-lg p-[1.5px] transition-[filter,transform] duration-200 group-hover:brightness-125 group-active:scale-95 ${gradient}`}
                >
                  <span className="pill-label block min-w-[10.5rem] rounded-[calc(0.5rem-1.5px)] bg-gleba-bg px-3 py-[5px] text-[15px] font-medium leading-[1.4]">
                    {label}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
