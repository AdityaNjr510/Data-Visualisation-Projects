# Homework #1: D3 Simple

The purpose of this homework is to teach you some basic grammar and functionalities contained in D3.js:

* Loading from two datasets
* Performing DOM selection
* Filtering data attributes
* Dynamically update visualized attributes
* Creating axes
* Adding a legend
* Using the D3 domain, range, and scale functions
* Adding axis labels
* Creating circles and lines in svg

The starter codes for homework assignments uses D3 v7. You should use D3 v7 for your homeworks and project. If you are referencing online code tutorials, keep in mind that syntax may slightly change between versions! Be sure to also check the latest D3 documentation.




## Data and Chart Description

This assignment uses two csv files in the `dataset/` folder: `females_data.csv` and `males_data.csv`. From 1991 to 2022, these list a series of countries and their corresponding female and male employment rates respectively. In the visualization that you create (see image below), there will be a dropdown listing 5 countries; when the user changes the country in the dropdown, that country's employment rate will be shown for males and females using a lollipop chart.

## To start the assignment

* Clone this code to your local machine.
* Using a local server (such as HTTP Simple Server), open the **index.html** file. Remember, homeworks will be graded using Firefox and Python's HTTP Simple Server.
* Modify the source code according to the instructions below.
* Commit and push the code back to this repository to submit your assignment. The finished page in `index.html` should look like this:

![Completed Assignment](homework-1/img/completed.png)

## Assignment Steps

### Step 0: 
In the HTML file's `head` section, add your name and email.

### Step 1:
In the HTML file, there is a div with the id 'myDataVis'. Create an `svg` element inside this div. The `svg` should have a width of 1000 px and a height of 600 px.

> 🔍 **Note:** You can add the `svg` directly in the HTML or via Javascript in the `js/main.js` file.

### Step 2:
Create a `select` dropdown element in `index.html` inside the `div` element with a class `col-3`, and add 5 countries from the dataset as options for the dropdown. Use CSS to make the width of the select 100% for the `div` that it's inside. Then, add code so that, when the country in the `select` is changed, the draw lollipop chart function in `js/main.js` will be called.

> 🔍 **Hint:** There's multiple ways to do this! For example, you could add an `onchange` event, or create an event listener using Javascript. 

### Step 3:
In `main.js`, the males and females csv files are loaded. Once the data is loaded,  store it in one or more global variables so that when the country changes we don't need to load the datasets again.

Since D3 doesn't have any information about the attribute types of the new files, it interprets every data value as a string. To use the quantatitive columns as such, you'll need to do some data wrangling to convert each row of the data to the correct numeric format. For your 5 selected countries, change the attribute type from string to numeric. D3's data loading functions (e.g. d3.csv) have a provision for that, which is documented [here](https://github.com/d3/d3-fetch/blob/master/README.md). You can also do the converting after you have loaded the data.

