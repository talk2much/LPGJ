import { F as At, h as Et, R as Mt, u as jt } from './Combination-ClsRP5_w.js'
import './_commonjsHelpers-Cpj98o6Y.js'
import { C as Ut } from './check-NJv94lVM.js'
import { c as Ue } from './createLucideIcon-B2YOiVMc.js'
import { b as Ft } from './form-control-DffThJWw.js'
import { c as Fe, A as Lt, R as Ot, C as Vt, a as kt } from './index-B-a4IuIt.js'
import { r as He } from './index-Bvak3XBe.js'
import { a as Dt, u as Ee } from './index-BzdF6lRV.js'
import { e as G, u as Me, b as Nt, a as Tt, c as b, P as j } from './index-CaLkuQvn.js'
import { D as Rt, P as _t } from './index-D7IwHnCp.js'
import './index-DVpKUQ5E.js'
import { u as Bt } from './index-WyfESzTi.js'
import { u as Pt, c as bt } from './index-pHm51iLF.js'
import { r as n } from './index-pP6CS22B.js'
import { V as Ht } from './index-vd5K4Wst.js'
import { u as V } from './index-x8NkB57A.js'
import { j as t } from './jsx-runtime-Z5uAzocK.js'
import { c as Q } from './utils-DCADjnpI.js'

/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wt = [['path', { d: 'm6 9 6 6 6-6', key: 'qrunsl' }]],
  We = Ue('chevron-down', Wt)
/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Kt = [['path', { d: 'm18 15-6-6-6 6', key: '153udz' }]],
  zt = Ue('chevron-up', Kt)
function Ae(o, [r, e]) {
  return Math.min(e, Math.max(r, o))
}
var $t = [' ', 'Enter', 'ArrowUp', 'ArrowDown'],
  Gt = [' ', 'Enter'],
  ee = 'Select',
  [ge, ve, Yt] = bt(ee),
  [ne] = Tt(ee, [Yt, Fe]),
  Se = Fe(),
  [qt, Y] = ne(ee),
  [Xt, Zt] = ne(ee),
  Ke = (o) => {
    const {
        __scopeSelect: r,
        children: e,
        open: l,
        defaultOpen: i,
        onOpenChange: u,
        value: a,
        defaultValue: c,
        onValueChange: s,
        dir: f,
        name: v,
        autoComplete: w,
        disabled: N,
        required: P,
        form: T,
      } = o,
      d = Se(r),
      [g, y] = n.useState(null),
      [p, h] = n.useState(null),
      [M, A] = n.useState(!1),
      re = Pt(f),
      [_, O] = Me({ prop: l, defaultProp: i ?? !1, onChange: u, caller: ee }),
      [K, X] = Me({ prop: a, defaultProp: c, onChange: s, caller: ee }),
      k = n.useRef(null),
      B = g ? T || !!g.closest('form') : !0,
      [z, H] = n.useState(new Set()),
      F = Array.from(z)
        .map((R) => R.props.value)
        .join(';')
    return t.jsx(Ot, {
      ...d,
      children: t.jsxs(qt, {
        required: P,
        scope: r,
        trigger: g,
        onTriggerChange: y,
        valueNode: p,
        onValueNodeChange: h,
        valueNodeHasChildren: M,
        onValueNodeHasChildrenChange: A,
        contentId: Ee(),
        value: K,
        onValueChange: X,
        open: _,
        onOpenChange: O,
        dir: re,
        triggerPointerDownPosRef: k,
        disabled: N,
        children: [
          t.jsx(ge.Provider, {
            scope: r,
            children: t.jsx(Xt, {
              scope: o.__scopeSelect,
              onNativeOptionAdd: n.useCallback((R) => {
                H((L) => new Set(L).add(R))
              }, []),
              onNativeOptionRemove: n.useCallback((R) => {
                H((L) => {
                  const U = new Set(L)
                  return (U.delete(R), U)
                })
              }, []),
              children: e,
            }),
          }),
          B
            ? t.jsxs(
                ut,
                {
                  'aria-hidden': !0,
                  required: P,
                  tabIndex: -1,
                  name: v,
                  autoComplete: w,
                  value: K,
                  onChange: (R) => X(R.target.value),
                  disabled: N,
                  form: T,
                  children: [K === void 0 ? t.jsx('option', { value: '' }) : null, Array.from(z)],
                },
                F,
              )
            : null,
        ],
      }),
    })
  }
