import type { Recipe } from './data'

export function PantryShelf({ pantry }: { pantry: string[] }) {
  const active = (names: string[]) => names.some((name) => pantry.includes(name)) ? 1 : 0.35
  return (
    <svg className="shelf-art" viewBox="0 0 530 245" fill="none" aria-hidden="true">
      <ellipse cx="273" cy="214" rx="226" ry="15" fill="#CBD9BE" opacity=".55" />
      <path d="M37 193h456v13H37z" fill="#587C5E" />
      <path d="M50 206h429v7H50z" fill="#385D4B" />
      <path d="M44 190c6-40 25-66 48-82 1 36-8 66-29 82" fill="#83A77B" opacity={active(['Spinach', 'Broccoli'])} />
      <path d="M75 190c-9-42-5-76 13-98 17 33 16 67 5 98" fill="#548464" opacity={active(['Spinach', 'Broccoli'])} />
      <path d="M79 188c12-29 28-45 47-49-2 23-10 41-24 51" fill="#A4BE8B" opacity={active(['Spinach', 'Broccoli'])} />
      <g opacity={active(['Oats', 'Brown rice', 'Quinoa'])}>
        <rect x="125" y="78" width="72" height="114" rx="14" fill="#F9F8E8" stroke="#748D70" strokeWidth="2" />
        <path d="M127 137h68v39a14 14 0 0 1-14 14h-40a14 14 0 0 1-14-14z" fill="#DBBD79" />
        <rect x="120" y="69" width="82" height="13" rx="4" fill="#597B61" />
        <rect x="138" y="112" width="46" height="29" rx="3" fill="#F8F8EC" />
        <text x="161" y="130" textAnchor="middle" fill="#4B6A53" fontSize="9" fontFamily="sans-serif" letterSpacing="2">GRAINS</text>
      </g>
      <g opacity={active(['Chickpeas', 'Black beans', 'Lentils'])}>
        <rect x="212" y="57" width="79" height="135" rx="14" fill="#F9F8E8" stroke="#748D70" strokeWidth="2" />
        <path d="M214 120h75v56a14 14 0 0 1-14 14h-47a14 14 0 0 1-14-14z" fill="#E0A96C" />
        <g fill="#F3D1A0"><circle cx="228" cy="139" r="6"/><circle cx="247" cy="131" r="6"/><circle cx="271" cy="143" r="6"/><circle cx="239" cy="159" r="6"/><circle cx="261" cy="169" r="6"/></g>
        <rect x="207" y="48" width="89" height="13" rx="4" fill="#597B61" />
        <rect x="225" y="90" width="52" height="27" rx="3" fill="#F8F8EC" />
        <text x="251" y="107" textAnchor="middle" fill="#4B6A53" fontSize="9" fontFamily="sans-serif" letterSpacing="2">BEANS</text>
      </g>
      <g opacity={active(['Tomatoes', 'Bell pepper'])}>
        <circle cx="331" cy="163" r="27" fill="#CF7052" /><circle cx="367" cy="171" r="21" fill="#E18F6B" />
        <path d="m326 138 5 9 6-10-1 11 10 1-10 4-6-4-10 3 6-7-5-8z" fill="#688759" />
        <path d="m364 151 3 7 6-7-2 8 8 2-8 2-5-3-7 2 4-5-3-6z" fill="#688759" />
      </g>
      <g opacity={active(['Lemon', 'Banana'])}>
        <path d="M391 160c8-17 32-19 41-5 8 14-1 31-15 35-17 5-34-12-26-30Z" fill="#E8C968" />
        <path d="M407 143c0-9 5-15 13-18" stroke="#6B8C61" strokeWidth="3" strokeLinecap="round" />
        <path d="M411 140c-3-10-1-17 8-20 4 9 0 15-8 20Z" fill="#83A77B" />
      </g>
      <path d="M453 190V86" stroke="#7C9B72" strokeWidth="3" />
      <path d="M452 141c-21-5-27-17-25-30 17 1 27 10 25 30Zm2-21c18-5 24-17 23-28-15 2-23 11-23 28Zm-1 49c-17-4-22-13-21-23 13 1 21 9 21 23Z" fill="#91AE80" />
    </svg>
  )
}

export function RecipeArt({ kind }: { kind: Recipe['illustration'] }) {
  if (kind === 'toast') return <svg viewBox="0 0 200 130" aria-hidden="true"><ellipse cx="100" cy="112" rx="75" ry="10" fill="#A8B99D" opacity=".3"/><rect x="48" y="22" width="104" height="78" rx="25" fill="#C78C53" transform="rotate(-8 100 61)"/><rect x="55" y="29" width="90" height="65" rx="20" fill="#F1D399" transform="rotate(-8 100 61)"/><path d="M65 47c15-12 49-16 68-3l1 34c-19 12-51 16-70 2z" fill="#DDDDA2"/><g fill="#6F9A68"><circle cx="80" cy="55" r="10"/><circle cx="113" cy="66" r="11"/><circle cx="88" cy="78" r="9"/></g><g fill="#D9E7C3"><circle cx="80" cy="55" r="6"/><circle cx="113" cy="66" r="7"/><circle cx="88" cy="78" r="5"/></g></svg>
  if (kind === 'pan') return <svg viewBox="0 0 200 130" aria-hidden="true"><path d="M145 58 188 38l4 9-43 24z" fill="#416354"/><ellipse cx="91" cy="71" rx="72" ry="50" fill="#416354"/><ellipse cx="91" cy="67" rx="63" ry="42" fill="#CD7557"/><g fill="#F6E8C7"><ellipse cx="70" cy="58" rx="18" ry="14"/><ellipse cx="112" cy="78" rx="18" ry="14"/></g><g fill="#E9B653"><circle cx="70" cy="58" r="8"/><circle cx="112" cy="78" r="8"/></g><g fill="#6A986E"><ellipse cx="103" cy="48" rx="10" ry="5" transform="rotate(-30 103 48)"/><ellipse cx="57" cy="82" rx="10" ry="5" transform="rotate(30 57 82)"/><ellipse cx="129" cy="54" rx="9" ry="5" transform="rotate(30 129 54)"/></g></svg>
  return <svg viewBox="0 0 200 130" aria-hidden="true"><ellipse cx="100" cy="110" rx="68" ry="10" fill="#A8B99D" opacity=".3"/><path d="M30 66c2 33 24 48 70 48s68-15 70-48" fill="#E9E8D9"/><ellipse cx="100" cy="65" rx="70" ry="34" fill="#FFFDF3"/><ellipse cx="100" cy="65" rx="59" ry="27" fill={kind === 'oats' ? '#E6C89C' : '#DCE6B5'}/>{kind === 'oats' ? <><g fill="#6D7D9B"><circle cx="75" cy="58" r="8"/><circle cx="92" cy="75" r="8"/><circle cx="117" cy="55" r="8"/><circle cx="132" cy="72" r="7"/></g><path d="M55 68c20-12 30-12 46-5" stroke="#F6E9CE" strokeWidth="6" strokeLinecap="round"/></> : <><g fill="#D47C5C"><circle cx="76" cy="56" r="9"/><circle cx="130" cy="67" r="9"/></g><g fill="#E6B86E"><circle cx="95" cy="68" r="6"/><circle cx="106" cy="58" r="6"/><circle cx="112" cy="75" r="6"/></g><g fill="#739A68"><ellipse cx="65" cy="72" rx="11" ry="5" transform="rotate(-30 65 72)"/><ellipse cx="126" cy="53" rx="12" ry="5" transform="rotate(30 126 53)"/></g></>}</svg>
}
