### Welcome to Smoosic
Smoosic was designed to allow you to enter music as fast as you can type, once you learn some basic commands and patterns.  While music can be entered in multiple ways, the fastest/easiest way to create or edit in Smoosic is to use some basic keyboard shortcuts.

### Entering and changing notes

[Letter Notes](https://github.com/AaronDavidNewman/Smoosic/wiki/Changing-Notes-letter-notes)

[Chromatics and Octaves](https://github.com/AaronDavidNewman/Smoosic/wiki/Changing-Notes-chromatics-and-octaves)

[Chords](https://github.com/AaronDavidNewman/Smoosic/wiki/Changing-Notes-chords)

### Changing note duration

[Note Duration - notes and dots](https://github.com/AaronDavidNewman/Smoosic/wiki/Changing-Duration-notes-and-dots)

[Note Duration - Tuplets](https://github.com/AaronDavidNewman/Smoosic/wiki/Changing-Duration-tuplets)

[Note Duration - Tuplets](https://github.com/AaronDavidNewman/Smoosic/wiki/Changing-Duration-tuplets)


### Selections
Many operations in Smoosic act on the selected music.

[Selections- notes](https://github.com/AaronDavidNewman/Smoosic/wiki/Selections-notes)


### Selections part 2: Modifier selections

A modifier is anythying that affects a note, such as an articulation or dynamic.  Many modifiers, especially those that affect multiple notes, can be selected with the keyboard.  To select a modifier such as a slur, crescendo, or ending, use 'Alt-left arrow' or 'Alt-right arrow' when the first or last note of the modifier is selected.  This will move the selecttion between modifiers that apply to that note.

You can also select modifiers with the mouse. 

Once selected, you can bring up the modifier dialog by hitting 'Enter'.

![](https://imgur.com/rhOyIKD.gif)

### Toggle modifiers (articulations)
Some modifiers, such as articulations, aren't selectable.  The keys **h**, **i**, **j**, and **k** bring up articulations that aren't selectable, but are placed on the note automatically.  You can toggle position and on/off by repeating the key.

Additional articulations are available from the of articulation button group.

You can customize the articulations selected by the key bindings by changing the `ui/keyBindings/editorKeys.ts` file, or by providing your own bindings.  See the `custom-keybinding.html` example in the project.

![](https://imgur.com/RqY9Nzo.gif)

### Beams and Stems part 1: Direction
The direction of beams and stems is controlled selecting the notes you want to affect and typing **Shift+B**.  The selection will be toggled between auto (default), up, and down. 'Auto' means stems are up if the notes are below 3rd line, so the beam direction will change if the notes do. 

Note that there are 3 settings, even though only 2 will produce a visible change for any given stem, since 'auto' will be either up or down.  

![](https://imgur.com/itUMVBF.gif)

By default, notes are auto-beamed so that a 1/4 note is beamed.  So 1/8 notes in 4/4 time will be beamed in 2's, 16th notes in 4's etc.  In triple time (e.g. 6/8, 9/8), 1/8 notes are beamed in 3's.  You can change this default in the Score Preferences.

You can split a beam at any point using the **x** (mnemonic: **x** to cancel beaming.  You can create a beam by selecting the notes and typing **Shift-X**.  Only notes with 1/8 note duration or less can be beamed.

![](https://imgur.com/wZmXKq8.gif)
