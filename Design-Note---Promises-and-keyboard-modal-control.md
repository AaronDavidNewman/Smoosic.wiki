Modal dialogs and the text editor widgets take over the keyboard and focus.  They also aria-hide the other elements so tabbing does not go to un-usable elements.  In order to get in/out of this safely we use promises.  Menus sometimes create dialogs, and dialogs are created in other places and this affects who and when the promises are resolved.

When a menu command is activated from a ribbon button:
1. ribbon.executeMenuButton => controller.unbindKeyboardForMenu => menus:slashMenuMode (returns promise) 2. menu.complete => $('body').trigger('menuDismiss') triggers promise to resolve  3. promise.resolve => controller.bindEvents()

When a dialog is created from a menu, e.g. the file dialogs, the closeMenu promise is passed from the menu option to the dialog.  The dialog also pends on closeMenuPromise.  Controller rebinds keyboard events:

1. controller.unbindKeyboardForMenu => menus:slashMenuMode 2. menu.select => SuiLoadFileDialog.pend(menuCompletePromise) 3.  menu.select=>menu.complete()=>resolve 
  resolve part 1:controller.then => controller.bindEvents  resolve part 2: fileDialogs => controller.unbindKeyboardForDialog)  3. dialog.complete => $trigger(dialogDismiss) => resolve => controller.bindEvents().
