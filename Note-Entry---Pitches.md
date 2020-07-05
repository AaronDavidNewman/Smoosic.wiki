There are a few ways to enter notes in Smoosic.  You can click on the piano widget keys, or you can enter notes directly from the keyboard.

## Your first Smoosical notes
### Notes from the keyboard
The keys a-g on the computer keyboard will enter a corresponding note, A-G, on the staff (Most key commands in Smoosic have a mnemonic device).  The default behavior is for the cursor to advance when a note is entered in this way.  (Future behavior, auto-advance can be overridden). You navigate to the notes using the keyboard navigation arrows.

![](https://imgur.com/lxR0NI7.gif)

You change the octave from the keyboard using the '_' and '+' (underscore, aka shift-minus, and plus), and change notes chromatically using '-' and '=' key.  The mnemonic device for this is 'plus and minus' for raising and lowering pitches.  You can change the enharmonic spelling of the note using the 'Shift-E' (mnemonic: E for enharmonic - get it?).  And Shift-F gives you a courtesy, or cautionary, accidental (mnemonic - F comes after E).

![](https://imgur.com/1tC94sV.gif)

You can create chords and intervals using the number keys along the top of the keyboard.  The '3' key makes a third, the '4' key a fourth, and so on.  Shift+number gives you the interval down.

![](https://imgur.com/IwoeWi3.gif)

Note that the interval starts from the highest note in the chord, for intervals going up, and the lowest note in the chord, for intervals going down.  You can select individual pitches in the chord using 'Shift-Up Arrow' as shown.  This is similar to how modifiers like dynamics are selected.  Once you have the pitch selected, you can change it using the up-down commands shows above, or change the enharmonic spelling.

There is currently no way to remove a single pitch from the chord.  If you want to collapse the chord, just type a letter a-g on the keyboard, and it will be replaced with a single note.

### Notes from the piano tool
You can also add notes to your score with the piano tool, by clicking on the corresponding notes.

![](https://imgur.com/MOMlIg3.gif)

Clicking on the piano gives the selected note the piano pitch.  The octave of the note is based on the clef, so for treble clef, the 'C' is middle 'C'.  You can change the octave of the note, and move the pitch up and down.  The top buttons affect the pitch, and the bottom buttons navigate or change the length of the note.  Clicking on the chord button acts like a 'sustain' that puts additional notes in chords.

Everything that can be done from the piano widget, and most things in Smoosic generally, can be done more efficiently with keyboard commands. Once you are comfortable with the computer keyboard, you can free up some screen real-estate by closing the piano widget (cross control in lower left).  You can bring it up again with the piano menu button on the left.

## Changing note length
You can change the length of notes using the ',' and '.' (comma and period) keys, which halve and double the note lengths, respectively.  You can add a dot to the length of the note (multiplying length by 3/2) or remove a dot (multiply length by 2/3) using the '>' and '<'.  The mnemonic device for these is '>' makes more note.  '<' makes less note.  (On most QWERTY keyboards, comma shifted is '<' and period shifted is '>').

![](https://imgur.com/5ZWq2Xe.gif)

Note how the selection is preserved as the notes get shorter.  When you change something, Smoosic will try to keep the selection as close as possible to what you had.  You can use the cursor navigation keys to move to a specific selected note.

![](https://imgur.com/woMw4RH.gif)

When you increase the length of a note, Smoosic always 'borrows' from the next note in the measure that is eligible.  So when you double the length of the 8th note, it combines the 16th, and 2 32nd notes, and collapses them into a single quarter.  If Smoosic can't honor the request, it does nothing.  For instance, it can't remove the dot from a note with no dot, and it can't extend beyond the length of the measure.

You can create tuplets from the keyboard by typing Ctrl-3, Ctrl-5 or Ctrl-7 for triplets, quintuplets, sextuplets, respectively.  Tuplets can doubled and halved, also, where it works.  You 'untupletify' a tuplet by Ctrl-0.

![](https://imgur.com/uBpQwXD.gif)




