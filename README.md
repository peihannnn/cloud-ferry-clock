# Cloud Ferry Clock · 渡云

A painted sea that tells the real time.

### [▶ Open the clock](https://peihannnn.github.io/cloud-ferry-clock/)

## Demo video

[![Demo of the clock: twelve places, the raft crossing, the change of the hour](public/preview.webp)](https://peihannnn.github.io/cloud-ferry-clock/demo.mp4)

**[Watch it in full quality](https://peihannnn.github.io/cloud-ferry-clock/demo.mp4)** (52 seconds, 1080p, no sound)

## How to use it

**Step 1. Open** [peihannnn.github.io/cloud-ferry-clock](https://peihannnn.github.io/cloud-ferry-clock/) in a browser. There is nothing to install and no account. It shows the time on your own device.

**Step 2. Press "Full screen"** at the top right. After a few seconds the buttons fade, and only the sea and the time are left.

**Step 3. Leave it on.** Put it on a second monitor while you work, on a tablet by the bed, or on a TV when friends visit.

To leave full screen, press <kbd>Esc</kbd>. To bring the buttons back, move the mouse or touch the screen.

### The buttons

![The clock with its five controls numbered](public/controls.jpg)

| | Control | What it does |
| :-: | --- | --- |
| 1 | **Full screen** | Fills the screen and asks your device to stay awake |
| 2 | **Slider** | Drag it to see any other hour of the day |
| 3 | **Back to now** | Returns to the real time (it appears after you drag) |
| 4 | **12-hour / 24-hour** | Changes how the time is written |
| 5 | **中文 / English** | Changes the language |

The clock remembers your language and hour style.

### Without internet

1. Download **[cloud-ferry-clock.html](https://github.com/peihannnn/cloud-ferry-clock/releases/latest/download/cloud-ferry-clock.html)**.
2. Double-click the file. It opens in your browser and works offline.

### If something is wrong

- **The page stays blank or shows an error:** the clock needs WebGL. Update your browser, or turn on hardware acceleration in its settings.
- **"Full screen" does nothing:** some phones do not allow it for web pages. The clock still works in the normal window.
- **The screen goes dark:** the clock can only ask your device to stay awake in full screen. If it still sleeps, change the sleep setting on the device.

## What to look for

- **The sky is your sky.** Dawn, noon, sunset and stars follow the time on your device, and the moon has its real phase.
- **Twelve places, one for each hour:** Moon Gate, Windbell Rock, Sleeping Whale, Lighthouse, Stilt Village, Sea Arch, Boulder Garden, Lantern Tree, Stone Pillars, Old Fishing Boats, Pagoda Island and Floating Island.
- **The raft is the minute hand.** It crosses from left to right once an hour. On the hour, mist covers the sea and brings the next place.
- **The travelers keep time too.** Nori the otter hops on the hour and sleeps from ten at night until six. Old Reed the heron never stops rowing.

## How it is made

There are no picture files in the clock itself. Every rock, tree and wave is painted by code: each place is sculpted in a WebGL shader, passed through a round brush filter, then lit live by the light of the hour. Built with Svelte and Vite into one self-contained HTML file. It needs a browser with WebGL, and it respects the "reduce motion" setting.

```sh
npm install
npm run dev      # work on it
npm test         # check the light of the day and the moon
npm run build    # one file: dist/index.html
```