Ke.displayName = ee
var ze = 'SelectTrigger',
  $e = n.forwardRef((o, r) => {
    const { __scopeSelect: e, disabled: l = !1, ...i } = o,
      u = Se(e),
      a = Y(ze, e),
      c = a.disabled || l,
      s = V(r, a.onTriggerChange),
      f = ve(e),
      v = n.useRef('touch'),
      [w, N, P] = mt((d) => {
        const g = f().filter((h) => !h.disabled),
          y = g.find((h) => h.value === a.value),
          p = ht(g, d, y)
        p !== void 0 && a.onValueChange(p.value)
      }),
      T = (d) => {
        ;(c || (a.onOpenChange(!0), P()),
          d &&
            (a.triggerPointerDownPosRef.current = {
              x: Math.round(d.pageX),
              y: Math.round(d.pageY),
            }))
      }
    return t.jsx(Lt, {
      asChild: !0,
      ...u,
      children: t.jsx(j.button, {
        type: 'button',
        role: 'combobox',
        'aria-controls': a.contentId,
        'aria-expanded': a.open,
        'aria-required': a.required,
        'aria-autocomplete': 'none',
        dir: a.dir,
        'data-state': a.open ? 'open' : 'closed',
        disabled: c,
        'data-disabled': c ? '' : void 0,
        'data-placeholder': ft(a.value) ? '' : void 0,
        ...i,
        ref: s,
        onClick: b(i.onClick, (d) => {
          ;(d.currentTarget.focus(), v.current !== 'mouse' && T(d))
        }),
        onPointerDown: b(i.onPointerDown, (d) => {
          v.current = d.pointerType
          const g = d.target
          ;(g.hasPointerCapture(d.pointerId) && g.releasePointerCapture(d.pointerId),
            d.button === 0 &&
              d.ctrlKey === !1 &&
              d.pointerType === 'mouse' &&
              (T(d), d.preventDefault()))
        }),
        onKeyDown: b(i.onKeyDown, (d) => {
          const g = w.current !== ''
          ;(!(d.ctrlKey || d.altKey || d.metaKey) && d.key.length === 1 && N(d.key),
            !(g && d.key === ' ') && $t.includes(d.key) && (T(), d.preventDefault()))
        }),
      }),
    })
  })
$e.displayName = ze
var Ge = 'SelectValue',
  Ye = n.forwardRef((o, r) => {
    const { __scopeSelect: e, className: l, style: i, children: u, placeholder: a = '', ...c } = o,
      s = Y(Ge, e),
      { onValueNodeHasChildrenChange: f } = s,
      v = u !== void 0,
      w = V(r, s.onValueNodeChange)
    return (
      G(() => {
        f(v)
      }, [f, v]),
      t.jsx(j.span, {
        ...c,
        ref: w,
        style: { pointerEvents: 'none' },
        children: ft(s.value) ? t.jsx(t.Fragment, { children: a }) : u,
      })
    )
  })
Ye.displayName = Ge
var Jt = 'SelectIcon',
  qe = n.forwardRef((o, r) => {
    const { __scopeSelect: e, children: l, ...i } = o
    return t.jsx(j.span, { 'aria-hidden': !0, ...i, ref: r, children: l || '▼' })
  })
qe.displayName = Jt
var Qt = 'SelectPortal',
  Xe = (o) => t.jsx(_t, { asChild: !0, ...o })
Xe.displayName = Qt
var te = 'SelectContent',
  Ze = n.forwardRef((o, r) => {
    const e = Y(te, o.__scopeSelect),
      [l, i] = n.useState()
    if (
      (G(() => {
        i(new DocumentFragment())
      }, []),
      !e.open)
    ) {
      const u = l
      return u
        ? He.createPortal(
            t.jsx(Je, {
              scope: o.__scopeSelect,
              children: t.jsx(ge.Slot, {
                scope: o.__scopeSelect,
                children: t.jsx('div', { children: o.children }),
              }),
            }),
            u,
          )
        : null
    }
    return t.jsx(Qe, { ...o, ref: r })
  })
