How is the world treating you?  Updated 10-31-2021
News and views about the [Smoosic Application](https://aarondavidnewman.github.io/Smoosic/release/html/smoosic.html) and [Smoosic Library](https://codepen.io/aarondavidnewman/pen/WNoRqgg)

## Typescript migration complete (Halloween, 2021)
All of the project files have been rewritten in Typescript.  The UI, particularly the dialog and menus, have been redone in a more component-friendly way.  I expect to create new pens that describe how to create new UI elements, and modify existing ones.

## Webpack migration complete (August, 2021)
Typescript migration underway.  Most SMO files are already migrated.  Pens have been updated to reflect the new build target.

If you are using the library, the biggest change will be mangling the 'Smo' namespace in your references to Smoosic types.

## Webpack and general rewrite (July, 2021)
2 ways to do a thing, right and over.  Some aspects of Smoosic need a fresh iteration before I can go much further.

First big change, moving from concat to webpack.  I realize now why people use it.  There's no other way to check for defined/unused symbols with a bunch of 
scripts that don't know about each other.

Once I am in webpack-land, I can start moving the SMO music files to typescript.  Right now it is too easy to pass an Ornament when an Articulation is expected, etc.

While doing this, I expect to revisit the object model.  2 things that I did not consider in the first go-round:
1.  Formatting can be score or part-specific, and can be score-wide or page-wide
2.  Modifiers can be mapped to a specific note/measure, or the column, and can also be per part or per score.
3.  Some attributes of objects are generated while rendering, others are serialized and persist.

Out of consideration for those who use Smoosic currently, and fear that it won't work out, I'm doing this work on a separate branch.  I expect existing Smoosic files will be backwards-compatible.  I will try to minimize the impact on existing codes.

## UI improvements and bug fixes (April 3, 2021)  

Background Rendering, Lyrics/Multi-Voice/Scrolling improvements and bug fixes.

Rendering longer scores, even just a page or 2, was frustrating.  It can take several seconds to re-render the entire score.  We now render in the background, with a progress bar, allowing one to edit while the score is rendering.  Full re-render timer is pro-rated on render time, so you get more editing time.

Fixed some bugs with xml import/export.

Added measure-add dialog, for multiple measures.

[Smoosic Application](https://aarondavidnewman.github.io/Smoosic/release/html/smoosic.html)
## Feb, 2021

Introducing...the Smoosic API.  I've made a few minor tweaks in the initialzaiton that make it possible to create a library version of Smoosic.  This has no native GUI, so you can create your own, or just call the API and render some music.  

I created the following pens to help demonstrate how to use it.

[Smoosic API](https://codepen.io/aarondavidnewman/pen/gOLgNEv)  This creates a simple HTML container, and renders a score in it.  It demonstrates the mimimal objects you need to create, and how to update the model in such a way that your changes get rendered.

[Load Score](https://codepen.io/aarondavidnewman/pen/XWNpLGJ)  This demonstrates how to load a pre-made score and render it.

[Load Music XML](https://codepen.io/aarondavidnewman/pen/LYbxKqb) Similar to the above, but with an Music XML score (finale format).

[Simple Music Editor](https://codepen.io/aarondavidnewman/pen/WNoRqgg)  I've been asked how to embed the editor in CKEditor or some other application that has its own event model  This example shows that.  It implements a very minimal music editor, and shows how keyboard and mouse events are handled.

## Jan, 2021
[Music XML](https://github.com/AaronDavidNewman/Smoosic/wiki/Music-XML-Input) - input, and eventually output, music XML
## December, 2020
[Actions and automation](https://github.com/AaronDavidNewman/Smoosic/wiki/Actions-and-Automation) - generate scripts for automation and testing

[Score view and other improvements](https://github.com/AaronDavidNewman/Smoosic/wiki/Score-View-changes,-Dec.-2020) - features for score management and (eventually) parts.

## October, 2020
[Text Overhaul (WIP) ](https://github.com/AaronDavidNewman/Smoosic/wiki/October,-2020)

## August 15, 2020
Translation Editor

## July 14, 2020
Chord changes

## June 7, 2020
Basic internationalization changes, rtl and ltr support
