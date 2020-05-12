## Keyboard and Pointer Events
During normal music editing, the controller handles keyboard and pointer events and dispatches them to the tracker or editor.

Menus, modal dialogs and the text editor widgets take over the keyboard, mouse and focus.  They also aria-hide the other elements so tabbing does not go to un-usable elements.  In order to get in/out of this safely we use promises.  Menus sometimes create dialogs, and dialogs are created in other places and this affects who and when the promises are resolved.

## Menu promises from keyboard commands
When a keyboard sequence bring up the 'slash' menu, the controller creates the menu manager.  The menu manager takes over the keyboard and creates a menu based on the next command.
1. controller.handleKeydown => unbindKeyboardForMenu => menuMgr.slashMenuMode (returns promise)
2. menu.complete => $trigger(menuDismiss)
3. controller.bindEvents

## Menu promises from Ribbon Buttons
When a menu command is activated from a ribbon button:
1. ribbon.executeMenuButton => controller.unbindKeyboardForMenu => menus:slashMenuMode (returns promise) 
1. menu.complete => $('body').trigger('menuDismiss') triggers promise to resolve  
1. promise.resolve => controller.bindEvents()

## Dialogs called from Menus
When a dialog is created from a menu, e.g. the file dialogs, the closeMenu promise is passed from the menu option to the dialog.  The dialog also pends on closeMenuPromise.  Controller rebinds keyboard events:

1. controller.unbindKeyboardForMenu => menus:slashMenuMode 
1. menu.select => SuiLoadFileDialog.pend(menuCompletePromise) 
1. menu.select=>menu.complete()=>resolve 
1. resolve part 1:controller.then => controller.bindEvents  
1. resolve part 2: fileDialogs => controller.unbindKeyboardForDialog
1. dialog.complete => $trigger(dialogDismiss) => resolve => controller.bindEvents()

Dialogs can be created by the ribbon, keyboard events, or from selectable music elements (such is dialogs for dynamics and lines).

## Text Edit widget
During text edit mode, the text edit widget grabs focus and keyboard for the text entry.  The text dialog modal creates the text edit widget modal, and stays in the foreground to the text edit mode can be entered/exited.  The text modal and the edit modal interact to end or restart the editing session.

1. ribbon.executeMenuButton => controller.unbindKeyboardForMenu(dialog)
2. dialog.createText => editSvgText (returns endTextEditSessionPromise)
3. $.dialogEndButton event => editSvgText.endSession => resolve

Text widget can be restarted, or dialog can be dismissed as above.

## editLyricSession widget
editLyricSession allows the user to edit text and also navigate between notes.  It takes over the keyboard and pointer, and sends keyboard events not involved with navigation to the editSvtText widget.  Events can cause navigation to other notes, and in the case the current editSvgText session is destroyed and a new one created for the new lyric.
editLyricSession is complicated, so another object called noteTextEditSession manages it.  The lyric dialog calls methods or dispatches dialog events to the noteTextEditSession based on the lyric dialog.

1. ribbonEvent => unbindKeyboardForDialog(dialog)
2. dialog => SuiLyricEditComponent 
3.  SuiLyricEditComponent => editLyricSession => (returns detachEditorCompletePromise )
3. editLyricSession => pends on _lyricAddedPromise (DOM for new lyric is created)
3. editLyricSession => editSvgText, returns (endTextEditSessionPromise)

At this point different things can happen.  If the user navigates to another note:
1. editLyricSession => editSvgText.endSession() => resolve endTextEditSessionPromise 
1. editLyricSession => editLyricSession._handleSkip => SyiLyricEditComponent.changed() 
1. editLyricSession gets a new detachEditorCompletePromise 


