import { renderToStaticMarkup } from 'react-dom/server'

import assert from 'node:assert/strict'
import test from 'node:test'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'

test('card renders semantic slots with default surface classes', () => {
  const html = renderToStaticMarkup(
    <Card>
      <CardHeader>
        <CardTitle>今日新增订单</CardTitle>
        <CardDescription>截止 18:00</CardDescription>
      </CardHeader>
      <CardContent>128</CardContent>
      <CardFooter>较昨日 +12%</CardFooter>
    </Card>,
  )

  assert.match(html, /bg-card/)
  assert.match(html, /text-card-foreground/)
  assert.match(html, /今日新增订单/)
  assert.match(html, /截止 18:00/)
  assert.match(html, /较昨日 \+12%/)
})
