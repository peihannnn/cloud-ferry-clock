# Cloud Ferry Clock · 渡云

A painted sea that tells the real time.

[![Cloud Ferry Clock](public/preview.webp)](https://peihannnn.github.io/cloud-ferry-clock/)

**[Open the clock](https://peihannnn.github.io/cloud-ferry-clock/)** · **[Watch the 52-second demo](https://peihannnn.github.io/cloud-ferry-clock/demo.mp4)**

## How to use it

1. Open the clock in a browser on a computer, tablet or phone. There is nothing to install and no account.
2. Press **Full screen**. After a few seconds the buttons fade and only the sea and the time are left.
3. Leave it on: on a second monitor, on a tablet by the bed, or on a big screen behind a gathering.

In full screen the clock asks your device to keep the screen awake. Move the mouse or touch the screen to bring the buttons back.

| To do this | Do this |
| --- | --- |
| See another hour | Drag the slider, then press **Back to now** |
| Change between 12 and 24 hours | Top right button |
| Change between English and 中文 | Top right button |
| Use it without internet | Download `cloud-ferry-clock.html` from [Releases](https://github.com/peihannnn/cloud-ferry-clock/releases/latest) and open it |

## What to look for

- **The sky is your sky.** Dawn, noon, sunset and stars follow the time on your device, and the moon has its real phase.
- **Twelve places, one for each hour:** Moon Gate, Windbell Rock, Sleeping Whale, Lighthouse, Stilt Village, Sea Arch, Boulder Garden, Lantern Tree, Stone Pillars, Old Fishing Boats, Pagoda Island and Floating Island.
- **The raft is the minute hand.** It crosses from left to right once an hour. On the hour, mist covers the sea and brings the next place.
- **The travelers keep time too.** Nori the otter hops on the hour and sleeps from ten at night until six. Old Reed the heron never stops rowing.

## How it is made

There are no picture files in the clock. Every rock, tree and wave is painted by code: each place is sculpted in a WebGL shader, passed through a round brush filter, then lit live by the light of the hour. Built with Svelte and Vite into one self-contained HTML file. It needs a browser with WebGL, and it respects the "reduce motion" setting.

```sh
npm install
npm run dev      # work on it
npm test         # check the light of the day and the moon
npm run build    # one file: dist/index.html
```
