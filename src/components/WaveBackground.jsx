import heroLeft from '../assets/waves/hero-wave-left.svg?raw'
import heroRight from '../assets/waves/hero-wave-right.svg?raw'
import pinkLeft from '../assets/waves/clients-pink-wave.svg?raw'
import pinkRight from '../assets/waves/clients-pink-wave-right.svg?raw'
import '../waves.css'

function parse(raw) {
  const doc = new DOMParser().parseFromString(raw, 'image/svg+xml')
  const grad = doc.querySelector('radialGradient')
  return {
    viewBox: doc.documentElement.getAttribute('viewBox'),
    opacity: doc.querySelector('mask g')?.getAttribute('opacity') ?? '1',
    transform: grad.getAttribute('gradientTransform'),
    stops: [...grad.querySelectorAll('stop')].map((s) => ({
      offset: s.getAttribute('offset') ?? '0',
      color: s.getAttribute('stop-color'),
      opacity: s.getAttribute('stop-opacity') ?? '1',
    })),
    lines: [...doc.querySelectorAll('mask path')].map((p) => ({
      d: p.getAttribute('d'),
      w: p.getAttribute('stroke-width'),
    })),
  }
}

const SETS = [
  [parse(heroLeft), parse(heroRight)],
  [parse(pinkLeft), parse(pinkRight)],
]

const POSICIONES = [
  'top-0 -left-[35%] w-[170%] sm:left-0 sm:w-[min(100%,900px)]',
  'bottom-0 -right-[35%] w-[170%] sm:right-0 sm:w-[min(100%,900px)]',
]

export default function WaveBackground() {
  return (
    <div
      className="waves-layer pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {SETS.map((set, s) => (
        <div key={s} className="wave-set absolute inset-0">
          {set.map((data, i) => {
            const id = `wave-grad-${s}-${i}`
            return (
              <svg
                key={i}
                viewBox={data.viewBox}
                fill="none"
                style={{ '--n': data.lines.length }}
                className={`absolute h-auto ${POSICIONES[i]}`}
              >
                <defs>
                  <radialGradient
                    id={id}
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform={data.transform}
                  >
                    {data.stops.map((st, k) => (
                      <stop key={k} offset={st.offset} stopColor={st.color} stopOpacity={st.opacity} />
                    ))}
                  </radialGradient>
                </defs>
                <g opacity={data.opacity}>
                  {data.lines.map((l, k) => (
                    <path
                      key={k}
                      className={`wave-line${k % 2 ? ' wave-line--extra' : ''}`}
                      style={{ '--k': k }}
                      d={l.d}
                      stroke={`url(#${id})`}
                      strokeWidth={l.w}
                      strokeMiterlimit="10"
                    />
                  ))}
                </g>
              </svg>
            )
          })}
        </div>
      ))}
    </div>
  )
}