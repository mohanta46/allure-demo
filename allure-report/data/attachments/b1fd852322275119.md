# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: allure-demo.spec.js >> Home Page Suite >> Title check fails
- Location: tests\allure-demo.spec.js:23:3

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Wrong Title"
Received: "Fast and reliable end-to-end testing for modern web apps | Playwright"
Timeout:  3000ms

Call log:
  - Expect "toHaveTitle" with timeout 3000ms
    10 × locator resolved to <html lang="en" dir="ltr" data-theme="light" data-has-hydrated="true" data-theme-choice="system" class="plugin-pages plugin-id-default" data-rh="lang,dir,class,data-has-hydrated">…</html>
       - unexpected value "Fast and reliable end-to-end testing for modern web apps | Playwright"

```

```yaml
- region "Skip to main content":
  - link "Skip to main content":
    - /url: "#__docusaurus_skipToContent_fallback"
- navigation "Main":
  - link "Playwright logo Playwright":
    - /url: /
    - img "Playwright logo"
    - text: Playwright
  - link "Docs":
    - /url: /docs/intro
  - link "MCP":
    - /url: /mcp/introduction
  - link "CLI":
    - /url: /agent-cli/introduction
  - link "API":
    - /url: /docs/api/class-playwright
  - button "Node.js"
  - link "GitHub repository":
    - /url: https://github.com/microsoft/playwright
  - link "Discord server":
    - /url: https://aka.ms/playwright/discord
  - button "Switch between dark and light mode (currently system mode)"
  - button "Search (Control+k)": Search Ctrl K
- banner:
  - heading "Playwright enables reliable web automation for testing, scripting, and AI agents." [level=1]
  - paragraph:
    - text: One API to drive Chromium, Firefox, and WebKit — in your tests, your scripts, and your agent workflows. Available for
    - link "TypeScript":
      - /url: https://playwright.dev/docs/intro
    - text: ","
    - link "Python":
      - /url: https://playwright.dev/python/docs/intro
    - text: ","
    - link ".NET":
      - /url: https://playwright.dev/dotnet/docs/intro
    - text: ", and"
    - link "Java":
      - /url: https://playwright.dev/java/docs/intro
    - text: .
  - link "Get started":
    - /url: /docs/intro
  - link "Star microsoft/playwright on GitHub":
    - /url: https://github.com/microsoft/playwright
    - text: Star
  - link "99k+ stargazers on GitHub":
    - /url: https://github.com/microsoft/playwright/stargazers
    - text: 99k+
