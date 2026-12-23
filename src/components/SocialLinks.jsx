import { socialLinks } from '../data/site.js'

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`social-links ${className}`.trim()}>
      {socialLinks.map((item) => {
        const href = item.href.trim()

        return (
          <li key={item.name}>
            {href ? (
              <a href={href} target="_blank" rel="noreferrer">
                {item.name}
              </a>
            ) : (
              <span>{item.name}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
