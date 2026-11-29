import Icon from '../ui/Icon'
import './ProjectNotes.css'

// Cores de bloquinho, sempre na mesma ordem; a inclinação varia um pouco de nota para nota
const PAPERS = ['#fbeeb0', '#f6d4d8', '#d3e4f1', '#dcebcf', '#e5dcf4']
const TILTS = [-2.2, 1.6, -1, 2.4, -1.8, 1]

// Trabalhos acadêmicos menores como bloquinhos de nota colados na parede.
export default function ProjectNotes({ items }) {
  return (
    <ul className="notes">
      {items.map((item, i) => (
        <li key={item.url} style={{ '--paper': PAPERS[i % PAPERS.length], '--tilt': `${TILTS[i % TILTS.length]}deg` }}>
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="note">
            <span className="note__top">
              <span className="note__lang">{item.lang}</span>
              <span className="note__num">Nº {String(i + 1).padStart(2, '0')}</span>
            </span>
            <span className="note__name">{item.name}</span>
            <span className="note__topic">
              {item.topic}
              {item.owner && <em> · com @{item.owner}</em>}
            </span>
            <span className="note__go">
              ver no GitHub <Icon name="external" size={13} />
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
