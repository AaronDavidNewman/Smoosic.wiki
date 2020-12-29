One of my goals for Smoosic is to make common tasks automatable.  I also need to be able to create unit test cases that can exercise the whole functionality of Smoosic.  Over time, the unit test cases are not keeping up with all the new UI work.

Whenever you create a new score, an empty actions array is created. As you edit, the array is populated and you can save the actions from your editing session.  You can load the actions from the file menu and the array will be played back.

This is useful now for unit testing, but will be more useful when we set it up so you can have a library of actions (some might call them macros).  I can also add logical constructs to the actions - iterating over all selections, for instance - that would make a powerful customization engine.

The serialized actions and serialized score both share a plain `.json` extension right now, unfortunately.  I will think more about how to format these files so they can be distinguished from each other (and from any JSON file).

An example of the file:

```
[{
    "method": "moveSelectionLeft",
    "parameters": []
  },
  {
    "method": "setPitch",
    "parameters": [
      "c"
    ]
  },
  {
    "method": "moveSelectionRight",
    "parameters": []
  },
  {
    "method": "moveSelectionLeft",
    "parameters": []
  },
  {
    "method": "transposeSelections",
    "parameters": [
      -12
    ]
  },
...
];
```
