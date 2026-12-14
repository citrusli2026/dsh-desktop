import { test, expect } from '@playwright/test'
import { launchTrashHarness } from './trash-harness.ts'

/**
 * The floating desktop-tools panel is a quick launcher, not a settings page:
 * every action must stay reachable without scrolling at a normal window
 * height. The 2026-11 redesign moved the four utility groups into a
 * two-column grid and folded the Feishu card into a one-row summary; the
 * 2026-12 pass removed the duplicated standalone Feishu row (the card's
 * Manage button opens the same manager) and tightened spacing/typography.
 *
 * Budget: the empty-state panel measured 886px before the redesign, 492/505px
 * after the 2026-11 pass and 398/395px (zh/en) after this pass, so 430px
 * fails loudly on any regression while leaving room for the optional
 * companions group and a running LAN pairing row.
 */
const MAX_PANEL_HEIGHT = 430

for (const locale of ['zh', 'en'] as const) {
  test(`desktop tools panel stays compact ${locale} @desktop-ui`, async ({}, info) => {
    info.setTimeout(150_000)
    const harness = await launchTrashHarness(false, { locale, theme: locale === 'zh' ? 'light' : 'dark' })
    const { page, app } = harness
    try {
      const main = await app.browserWindow(page)
      await main.evaluate(win => win.setContentSize(1200, 900))
      await page.locator('[data-dsh-controls-trigger]').click()
      const panel = page.locator('[data-dsh-controls-panel]')
      await expect(panel).toBeVisible()
      // The connect-state read lands asynchronously; wait for the quick card
      // before measuring, because the layout (and therefore the height) folds
      // the standalone Feishu row away once the card is present.
      await expect(panel.locator('[data-dsh-feishu-quick]')).toBeVisible()

      const measure = await panel.evaluate(element => {
        const height = (selector: string) => {
          const node = element.querySelector<HTMLElement>(selector)
          return node === null ? 0 : Math.round(node.getBoundingClientRect().height)
        }
        const rowTop = (selector: string) => Array.from(element.querySelectorAll<HTMLElement>(selector))
          .map(node => Math.round(node.getBoundingClientRect().top))
        return {
          panel: Math.round(element.getBoundingClientRect().height),
          head: height('[data-dsh-controls-panel-head]'),
          connect: height('section[data-dsh-controls-group="connect"]'),
          recovery: height('section[data-dsh-controls-group="recovery"]'),
          maintenance: height('section[data-dsh-controls-group="maintenance"]'),
          info: height('section[data-dsh-controls-group="info"]'),
          feishu: height('[data-dsh-feishu-quick]'),
          actions: element.querySelectorAll('[data-dsh-controls-action]').length,
          connectRows: rowTop('section[data-dsh-controls-group="connect"] [data-dsh-controls-action]'),
          infoRows: rowTop('section[data-dsh-controls-group="info"] [data-dsh-controls-action]'),
        }
      })
      console.log(`[${locale}] panel ${measure.panel}px (head ${measure.head}, connect ${measure.connect} incl. feishu ${measure.feishu}, recovery ${measure.recovery}, maintenance ${measure.maintenance}, info ${measure.info}); ${measure.actions} actions`)

      await panel.screenshot({ path: info.outputPath(`desktop-tools-panel-${locale}.png`) })
      expect(measure.panel).toBeLessThanOrEqual(MAX_PANEL_HEIGHT)
      // Utility groups pair their actions on one row.
      const [aboutTop, starTop] = measure.infoRows
      expect(aboutTop).toBe(starTop)
      // The quick card owns the manager entry now, so the connect group has
      // one action row (pairing) instead of the duplicated standalone FS row.
      expect(measure.connectRows).toHaveLength(1)
      const quick = panel.locator('[data-dsh-feishu-quick]')
      await expect(quick).toBeVisible()
      await expect(quick.locator('[data-dsh-feishu-manage]')).toBeVisible()
      expect(await quick.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true)
      // The whole palette fits the 900px window without a scrollbar.
      expect(await panel.evaluate(element => element.scrollHeight <= element.clientHeight)).toBe(true)
    } finally {
      await harness.close()
    }
  })
}
