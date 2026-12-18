import CardFall from './CardFall.jsx'

// Home backdrop: a warm winter-night gradient with card backs and snow falling
// through it (CardFall), then a shade so the text above stays readable.
export default function Background() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop-sky" />
      <CardFall />
      <div className="backdrop-shade" />
    </div>
  )
}
