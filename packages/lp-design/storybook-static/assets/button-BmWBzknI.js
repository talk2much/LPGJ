import { c as N } from './createLucideIcon-B2YOiVMc.js'
import { c as j, S as z } from './index-CPyqUwFc.js'
import { r as w } from './index-pP6CS22B.js'
import { j as t } from './jsx-runtime-Z5uAzocK.js'
import { c as i } from './utils-DCADjnpI.js'

/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const k = [['path', { d: 'M21 12a9 9 0 1 1-6.219-8.56', key: '13zald' }]],
  s = N('loader-circle', k),
  R = j(
    'relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-[var(--component-button-gap)] whitespace-nowrap rounded-[var(--component-button-radius-default)] border border-transparent px-[var(--component-button-padding-x-default)] text-[length:var(--component-button-font-size-default)] font-medium leading-none transition-[background-color,border-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:cursor-not-allowed data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-[var(--component-button-icon-size)] [&_svg]:shrink-0',
    {
      variants: {
        variant: {
          default:
            'bg-[color:var(--component-button-primary-bg)] text-[color:var(--component-button-primary-text)] shadow-sm hover:bg-[color:var(--component-button-primary-hover-bg)] active:bg-[color:var(--component-button-primary-active-bg)] disabled:border-transparent disabled:bg-[color:var(--component-button-primary-disabled-bg)] disabled:text-[color:var(--component-button-primary-disabled-text)] data-[disabled]:border-transparent data-[disabled]:bg-[color:var(--component-button-primary-disabled-bg)] data-[disabled]:text-[color:var(--component-button-primary-disabled-text)]',
          destructive:
            'bg-[color:var(--component-button-destructive-bg)] text-[color:var(--component-button-destructive-text)] shadow-sm hover:bg-[color:var(--component-button-destructive-hover-bg)] active:bg-[color:var(--component-button-destructive-active-bg)] disabled:border-transparent disabled:bg-[color:var(--component-button-destructive-disabled-bg)] disabled:text-[color:var(--component-button-destructive-disabled-text)] data-[disabled]:border-transparent data-[disabled]:bg-[color:var(--component-button-destructive-disabled-bg)] data-[disabled]:text-[color:var(--component-button-destructive-disabled-text)]',
          outline:
            'border-[color:var(--component-button-outline-border)] bg-[color:var(--component-button-outline-bg)] text-[color:var(--component-button-outline-text)] hover:bg-[color:var(--component-button-outline-hover-bg)] active:bg-[color:var(--component-button-outline-active-bg)] disabled:border-[color:var(--component-button-outline-disabled-border)] disabled:bg-[color:var(--component-button-outline-disabled-bg)] disabled:text-[color:var(--component-button-outline-disabled-text)] data-[disabled]:border-[color:var(--component-button-outline-disabled-border)] data-[disabled]:bg-[color:var(--component-button-outline-disabled-bg)] data-[disabled]:text-[color:var(--component-button-outline-disabled-text)]',
          secondary:
            'bg-[color:var(--component-button-secondary-bg)] text-[color:var(--component-button-secondary-text)] hover:bg-[color:var(--component-button-secondary-hover-bg)] active:bg-[color:var(--component-button-secondary-active-bg)] disabled:bg-[color:var(--component-button-secondary-disabled-bg)] disabled:text-[color:var(--component-button-secondary-disabled-text)] data-[disabled]:bg-[color:var(--component-button-secondary-disabled-bg)] data-[disabled]:text-[color:var(--component-button-secondary-disabled-text)]',
          ghost:
            'text-[color:var(--component-button-ghost-text)] hover:bg-[color:var(--component-button-ghost-hover-bg)] active:bg-[color:var(--component-button-ghost-active-bg)] disabled:text-[color:var(--component-button-ghost-disabled-text)] data-[disabled]:text-[color:var(--component-button-ghost-disabled-text)]',
          link: 'h-auto rounded-none border-transparent px-0 text-[color:var(--component-button-link-text)] underline-offset-4 hover:text-[color:var(--component-button-link-hover-text)] hover:underline active:text-[color:var(--component-button-link-hover-text)] disabled:text-[color:var(--component-button-link-disabled-text)] data-[disabled]:text-[color:var(--component-button-link-disabled-text)]',
        },
        size: {
          default:
            'h-[var(--component-button-height-default)] min-w-[var(--component-button-height-default)] rounded-[var(--component-button-radius-default)] px-[var(--component-button-padding-x-default)]',
          sm: 'h-[var(--component-button-height-sm)] min-w-[var(--component-button-height-sm)] rounded-[var(--component-button-radius-sm)] px-[var(--component-button-padding-x-sm)] text-[length:var(--component-button-font-size-sm)]',
          lg: 'h-[var(--component-button-height-lg)] min-w-[var(--component-button-height-lg)] rounded-[var(--component-button-radius-lg)] px-[var(--component-button-padding-x-lg)]',
          icon: 'size-[var(--component-button-icon-only-size)] rounded-[var(--component-button-radius-icon)] p-0',
        },
      },
      defaultVariants: { variant: 'default', size: 'default' },
    },
  ),
  c = w.forwardRef(
    (
      {
        children: a,
        className: l,
        disabled: b,
        loading: o = !1,
        loadingText: r,
        leadingIcon: u,
        trailingIcon: p,
        type: v,
        variant: m,
        size: g,
        asChild: e = !1,
        ...x
      },
      f,
    ) => {
      const h = e ? z : 'button',
        n = b || o,
        d = o && !!r,
        y = t.jsxs('span', {
          className: i('inline-flex items-center justify-center gap-2', d && 'invisible'),
          children: [
            o
              ? t.jsx(s, {
                  'aria-hidden': 'true',
                  className: 'size-[var(--component-button-spinner-size)] animate-spin',
                })
              : u,
            a ? t.jsx('span', { children: a }) : null,
            o ? null : p,
          ],
        })
      return t.jsxs(h, {
        'aria-busy': o || void 0,
        className: i(R({ variant: m, size: g, className: l })),
        'data-disabled': n ? '' : void 0,
        ref: f,
        type: e ? void 0 : (v ?? 'button'),
        ...(e ? { 'aria-disabled': n || void 0 } : { disabled: n }),
        ...x,
        children: [
          y,
          d
            ? t.jsxs('span', {
                className: 'absolute inset-0 inline-flex items-center justify-center gap-2',
                children: [
                  t.jsx(s, {
                    'aria-hidden': 'true',
                    className: 'size-[var(--component-button-spinner-size)] animate-spin',
                  }),
                  t.jsx('span', { children: r }),
                ],
              })
            : null,
        ],
      })
    },
  )
c.displayName = 'Button'
c.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'Button',
  props: {
    asChild: {
      required: !1,
      tsType: { name: 'boolean' },
      description: '',
      defaultValue: { value: 'false', computed: !1 },
    },
    loading: {
      required: !1,
      tsType: { name: 'boolean' },
      description: '',
      defaultValue: { value: 'false', computed: !1 },
    },
    loadingText: { required: !1, tsType: { name: 'string' }, description: '' },
    leadingIcon: {
      required: !1,
      tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
      description: '',
    },
    trailingIcon: {
      required: !1,
      tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
      description: '',
    },
  },
}
export { c as B, s as L, R as b }
