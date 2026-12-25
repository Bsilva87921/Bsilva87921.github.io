"""Questions straight to the built-in guide. qa.py <key> [question ...]; with no question it asks everything the page suggests. qa.py all prints only what looks wrong."""
import asyncio, re, sys
import h
from playwright.async_api import async_playwright
from h import P
JS = """async qs => { const A = CH.adapter(), ST = CH.state(), out = []; if (!qs.length) { const s = []; for (let i = 0; i < 8; i++) (A.suggestions(ST) || []).forEach(q => s.push(q)); (typeof REEL !== 'undefined' ? REEL.items : []).forEach(x => x.ask && s.push(x.ask)); qs = [...new Set(s)]; }
  for (const q of qs) { try { const r = await A.answer(q, ST), d = document.createElement('div'); d.innerHTML = r.html; d.querySelectorAll('svg,button').forEach(x => x.remove()); d.querySelectorAll('li,p,tr,h3,h4,div').forEach(x => x.append(' / ')); out.push([q, d.textContent.replace(/\\s+/g, ' ').replace(/( \\/)+/g, ' /').trim(), (r.follow || []).join(' | ')]); } catch (e) { out.push([q, 'ERROR ' + e.stack.slice(0, 300), '']); } } return out; }"""
async def ask(p, k, qs):
    b, pg = await h.page(p, '/probable-atlas/' + P[k], 1360, 900, 'dark', 1, False, init="try{sessionStorage.setItem('atlas-open','1')}catch(e){}")
    await pg.wait_for_timeout(4000); r = await pg.evaluate(JS, qs); await b.close(); return r
async def main(k, qs):
    h.serve()
    async with async_playwright() as p:
        if k != 'all':
            for q, a, f in await ask(p, k, qs): print('Q', q); print('   ', a[:900]); print('     >', f[:200])
            return
        for k in P:
            r = await ask(p, k, []); bad = [(q, a[:160]) for q, a, _ in r if re.search(r"ERROR|undefined|NaN|could not match|can't answer|\[object|Infinity", a) or len(a) < 60]
            print(f'{k:9s}{len(r)} questions', '' if not bad else f'LOOK AT {bad}', flush=True)
asyncio.run(main(sys.argv[1], sys.argv[2:]))
