I wanted to allow any subset of the staves in score to be viewable, this required an extensive rewrite of how the UI and renderer interact.  This is now done - additionally, there are the following changes, based on feedback I've received:

1. Delete key no longer deletes measures.  This seemed to surprise people.  The insert key still inserts, though.
2. You can now view any subset of the score in the score view dialog.
3. Rests no longer play a pitch quietly. That was annoying!
4. Rests no longer generate beams
5. Default triple-meter duration is dotted 1/4 for new measure.
6. You can specify auto-advance and auto-play preferences, as well as naming the score.

Also, the text changes are mostly complete.  The text editor is still a little rough, but the editors support super/subscripts, different fonts and are no longer modal, similar to other drawing programs.