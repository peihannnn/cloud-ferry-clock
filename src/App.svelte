<script>
  import { onMount } from 'svelte';
  import { createScene } from './lib/scene.js';
  import { NAMES } from './lib/sights.js';
  const load = (k, d) => { try { return localStorage.getItem('cloud-ferry-' + k) ?? d; } catch { return d; } }, save = (k, v) => { try { localStorage.setItem('cloud-ferry-' + k, v); } catch { /* private window */ } };
  let back, front, head, scene, error = $state(''), ready = $state(false), now = $state(new Date()), other = $state(null), awake = $state(true), mist = $state(false), full = $state(false);
  let zh = $state(load('lang', navigator.language.startsWith('zh') ? 'zh' : 'en') === 'zh'), h12 = $state(load('h12', '0') === '1'), crew = $state(load('crew', 'heron') === 'ram' ? 'ram' : 'heron');
  const shown = $derived.by(() => { if (other === null) return now; const d = new Date(now); d.setHours(0, Math.min(1439, Math.round(other)), 0, 0); return d; });
  const hh = $derived(h12 ? String(shown.getHours() % 12 || 12) : String(shown.getHours()).padStart(2, '0')), mm = $derived(String(shown.getMinutes()).padStart(2, '0')), half = $derived(h12 ? (shown.getHours() < 12 ? (zh ? '上午' : 'AM') : zh ? '下午' : 'PM') : '');
  const date = $derived(shown.toLocaleDateString(zh ? 'zh-CN' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric' })), place = $derived(NAMES[shown.getHours() % 12][zh ? 1 : 0]);
  $effect(() => { save('lang', zh ? 'zh' : 'en'); save('h12', h12 ? '1' : '0'); save('crew', crew); document.documentElement.lang = zh ? 'zh' : 'en'; });
  const swap = () => { crew = crew === 'ram' ? 'heron' : 'ram'; scene?.board(crew); };
  let rest; const wake = () => { awake = true; clearTimeout(rest); rest = setTimeout(() => (awake = false), 4500); };
  const toggleFull = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())?.catch?.(() => {});
  onMount(() => {
    let since = 0, raf, last = performance.now(), dead = false; const still = matchMedia('(prefers-reduced-motion: reduce)').matches; wake();
    let lock = null; const onFull = async () => { full = !!document.fullscreenElement; try { if (full) lock = await navigator.wakeLock?.request('screen'); else await lock?.release(); } catch { /* the screen may sleep */ } }; back.addEventListener('webglcontextlost', () => setTimeout(() => location.reload(), 1500)); document.addEventListener('fullscreenchange', onFull);
    const loop = (n) => { if (dead) return; raf = requestAnimationFrame(loop); if (n - last < 30) return; const real = (n - last) / 1000; last = n; const d = new Date(); if (d.getSeconds() !== now.getSeconds() || d - now > 1000) { now = d; scene.words(head.getBoundingClientRect()); } scene.setTime(other === null ? d : shown); scene.tick(Math.min(real, 0.05), real); if (scene.here !== scene.place) { if (!ready) { if (scene.ready()) { scene.show(scene.place); ready = true; } } else { if (!mist) { mist = true; since = n; } if (scene.ready() && n - since > 880) scene.show(scene.place); } } else if (mist) mist = false; };
    setTimeout(async () => { try { scene = await createScene({ back, front }, { still, crew, onpainting: () => { ready = false; scene?.show(null); } }); window.__clock = { scene, set: (m) => (other = m) }; scene.setTime(new Date()); scene.words(head.getBoundingClientRect()); raf = requestAnimationFrame(loop); } catch (e) { error = e.message; ready = true; } }, 30);
    return () => { dead = true; cancelAnimationFrame(raf); clearTimeout(rest); document.removeEventListener('fullscreenchange', onFull); scene?.dispose(); };
  });
</script>

<svelte:window onpointermove={wake} onpointerdown={wake} onkeydown={wake} />
<main class:quiet={!awake && other === null}>
  <canvas bind:this={back}></canvas><canvas bind:this={front}></canvas>
  <div class="mist" class:on={mist}></div>
  <header bind:this={head}>
    <time datetime="{hh}:{mm}">{hh}<b>:</b>{mm}{#if half}<small>{half}</small>{/if}</time>
    <p>{date}</p><p class="place">{place}</p>
  </header>
  <nav>
    <button onclick={swap} aria-label={zh ? '换一组旅伴' : 'Change the travelers'}>{crew === 'ram' ? (zh ? '苍鹭和水獭' : 'Heron & otter') : zh ? '公羊和小熊猫' : 'Ram & red panda'}</button>
    <button onclick={() => (h12 = !h12)}>{h12 ? (zh ? '24 小时制' : '24-hour') : zh ? '12 小时制' : '12-hour'}</button>
    <button onclick={() => (zh = !zh)}>{zh ? 'English' : '中文'}</button>
    <button onclick={toggleFull}>{full ? (zh ? '退出全屏' : 'Exit full screen') : zh ? '全屏' : 'Full screen'}</button>
  </nav>
  <footer>
    <input type="range" min="0" max="1439" aria-label={zh ? '看看其他时间' : 'Look at another time of day'} value={shown.getHours() * 60 + shown.getMinutes()} oninput={(e) => (other = +e.currentTarget.value)} />
    {#if other !== null}<button onclick={() => (other = null)}>{zh ? '回到现在' : 'Back to now'}</button>{:else}<span>{zh ? '拖动，看看其他时间' : 'Drag to see other hours'}</span>{/if}
  </footer>
  {#if error}<p class="error">{error}</p>{/if}
  <div class="veil" class:gone={ready}>{zh ? '正在画海……' : 'Painting the sea…'}</div>
</main>

<style>
  :global(html, body) { margin: 0; height: 100%; background: #0b3f6e; overflow: hidden; }
  main { position: fixed; inset: 0; color: #fff; font-family: 'Avenir Next', 'PingFang SC', system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
  main.quiet { cursor: none; } canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  header { isolation: isolate; position: absolute; left: clamp(22px, 4.6vw, 84px); top: clamp(26px, 5vh, 64px); text-shadow: 0 1px 2px #08264f99, 0 0 9px #08264fb3, 0 0 26px #08264f99; pointer-events: none; }
  time { display: block; font: 400 clamp(76px, 11vw, 176px)/.95 Baskerville, 'Songti SC', 'Hoefler Text', Georgia, serif; font-variant-numeric: lining-nums tabular-nums; letter-spacing: -.01em; margin-left: -.04em; }
  time b { font-weight: 400; position: relative; top: -.06em; margin: 0 .02em; } time small { font-size: .2em; margin-left: .35em; letter-spacing: .06em; }
  header p { margin: 10px 0 0; font-size: clamp(16px, 1.5vw, 23px); font-weight: 600; } header .place { margin-top: 3px; font: 600 clamp(18px, 1.7vw, 26px)/1.4 Baskerville, 'Songti SC', Georgia, serif; }
  nav { position: absolute; right: clamp(14px, 2vw, 32px); top: clamp(14px, 2.4vh, 28px); display: flex; gap: 8px; } nav, footer { transition: opacity .7s; } .quiet nav, .quiet footer { opacity: 0; }
  nav:focus-within, footer:focus-within { opacity: 1 !important; }
  button { min-height: 44px; padding: 0 16px; border: 0; border-radius: 22px; background: #0b2f5a80; color: #fff; font: 600 14px/1 inherit; font-family: inherit; cursor: pointer; } button:hover { background: #0b2f5ab8; } button:focus-visible, input:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
  footer { position: absolute; left: 50%; bottom: clamp(16px, 3.4vh, 36px); transform: translateX(-50%); width: min(620px, calc(100vw - 48px)); display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 14px; font-weight: 500; text-shadow: 0 1px 8px #0a2c5a; } footer span { min-height: 44px; line-height: 44px; }
  input { width: 100%; height: 32px; margin: 0; background: none; appearance: none; -webkit-appearance: none; cursor: grab; } input::-webkit-slider-runnable-track { height: 3px; border-radius: 2px; background: #ffffff99; } input::-moz-range-track { height: 3px; border-radius: 2px; background: #ffffff99; } input::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; margin-top: -9.5px; border-radius: 50%; background: #fff; box-shadow: 0 1px 8px #0a2c5a88; } input::-moz-range-thumb { width: 22px; height: 22px; border: 0; border-radius: 50%; background: #fff; }
  .mist { position: absolute; inset: 0; background: linear-gradient(#cfe3ea, #eef5f4 45%, #bfdbe2); opacity: 0; transition: opacity .85s; pointer-events: none; } .mist.on { opacity: 1; }
  .veil { position: absolute; inset: 0; display: grid; place-items: center; background: #0b3f6e; font: 400 22px Baskerville, 'Songti SC', serif; transition: opacity 1.2s, visibility 1.2s; } .veil.gone { opacity: 0; visibility: hidden; } .error { position: absolute; inset: 45% 0 auto; text-align: center; z-index: 2; }
  @media (max-width: 600px) { nav { top: auto; bottom: 104px; left: 0; right: 0; gap: 6px; justify-content: center; } nav button { padding: 0 11px; font-size: 13px; } header { top: 48px; } }
</style>
