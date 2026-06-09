import simulate from 'miniprogram-simulate'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, describe, expect, it, vi } from 'vitest'

const componentRoot = dirname(fileURLToPath(import.meta.url))
const attachedComponents: Array<ReturnType<typeof simulate.render>> = []
const componentIds = new Map<string, string>()
let componentId = 0

type RenderedNode = {
  tagName: string
  attrs?: Array<{ name: string; value: unknown }>
  children?: Array<RenderedNode | string>
}

function renderComponent(componentPath: string, data: Record<string, unknown> = {}) {
  let id = componentIds.get(componentPath)
  if (!id) {
    componentId += 1
    const tagName = `lp-mobile-${componentPath.replaceAll('/', '-')}-${componentId}`
    id = simulate.load(resolve(componentRoot, componentPath, 'index'), tagName, {
      compiler: 'simulate',
    })
    componentIds.set(componentPath, id)
  }
  const component = simulate.render(id)
  component.attach(document.createElement('parent-wrapper'))
  component.setData(data)
  attachedComponents.push(component)
  return component
}

function renderedTree(component: ReturnType<typeof simulate.render>) {
  return component.toJSON() as RenderedNode
}

function findNode(
  node: RenderedNode,
  predicate: (node: RenderedNode) => boolean,
): RenderedNode | undefined {
  if (predicate(node)) return node

  for (const child of node.children ?? []) {
    if (typeof child !== 'string') {
      const result = findNode(child, predicate)
      if (result) return result
    }
  }
}

function attr(node: RenderedNode, name: string) {
  return node.attrs?.find((item) => item.name === name)?.value
}

function textContent(node: RenderedNode): string {
  return (node.children ?? [])
    .map((child) => (typeof child === 'string' ? child : textContent(child)))
    .join('')
}

afterEach(() => {
  for (const component of attachedComponents.splice(0)) {
    component.detach()
  }
})

describe('lp-mobile-design component behavior', () => {
  it('Button exposes its label and emits tap when users press an enabled button', async () => {
    const component = renderComponent('base/button', { text: '提交审核' })
    const onTap = vi.fn()

    component.addEventListener('tap', onTap)
    component.instance.handleTap({ detail: { orderId: 'order-1' } })
    await simulate.sleep(0)

    expect(component.data.text).toBe('提交审核')
    expect(onTap).toHaveBeenCalledTimes(1)
    expect(onTap.mock.calls[0]?.[0].detail).toEqual({ orderId: 'order-1' })
  })

  it('Button suppresses tap when loading or disabled', async () => {
    const disabledButton = renderComponent('base/button', { disabled: true, text: '已禁用' })
    const loadingButton = renderComponent('base/button', { loading: true, text: '提交中' })
    const onDisabledTap = vi.fn()
    const onLoadingTap = vi.fn()

    disabledButton.addEventListener('tap', onDisabledTap)
    loadingButton.addEventListener('tap', onLoadingTap)

    disabledButton.instance.handleTap({ detail: { orderId: 'disabled' } })
    loadingButton.instance.handleTap({ detail: { orderId: 'loading' } })
    await simulate.sleep(0)

    expect(onDisabledTap).not.toHaveBeenCalled()
    expect(onLoadingTap).not.toHaveBeenCalled()
  })

  it('StatusTag reflects text and tone through the rendered instance', () => {
    const component = renderComponent('business/status-tag', {
      text: '已确认',
      tone: 'success',
    })
    const tag = findNode(renderedTree(component), (node) =>
      String(attr(node, 'class')).includes('lp-mobile-status-tag'),
    )

    expect(component.data.text).toBe('已确认')
    expect(attr(tag, 'class')).toContain('lp-mobile-status-tag--success')
  })

  it('PageShell switches between loading, error, empty, and body states', async () => {
    const component = renderComponent('templates/page-shell', {
      title: '订单列表',
      loading: true,
      emptyText: '暂无订单',
      errorText: '',
    })

    expect(textContent(renderedTree(component))).toContain('订单列表')
    expect(textContent(renderedTree(component))).toContain('加载中')

    component.setData({ loading: false, errorText: '加载失败' })
    expect(textContent(renderedTree(component))).toContain('加载失败')

    component.setData({ errorText: '' })
    expect(textContent(renderedTree(component))).toContain('暂无订单')

    component.setData({ emptyText: '' })
    const body = findNode(renderedTree(component), (node) =>
      String(attr(node, 'class')).includes('lp-mobile-page-shell__body'),
    )
    expect(body).toBeTruthy()
  })
})
