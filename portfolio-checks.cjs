// Run against a local server. External links are checked for the intended targets
// without depending on GitHub or LinkedIn allowing automated requests.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const url = process.argv[2] || 'http://127.0.0.1:8000/';
const resume = 'Mohan-Sai-Koppisetti-Resume.pdf';

async function check() {
  const browser = await chromium.launch(process.env.CHROME_BIN
    ? { executablePath: process.env.CHROME_BIN } : {});
  try {
    const page = await browser.newPage({
      isMobile: true, hasTouch: true, reducedMotion: 'reduce', acceptDownloads: true,
      viewport: {width: 390, height: 844}
    });
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('response', res => { if (res.status() >= 400) errors.push(res.url()); });
    page.on('requestfailed', req => errors.push(req.url()));
    await page.goto(url);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(image => image.decode()));
    });

    const broken = await page.evaluate(() => [...document.links]
      .filter(a => a.getAttribute('href').startsWith('#') && !document.getElementById(a.hash.slice(1)))
      .map(a => a.hash));
    assert.deepEqual(broken, []);
    const profile = 'https://github.com/Mohansai25-Prime';
    const href = selector => page.locator(selector).getAttribute('href');
    assert.equal(await href('.more'), profile + '?tab=repositories');
    for (const area of ['.profiles', 'footer']) {
      assert.equal(await href(area + ' a[href*="github.com"]'), profile);
      assert.equal(await href(area + ' a[href*="linkedin.com"]'), 'https://www.linkedin.com/in/mohan-sai-koppisetti/');
    }
    const email = 'mailto:' + (await page.innerText('.email-actions a')).trim();
    assert.equal(await href('.profiles a[href^="mailto:"]'), email);
    assert.equal(await href('.email-actions a'), email);

    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('.resume').tap()]);
    assert.equal(download.suggestedFilename(), resume);
    assert.deepEqual(fs.readFileSync(await download.path()), fs.readFileSync(path.join(__dirname, resume)));

    for (const [selector, repo] of [['.library', 'library-management-system'], ['.shop', 'ShopWaves'], ['.orbit', 'OrbitSalvage']]) {
      const demo = 'https://mohansai25-prime.github.io/' + repo + '/';
      assert.equal(await href(selector + ' .gallery'), demo);
      assert.equal(await href(selector + ' .project-links .button'), demo);
      assert.equal(await href(selector + ' .project-links .text-link'), profile + '/' + repo);
      const card = page.locator(selector);
      const frames = card.locator('.slides img');
      const count = await frames.count();
      assert.equal(count, selector === '.orbit' ? 6 : 2);
      const next = card.getByRole('button', {name:/^Next /});
      const previous = card.getByRole('button', {name:/^Previous /});
      for (let index=0; index<count; index++) {
        const slide = frames.nth(index);
        assert.ok(await slide.isVisible());
        assert.equal(await card.locator('.slides img:visible').count(), 1);
        assert.ok(await slide.getAttribute('alt'));
        const caption = (await card.locator('.gallery-foot span').innerText()).replace(/\s+/g,' ');
        assert.equal(caption, '0'+(index+1)+' / 0'+count+' '+await slide.getAttribute('data-title'));
        await next.tap();
      }
      assert.ok(await frames.first().isVisible());
      await previous.tap();
      assert.ok(await frames.last().isVisible());
      if (selector === '.orbit') {
        const viewer=page.locator('#orbit-viewer');
        await card.locator('.enlarge').tap();
        assert.ok(await viewer.isVisible());
        for (const [key, index] of [['ArrowRight',0],['ArrowLeft',5]]) {
          await page.keyboard.press(key);
          assert.equal(await viewer.locator('img').getAttribute('src'),await frames.nth(index).getAttribute('src'));
          assert.equal(await viewer.locator('p').innerText(),await frames.nth(index).getAttribute('data-note'));
        }
        await viewer.getByRole('button',{name:'Next screenshot'}).tap();
        await page.keyboard.press('Escape');
        assert.ok(await viewer.isHidden());
        assert.ok(await frames.first().isVisible());
      }
      await card.locator('summary').tap();
      assert.ok(await card.locator('.case').isVisible());
    }

    for (const size of [16, 24, 32]) {
      await page.evaluate(n => { document.documentElement.style.fontSize = n + 'px'; }, size);
      for (const width of [320, 360, 390, 420, 555, 700, 701, 768, 820, 1024, 1050, 1051, 1341, 1440, 1920]) {
        await page.setViewportSize({width, height: 820});
        const visiblePreview = await page.locator('.orbit .preview').evaluate(panel =>
          panel.clientHeight >= panel.querySelector('.gallery').clientHeight && panel.clientHeight > 0);
        assert.ok(visiblePreview, 'Orbit gallery collapsed at ' + width + 'px');
        const excess = await page.evaluate(() =>
          document.documentElement.scrollWidth - document.documentElement.clientWidth);
        assert.ok(excess <= 1, 'Horizontal overflow at ' + width + 'px with ' + size + 'px text');
      }
    }
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
    for (const [width, height] of [[320, 568], [480, 320], [667, 320], [844, 390], [1280, 800]]) {
      await page.setViewportSize({width, height});
      for (const link of await page.locator('nav a').all()) {
        const target = await link.getAttribute('href');
        await link.tap();
        await page.waitForFunction(hash => {
          const y = document.querySelector(hash).getBoundingClientRect().top;
          return location.hash === hash && y >= document.querySelector('header').offsetHeight - 1
            && y < innerHeight && document.querySelector('nav [aria-current]')?.hash === hash;
        }, target);
      }
      await page.locator('footer .top-link').tap();
      for (const trigger of ['#play', '.game-open', '#arcade a']) {
        assert.equal(await href(trigger), 'https://mohansai25-prime.github.io/OrbitSalvage/');
      }
    }
    const desktop = await browser.newPage({ viewport: {width: 1280, height: 800} });
    await desktop.route('https://mohansai25-prime.github.io/OrbitSalvage/', r => r.fulfill({body:'Game',contentType:'text/html'}));
    await desktop.goto(url);
    for (const trigger of ['#play','.game-open']) {
      await desktop.locator(trigger).click();
      const frame = desktop.locator('#arcade iframe');
      await frame.waitFor({state:'visible',timeout:6000});
      assert.equal(await frame.getAttribute('src'), 'https://mohansai25-prime.github.io/OrbitSalvage/');
      await desktop.locator('.close-game').click();
      await frame.waitFor({state:'detached'});
    }
    await desktop.close();
    assert.deepEqual(errors, []);
    console.log('Passed link, PDF, gallery, layout, navigation and game checks.');
  } finally {
    await browser.close();
  }
}

check().catch(error => { console.error(error); process.exitCode = 1; });
