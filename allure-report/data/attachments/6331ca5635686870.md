# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: allure-demo.spec.js >> Home Page Suite >> Test crashes with an error
- Location: tests\allure-demo.spec.js:37:3

# Error details

```
Error: Test data file not found
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Skip to main content":
    - link "Skip to main content" [ref=e3] [cursor=pointer]:
      - /url: "#__docusaurus_skipToContent_fallback"
  - navigation "Main" [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link "Playwright logo Playwright" [ref=e7] [cursor=pointer]:
          - /url: /
          - img "Playwright logo" [ref=e9]
          - generic [ref=e10]: Playwright
        - link "Docs" [ref=e11] [cursor=pointer]:
          - /url: /docs/intro
        - link "MCP" [ref=e12] [cursor=pointer]:
          - /url: /mcp/introduction
        - link "CLI" [ref=e13] [cursor=pointer]:
          - /url: /agent-cli/introduction
        - link "API" [ref=e14] [cursor=pointer]:
          - /url: /docs/api/class-playwright
        - button "Node.js" [ref=e16] [cursor=pointer]
      - generic [ref=e17]:
        - link "GitHub repository" [ref=e18] [cursor=pointer]:
          - /url: https://github.com/microsoft/playwright
        - link "Discord server" [ref=e19] [cursor=pointer]:
          - /url: https://aka.ms/playwright/discord
        - button "Switch between dark and light mode (currently system mode)" [ref=e21] [cursor=pointer]
        - button "Search (Control+k)" [ref=e25] [cursor=pointer]:
          - generic [ref=e26]: Search
          - generic [ref=e31]:
            - generic [ref=e32]: Ctrl
            - generic [ref=e33]: K
  - generic [ref=e34]:
    - banner [ref=e35]:
      - generic [ref=e36]:
        - heading "Playwright enables reliable web automation for testing, scripting, and AI agents." [level=1] [ref=e37]
        - paragraph [ref=e38]:
          - text: One API to drive Chromium, Firefox, and WebKit — in your tests, your scripts, and your agent workflows. Available for
          - link "TypeScript" [ref=e39] [cursor=pointer]:
            - /url: https://playwright.dev/docs/intro
          - text: ","
          - link "Python" [ref=e40] [cursor=pointer]:
            - /url: https://playwright.dev/python/docs/intro
          - text: ","
          - link ".NET" [ref=e41] [cursor=pointer]:
            - /url: https://playwright.dev/dotnet/docs/intro
          - text: ", and"
          - link "Java" [ref=e42] [cursor=pointer]:
            - /url: https://playwright.dev/java/docs/intro
          - text: .
        - generic [ref=e43]:
          - link "Get started" [ref=e44] [cursor=pointer]:
            - /url: /docs/intro
          - generic [ref=e45]:
            - link "Star microsoft/playwright on GitHub" [ref=e46] [cursor=pointer]:
              - /url: https://github.com/microsoft/playwright
              - text: Star
            - link "99k+ stargazers on GitHub" [ref=e48] [cursor=pointer]:
              - /url: https://github.com/microsoft/playwright/stargazers
              - text: 99k+
    - main [ref=e49]:
      - generic [ref=e52]:
        - generic [ref=e53]:
          - heading "Playwright Test" [level=3] [ref=e54]
          - paragraph [ref=e55]: Full-featured test runner with auto-waiting, assertions, tracing, and parallelism across Chromium, Firefox, and WebKit.
          - code [ref=e56]: npm init playwright@latest
          - link "Testing documentation" [ref=e58] [cursor=pointer]:
            - /url: /docs/intro
        - generic [ref=e59]:
          - heading "Playwright CLI" [level=3] [ref=e60]
          - paragraph [ref=e61]: Token-efficient browser automation for coding agents like Claude Code and GitHub Copilot. Skill-based workflows without large context overhead.
          - code [ref=e62]: npm i -g @playwright/cli@latest
          - link "CLI documentation" [ref=e64] [cursor=pointer]:
            - /url: /docs/getting-started-cli
        - generic [ref=e65]:
          - heading "Playwright MCP" [level=3] [ref=e66]
          - paragraph [ref=e67]: Model Context Protocol server that gives AI agents full browser control through structured accessibility snapshots.
          - code [ref=e68]: npx @playwright/mcp@latest
          - link "MCP documentation" [ref=e70] [cursor=pointer]:
            - /url: /docs/getting-started-mcp
      - generic [ref=e72]:
        - heading "Built for testing" [level=2] [ref=e73]
        - generic [ref=e75]:
          - generic [ref=e76]:
            - heading "Auto-wait and web-first assertions" [level=4] [ref=e77]
            - paragraph [ref=e78]: Playwright waits for elements to be actionable before performing actions. Assertions automatically retry until conditions are met. No artificial timeouts, no flaky tests.
            - heading "Test isolation" [level=4] [ref=e79]
            - paragraph [ref=e80]: Each test gets a fresh browser context — equivalent to a brand new browser profile. Full isolation with near-zero overhead. Save authentication state once and reuse it across tests.
          - generic [ref=e81]:
            - heading "Resilient locators" [level=4] [ref=e82]
            - paragraph [ref=e83]:
              - text: "Find elements with selectors that mirror how users see the page:"
              - code [ref=e84]: getByRole
              - text: ","
              - code [ref=e85]: getByLabel
              - text: ","
              - code [ref=e86]: getByPlaceholder
              - text: ","
              - code [ref=e87]: getByTestId
              - text: . No brittle CSS paths.
            - heading "Parallelism and sharding" [level=4] [ref=e88]
            - paragraph [ref=e89]: Tests run in parallel by default across all configured browsers. Shard across multiple machines for faster CI. Full cross-browser coverage on every commit.
      - generic [ref=e91]:
        - heading "Built for AI agents" [level=2] [ref=e92]
        - generic [ref=e94]:
          - generic [ref=e95]:
            - heading "Accessibility snapshots, not screenshots" [level=4] [ref=e96]
            - paragraph [ref=e97]: Agents interact with pages through structured accessibility trees — element roles, names, and refs. Deterministic and unambiguous, no vision models required.
            - heading "MCP server" [level=4] [ref=e98]
            - paragraph [ref=e99]:
              - text: Drop-in
              - link "Model Context Protocol" [ref=e100] [cursor=pointer]:
                - /url: https://modelcontextprotocol.io
              - text: server for VS Code, Cursor, Claude Desktop, Windsurf, and any MCP client. Full browser control through standard tool calls.
          - generic [ref=e101]:
            - heading "CLI for coding agents" [level=4] [ref=e102]
            - paragraph [ref=e103]: Token-efficient command-line interface with installable skills. Purpose-built for Claude Code, GitHub Copilot, and similar coding agents that need to balance browser automation with large codebases.
            - heading "Session monitoring" [level=4] [ref=e104]
            - paragraph [ref=e105]: Visual dashboard with live screencast previews of all running browser sessions. Click any session to zoom in and take control.
      - generic [ref=e107]:
        - heading "Powerful tooling" [level=2] [ref=e108]
        - generic [ref=e110]:
          - generic [ref=e111]:
            - heading [level=4] [ref=e112]:
              - link "Test generator" [ref=e113] [cursor=pointer]:
                - /url: docs/codegen
            - paragraph [ref=e114]: Record your actions in the browser and Playwright writes the test code. Generate assertions from the recording toolbar. Pick locators by clicking on elements.
          - generic [ref=e115]:
            - heading [level=4] [ref=e116]:
              - link "Trace Viewer" [ref=e117] [cursor=pointer]:
                - /url: docs/trace-viewer-intro
            - paragraph [ref=e118]: Full timeline of test execution with DOM snapshots, network requests, console logs, and screenshots at every step. Investigate failures without re-running.
          - generic [ref=e119]:
            - heading [level=4] [ref=e120]:
              - link "VS Code extension" [ref=e121] [cursor=pointer]:
                - /url: docs/getting-started-vscode
            - paragraph [ref=e122]: Run, debug, and generate tests directly in the editor. Set breakpoints, live-inspect locators in the browser, and view full execution traces in the sidebar.
      - generic [ref=e124]:
        - img "Chromium, Firefox, WebKit" [ref=e125]
        - paragraph [ref=e126]:
          - text: Any browser. Any platform. Chromium, Firefox, and WebKit on Linux, macOS, and Windows. Headless and headed. Also available for
          - link "Python" [ref=e127] [cursor=pointer]:
            - /url: https://playwright.dev/python/docs/intro
          - text: ","
          - link ".NET" [ref=e128] [cursor=pointer]:
            - /url: https://playwright.dev/dotnet/docs/intro
          - text: ", and"
          - link "Java" [ref=e129] [cursor=pointer]:
            - /url: https://playwright.dev/java/docs/intro
          - text: .
      - generic [ref=e133]:
        - heading "Chosen by companies and open source projects" [level=2] [ref=e134]
        - list [ref=e135]:
          - listitem [ref=e136]:
            - link [ref=e137] [cursor=pointer]:
              - /url: https://code.visualstudio.com
              - img "VS Code" [ref=e138]
          - listitem [ref=e139]:
            - link [ref=e140] [cursor=pointer]:
              - /url: https://bing.com
              - img "Bing" [ref=e141]
          - listitem [ref=e142]:
            - link [ref=e143] [cursor=pointer]:
              - /url: https://outlook.com
              - img "Outlook" [ref=e144]
          - listitem [ref=e145]:
            - link [ref=e146] [cursor=pointer]:
              - /url: https://www.hotstar.com/
              - img "Disney+ Hotstar" [ref=e147]
          - listitem [ref=e148]:
            - link [ref=e149] [cursor=pointer]:
              - /url: https://github.com/mui-org/material-ui
              - img "Material UI" [ref=e150]
          - listitem [ref=e151]:
            - link [ref=e152] [cursor=pointer]:
              - /url: https://github.com/ing-bank/lion
              - img "ING" [ref=e153]
          - listitem [ref=e154]:
            - link [ref=e155] [cursor=pointer]:
              - /url: https://github.com/adobe/spectrum-web-components
              - img "Adobe" [ref=e156]
          - listitem [ref=e157]:
            - link [ref=e158] [cursor=pointer]:
              - /url: https://github.com/react-navigation/react-navigation
              - img "React Navigation" [ref=e159]
          - listitem [ref=e160]:
            - link [ref=e161] [cursor=pointer]:
              - /url: https://accessibilityinsights.io/
              - img "Accessibility Insights" [ref=e162]
  - contentinfo [ref=e163]:
    - generic [ref=e164]:
      - generic [ref=e165]:
        - generic [ref=e166]:
          - generic [ref=e167]: Learn
          - list [ref=e168]:
            - listitem [ref=e169]:
              - link "Getting started" [ref=e170] [cursor=pointer]:
                - /url: /docs/intro
            - listitem [ref=e171]:
              - link [ref=e172] [cursor=pointer]:
                - /url: https://learn.microsoft.com/en-us/training/modules/build-with-playwright/
                - text: Playwright Training
                - img "(opens in new tab)" [ref=e173]
            - listitem [ref=e175]:
              - link "Learn Videos" [ref=e176] [cursor=pointer]:
                - /url: /community/learn-videos
            - listitem [ref=e177]:
              - link "Feature Videos" [ref=e178] [cursor=pointer]:
                - /url: /community/feature-videos
        - generic [ref=e179]:
          - generic [ref=e180]: Community
          - list [ref=e181]:
            - listitem [ref=e182]:
              - link [ref=e183] [cursor=pointer]:
                - /url: https://stackoverflow.com/questions/tagged/playwright
                - text: Stack Overflow
                - img "(opens in new tab)" [ref=e184]
            - listitem [ref=e186]:
              - link [ref=e187] [cursor=pointer]:
                - /url: https://aka.ms/playwright/discord
                - text: Discord
                - img "(opens in new tab)" [ref=e188]
            - listitem [ref=e190]:
              - link [ref=e191] [cursor=pointer]:
                - /url: https://x.com/playwrightweb
                - text: X
                - img "(opens in new tab)" [ref=e192]
            - listitem [ref=e194]:
              - link [ref=e195] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/playwrightweb
                - text: LinkedIn
                - img "(opens in new tab)" [ref=e196]
        - generic [ref=e198]:
          - generic [ref=e199]: More
          - list [ref=e200]:
            - listitem [ref=e201]:
              - link [ref=e202] [cursor=pointer]:
                - /url: https://github.com/microsoft/playwright
                - text: GitHub
                - img "(opens in new tab)" [ref=e203]
            - listitem [ref=e205]:
              - link [ref=e206] [cursor=pointer]:
                - /url: https://www.youtube.com/channel/UC46Zj8pDH5tDosqm1gd7WTg
                - text: YouTube
                - img "(opens in new tab)" [ref=e207]
            - listitem [ref=e209]:
              - link [ref=e210] [cursor=pointer]:
                - /url: https://dev.to/playwright
                - text: Blog
                - img "(opens in new tab)" [ref=e211]
            - listitem [ref=e213]:
              - link "Ambassadors" [ref=e214] [cursor=pointer]:
                - /url: /community/ambassadors
            - listitem [ref=e215]:
              - link [ref=e216] [cursor=pointer]:
                - /url: https://go.microsoft.com/fwlink/?LinkId=521839
                - text: Microsoft Privacy Statement
                - img "(opens in new tab)" [ref=e217]
      - generic [ref=e219]: Copyright © 2026 Microsoft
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
  32 |       await expect(page).toHaveTitle('Wrong Title', { timeout: 3000 });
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
> 46 |       throw new Error('Test data file not found');
     |             ^ Error: Test data file not found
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