### Step 4:
Next, create the x- and y-axes for your chart. The x-axis will show years, so we will use a `d3.scaleTime` for it. The y-axis will show employment rate, so we will use `d3.scaleLinear`. The y-axis range will be 1990-2023 (the data goes from 1991-2022, but we're adding 1 year padding on each end), and the x-axis range will be 0 to the maximum employment rate value (either male or female, whichever is highest) for the currently selected country over the time period.

> 🔍 **Hint:** You'll need to use D3 `range` and `domain` to do this.

> 🔍 **Hint:** `d3.scaleTime` operates on Javascript `Date` objects, not numbers! Convert your start and end year values to `Date` objects when adding them to the domain.

### Step 5:
We want to visualize the relationship of male and female employement rates in selected country from 1991 to 2022, in order to observe how this relationship has changed over the time period of our dataset. For this we will create a [lollipop chart](https://datavizproject.com/data-type/lollipop-chart/). A lollipop chart is similar to a bar chart, but instead of using rectangles to show data values, it shows lines with circles at the top.

For each year in dataset, you should show two different colored lines, one for male and another for female. You can pick the colors you want to use, but they should be easily distinguishable. Append a circle at the top of each line for both male and female to create lollipop visualization.

> 🔍 **Hint:** Since your x-scale uses Javascript `Date` objects, you should convert your year values to Date objects to correctly call your x scale. You can do this operation here, or when you do your data wrangling in Step 3 (instead of converting to numerics, convert to `Date` objects).

> 🔍 **Hint:** You don't want the two lollipops for a year to overlap, so give them each a small amount of offset. In the image above, the male lollipop for each year is offset left 5 pixels, and the female lollipop is offset right 5 pixels.

> 🔍 **Hint:** Give a bit of margin around the outside of your chart so your objects don't run off the edge of the `svg`.


### Step 6:
It’s important to help your audience understand what is going on in the chart. To do this, add a legend at the upper right corner of the chart. The legend should have a square showing the colors, with labels reading "Female Employment Rate" and "Male Employment Rate". Then add titles for your x-axis and y-axis: "Year" for the x-axis and a rotated "Employment Rate" for the y-axis.

### Step 7:
As a final step, make the chart interactive. When the user updates the country value in the drop down, the chart should be redrawn to show the values for the newly selected country.

Once you are finished with Step 7 and you have your chart looking similar to the screenshot above, you are done! Be sure to commit and push your completed code by the deadline.

### Extra Credit:

Instead of simply redrawing the chart in Step 7 when a user selects a different country, use D3 transitions to animate each lollipop from the old to new values (that is, either growing or shrinking)
- You should animate both the lollipops AND the axis simultaneously during this transition.
- This step is worth up to +2 extra credit points.

---

## Grading

This assignment is worth 10 points.
- (1 pt each) Steps 0, 1, 2, 3, 6, and 7
- (2 pts each) Steps 4 and 5


# Homework #2: Linking Charts and Adding Interactivity

The purpose of this homework is to give you practice interactively building and linking more complex visualizations together in D3. By the end of this assignment you should be able to:

- Dynamically create and parse a string dataset in JavaScript
- Visualize a hierarchical dataset in a treemap and a flow dataset in a Sankey diagram
- Dynamically update charts based on user interactions
- Add an interactive tooltip

The screenshot below shows an example of what your finished interface will look like.

![imgs/interface.png](homework-2/imgs/interface.png)

## Overview

The starter code for this assignment shows three panels on the `index.html` page. The top panel contains a `textarea` html element and a `submit` button. The user can enter a set of text and then click the button. This should create a treemap chart in the bottom-left panel. The treemap will visualize the distribution of the entered text characters based on how many times they appear in the `textarea` (i.e., each rectangle will be sized based on the count of that character; a larger rectangle will indicate that character appears more often). The treemap will also be hierarchical: consonants will be one color (and grouped together), vowels another color (grouped together), and punctuation characters a third color (grouped together). 

Clicking a rectangle for a character (in the screenshot above, the `a` rectangle has been clicked) will create a Sankey diagram in the bottom-right panel. In the Sankey, the left column show chracters in the `textarea` that are immediately prior to the selected character (e.g., `la`, `ma`, `na`, etc.) and the right column characters immediately after the selected character (`am`, `ad`, `ab`, etc.). The middle column will be the selected character. All nodes in the Sankey diagram will be sized based on their count (e.g., for the left column, how often `la` occurs, how often `ma` occurs, etc.).

## Data Description

The text entered into the `textarea` element will consitute the dataset for your visualizations. You should assume that the entered characters will be of the following types. 
- consonants (`bcdfghjklmnpqrstvwxz`)
- vowels (`aeiouy`): for the purposes of this assignment, the letter `y` should always be considered a vowel
- punctuation (`.,!?:;`): period, comma, question mark, exclamation mark, colon, and semi-colon are required, though you may support additional characters if desired

You may ignore other characters, including spaces, line breaks, tabs, and other symbols like $, @, ", etc. 
As an example, if the user submits the following as their text:

```html
 Lorem Ipsum Dolor Sit Amet! Consectetur Adipiscing elit?
```

You would count the number of times each vowel appears in the submitted text:

```
a: 2, e: 5, i: 6, o: 4, u: 2, y: 0
 ```

Note that I'm storing the vowels in a case-insensitive manner; you should also do this! Count and store the vowels, consonants (also case-insensitive), and punctuation characters  into a hierarchical data structure that is appropriate for a treemap visualization. 

The rectangles in the treemap will be sized based on the count of the character (i.e., a bigger rectangle indicates that character appears more often), and organized based on its vowel/consonant/punctuation grouping. You may design your own categorical colormap to indicate these groups, or use a pre-defined D3 colormap. Add a small spacing/padding between the rectangles, similar to what is shown in the screenshots. When you hover on a rectangle in the treemap, display a tooltip indicating the character name and its count (see below GIF). The tooltip should smoothly follow the mouse cursor, and disapper when 
 
 When the user clicks on a rectangle, you'll create a Sankey chart in the third panel. This Sankey chart will have three columns: the middle column will show the currently selected character, the left column will show the characters that appear in the `textareaa` immediately before the selected character (with the rectangles sized based on how often this happens), and the right column will show characters that occur immediately afterwards (likewise sized). You'll need to create another dataset for this chart (i.e., one that shows which characters are found immeidately before the selected character, and how often they occur, and characters that appear after the selected character).

You can consider testing using random text generators, such as [https://loremipsum.io/generator](https://loremipsum.io/generator) when working on your page. 

## To complete the assignment

- Clone this code template to your local machine.
- Start a local server and open the `index.html` page.
- Modify the given code according to the instructions below to achieve the requested interface.
- Commit and push the code back to this repository to submit it.

## Step 0: Starting code

When you first run the page, you should see the empty interface. Add your name and email to the top. It's up to you if you want to write your JavaScript code in a separate JS file, or in the main `index.html` file.

## Step 1: Displaying a treemap chart

When the page first loads, all three panels should be blank.
When the user enters a set of text in the top panel and then clicks on the `Submit` button, you should display a treemap that shows the distrubution of grammar characters from the `textarea` (i.e., the vowel counts, the consonant counts, and the punctuation counts in the entered text).

- You'll want to first read the entered text from the `textarea` and store it in a set of one or more data structures. Every time the submit button is pressed, you'll need to clear and recreate these (and re-display the treemap).
- Your treemap should be centered inside the `#treemap_div` svg. You may choose the margin around the chart, but make it doesn't go outside of the `svg`'s bounds, and that it's not too small.
- Choose a categorical d3 color scale for this chart by picking a color scale from [https://github.com/d3/d3-scale-chromatic](https://github.com/d3/d3-scale-chromatic) or creating your own manual one. All vowels will be one color, consonants another, and puncutations a third.
- Similar to what's shown in the treemap, the rectangles in each group should be organized together (e.g., all vowels together). There are various ways to create these hierarchies; for my code, I used this [D3.js Graph Gallery tutorial](https://d3-graph-gallery.com/graph/treemap_custom.html) as a reference (make sure you refernece the D3 v6 code, which is similar to v7, instead of the v4 code), and you may also find it beneficial (you can play around with the treemap paddings to figure out how to do the spacings correctly).
- Give the rectangles in this chart a 1 pixel black border (i.e., `stroke-width=1`), and add a small padding/margin between the rectangles.

| 🔍 **Hint:** Make sure your dataset is in the correct form when creating the treemap. The D3 Graph Gallery tutorial, for example, links to a JSON file that shows a correct hierarchical/nested dataset that is suitable for the `d3.treemap()` funcion.


![homework-2/imgs/hover.gif](homework-2/imgs/tooltip_treemap.gif)

## Step 2: Displaying a Sankey chart

When the user clicks on a rectangle in the treemap, draw a Sankey diagram in the bottom right panel. Your design should look similar to what is in the screenshots. The chart should be centered in the panel (with reasonable margins, similar to the screenshots), with nodes sized based on the counts of each character.

- The node rectangles in the Sankey diagram should be the same colors as the rectangles in the treemap. In my screenshots, I put a bit of spacing/padding between the rectangles (i.e., vertical spacing between the rectangles in the left column), and added a small rounding to the rectangles. You should give the bars a 1 pixel thick black border.
- If the user clicks on a different rectangle in the treemap, re-load the Sankey diagram for the selected character. When you do this, you'll need to build an appropriate dataset: the left column will show the counts of characters that occur immediately before that character (e.g., in the top screenshot on this page, `a` is selected, and the left column shows `la`, `ma`, etc.). The middle column sizes the `a` character based on the number of times it appears in the submitted text, and the right column shows characters immediately after `a` (e.g., `am`, `ad`, etc.). The ordering for nodes in the left/right columns is up to you (I'm using the ordering outputted by D3's `sankey` library).
- If the user clicks the `submit` text button in the top panel (thus submitting a new set of text, and re-loading the treemap), clear the Sankey diagram (make this a blank panel).
- You should also update the text at the top of this panel whenever a Sasnkey chart is loaded/cleared. When no chart is shown, the text should say `Character flow for ...`. When a character is selected, it should say `Character flow for 'char'`, where `char` is the selected character.

| 🔍 **Hint:** D3 does not contain a `sankey` function in its base library, so you'll need to import one. There are several libraries out there; for my demo code, I used the `d3-sankey.min.js` library linked here: [Sankey Diagram with D3 v7
](https://gist.github.com/d3noob/31665aced416f27abca4fa46f5f4b568). Similar to the treemap above, pay careful attention with building your dataset so it runs correctly in the Sankey algorithm you use.

![homework-2/imgs/hover.gif](homework-2/imgs/click_treemap.gif)

## Step 3: Add a hover tooltip to the two charts


Finally, add a tooltip to the two charts. When the user hovers over a rectangle in the treemap, display the name of the hovered character and the count for that character. When a user hovers over a rectangle in the Sankey diagram, show an appropriate tooltip:

- Left column: `Character 'char' flows into 'selected char' COUNT times.`
- Middle column: `Character 'selected char' appears COUNT times.`
- Right column: `Character 'selected char' flows into 'char' COUNT times.`

You can see the correct functionality in the GIF above.

The tooltip should be styled similar to the GIF (e.g., white background, black rounded border) and smoothly follow the user's mouse as it moves along the rectangle, and disappear when it's no longer over the rectangle. You'll want to use mouse events to control this functionality (`mouseover`, `mousemove`, `mouseout`). 

| 🔍 **Hint:** There are multiple ways to implement tooltips. One option is defining a div that's hidden unless you are hovering over a bar; when that happens, you populate the div with the necessary info, change its display to visible, and move it to the appropriate position on the so it follows the mouse's x/y position on the page. See  this page which for an example: [https://bl.ocks.org/d3noob/97e51c5be17291f79a27705cef827da2](https://bl.ocks.org/d3noob/97e51c5be17291f79a27705cef827da2).

| 🔍 **Hint:** When you mouse over a rectangle, you want to select the currently hovered data point. Inside your `mouseover`/`mousemove`/`mouseout` functions, you can have two parameters like so: `.on('mouseover', function(d, i) { ...})`. Use the Dev Tools to see what the `d` and `i` objects are, and what properties they contain, as a way to figure out how to reference the data item that is currently part of the event (i.e., that corresponds to the rectangle).

## Extra Credit

You can receive up to four extra credit points for this assignment. Each bullet point is worth up to two points (depending on quality  of implementation).

- Implement linked highlighting between the treemap and Sankey chart. For example, when a rectangle in the treemap is hovered over, highlight the rectangle in the treemap and in the Sankey diagram. For example, you could make the border a little thicker and change its stroke color to an easily visible highlight color to do this. Likewise, when a user hovers over a rectangle in the Sankey diagram, highlight all other rectangles in the Sankey and treemap that contain that character.
- Extend the linked highlighting to also highlight characters in the `textarea`. In other words, when you hover on a rectangle in the treemap or Sankey, highlight instances of that character in the text box. Likewise, think about how to smartly implement this in the Sankey chart: do you want to highlight _all_ instances of a character, or only ones that are part of the Sankey's currently shown chart? Also consider color: what color should you use to highlight the characters in the text box? If your color map uses very saturated colors, you might want to use a lighter shade (or a shade with partial opacity) to make it easy to still read the words in the text box. Note that the "base" `textarea` does not support highlighting individual characters, so you'll have to figure out a creative way to accomplish this, either by swapping out the `textarea` for different HTML elements (while maintaining the look and feel), or some other solution ([like this](https://codersblock.com/blog/highlight-text-inside-a-textarea/)). Note that I haven't tested this link out, so I am not sure if will work! :-)

## Grading

This assignment is worth 10 points.

- Step 0 is worth 1 point
- Step 1 is worth 3 points
- Step 2 is worth 3 points
- Step 3 is worth 3 points
- The Extra Credit is worth up to 4 bonus points


# Homework #3: D3 Transitions

In this homework, you'll apply knowledge about D3 transitions and joins to create a linked scatter plot and animated box plot. [Boxplots](https://shiny.ovpr.uga.edu/iblir/Lab3/#section-introduction) (sometimes called box-and-whisker plots) show summary statistics about a quantitative attribute. Your box plot will be linked to the scatter plot via lasso interactions. That is, when a user lassos a selection of data points in the scatter plot, the box plot will be drawn (or updated) using D3-based animations.

This assignment is worth 10 points. It will include the following aspects:

- Create a page with a control panel to hold a set of required HTML controls and two visualization panels to hold your scatter plot and box plot.
- A user can select a dataset from a dropdown. We will give you two starting datasets, but we'll also grade using a third and fourth (hidden) dataset, so you'll need to code your logic in a way that dynamically supports loading and parsing datasets and their attributes.
- Draw the currently selected dataset and attributes in the scatter plot.
- When the user lassos a selection of points in the scatter plot, draw (or update) the box plot panel to show summary statistics about the selected points.

We don't give you any starter code for this assignment: you'll have to create everything from scratch, including making the `index.html` page. You have the freedom to stylize your chart (and webpage) as desired, though points will be deducted for sloppy design (in other words, you should apply good principles of styling, UI, and UX design that we have been teaching in lectures).

> ❗️ This homework asks you to perform very specific animations and interactions. Be sure to carefully read the steps below!

> ❗️ As always, the sharing and copying code with other students is considering cheating, as is using ChatGPT, Coding co-pilots, or other generative AI. Passing off (part of) a codebase from someone else as your own is also plagiarism.

## Step 1: Create your initial page

Name your html file `index.html`. Create three panels on your page: one will be a control panel, one will hold the scatter plot, and one will hold the box plots. The exact layout and sizing is up to you, but I recommend you make your overall page no wider than ~1400-1920 px. (It's fine if you have to scroll to see everything.) At the top of the page, add a title for the homework, your name, and an email (similar to prior homeworks).

For this assignment, you will store your CSS and Javascript code in their own files, naming the files with your ASURITE. For example, I would name my files `cbryan16.css` and `cbryan16.js`, and link to them from my `index.html`.

## Step 2: Create your control panel and Import the Datasets


The control panel should have the following controls (though you can add additional controls if you want) with appropriate labeling.

- **Dataset**: A `select` that lets you pick the dataset to import and show. 
- **X Attribute**: A `select` that shows all quantitative attributes in the currectly selected dataset. Picking an option here will update the scatter plot's x-axis and data points accordingly.
- **Y Attribute**: A `select` that shows all quantitative attributes in the currectly selected dataset. Picking an option here will update the scatter plot's y-axis plot accordingly.
- **Color**: A `select` that shows all categorical attributes in the currently selected dataset. Picking an option here will update the attribute used to color the data points in the scatter plot. 
- **Boxplot**: A `select` that shows all quantitative attributes in the currently selected dataset. The selected option here will be what is shown in the box plot.


Download the following two starter datasets to your repository --- [Penguins Cleaned](https://github.com/dataprofessor/data/blob/master/penguins_cleaned.csv) and [Pokemon with stats](https://www.kaggle.com/datasets/abcsds/pokemon) --- and add them as options in the **Dataset** dropdown. In that dropdown, you should also add two additional selection options for the "Test1" and "Test2" testing datasets (available only to the graders, not to you), which will be located at the URLs `/testing/data/Test1.csv` and `/testing/data/Test2.csv`. 

> 👋 In the Pokemon dataset, you can ignore the following columns: `#`, `Name`, and `Type 2`.

For the purposes of this assignment, you may assume that all dataset attributes will be either _categorical_ (strings with alphanumeric values) or _quantitative_ (i.e., numbers). Keep in mind that quantitative attributes might contain negative values.

For the **Color** dropdown, you should pick (or implement a manual) color scale with at least 8 color hues. D3 provides severeal pre-built color scales you can use ([link](https://d3js.org/d3-scale-chromatic/categorical)). If you select an attribute in the **Color** dropdown with a cardinality that is higher than your color scale's range, it is okay if the scale starts repeating colors (this is D3's default behavior for categorical color scales). 

> 😎 Keep in mind that you should make your page design look nice, so pay attention to thing like consistent styling, application of Gestalt principles, and organizing things nicely.

## Step 3: Create the Scatter Plot and Lasso

Create and draw a scatter plot that updates based on the selections in the control panel. The exact styling of the chart is up to you, but make it look nice and be sure to include axes (with labels) that also update as you change the selections in the control panel. You should also add a color key based on the currently selected attribute values in the **Color** dropdown, that updates when that attribute is updated.

> 🤔 Where is the best place to put your color key? If it sits on top of your scatter plot's drawing area, will it block points in the scatter plot?

When a user updates **Dataset** dropdown, update the **X, Y,** and **Color** dropdowns accordingly (i.e., with approprpiate attribute options based on the updated dataset), and re-draw the scatter plot (including axes) with the updated dataset (you can use the first option in each `select` as initializing values).

You should also implement a lasso on the scatter plot. The exact implementation and styling for this is up to you (and there's several examples of lasso implementations online you might like to reference: [example1](https://stackoverflow.com/questions/64107576/lasso-plugin-wont-work-with-d3-upgrade-to-v6) (see Jan 26, 2023 answer, which works well but has rather rudimentary styling), [example2](https://observablehq.com/@fil/lasso-selection), [example3](https://observablehq.com/d/169d5c4e08b83ac1). Keep in mind all your code should use D3.v7 code. 
- When you lasso around a set of data points in the scatter plot, you should implmenet a way to visually indicate which data points are currently selected. For example, you could add a border to the points, slighly increase their size, or de-emphaize the other (unselected) points on the chart in some way. (It is up to you if you want to erase the lasso polyline upon the user releasing the mouse, or if you want to keep it on the chart until the next lasso is drawn/cleared.)
- If the user just clicks the mouse on the scatter plot without lassoing points, that should be a way to should de-select all the points or clear the lasso selection.
- When the user lassos a set of points on the scatter plot, this should trigger a function to draw (or update) the box plot chart, based on the set of selected points.

## Step 4: Draw the Box Plot

For the set of selected points, first group them based on their colors (i.e., the attribute values in the **Color** dropdown), and then compute the summary statistics for each of these groups based on the attribute selected in the **Box Plot** dropdown. (Summary statistics include min/max, quartiles, mean or median, and potentially outliers, depending on where you set the thresholds of your whiskers. Here's a page showing how to compute these: [link](https://observablehq.com/@d3/box-plot/2?intent=fork)) You will create one box-and-whisker for each of groups, and also create an axis (with label) to indicate the data min/max range. Your box plot axis be based on the overall min-to-max of all data points in the dataset for the selected attribute, and only needs to be updated when the **Dataset** or **Box Plot** selections are changed (see below). Also add a text label or annotation for each of the groups in the box plot.

> 🤔 If you have several boxes that are being shown, make sure your labels don't overlap!

Like the scatter plot, the exact styling of your box plot is up to you. There's lots of ways to style a box plot,including ways that show [_all_ points](https://d3-graph-gallery.com/graph/boxplot_horizontal.html) in each box-and-whisker with jitter (i.e., not just outliers)! You're also allowed to arrange boxplots either horizontally or vertically. I recommend you compute the thickness of each box-and-whisker based on the total number of potential groups for the currently selected attribute. If a group is empty based on the current lasso selection, you can either leave a blank space or add some cue/label to indicate the group is empty. (Likewise, think about how you would handle instances when only a couple of points are in a group; generally you need at least ~5 points to be able to compute your statistics. If you have 4 or fewer, you could just show the individual data points.) Likewise, if you only have a couple of groups for the current attribute (e.g., the `sex` attribute in the `penguins` dataset), it's also fine to set a maximium thickness for each box-and-whisker, so they don't look cartoonishly wide.

I'd also recommend incorporating group colors into the box-and-whiskers (i.e., the same colors as from the scatter plot) to make it easier for your users to associate group statistics to the individual data points in the scatter plot.

When the user interacts with the control panel or scatter plot, you will use [D3 joins](https://observablehq.com/@d3/selection-join) to update your box plot according to the following animations:
- When a box-and-whisker needs to be updated, use a staged (or staggered) transition to update it ([here's an example](https://d3-graph-gallery.com/graph/interactivity_transition.html)):     
    - if outliers are currently being shown, first fade these out to make them disappear
    - once this is done, then animate the whiskers from their old-to-new positions
    - once this is done, animate the box and median line from their old-to-new positions
    - once this is done, if new outliers need to be added, fade them in
- If a box-and-whisker becomes "empty" (i.e., the box-and-whisker was previously being drawn, but is now NOT being drawn), you should "shrink" it by reducing its size to 0. Before shrinking it, first fade out any outlier data points (similar to the above bullet point) to make them disappear; once this is done, then do the shrinking.
- If a box-and-whisker goes from "empty" to "non-empty" (i.e., the box-and-whisker was previously not being drawn, but should now be drawn), first "grow" its size from 0 to whatever it should be. After the growing is finished, fade in any outlier points using a staged transition.
- When multiple box-and-whiskers need to be updated, you should not animate them all at the same time (i.e., starting at the same time and all animating exactly in parallel). Instead, use `delays` to stagger the start times the individual box-and-whiskers (with a properly implemented staged transition, the subsequent stages should also be appropriately delayed).

> 😎 One way to do your "shrinks" and "grows" is to manipulate the size of the box plot via transitions: e.g., for a shrink, animate the size to 0 and then erase the box plot; for a grow, draw the box plot with size 0 and then animate to whatever its correct "end" size is. 

If the user draws an empty lasso selection in the scatter plot (or clears the selection), you should shrink all of the box-and-whiskers using the "shrink" transition. Likewise, if all the box plots are empty and they draw a new selection, they'll all need to be "grown" using the above-described transition. If the user changes any value in the **Dataset**, **X Attribute**, **Y Attribute**, **Color**, or **Box Plot**, it is okay to clear the lasso selection in the scatter plot, which will shrink and box-and-whiskers in this plot using the "shrink" transition.

> 🤔 What do you do with the box plot's axis (and label) in the box plot when the **Dataset** or **Box Plot** selection is changed? You will need to update it (or erase it and re-draw it later), but how you specifically handle it is up to you, so think about how to do so in a way that supports a good overall UX.

Finally, you should also have some sort of text label or annotation in the scatter plot or box plot panel that indicates how many data points have been selected (you only need to indicate the total number of points; you don't have to indicate how many are selected in each group if you don't want to).

## Extra Credit Opportunities

There are three ways you can potentially receive extra credit for this assignment. A maximum of 3 extra credit points can be added to this assignment.

- When the user changes how attributes are shown in the scatter plot, instead of erasing and re-drawing the points, animate them from their old locations to new locations (likewise, animate the axis that is being updated, in parallel with the points). (+1)
- When the user changes between datasets, instead of simply erasing/redrawing the dataset in the scatter plot, use D3 animations to make this change look nicer or poppier (e.g., via fade out/ins, or flying in the points from offscreen, etc.). (+1)
- Add a control in your control panel that lets the user toggle between showing the box plot and a violin plot in the box plot panel. When clicked, you should animate the box plot's box into the violin plot's kernel density plot (or vice versa). The specifics of the violin plot encodings and styling are up to you, but make it look nice (e.g., do you want to keep the whiskers or remove them? if you remove them, should you use an animation to do so?). You'll likely find D3's [shape tweening](https://observablehq.com/@d3/shape-tweening) functions helpful for this. (+2)


# Homework #4: Argumentative Vis

In this homework, you will create a pair of data visualizations that argue for opposing viewpoints, using the same base dataset.

Your completed submission should include the following files:
* `index.html`: The webpage with the visualizations.
* `data/`: The folder containing your dataset file(s).
* Any other necessary files like CSS, JS, etc.

(If your dataset is larger than 10 MB, please only extract the portions needed for the visualizations.)

## Design requirements

Using techniques from the Storytelling lecture and the Visualization Rhetoric paper reading, you will create two visualizations about a dataset that frame the data with opposite narratives.

First, find a dataset about a "controversial" topic. In other words, you want a topic with strong opinions on both sides of the issue. Here are some examples of topics that could work: a political issue, science, religion, sociocultural, economics, immigration, sports, climate change, geopolitical sovereignty, etc. Topics from other regions or countries are also allowed. Good places to look for this data include Kaggle and news organizations that provide access to their data (538, New York Times, etc.).

> **COVID-19 datasets** are NOT allowed, though, you are free to look at examples of opposing COVID visualizations for inspiration.

Next, create your `index.html` page with two visualizations placed side-by-side (one on the left, one on the right). The two visualizations should use the same base dataset. Not all attributes are required to be the the same, and you are free to preprocess the data differently for each visualization (if desired), including aggregating data, filtering data, creating derived attributes, etc. but use the same source must be used. (In other words, you cannot go find two datasts and merge them together.) Your charts should also be static (i.e., no interactions, animations, etc.).

Above the two charts, add your name and email, and a title for the assignment (similar to prior homeworks). Then, in 1-2 paragraphs, briefly introduce your topic, explain why it is considered controversial, and provide a link to the source dataset you use. Below this, put your two visualizations side-by-side. The left-side visualization should be rhetorically framed to argue "in support" of the topic in some way, and the right-side visualization should be rhetorically framed to take the opposite perspetive (i.e., arguing against the topioc or viewpoint). 

> 🔍 One way to consider this is by posing the topic as a question, and the two visualizations are two opposite answers it. The left-visualization could supports the "Yes" answer, and the right-visualization supports the opposite "No" answer. You can also frame it like a debate: one "team" (the left visualization) argues the affirmative position, while the other (the right visualization) argues the negative. 

Again, the trick is that you will use the _same base dataset_ for both visualizations (though, again, the subsets of the data that you pull may be different!), and you'll employ rhetorical techniques to help frame the data in opposing ways. Some examples of how you might do this include: filtering some of the data, picking different attributes to show, using diffrent ranges (timescales, etc), using different granularities, clustering or binning the data, using text annotating on the charts, picking colors or channels to emphasize some aspect of the data. You're allowed to pre-process the data or break up the data into multiple files if necessary. 

> 🔍 **Hint:** Even though you have to use the same base dataset for your charts, you are allowed to integrate additional information, images, factoids, etc. from additional sources, e.g., as annotations, background layers, etc.

The Hullman paper on framing effects describes an extensive collection of framing and styling techniques you can use to help frame your visualizations for promoting a specific viewpoint, story, or argument. You can also the lecture slides for ideas of specific rhetorical techniques. You are free to use any visualization techniques and rhetorical framing devices you like, but you should only create ONE main visualization for each side. (In other words, don’t make a collection of several charts to argue Yes or No, just have one for each side. However, it’s okay to inset or annotate a smaller chart within your primary chart.)

For each of the charts, include a title that's specific to that chart (this title may also be persuasive for the Yes/No position). Also add a brief caption directly below each chart that describes what the chart shows. (This caption may also help argue that chart's position or point!)

Below the two visualizations/titles/captions, add two writeups (one for the left chart, and one for the right), that describe the specific rhetorical techniques or framing effects you are using for each chart, and describe why you think they're persuasive. You should explicitly reference techniques from the lecture/paper!

## Grading 

This assignment is worth 10 points. Be sure to organize and lay out your page nicely, with nicely styled elements. Up to +2 bonus points will be considered for submissions that go above and beyond (e.g., creating particularly compelling or impressive argumentative visualizations). Extra credit points (or a lack thereof) are not reviewable based on grade appeals.

> ❗️ In previous years, students have posted this assignment as a part of their online portfolios. While we cannot prohibit you from reviewing such charts, you are not allowed to use their code, and we highly recommend not even looking at these until you submitted the assignment. Copying someone else's code/arguments is considered plagiarism.



# Homework #5: Custom Visualization Design

In this homework, you will create a unique visualization that goes beyond the "common chart types" that you already exist. **This assignment is worth 10 points.**

The audience for this visualization is visitors to a musuem. The goal is to create a visually interesting and informative visualization graphic/infographic exhibit that communicates (some or all of) the dataset effectively and in a creative manner (as opposed to supporting in-depth analysis such as might be done by domain experts).

There are four datasets available for this homework (choose one).

* NYC Central Park Squirrel Census ([source](https://data.cityofnewyork.us/Environment/2018-Central-Park-Squirrel-Census-Squirrel-Data/vfnx-vebw/about_data)): Data for 3,023 squirrel sightings in Central Park during 2018
* Mars Craters ([source](https://www.kaggle.com/datasets/codebreaker619/mars-crater-study-dataset)): a global dataset for ~380k craters on Mars
* Near-Earth Comets ([source](https://www.kaggle.com/datasets/nasa/near-earth-comets)): Orbital data for ~160 comets whose orbits bring them less than 1.3 AU from the Sun
* Biodiversity in National Parks ([source](https://www.kaggle.com/datasets/nationalparkservice/park-biodiversity)): a database of animal and plant species identified in individual national parks

## Requirements

* Create a page `index.html` in this repostory for storing your visualization. You'll also want to include your chosen dataset in your submitted repository.
    * You are allowed to modify/transform the base dataset as well. If you do this, you only need to submit the dataset files used in your submission (you don't have to submit the raw/original data files).
* Create a unique, D3-based visualization graphic (or infographic) that is not simply an existing technique or D3 block. 
    * Your visualization should be a "Custom" viusalization, as defined by the [Defining Custom Data Visualization](https://medium.com/@Elijah_Meeks/defining-custom-data-visualization-c20a64746d08) article. In other words, it should be either a "modded," "combinatorial," or "novel" graphic.
    * You may import existing code, but you must document exactly what modifications you make in your writeup, and you should _substantially_ change any imported code that you build upon. If you're unsure what constitutes substantial, talk to the TA.
* You must visualize at least three different attributes in your museum exhibit. 
    * If you choose to represent the data spatially (e.g., using the lat/long coordinates in the data files, or if you create lat/long coordinates as a derived attribute), this counts as one attribute, so you need at least two more attributes in your exhibit.
* You are not required to visualize _all_ of the given data. You may focus on a specific topic or question that you want to address, and therefore you might only need to look at a subset of the data (attributes or items) to answer it. If you only want to visualize a subset of the dataset, you must include at least 30 data points (and these must be chosen in a way that helps to support your museum exhibit's story).
* You can reference the "Custom Visualization" lecture for some inspiration ideas. Another approach for creating a unique visualization is to create custom glyphs. Here are some examples that can provide inspiration.
    * [lalettura](http://giorgialupi.com/lalettura)
    * [film flowers](http://sxywu.com/filmflowers/)
    * [Visualizing Painter's Lives](http://giorgialupi.com/visualizing-painters-lives)
    * [How's life?](http://www.oecdbetterlifeindex.org/#/31111111111)
    * [Where the Wild Bees Are](https://www.scientificamerican.com/article/where-the-wild-bees-are/)
    * [Giorgia Lupi and Stefanie Posavec’s Life Data Visualizations](https://www.moma.org/magazine/articles/309)
    * [The Metropolitan Museum Partnership 2019](https://parsons.nyc/met-museum-2019/)
* You may choose to create either a static or interactive exhibit.
* Above or below your chart, have a title and include a short description that explains your design (marks, channels, interactions). Below that description, state which category of "Custom Visualization" your submission falls into (either modded, combinatorial, or novel), and explain why it does.
* If you created your visualization by modified an existing D3 block or example, also provide a link to the original source code and describe (in detail) how you modified it to create your chart.

You are free (and encouraged!) to be creative on this assignment, including the use of abstract, artistic, thematic, esoteric, evocative, atmospheric, and illustrative designs. Don't submit just a basic D3 block (bar chart, scatterplot, pie/donut chart, line chart, node-link diagram, tree, etc.), or you'll receive a 0 on this assignment. Especially creative or interesting submissions are eligible for up to 2 points extra credit.