Ze.displayName = te
var D = 10,
  [Je, q] = ne(te),
  eo = 'SelectContentImpl',
  to = Nt('SelectContent.RemoveScroll'),
  Qe = n.forwardRef((o, r) => {
    const {
        __scopeSelect: e,
        position: l = 'item-aligned',
        onCloseAutoFocus: i,
        onEscapeKeyDown: u,
        onPointerDownOutside: a,
        side: c,
        sideOffset: s,
        align: f,
        alignOffset: v,
        arrowPadding: w,
        collisionBoundary: N,
        collisionPadding: P,
        sticky: T,
        hideWhenDetached: d,
        avoidCollisions: g,
        ...y
      } = o,
      p = Y(te, e),
      [h, M] = n.useState(null),
      [A, re] = n.useState(null),
      _ = V(r, (m) => M(m)),
      [O, K] = n.useState(null),
      [X, k] = n.useState(null),
      B = ve(e),
      [z, H] = n.useState(!1),
      F = n.useRef(!1)
    ;(n.useEffect(() => {
      if (h) return Et(h)
    }, [h]),
      jt())
    const R = n.useCallback(
        (m) => {
          const [I, ...E] = B().map((x) => x.ref.current),
            [C] = E.slice(-1),
            S = document.activeElement
          for (const x of m)
            if (
              x === S ||
              (x == null || x.scrollIntoView({ block: 'nearest' }),
              x === I && A && (A.scrollTop = 0),
              x === C && A && (A.scrollTop = A.scrollHeight),
              x == null || x.focus(),
              document.activeElement !== S)
            )
              return
        },
        [B, A],
      ),
      L = n.useCallback(() => R([O, h]), [R, O, h])
    n.useEffect(() => {
      z && L()
    }, [z, L])
    const { onOpenChange: U, triggerPointerDownPosRef: $ } = p
    ;(n.useEffect(() => {
      if (h) {
        let m = { x: 0, y: 0 }
        const I = (C) => {
            var S, x
            m = {
              x: Math.abs(Math.round(C.pageX) - (((S = $.current) == null ? void 0 : S.x) ?? 0)),
              y: Math.abs(Math.round(C.pageY) - (((x = $.current) == null ? void 0 : x.y) ?? 0)),
            }
          },
          E = (C) => {
            ;(m.x <= 10 && m.y <= 10 ? C.preventDefault() : h.contains(C.target) || U(!1),
              document.removeEventListener('pointermove', I),
              ($.current = null))
          }
        return (
          $.current !== null &&
            (document.addEventListener('pointermove', I),
            document.addEventListener('pointerup', E, { capture: !0, once: !0 })),
          () => {
            ;(document.removeEventListener('pointermove', I),
              document.removeEventListener('pointerup', E, { capture: !0 }))
          }
        )
      }
    }, [h, U, $]),
      n.useEffect(() => {
        const m = () => U(!1)
        return (
          window.addEventListener('blur', m),
          window.addEventListener('resize', m),
          () => {
            ;(window.removeEventListener('blur', m), window.removeEventListener('resize', m))
          }
        )
      }, [U]))
    const [xe, de] = mt((m) => {
        const I = B().filter((S) => !S.disabled),
          E = I.find((S) => S.ref.current === document.activeElement),
          C = ht(I, m, E)
        C && setTimeout(() => C.ref.current.focus())
      }),
      we = n.useCallback(
        (m, I, E) => {
          const C = !F.current && !E
          ;((p.value !== void 0 && p.value === I) || C) && (K(m), C && (F.current = !0))
        },
        [p.value],
      ),
      ye = n.useCallback(() => (h == null ? void 0 : h.focus()), [h]),
      oe = n.useCallback(
        (m, I, E) => {
          const C = !F.current && !E
          ;((p.value !== void 0 && p.value === I) || C) && k(m)
        },
        [p.value],
      ),
      pe = l === 'popper' ? Ne : et,
      se =
        pe === Ne
          ? {
              side: c,
              sideOffset: s,
              align: f,
              alignOffset: v,
              arrowPadding: w,
              collisionBoundary: N,
              collisionPadding: P,
              sticky: T,
              hideWhenDetached: d,
              avoidCollisions: g,
            }
          : {}
    return t.jsx(Je, {
      scope: e,
      content: h,
      viewport: A,
      onViewportChange: re,
      itemRefCallback: we,
      selectedItem: O,
      onItemLeave: ye,
      itemTextRefCallback: oe,
      focusSelectedItem: L,
      selectedItemText: X,
      position: l,
      isPositioned: z,
      searchRef: xe,
      children: t.jsx(Mt, {
        as: to,
        allowPinchZoom: !0,
        children: t.jsx(At, {
          asChild: !0,
          trapped: p.open,
          onMountAutoFocus: (m) => {
            m.preventDefault()
          },
          onUnmountAutoFocus: b(i, (m) => {
            var I
            ;((I = p.trigger) == null || I.focus({ preventScroll: !0 }), m.preventDefault())
          }),
          children: t.jsx(Rt, {
            asChild: !0,
            disableOutsidePointerEvents: !0,
            onEscapeKeyDown: u,
            onPointerDownOutside: a,
            onFocusOutside: (m) => m.preventDefault(),
            onDismiss: () => p.onOpenChange(!1),
            children: t.jsx(pe, {
              role: 'listbox',
              id: p.contentId,
              'data-state': p.open ? 'open' : 'closed',
              dir: p.dir,
              onContextMenu: (m) => m.preventDefault(),
              ...y,
              ...se,
              onPlaced: () => H(!0),
              ref: _,
              style: { display: 'flex', flexDirection: 'column', outline: 'none', ...y.style },
              onKeyDown: b(y.onKeyDown, (m) => {
                const I = m.ctrlKey || m.altKey || m.metaKey
                if (
                  (m.key === 'Tab' && m.preventDefault(),
                  !I && m.key.length === 1 && de(m.key),
                  ['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(m.key))
                ) {
                  let C = B()
                    .filter((S) => !S.disabled)
                    .map((S) => S.ref.current)
                  if (
                    (['ArrowUp', 'End'].includes(m.key) && (C = C.slice().reverse()),
                    ['ArrowUp', 'ArrowDown'].includes(m.key))
                  ) {
                    const S = m.target,
                      x = C.indexOf(S)
                    C = C.slice(x + 1)
                  }
                  ;(setTimeout(() => R(C)), m.preventDefault())
                }
              }),
            }),
          }),
        }),
      }),
    })
  })
Qe.displayName = eo
var oo = 'SelectItemAlignedPosition',
  et = n.forwardRef((o, r) => {
    const { __scopeSelect: e, onPlaced: l, ...i } = o,
      u = Y(te, e),
      a = q(te, e),
      [c, s] = n.useState(null),
      [f, v] = n.useState(null),
      w = V(r, (_) => v(_)),
      N = ve(e),
      P = n.useRef(!1),
      T = n.useRef(!0),
      { viewport: d, selectedItem: g, selectedItemText: y, focusSelectedItem: p } = a,
      h = n.useCallback(() => {
        if (u.trigger && u.valueNode && c && f && d && g && y) {
          const _ = u.trigger.getBoundingClientRect(),
            O = f.getBoundingClientRect(),
            K = u.valueNode.getBoundingClientRect(),
            X = y.getBoundingClientRect()
          if (u.dir !== 'rtl') {
            const S = X.left - O.left,
              x = K.left - S,
              Z = _.left - x,
              J = _.width + Z,
              Ce = Math.max(J, O.width),
              Ie = window.innerWidth - D,
              Te = Ae(x, [D, Math.max(D, Ie - Ce)])
            ;((c.style.minWidth = J + 'px'), (c.style.left = Te + 'px'))
          } else {
            const S = O.right - X.right,
              x = window.innerWidth - K.right - S,
              Z = window.innerWidth - _.right - x,
              J = _.width + Z,
              Ce = Math.max(J, O.width),
              Ie = window.innerWidth - D,
              Te = Ae(x, [D, Math.max(D, Ie - Ce)])
            ;((c.style.minWidth = J + 'px'), (c.style.right = Te + 'px'))
          }
          const k = N(),
            B = window.innerHeight - D * 2,
            z = d.scrollHeight,
            H = window.getComputedStyle(f),
            F = parseInt(H.borderTopWidth, 10),
            R = parseInt(H.paddingTop, 10),
            L = parseInt(H.borderBottomWidth, 10),
            U = parseInt(H.paddingBottom, 10),
            $ = F + R + z + U + L,
            xe = Math.min(g.offsetHeight * 5, $),
            de = window.getComputedStyle(d),
            we = parseInt(de.paddingTop, 10),
            ye = parseInt(de.paddingBottom, 10),
            oe = _.top + _.height / 2 - D,
            pe = B - oe,
            se = g.offsetHeight / 2,
            m = g.offsetTop + se,
            I = F + R + m,
            E = $ - I
          if (I <= oe) {
            const S = k.length > 0 && g === k[k.length - 1].ref.current
            c.style.bottom = '0px'
            const x = f.clientHeight - d.offsetTop - d.offsetHeight,
              Z = Math.max(pe, se + (S ? ye : 0) + x + L),
              J = I + Z
            c.style.height = J + 'px'
          } else {
            const S = k.length > 0 && g === k[0].ref.current
            c.style.top = '0px'
            const Z = Math.max(oe, F + d.offsetTop + (S ? we : 0) + se) + E
            ;((c.style.height = Z + 'px'), (d.scrollTop = I - oe + d.offsetTop))
          }
          ;((c.style.margin = `${D}px 0`),
            (c.style.minHeight = xe + 'px'),
            (c.style.maxHeight = B + 'px'),
            l == null || l(),
            requestAnimationFrame(() => (P.current = !0)))
        }
      }, [N, u.trigger, u.valueNode, c, f, d, g, y, u.dir, l])
    G(() => h(), [h])
    const [M, A] = n.useState()
    G(() => {
      f && A(window.getComputedStyle(f).zIndex)
    }, [f])
    const re = n.useCallback(
      (_) => {
        _ && T.current === !0 && (h(), p == null || p(), (T.current = !1))
      },
      [h, p],
    )
    return t.jsx(ro, {
      scope: e,
      contentWrapper: c,
      shouldExpandOnScrollRef: P,
      onScrollButtonChange: re,
      children: t.jsx('div', {
        ref: s,
        style: { display: 'flex', flexDirection: 'column', position: 'fixed', zIndex: M },
        children: t.jsx(j.div, {
          ...i,
          ref: w,
          style: { boxSizing: 'border-box', maxHeight: '100%', ...i.style },
        }),
      }),
    })
  })
et.displayName = oo
var no = 'SelectPopperPosition',
  Ne = n.forwardRef((o, r) => {
    const { __scopeSelect: e, align: l = 'start', collisionPadding: i = D, ...u } = o,
      a = Se(e)
    return t.jsx(Vt, {
      ...a,
      ...u,
      ref: r,
      align: l,
      collisionPadding: i,
      style: {
        boxSizing: 'border-box',
        ...u.style,
        '--radix-select-content-transform-origin': 'var(--radix-popper-transform-origin)',
        '--radix-select-content-available-width': 'var(--radix-popper-available-width)',
        '--radix-select-content-available-height': 'var(--radix-popper-available-height)',
        '--radix-select-trigger-width': 'var(--radix-popper-anchor-width)',
        '--radix-select-trigger-height': 'var(--radix-popper-anchor-height)',
      },
    })
  })
Ne.displayName = no
var [ro, je] = ne(te, {}),
  Pe = 'SelectViewport',
  tt = n.forwardRef((o, r) => {
    const { __scopeSelect: e, nonce: l, ...i } = o,
      u = q(Pe, e),
      a = je(Pe, e),
      c = V(r, u.onViewportChange),
      s = n.useRef(0)
    return t.jsxs(t.Fragment, {
      children: [
        t.jsx('style', {
          dangerouslySetInnerHTML: {
            __html:
              '[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}',
          },
          nonce: l,
        }),
        t.jsx(ge.Slot, {
          scope: e,
          children: t.jsx(j.div, {
            'data-radix-select-viewport': '',
            role: 'presentation',
            ...i,
            ref: c,
            style: { position: 'relative', flex: 1, overflow: 'hidden auto', ...i.style },
            onScroll: b(i.onScroll, (f) => {
              const v = f.currentTarget,
                { contentWrapper: w, shouldExpandOnScrollRef: N } = a
              if (N != null && N.current && w) {
                const P = Math.abs(s.current - v.scrollTop)
                if (P > 0) {
                  const T = window.innerHeight - D * 2,
                    d = parseFloat(w.style.minHeight),
                    g = parseFloat(w.style.height),
                    y = Math.max(d, g)
                  if (y < T) {
                    const p = y + P,
                      h = Math.min(T, p),
                      M = p - h
                    ;((w.style.height = h + 'px'),
                      w.style.bottom === '0px' &&
                        ((v.scrollTop = M > 0 ? M : 0), (w.style.justifyContent = 'flex-end')))
                  }
                }
              }
              s.current = v.scrollTop
            }),
          }),
        }),
      ],
    })
  })
tt.displayName = Pe
var ot = 'SelectGroup',
  [so, lo] = ne(ot),
  ao = n.forwardRef((o, r) => {
    const { __scopeSelect: e, ...l } = o,
      i = Ee()
    return t.jsx(so, {
      scope: e,
      id: i,
      children: t.jsx(j.div, { role: 'group', 'aria-labelledby': i, ...l, ref: r }),
    })
  })
ao.displayName = ot
var nt = 'SelectLabel',
  co = n.forwardRef((o, r) => {
    const { __scopeSelect: e, ...l } = o,
      i = lo(nt, e)
    return t.jsx(j.div, { id: i.id, ...l, ref: r })
  })
co.displayName = nt
var me = 'SelectItem',
  [io, rt] = ne(me),
  st = n.forwardRef((o, r) => {
    const { __scopeSelect: e, value: l, disabled: i = !1, textValue: u, ...a } = o,
      c = Y(me, e),
      s = q(me, e),
      f = c.value === l,
      [v, w] = n.useState(u ?? ''),
      [N, P] = n.useState(!1),
      T = V(r, (p) => {
        var h
        return (h = s.itemRefCallback) == null ? void 0 : h.call(s, p, l, i)
      }),
      d = Ee(),
      g = n.useRef('touch'),
      y = () => {
        i || (c.onValueChange(l), c.onOpenChange(!1))
      }
    if (l === '')
      throw new Error(
        'A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.',
      )
    return t.jsx(io, {
      scope: e,
      value: l,
      disabled: i,
      textId: d,
      isSelected: f,
      onItemTextChange: n.useCallback((p) => {
        w((h) => h || ((p == null ? void 0 : p.textContent) ?? '').trim())
      }, []),
      children: t.jsx(ge.ItemSlot, {
        scope: e,
        value: l,
        disabled: i,
        textValue: v,
        children: t.jsx(j.div, {
          role: 'option',
          'aria-labelledby': d,
          'data-highlighted': N ? '' : void 0,
          'aria-selected': f && N,
          'data-state': f ? 'checked' : 'unchecked',
          'aria-disabled': i || void 0,
          'data-disabled': i ? '' : void 0,
          tabIndex: i ? void 0 : -1,
          ...a,
          ref: T,
          onFocus: b(a.onFocus, () => P(!0)),
          onBlur: b(a.onBlur, () => P(!1)),
          onClick: b(a.onClick, () => {
            g.current !== 'mouse' && y()
          }),
          onPointerUp: b(a.onPointerUp, () => {
            g.current === 'mouse' && y()
          }),
          onPointerDown: b(a.onPointerDown, (p) => {
            g.current = p.pointerType
          }),
          onPointerMove: b(a.onPointerMove, (p) => {
            var h
            ;((g.current = p.pointerType),
              i
                ? (h = s.onItemLeave) == null || h.call(s)
                : g.current === 'mouse' && p.currentTarget.focus({ preventScroll: !0 }))
          }),
          onPointerLeave: b(a.onPointerLeave, (p) => {
            var h
            p.currentTarget === document.activeElement && ((h = s.onItemLeave) == null || h.call(s))
          }),
          onKeyDown: b(a.onKeyDown, (p) => {
            var M
            ;(((M = s.searchRef) == null ? void 0 : M.current) !== '' && p.key === ' ') ||
              (Gt.includes(p.key) && y(), p.key === ' ' && p.preventDefault())
          }),
        }),
      }),
    })
  })
st.displayName = me
var le = 'SelectItemText',
  lt = n.forwardRef((o, r) => {
    const { __scopeSelect: e, className: l, style: i, ...u } = o,
      a = Y(le, e),
      c = q(le, e),
      s = rt(le, e),
      f = Zt(le, e),
      [v, w] = n.useState(null),
      N = V(
        r,
        (y) => w(y),
        s.onItemTextChange,
        (y) => {
          var p
          return (p = c.itemTextRefCallback) == null ? void 0 : p.call(c, y, s.value, s.disabled)
        },
      ),
      P = v == null ? void 0 : v.textContent,
      T = n.useMemo(
        () => t.jsx('option', { value: s.value, disabled: s.disabled, children: P }, s.value),
        [s.disabled, s.value, P],
      ),
      { onNativeOptionAdd: d, onNativeOptionRemove: g } = f
    return (
      G(() => (d(T), () => g(T)), [d, g, T]),
      t.jsxs(t.Fragment, {
        children: [
          t.jsx(j.span, { id: s.textId, ...u, ref: N }),
          s.isSelected && a.valueNode && !a.valueNodeHasChildren
            ? He.createPortal(u.children, a.valueNode)
            : null,
        ],
      })
    )
  })
lt.displayName = le
var at = 'SelectItemIndicator',
  ct = n.forwardRef((o, r) => {
    const { __scopeSelect: e, ...l } = o
    return rt(at, e).isSelected ? t.jsx(j.span, { 'aria-hidden': !0, ...l, ref: r }) : null
  })
ct.displayName = at
var be = 'SelectScrollUpButton',
  it = n.forwardRef((o, r) => {
    const e = q(be, o.__scopeSelect),
      l = je(be, o.__scopeSelect),
      [i, u] = n.useState(!1),
      a = V(r, l.onScrollButtonChange)
    return (
      G(() => {
        if (e.viewport && e.isPositioned) {
          let c = function () {
            const f = s.scrollTop > 0
            u(f)
          }
          const s = e.viewport
          return (c(), s.addEventListener('scroll', c), () => s.removeEventListener('scroll', c))
        }
      }, [e.viewport, e.isPositioned]),
      i
        ? t.jsx(pt, {
            ...o,
            ref: a,
            onAutoScroll: () => {
              const { viewport: c, selectedItem: s } = e
              c && s && (c.scrollTop = c.scrollTop - s.offsetHeight)
            },
          })
        : null
    )
  })
it.displayName = be
var _e = 'SelectScrollDownButton',
  dt = n.forwardRef((o, r) => {
    const e = q(_e, o.__scopeSelect),
      l = je(_e, o.__scopeSelect),
      [i, u] = n.useState(!1),
      a = V(r, l.onScrollButtonChange)
    return (
      G(() => {
        if (e.viewport && e.isPositioned) {
          let c = function () {
            const f = s.scrollHeight - s.clientHeight,
              v = Math.ceil(s.scrollTop) < f
            u(v)
          }
          const s = e.viewport
          return (c(), s.addEventListener('scroll', c), () => s.removeEventListener('scroll', c))
        }
      }, [e.viewport, e.isPositioned]),
      i
        ? t.jsx(pt, {
            ...o,
            ref: a,
            onAutoScroll: () => {
              const { viewport: c, selectedItem: s } = e
              c && s && (c.scrollTop = c.scrollTop + s.offsetHeight)
            },
          })
        : null
    )
  })
dt.displayName = _e
var pt = n.forwardRef((o, r) => {
    const { __scopeSelect: e, onAutoScroll: l, ...i } = o,
      u = q('SelectScrollButton', e),
      a = n.useRef(null),
      c = ve(e),
      s = n.useCallback(() => {
        a.current !== null && (window.clearInterval(a.current), (a.current = null))
      }, [])
    return (
      n.useEffect(() => () => s(), [s]),
      G(() => {
        var v
        const f = c().find((w) => w.ref.current === document.activeElement)
        ;(v = f == null ? void 0 : f.ref.current) == null || v.scrollIntoView({ block: 'nearest' })
      }, [c]),
      t.jsx(j.div, {
        'aria-hidden': !0,
        ...i,
        ref: r,
        style: { flexShrink: 0, ...i.style },
        onPointerDown: b(i.onPointerDown, () => {
          a.current === null && (a.current = window.setInterval(l, 50))
        }),
        onPointerMove: b(i.onPointerMove, () => {
          var f
          ;((f = u.onItemLeave) == null || f.call(u),
            a.current === null && (a.current = window.setInterval(l, 50)))
        }),
        onPointerLeave: b(i.onPointerLeave, () => {
          s()
        }),
      })
    )
  }),
  po = 'SelectSeparator',
  uo = n.forwardRef((o, r) => {
    const { __scopeSelect: e, ...l } = o
    return t.jsx(j.div, { 'aria-hidden': !0, ...l, ref: r })
  })
uo.displayName = po
var Re = 'SelectArrow',
  fo = n.forwardRef((o, r) => {
    const { __scopeSelect: e, ...l } = o,
      i = Se(e),
      u = Y(Re, e),
      a = q(Re, e)
    return u.open && a.position === 'popper' ? t.jsx(kt, { ...i, ...l, ref: r }) : null
  })
fo.displayName = Re
var mo = 'SelectBubbleInput',
  ut = n.forwardRef(({ __scopeSelect: o, value: r, ...e }, l) => {
    const i = n.useRef(null),
      u = V(l, i),
      a = Bt(r)
    return (
      n.useEffect(() => {
        const c = i.current
        if (!c) return
        const s = window.HTMLSelectElement.prototype,
          v = Object.getOwnPropertyDescriptor(s, 'value').set
        if (a !== r && v) {
          const w = new Event('change', { bubbles: !0 })
          ;(v.call(c, r), c.dispatchEvent(w))
        }
      }, [a, r]),
      t.jsx(j.select, { ...e, style: { ...Ht, ...e.style }, ref: u, defaultValue: r })
    )
  })
ut.displayName = mo
function ft(o) {
  return o === '' || o === void 0
}
function mt(o) {
  const r = Dt(o),
    e = n.useRef(''),
    l = n.useRef(0),
    i = n.useCallback(
      (a) => {
        const c = e.current + a
        ;(r(c),
          (function s(f) {
            ;((e.current = f),
              window.clearTimeout(l.current),
              f !== '' && (l.current = window.setTimeout(() => s(''), 1e3)))
          })(c))
      },
      [r],
    ),
    u = n.useCallback(() => {
      ;((e.current = ''), window.clearTimeout(l.current))
    }, [])
  return (n.useEffect(() => () => window.clearTimeout(l.current), []), [e, i, u])
}
function ht(o, r, e) {
  const i = r.length > 1 && Array.from(r).every((f) => f === r[0]) ? r[0] : r,
    u = e ? o.indexOf(e) : -1
  let a = ho(o, Math.max(u, 0))
  i.length === 1 && (a = a.filter((f) => f !== e))
  const s = a.find((f) => f.textValue.toLowerCase().startsWith(i.toLowerCase()))
  return s !== e ? s : void 0
}
function ho(o, r) {
  return o.map((e, l) => o[(r + l) % o.length])
}
var go = Ke,
  gt = $e,
  vt = Ye,
  vo = qe,
  So = Xe,
  St = Ze,
  xo = tt,
  xt = st,
  wo = lt,
  yo = ct,
  wt = it,
  yt = dt
const he = go,
  ae = n.forwardRef(({ className: o, ...r }, e) =>
    t.jsx(vt, {
      className: Q('text-foreground data-[placeholder]:text-muted-foreground', o),
      ref: e,
      ...r,
    }),
  )
ae.displayName = vt.displayName
const ce = n.forwardRef(({ className: o, children: r, ...e }, l) =>
  t.jsxs(gt, {
    className: Q(Ft, o),
    ref: l,
    ...e,
    children: [
      r,
      t.jsx(vo, { asChild: !0, children: t.jsx(We, { className: 'size-4 opacity-50' }) }),
    ],
  }),
)
ce.displayName = gt.displayName
const Ct = n.forwardRef(({ className: o, ...r }, e) =>
  t.jsx(wt, {
    className: Q('flex cursor-default items-center justify-center py-1', o),
    ref: e,
    ...r,
    children: t.jsx(zt, { className: 'size-4' }),
  }),
)
Ct.displayName = wt.displayName
const It = n.forwardRef(({ className: o, ...r }, e) =>
  t.jsx(yt, {
    className: Q('flex cursor-default items-center justify-center py-1', o),
    ref: e,
    ...r,
    children: t.jsx(We, { className: 'size-4' }),
  }),
)
It.displayName = yt.displayName
const ie = n.forwardRef(({ className: o, children: r, position: e = 'popper', ...l }, i) =>
  t.jsx(So, {
    children: t.jsxs(St, {
      className: Q(
        'relative z-50 max-h-96 min-w-32 overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
        e === 'popper' &&
          'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
        o,
      ),
      position: e,
      ref: i,
      ...l,
      children: [
        t.jsx(Ct, {}),
        t.jsx(xo, {
          className: Q(
            'p-1',
            e === 'popper' &&
              'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]',
          ),
          children: r,
        }),
        t.jsx(It, {}),
      ],
    }),
  }),
)
ie.displayName = St.displayName
const W = n.forwardRef(({ className: o, children: r, ...e }, l) =>
  t.jsxs(xt, {
    className: Q(
      'relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      o,
    ),
    ref: l,
    ...e,
    children: [
      t.jsx('span', {
        className: 'absolute left-2 flex size-3.5 items-center justify-center',
        children: t.jsx(yo, { children: t.jsx(Ut, { className: 'size-4' }) }),
      }),
      t.jsx(wo, { children: r }),
    ],
  }),
)
W.displayName = xt.displayName
ie.__docgenInfo = {
  description: '',
  methods: [],
  props: { position: { defaultValue: { value: "'popper'", computed: !1 }, required: !1 } },
}
W.__docgenInfo = { description: '', methods: [] }
ce.__docgenInfo = { description: '', methods: [] }
ae.__docgenInfo = { description: '', methods: [] }
const Ho = {
    title: 'Components/Select',
    component: he,
    parameters: {
      docs: { description: { component: '基础单选下拉控件，适合状态、分类与结构化选项选择。' } },
    },
  },
  ue = {
    render: () =>
      t.jsx('div', {
        className: 'w-72',
        children: t.jsxs(he, {
          defaultValue: 'pending',
          children: [
            t.jsx(ce, { children: t.jsx(ae, { placeholder: '请选择处理状态' }) }),
            t.jsxs(ie, {
              children: [
                t.jsx(W, { value: 'pending', children: '待处理' }),
                t.jsx(W, { value: 'processing', children: '处理中' }),
                t.jsx(W, { value: 'done', children: '已完成' }),
              ],
            }),
          ],
        }),
      }),
  },
  fe = {
    render: () =>
      t.jsxs('div', {
        className: 'flex w-80 flex-col gap-4',
        children: [
          t.jsxs(he, {
            children: [
              t.jsx(ce, { children: t.jsx(ae, { placeholder: '请选择业务类型' }) }),
              t.jsxs(ie, {
                children: [
                  t.jsx(W, { value: 'portrait', children: '肖像' }),
                  t.jsx(W, { value: 'travel', children: '旅拍' }),
                  t.jsx(W, { value: 'wedding', children: '婚纱' }),
                ],
              }),
            ],
          }),
          t.jsxs(he, {
            disabled: !0,
            children: [
              t.jsx(ce, { children: t.jsx(ae, { placeholder: '当前不可选择' }) }),
              t.jsx(ie, { children: t.jsx(W, { value: 'a', children: 'A' }) }),
            ],
          }),
        ],
      }),
  }
var De, Oe, Le
ue.parameters = {
  ...ue.parameters,
  docs: {
    ...((De = ue.parameters) == null ? void 0 : De.docs),
    source: {
      originalSource: `{
  render: () => <div className="w-72">
      <Select defaultValue="pending">
        <SelectTrigger>
          <SelectValue placeholder="请选择处理状态" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pending">待处理</SelectItem>
          <SelectItem value="processing">处理中</SelectItem>
          <SelectItem value="done">已完成</SelectItem>
        </SelectContent>
      </Select>
    </div>
}`,
      ...((Le = (Oe = ue.parameters) == null ? void 0 : Oe.docs) == null ? void 0 : Le.source),
    },
  },
}
var Ve, ke, Be
fe.parameters = {
  ...fe.parameters,
  docs: {
    ...((Ve = fe.parameters) == null ? void 0 : Ve.docs),
    source: {
      originalSource: `{
  render: () => <div className="flex w-80 flex-col gap-4">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="请选择业务类型" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="portrait">肖像</SelectItem>
          <SelectItem value="travel">旅拍</SelectItem>
          <SelectItem value="wedding">婚纱</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger>
          <SelectValue placeholder="当前不可选择" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>
    </div>
}`,
      ...((Be = (ke = fe.parameters) == null ? void 0 : ke.docs) == null ? void 0 : Be.source),
    },
  },
}
const Fo = ['Playground', 'PlaceholderAndDisabled']
export { fe as PlaceholderAndDisabled, ue as Playground, Fo as __namedExportsOrder, Ho as default }
