// Optional developer smoke test. Uses a local Playwright install; never takes screenshots.
// PLAYWRIGHT_PATH=/absolute/path/to/playwright/index.mjs node tests/smoke.mjs
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_PATH ? pathToFileURL(process.env.PLAYWRIGHT_PATH).href : 'playwright');
const browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}),args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:1100}});
const errors=[], external=[];
page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
page.on('request',r=>{if(!r.url().startsWith('http://localhost:8080')&&!r.url().startsWith('data:'))external.push(r.url())});
let seed=1893;
function rand(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
function pick(n){const a=Array.from({length:12},(_,i)=>i);for(let i=11;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
const {rooms}=await import('../game/art.js');
async function clickPicture(x,y,side='left'){const b=await page.locator('#'+side).boundingBox();await page.mouse.click(b.x+x/760*b.width,b.y+y/600*b.height)}
await page.goto('http://localhost:8080/?shot=start&seed=1893');
assert.match(await page.locator('#card').innerText(),/The Gilded/);
assert.equal(await page.evaluate(()=>document.querySelector('#left').getContext('2d').getImageData(100,100,1,1).data[3]),255);
await page.goto('http://localhost:8080/?shot=play&seed=1893');
assert.equal(await page.locator('#remaining').innerText(),'4');
const before=await page.locator('#time').innerText();await page.waitForTimeout(1100);assert.equal(await page.locator('#time').innerText(),before);
const first=pick(7);
// A click 45 picture pixels away from a visible change must still count.
const anchor=rooms[0].anchors[first[3]];await clickPicture(anchor[0]+45,anchor[1]);assert.equal(await page.locator('#remaining').innerText(),'3');
await page.waitForTimeout(50);
const ringPixels=await page.evaluate(([x,y])=>['left','right'].map(id=>Array.from(document.getElementById(id).getContext('2d').getImageData(x+35,y,1,1).data)),anchor);
assert.deepEqual(ringPixels[0],ringPixels[1]);assert.deepEqual(ringPixels[0].slice(0,3),[243,200,104]);
await page.keyboard.press('p');assert.equal(await page.locator('body').getAttribute('class'),'paused');assert.equal(await page.locator('#left').isVisible(),false);
await page.keyboard.press('Escape');assert.equal(await page.locator('#overlay').getAttribute('class'),'overlay hidden');
await page.keyboard.press('h');assert.equal(await page.locator('#hints').innerText(),'2');rand(); // hint consumes a random value
await page.keyboard.press('ArrowRight');await page.keyboard.press('Space');
// The coloured spout is well beyond 48 pixels from the watering can's anchor.
const [canX,canY]=rooms[0].anchors[5];const remainingBeforeCan=Number(await page.locator('#remaining').innerText());
await clickPicture(canX-70,canY-20,'right');assert.equal(Number(await page.locator('#remaining').innerText()),remainingBeforeCan-1);
for(const id of first.slice(4))await clickPicture(...rooms[0].anchors[id],'right');
assert.match(await page.locator('#card').innerText(),/Beautifully/);
await page.locator('#next').click();assert.equal(await page.locator('#scene-title').innerText(),rooms[1].name);
const second=pick(8);for(const id of second)await clickPicture(...rooms[1].anchors[id]);
await page.locator('#next').click();assert.equal(await page.locator('#scene-title').innerText(),rooms[2].name);
const third=pick(9);for(const id of third)await clickPicture(...rooms[2].anchors[id],'right');
await page.locator('#next').click();assert.match(await page.locator('#card').innerText(),/A keeper/);
await page.locator('#again').click();assert.equal(await page.locator('#remaining').innerText(),'7');
await page.goto('http://localhost:8080/?shot=end&seed=1893');assert.match(await page.locator('#card').innerText(),/5,380/);
// Normal play: title -> instructions -> game; repeated empty guesses exercise timeout.
await page.goto('http://localhost:8080/?seed=1893');await page.locator('#begin').click();await page.locator('#go').click();
await page.keyboard.down('Shift');await page.keyboard.down('d');await page.waitForTimeout(150);await page.keyboard.up('d');await page.keyboard.up('Shift');
for(let i=0;i<46;i++)await clickPicture(380,580);
assert.match(await page.locator('#message').innerText(),/golden rings/);await page.waitForTimeout(4400);assert.match(await page.locator('#card').innerText(),/Every morning/);
await page.setViewportSize({width:390,height:844});
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
console.log('PASS: title, how-to, stable shot modes, 45px forgiveness, paired canvas, pause cover, keyboard, hint, all three scenes, replay, final, timeout, mobile overflow, no browser errors or network dependencies.');
await browser.close();
