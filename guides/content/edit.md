# Edit your reels with Claude

## 1. The free repo: 32 editing styles

https://github.com/ryansimmpson/reels-edit

Made by ryansimmpson (MIT licence), not by me.

**You need:** a Mac, Claude Code, Node 22 or newer, ffmpeg, uv and the Xcode command line tools.

**Install:**

```
xcode-select --install
brew install ffmpeg node uv
git clone https://github.com/ryansimmpson/reels-edit
cd reels-edit
./install.sh
```

**Then tell Claude Code:**

> Edit ~/Movies/clip.mp4 in the giant-text-behind-head style

**The 3 styles from the reel:**

- `giant-text-behind-head`: big text behind your head
- `numbered-list-overlay`: numbered list on top
- `glass-ui-graphics`: glass graphics

## 2. My folder template

Make one folder for every reel:

```
my-reel/
  raw/            your video, one file
  knowledge/
    notes.txt     what to show, links, music yes or no
    images/       screenshots and logos
    clips/        reels you like
```

**What to write in notes.txt:**

```
Topic:
Links to show:
Must show:
Keep private:
Music: yes / no
Call to action:
```

Put this folder where Claude Code can open it, then write:

> Edit the video in my-reel/raw. Use my-reel/knowledge/notes.txt.

By @vector.devv
