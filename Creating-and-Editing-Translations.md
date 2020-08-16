I've created some graphical tools that will make it easier for translators to create and maintain translations.

Translations for the Smoosic UI are stored in JSON files that are part of the source of the project.  When you switch languages as a user, Smoosic replaces the English strings with that of your language of choice in dialogs, menus, and the ribbon buttons.  It will even switch direction right-to-left for languages that work that way (for the UI, not the music!)

The convention for naming these files is:
`language_xx.js`
where 'xx' is the language code for your language, e.g. fr for French, es for Spanish, etc.  (I may incorporate dialects, e.g. es-mx for Mexican dialect of Spanish).