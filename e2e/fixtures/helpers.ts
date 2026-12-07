import { expect, type Page } from '@playwright/test'
import { E2E } from './data'

/** Collects uncaught exceptions thrown by the page's own scripts. */
export function watchPageErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (err) => errors.push(err.message.split('\n')[0]))
  return errors
}

/** Waits until React has hydrated every button and link on the page (or the timeout passes). */
export async function waitForHydration(page: Page, timeout = 15_000) {
  await page
    .waitForFunction(
      () => {
        const els = Array.from(document.querySelectorAll('button, a, [role="button"]'))
        return els.length > 0 && els.every((el) => Object.keys(el).some((k) => k.startsWith('__reactFiber$')))
      },
      undefined,
      { timeout }
    )
    .catch(() => {
      // Some controls may never hydrate (e.g. inside a lazy section that is off screen).
      // The dead-control check skips anything React does not manage.
    })
}

export type DeadControl = { text: string; html: string }

/**
 * Finds visible buttons and links that do nothing when pressed: no click
 * handler on the element or a nearby wrapper, not a form submit button, not
 * inside a real link, and (for links) no real destination.
 */
export async function findDeadControls(page: Page): Promise<DeadControl[]> {
  return page.evaluate(() => {
    const HANDLERS = ['onClick', 'onMouseDown', 'onMouseUp', 'onPointerDown', 'onPointerUp', 'onTouchStart', 'onKeyDown', 'onDoubleClick']
    const propsOf = (el: Element): Record<string, unknown> | null => {
      const key = Object.keys(el).find((k) => k.startsWith('__reactProps$'))
      return key ? ((el as unknown as Record<string, Record<string, unknown>>)[key] ?? null) : null
    }
    const managed = (el: Element) => Object.keys(el).some((k) => k.startsWith('__reactFiber$'))
    const hasHandler = (el: Element) => {
      // The element itself, or a wrapper a few levels up that handles the click.
      let node: Element | null = el
      for (let depth = 0; node && depth < 4; depth++, node = node.parentElement) {
        const props = propsOf(node)
        if (props && HANDLERS.some((h) => typeof props[h] === 'function')) return true
        if (node !== el && (node.tagName === 'A' || node.tagName === 'BUTTON')) break
      }
      return false
    }
    const visible = (el: Element) => {
      const r = el.getBoundingClientRect()
      const style = getComputedStyle(el)
      return r.width > 0 && r.height > 0 && style.visibility !== 'hidden' && style.display !== 'none'
    }
    const describe = (el: Element) => ({
      text: (el.textContent || el.getAttribute('aria-label') || el.getAttribute('title') || '').trim().replace(/\s+/g, ' ').slice(0, 80),
      html: el.outerHTML.replace(/\s+/g, ' ').slice(0, 200),
    })

    const dead: { text: string; html: string }[] = []
    for (const el of Array.from(document.querySelectorAll('button, [role="button"], a'))) {
      if (!visible(el) || !managed(el)) continue
      if (el.closest('[aria-hidden="true"], [inert]')) continue
      if ((el as HTMLButtonElement).disabled || el.getAttribute('aria-disabled') === 'true') continue
      if (el.closest('a[href]:not([href="#"]):not([href=""])') && el.tagName !== 'A') continue
      if (el.closest('label')) continue

      if (el.tagName === 'A') {
        const href = (el.getAttribute('href') || '').trim()
        const goesSomewhere = href !== '' && href !== '#' && !/^javascript:/i.test(href)
        if (goesSomewhere || hasHandler(el)) continue
        dead.push(describe(el))
        continue
      }

      const type = (el.getAttribute('type') || 'submit').toLowerCase()
      const form = (el as HTMLButtonElement).form ?? el.closest('form')
      if (el.tagName === 'BUTTON' && form && (type === 'submit' || type === 'reset')) continue
      if (hasHandler(el)) continue
      dead.push(describe(el))
    }
    return dead
  })
}

/** Signs in as the seeded test member through the real sign-in form. */
export async function signIn(page: Page, callbackUrl = '/dashboard') {
  await page.goto(`/auth/signin?callbackUrl=${encodeURIComponent(callbackUrl)}`)
  await waitForHydration(page)
  await fillSignInForm(page, E2E.member.email, E2E.member.password)
  await page.waitForURL((url) => !url.pathname.startsWith('/auth/signin'), { timeout: 20_000 })
  await expect(page).not.toHaveURL(/\/auth\/signin/)
}

/** Fills and submits the sign-in form (not the newsletter box in the footer, which also asks for an email). */
export async function fillSignInForm(page: Page, email: string, password: string) {
  const form = page.locator('form', { has: page.locator('input[type="password"]') })
  await form.locator('input[type="email"]').fill(email)
  await form.locator('input[type="password"]').fill(password)
  await form.locator('button[type="submit"]').click()
}