- main:
  - heading "Playwright Test" [level=3]
  - paragraph: Full-featured test runner with auto-waiting, assertions, tracing, and parallelism across Chromium, Firefox, and WebKit.
  - code: npm init playwright@latest
  - link "Testing documentation":
    - /url: /docs/intro
  - heading "Playwright CLI" [level=3]
  - paragraph: Token-efficient browser automation for coding agents like Claude Code and GitHub Copilot. Skill-based workflows without large context overhead.
  - code: npm i -g @playwright/cli@latest
  - link "CLI documentation":
    - /url: /docs/getting-started-cli
  - heading "Playwright MCP" [level=3]
  - paragraph: Model Context Protocol server that gives AI agents full browser control through structured accessibility snapshots.
  - code: npx @playwright/mcp@latest
  - link "MCP documentation":
    - /url: /docs/getting-started-mcp
  - heading "Built for testing" [level=2]
  - heading "Auto-wait and web-first assertions" [level=4]
  - paragraph: Playwright waits for elements to be actionable before performing actions. Assertions automatically retry until conditions are met. No artificial timeouts, no flaky tests.
  - heading "Test isolation" [level=4]
  - paragraph: Each test gets a fresh browser context — equivalent to a brand new browser profile. Full isolation with near-zero overhead. Save authentication state once and reuse it across tests.
  - heading "Resilient locators" [level=4]
  - paragraph:
    - text: "Find elements with selectors that mirror how users see the page:"
    - code: getByRole
    - text: ","
    - code: getByLabel
    - text: ","
    - code: getByPlaceholder
    - text: ","
    - code: getByTestId
    - text: . No brittle CSS paths.
  - heading "Parallelism and sharding" [level=4]
  - paragraph: Tests run in parallel by default across all configured browsers. Shard across multiple machines for faster CI. Full cross-browser coverage on every commit.
  - heading "Built for AI agents" [level=2]
  - heading "Accessibility snapshots, not screenshots" [level=4]
  - paragraph: Agents interact with pages through structured accessibility trees — element roles, names, and refs. Deterministic and unambiguous, no vision models required.
  - heading "MCP server" [level=4]
  - paragraph:
    - text: Drop-in
    - link "Model Context Protocol":
      - /url: https://modelcontextprotocol.io
    - text: server for VS Code, Cursor, Claude Desktop, Windsurf, and any MCP client. Full browser control through standard tool calls.
  - heading "CLI for coding agents" [level=4]
  - paragraph: Token-efficient command-line interface with installable skills. Purpose-built for Claude Code, GitHub Copilot, and similar coding agents that need to balance browser automation with large codebases.
  - heading "Session monitoring" [level=4]
  - paragraph: Visual dashboard with live screencast previews of all running browser sessions. Click any session to zoom in and take control.
  - heading "Powerful tooling" [level=2]
  - heading "Test generator" [level=4]:
    - link "Test generator":
      - /url: docs/codegen
  - paragraph: Record your actions in the browser and Playwright writes the test code. Generate assertions from the recording toolbar. Pick locators by clicking on elements.
  - heading "Trace Viewer" [level=4]:
    - link "Trace Viewer":
      - /url: docs/trace-viewer-intro
  - paragraph: Full timeline of test execution with DOM snapshots, network requests, console logs, and screenshots at every step. Investigate failures without re-running.
  - heading "VS Code extension" [level=4]:
    - link "VS Code extension":
      - /url: docs/getting-started-vscode
  - paragraph: Run, debug, and generate tests directly in the editor. Set breakpoints, live-inspect locators in the browser, and view full execution traces in the sidebar.
  - img "Chromium, Firefox, WebKit"
  - paragraph:
    - text: Any browser. Any platform. Chromium, Firefox, and WebKit on Linux, macOS, and Windows. Headless and headed. Also available for
    - link "Python":
      - /url: https://playwright.dev/python/docs/intro
    - text: ","
    - link ".NET":
      - /url: https://playwright.dev/dotnet/docs/intro
    - text: ", and"
    - link "Java":
      - /url: https://playwright.dev/java/docs/intro
    - text: .
  - heading "Chosen by companies and open source projects" [level=2]
  - list:
    - listitem:
      - link "VS Code":
        - /url: https://code.visualstudio.com
        - img "VS Code"
    - listitem:
      - link "Bing":
        - /url: https://bing.com
        - img "Bing"
    - listitem:
      - link "Outlook":
        - /url: https://outlook.com
        - img "Outlook"
    - listitem:
      - link "Disney+ Hotstar":
        - /url: https://www.hotstar.com/
        - img "Disney+ Hotstar"
    - listitem:
      - link "Material UI":
        - /url: https://github.com/mui-org/material-ui
        - img "Material UI"
    - listitem:
      - link "ING":
        - /url: https://github.com/ing-bank/lion
        - img "ING"
    - listitem:
      - link "Adobe":
        - /url: https://github.com/adobe/spectrum-web-components
        - img "Adobe"
    - listitem:
      - link "React Navigation":
        - /url: https://github.com/react-navigation/react-navigation
        - img "React Navigation"
    - listitem:
      - link "Accessibility Insights":
        - /url: https://accessibilityinsights.io/
        - img "Accessibility Insights"
