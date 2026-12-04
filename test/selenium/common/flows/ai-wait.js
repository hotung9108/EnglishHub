import assert from 'node:assert/strict';

// Test execution budgets, not product response-time acceptance requirements.
export const AI_WAIT_MS = Number(process.env.SELENIUM_AI_WAIT_MS || 300000);
export const AI_UI_WAIT_MS = Number(process.env.SELENIUM_AI_UI_WAIT_MS || 120000);
for (const [name, value] of Object.entries({AI_WAIT_MS, AI_UI_WAIT_MS})) {
  assert.ok(Number.isInteger(value) && value >= 1000 && value <= 900000, `${name} must be an integer between 1000 and 900000 ms`);
}

export async function waitForAIText(ctx, selector, accept, label = 'AI result must appear on the UI') {
  let text = null;
  const started = Date.now();
  try {
    await ctx.driver.wait(async () => {
      // An absent element means the UI is still pending. Do not nest the
      // normal 10-second visible() wait inside this longer polling window.
      text = await ctx.driver.executeScript(`const e=document.querySelector(arguments[0]);
        return e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'?e.innerText.trim():null;`, selector);
      return text !== null && accept(text);
    }, AI_UI_WAIT_MS, label, 1000);
    return text;
  } finally {
    await ctx.evidence('ai-ui-wait', {selector, budgetMs: AI_UI_WAIT_MS, elapsedMs: Date.now() - started, lastText: text});
  }
}
