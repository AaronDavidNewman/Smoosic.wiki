### Welcome to Smoosic
Smoosic was designed to allow you to enter music as fast as you can type, once you learn some basic commands and patterns.  While music can be entered in multiple ways, the fastest/easiest way to create or edit in Smoosic is to use some basic keyboard shortcuts.  

You can customize the key bindings (which keys do what) by changing the files in `src/ui/keyBindings/` directory, or by providing your own bindings.  See the `custom-keybinding.html` in the project that demonstrates how to create your own key bindings.

![](https://imgur.com/jJ5utJm.gif)

### Welcome to Smoosic
Smoosic was designed to allow you to enter music as fast as you can type, once you learn some basic commands and patterns.  While music can be entered in multiple ways, the fastest/easiest way to create or edit in Smoosic is to use some basic keyboard shortcuts.  

You can customize the key bindings (which keys do what) by changing the files in `src/ui/keyBindings/` directory, or by providing your own bindings.  See the `custom-keybinding.html` in the project that demonstrates how to create your own key bindings.

![](https://imgur.com/jJ5utJm.gif)

### Pitches part 1
You change notes chromatically using **-** and **=** key.  You can change the octave using the **_** (underscore) and **+** (plus) keys.   The mnemonic device for this is 'plus and minus' for raising and lowering pitches.  You can change the enharmonic spelling of the note using the **Shift+E** (mnemonic: E for enharmonic - get it?).  And **Shift+F** gives you a courtesy, or cautionary, accidental (mnemonic - F comes after E).

![](https://imgur.com/1tC94sV.gif)

### Pitches part 2 - Chords
You can create chords and intervals using the number keys along the top of the keyboard.  The **3** key makes a third, the **4** key a fourth, and so on.  **Shift+3** gives you the 3rd below.

You can toggle selection to individual pitches by using **Shift+UpArrow**. So to create a G triad, starting with **g**, hit **3** for the 'B', **3** again for the 'D'.  So far, we have G major.  To lower the 3rd, **Shift+up** to select the 'B', then **-** to lower the pitch.

![](https://imgur.com/NGXRJQZ.gif)

### Duration
Changing duration is a little different in Smoosic than other programs.  Rather than selecting a duration (quarter note, etc.), you change (increase/decrease) the duration of existing notes.

You can change the length of notes using the **,** and **.** (comma and period) keys, which halve and double the note lengths, respectively.  You can add a dot to the length of the note (multiplying length by 3/2 for the first dot, and 5/4 for the second dot, if you like to think of it that way) or remove a dot, using the **>** (**Shift+,**) and **,**.  The mnemonic device for these is **>** makes note duration greater. **<**  makes note duration less.  (On most QWERTY keyboards, comma shifted is **<** and period shifted is **>**).

![](https://imgur.com/5ZWq2Xe.gif)

### Duration part 2: Tuplets
You can create tuplets from the keyboard by typing **Ctrl+3**, **Ctrl+5** or **Ctrl+7** for triplets, quintuplets, and septuplets, respectively.  Individual notes in a tuplet can be doubled and halved with the duration keys **-** (minus) and **=** (equals), just like non-tuplets.  You 'untupletify' a tuplet by **Ctrl+0**.

![](https://imgur.com/uBpQwXD.gif)

### Selections part 1
Many operations in Smoosic act on the selected music.  You select the music the way you select text in a text app, with the **→** to move right, **←** to move left.   **Shift+→** expands the selection left, etc. 

![](https://imgur.com/5ZWq2Xe.gif)

In the last example, note how the selection is preserved as the notes get shorter.  When you change something, Smoosic will try to keep the selection as close as possible to what you had when the music changes.
You can also use the mouse to select notes.  Selecting a range across multiple staves is not supported (yet).  But you can use **Control+click** to select notes in multiple staves.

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
