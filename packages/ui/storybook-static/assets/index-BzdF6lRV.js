import { e as n } from './index-CaLkuQvn.js'
import { o as s, r as u } from './index-pP6CS22B.js'

function d(e) {
  const t = u.useRef(e)
  return (
    u.useEffect(() => {
      t.current = e
    }),
    u.useMemo(
      () =>
        (...o) => {
          var r
          return (r = t.current) == null ? void 0 : r.call(t, ...o)
        },
      [],
    )
  )
}
var a = s[' useId '.trim().toString()] || (() => {}),
  f = 0
function m(e) {
  const [t, o] = u.useState(a())
  return (
    n(() => {
      o((r) => r ?? String(f++))
    }, [e]),
    e || (t ? `radix-${t}` : '')
  )
}
export { d as a, m as u }