- contentinfo:
  - text: Learn
  - list:
    - listitem:
      - link "Getting started":
        - /url: /docs/intro
    - listitem:
      - link "Playwright Training(opens in new tab)":
        - /url: https://learn.microsoft.com/en-us/training/modules/build-with-playwright/
        - text: Playwright Training
        - img "(opens in new tab)"
    - listitem:
      - link "Learn Videos":
        - /url: /community/learn-videos
    - listitem:
      - link "Feature Videos":
        - /url: /community/feature-videos
  - text: Community
  - list:
    - listitem:
      - link "Stack Overflow(opens in new tab)":
        - /url: https://stackoverflow.com/questions/tagged/playwright
        - text: Stack Overflow
        - img "(opens in new tab)"
    - listitem:
      - link "Discord(opens in new tab)":
        - /url: https://aka.ms/playwright/discord
        - text: Discord
        - img "(opens in new tab)"
    - listitem:
      - link "X(opens in new tab)":
        - /url: https://x.com/playwrightweb
        - text: X
        - img "(opens in new tab)"
    - listitem:
      - link "LinkedIn(opens in new tab)":
        - /url: https://www.linkedin.com/company/playwrightweb
        - text: LinkedIn
        - img "(opens in new tab)"
  - text: More
  - list:
    - listitem:
      - link "GitHub(opens in new tab)":
        - /url: https://github.com/microsoft/playwright
        - text: GitHub
        - img "(opens in new tab)"
    - listitem:
      - link "YouTube(opens in new tab)":
        - /url: https://www.youtube.com/channel/UC46Zj8pDH5tDosqm1gd7WTg
        - text: YouTube
        - img "(opens in new tab)"
    - listitem:
      - link "Blog(opens in new tab)":
        - /url: https://dev.to/playwright
        - text: Blog
        - img "(opens in new tab)"
    - listitem:
      - link "Ambassadors":
        - /url: /community/ambassadors
    - listitem:
      - link "Microsoft Privacy Statement(opens in new tab)":
        - /url: https://go.microsoft.com/fwlink/?LinkId=521839
        - text: Microsoft Privacy Statement
        - img "(opens in new tab)"
  - text: Copyright © 2026 Microsoft
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import * as allure from 'allure-js-commons';
  3  | 
  4  | // ===== TEST SUITE 1 =====
  5  | test.describe('Home Page Suite', () => {
  6  | 
  7  |   // TEST CASE -> will be PASSED
  8  |   test('Title is correct', async ({ page }) => {
  9  |     await allure.epic('Playwright Website');
  10 |     await allure.feature('Home Page');
  11 |     await allure.severity('critical');
  12 | 
  13 |     // STEPS
  14 |     await allure.step('Open playwright.dev', async () => {
  15 |       await page.goto('https://playwright.dev/');
  16 |     });
  17 |     await allure.step('Check page title contains "Playwright"', async () => {
  18 |       await expect(page).toHaveTitle(/Playwright/);
  19 |     });
  20 |   });
  21 | 
  22 |   // TEST CASE -> will be FAILED (assertion is wrong)
  23 |   test('Title check fails', async ({ page }) => {
  24 |     await allure.epic('Playwright Website');
  25 |     await allure.feature('Home Page');
  26 |     await allure.severity('normal');
  27 | 
  28 |     await allure.step('Open playwright.dev', async () => {
  29 |       await page.goto('https://playwright.dev/');
  30 |     });
  31 |     await allure.step('Expect a WRONG title', async () => {
> 32 |       await expect(page).toHaveTitle('Wrong Title', { timeout: 3000 });
     |                          ^ Error: expect(page).toHaveTitle(expected) failed
  33 |     });
  34 |   });
  35 | 
  36 |   // TEST CASE -> will be BROKEN (unexpected error, not an assertion)
  37 |   test('Test crashes with an error', async ({ page }) => {
  38 |     await allure.epic('Playwright Website');
  39 |     await allure.feature('Home Page');
  40 |     await allure.severity('minor');
  41 | 
  42 |     await allure.step('Open playwright.dev', async () => {
  43 |       await page.goto('https://playwright.dev/');
  44 |     });
  45 |     await allure.step('Load test data', async () => {
  46 |       throw new Error('Test data file not found');
  47 |     });
  48 |   });
  49 |   // TEST CASE -> will be BROKEN (test runs out of time)
  50 |   // TEST CASE -> FAILED too (in Playwright, any thrown error = failed)
  51 |   test('Test times out', async ({ page }) => {
  52 |     test.setTimeout(5000);   // this test may run for 5 seconds at most
  53 |     await allure.epic('Playwright Website');
  54 |     await allure.feature('Home Page');
  55 |     await allure.severity('minor');
  56 | 
  57 |     await allure.step('Open playwright.dev', async () => {
  58 |       await page.goto('https://playwright.dev/');
  59 |     });
  60 |     await allure.step('Wait for something that never happens', async () => {
  61 |       await page.waitForTimeout(10000);   // waits 10s, longer than the 5s limit
  62 |     });
  63 |   });
  64 |   // TEST CASE -> will be SKIPPED
  65 |   test.skip('Feature not ready yet', async () => {});
  66 | });
  67 | 
  68 | // ===== TEST SUITE 2 =====
  69 | test.describe('Attachments Suite', () => {
  70 | 
  71 |   test('Screenshot and text attachments', async ({ page }) => {
  72 |     await allure.epic('Playwright Website');
  73 |     await allure.feature('Docs');
  74 |     await allure.severity('normal');
  75 | 
  76 |     await allure.step('Open Docs page', async () => {
  77 |       await page.goto('https://playwright.dev/docs/intro');
  78 |     });
  79 | 
  80 |     await allure.step('Attach a screenshot', async () => {
  81 |       const screenshot = await page.screenshot();
  82 |       await allure.attachment('Docs page screenshot', screenshot, 'image/png');
  83 |     });
  84 | 
  85 |     await allure.step('Attach test data as text', async () => {
  86 |       await allure.attachment('Test data', 'user=demo\nrole=admin', 'text/plain');
  87 |     });
  88 | 
  89 |     // NESTED STEPS (a step inside a step)
  90 |     await allure.step('Verify page content', async () => {
  91 |       await allure.step('Check heading is visible', async () => {
  92 |         await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  93 |       });
  94 |       await allure.step('Check URL', async () => {
  95 |         await expect(page).toHaveURL(/docs\/intro/);
  96 |       });
  97 |     });
  98 |   });
  99 | });
```