import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function NotFound() {
  useTitle('Page not found · RK')
  return (
    <div className="page-head">
      <div className="wrap">
        <title>Not found · RK</title>
        <p className="eyebrow">404 · Not found</p>
        <h1>This page isn&rsquo;t on the proof sheet.</h1>
        <p className="lede">The link may be old, or the page may have moved.</p>
        <div className="actions">
          <Link className="btn" to="/">Go to the home page</Link>
          <Link className="btn ghost" to="/work">See the work</Link>
        </div>
      </div>
    </div>
  )
}
