## Keyboard and Pointer Events
During normal music editing, the controller handles keyboard events and dispatches them to the tracker or the editor.  Tracker handles navigation keys and the editor handles music keys.  It also handles the '/' key that brings up menus.

It also handles mouse events that occur inside the music svg.  This is used to select musical elements.  Ribbon buttons and keyboard commands often work on selections.

When menus, modal dialogs and the text editor widgets are active, we want all the keyboard and mouse events to go to them.  In order to hand control of the mouse and keyboard off, we use promises.  Menus sometimes create dialogs, in this case there are 2 promises.  One is resolved when the menu is dismissed.  The dialog pends on this, and then takes control via another promise.  (Usually we don't need to unbind pointer events since there is an overlay that prevents the music svg from receiving those).

## Menu promises from keyboard commands
When a keyboard sequence bring up the 'slash' menu, the controller creates the menu manager.  The menu manager takes over the keyboard and creates a menu based on the next command.  It passes the menu promise into the menu when it is created, and the menu resolves the promise when it is dismissed.  (DI stands for dependency injection - the controller has a notifier interface that is passed to the menus or dialogs).
1. controller.evKey('/') => suiMenuManager.slashMenuMode (this) => (DI)controller.unbindKeyboardForModal(closeMenuPromise)
1. suiMenuManager => eventSource.bindKeydownHandler(this)... menu stuff happens
2. menu.complete => eventSource.unbindKeyboardHandler(this) => closeMenuPromise.resolve() => ...controller.then(bindEvents)

## Dialogs called from Menus
When a dialog is created from a menu, e.g. the file dialogs, the closeMenu promise is passed from the menu option to the dialog.  The dialog also pends on closeMenuPromise.  Controller rebinds keyboard events:

1. suiMenuManager.slashMenuMode => (DI)controller.unbindKeyboardForModal(closeMenuPromise)
1. ... menu selects the load option
1. SuiLoadFileDialog.complete() => resolve closeMenuPromise 
1. resolve part 1:controller.then => controller.bindEvents  
1. resolve part 2: SuiLoadFileDialog.then => (DI)controller.unbindKeyboardForDialog(this)
1. Dialog does it's thing
1. dialog.complete => resolve => controller.then(bindEvents)

Dialogs can be created by the ribbon, keyboard events, or from selectable music elements (such is dialogs for dynamics and lines).

## Text Edit Dialogs
During text edit mode, the text edit widget grabs focus and keyboard for the text entry.  This requires the text dialogs to have 2 different event 'modes': One when the text widget is active, and all keyboard events are handled by the text widget.  When we are not editing the text directly, the dialog box handles the usual font settings, etc.

This example uses he lyric dialog but the text creation widget is similar.

2. dialog.display => (DI)controller.unbindKeyboardForModal.  
3. dialog.lyricEditComponentControl.startEditSession => returns promise
1. lyricEditComponent => eventSource.bindKeydownHandler(this) ... lyrics are edited
1. evButton(edit complete button) => lyricEditCompnonentControl.resolve()
1. dialog.changed => eventSource.bindKeydownHandler(this) ... other 

There are some other objects in the call stack for the text edit dialogs, because these objects are a bit more complicated.

## editLyricSession widget
editLyricSession allows the user to edit text and also navigate between notes.  It takes over the keyboard and pointer, and sends keyboard events not involved with navigation to the editSvgText widget.  Events can cause navigation to other notes, and in the case the current editSvgText session is destroyed and a new one created for the new lyric.

Events from the dialog are sent to noteTextEditSession.  Events from the editing session are sent to the dialog via. dependency injection (notifier pattern)

1. SuiLyricDialog.createAndDisplay() => SuiLyricEditComponent.startEditSession => noteTextEditSession.startEditingSession => editLyricSession.editNote() returns detachEditorCompletePromise, creates addLyricComplete promise
2. editLyricSession resolves addLyricCompletePromise => editSvtText.endTextEditSessionPromise returns promise

At this point different things can happen.  If the user navigates to another note:
1. editLyricSession.handleKeydown => editSvgText.endSession() => resolve endTextEditSessionPromise 
1. editLyricSession.handleSkip => editLyricSession._handleSkip => (DI) noteTextEditSession.notifySelectionChanged() => (DI) SuiLyricEditComponent.notifySelectionChanged
1. editLyricSession.handleSkip  => editLyricSession.editNote... and the process starts on the next note

If the user ends the session from the dialog UI by interacting with the dialog component:
1. SuiLyricEditComponent.endSessionDom => editLyricSession.detach => editSvgText.endSession() triggers endTextEditSessionPromise 
2. editLyricSession._handleSkip => (DI) noteTextEditSession.detachCompleteEvent => (DI) SuiLyricEditComponent.notifySelectionChanged() => noteTextEditSession.isRunning => SuiLyricEditComponent.endSessionDom

At this point the dialog box takes over control of the events.




