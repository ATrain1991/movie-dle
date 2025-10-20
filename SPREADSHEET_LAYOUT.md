# Spreadsheet Layout Update

This document describes the redesign of the game board to use an Excel-style spreadsheet layout.

## Overview

The game board has been completely redesigned to look like a spreadsheet/table with:
- **Column headers** at the top (like Excel)
- **Each guess as a row**
- **Movie title as the first column** (not color-coded)
- **All other categories as colored cells** based on match status

## Layout Structure

### Before (Card-Based Layout):
```
┌─────────────────────────────────┐
│ Movie Title                     │
├─────┬─────┬─────┬─────┬─────────┤
│ MPAA│ Year│Genre│Actor│Director │
│ [R] │[1994│[..] │[..] │ [...]   │
└─────┴─────┴─────┴─────┴─────────┘
```

### After (Spreadsheet Layout):
```
┌────────────┬──────┬──────┬────────┬────────┬──────────┬─────────┐
│ MOVIE TITLE│ MPAA │ YEAR │ GENRES │ ACTORS │ DIRECTOR │RT SCORE │ ← Header Row
├────────────┼──────┼──────┼────────┼────────┼──────────┼─────────┤
│ Inception  │ PG-13│ 2010 │ Action │  Leo   │  Nolan   │  87%    │ ← Guess 1
│            │  🟥  │  🟥  │  🟨    │  🟨    │   🟩     │  🟥     │
├────────────┼──────┼──────┼────────┼────────┼──────────┼─────────┤
│ The Matrix │  R   │ 1999 │ Sci-Fi │ Keanu  │Wachowski │  83%    │ ← Guess 2
│            │  🟥  │  🟥  │  🟩    │  🟨    │   🟥     │  🟥     │
└────────────┴──────┴──────┴────────┴────────┴──────────┴─────────┘
```

## Column Structure

1. **Movie Title** (First Column)
   - Gray background (#gray-100)
   - Bold text
   - Left-aligned
   - **Not color-coded** (no match feedback)
   - Acts as row identifier

2. **MPAA Rating**
   - Color-coded cell
   - Shows arrows (↑/↓) when not exact match
   - Center-aligned

3. **Year**
   - Color-coded cell
   - Shows arrows (↑/↓) when not exact match
   - Center-aligned

4. **Genres**
   - Color-coded cell
   - Partial matches highlighted in bright green
   - Center-aligned

5. **Lead Actors**
   - Color-coded cell
   - Partial matches highlighted in bright green
   - Center-aligned

6. **Director**
   - Color-coded cell
   - Center-aligned

7. **RT Score**
   - Color-coded cell
   - Shows arrows (↑/↓) when not exact match
   - Center-aligned

## Visual Design

### Table Styling:
- **White background** with rounded corners
- **Shadow and border** for depth
- **Dark gray header** (#gray-800) with white text
- **Grid lines** between all cells (#gray-300 borders)
- **Hover effect** on rows (subtle background change)

### Header Row:
- Dark background (#gray-800)
- White text
- Bold, uppercase labels
- Border around each header cell

### Data Cells:
- **Green** (#green-500): Exact match
- **Yellow** (#yellow-500): Partial match
- **Red** (#red-500): No match
- **Gray** (#gray-100): Movie title (no feedback)

### Text Styling:
- All cells have **white text** except movie title
- **Bold font** for readability
- **Arrows** (↑/↓) for directional hints
- **Bright green highlight** (#green-200) for partial matches within yellow cells

## Responsive Design

- **Horizontal scrolling** on mobile/tablet
- **Full width** up to 7xl max-width
- Table maintains structure across all screen sizes
- Border-collapse for clean grid appearance

## Files Modified

### [src/components/GameBoard.tsx](src/components/GameBoard.tsx)
**Before**: Rendered guesses as separate card-like divs
**After**: Renders HTML `<table>` with:
- `<thead>` for column headers
- `<tbody>` for guess rows
- Proper semantic table structure

### [src/components/GuessRow.tsx](src/components/GuessRow.tsx)
**Before**: Rendered as `<div>` with grid layout
**After**: Renders as `<tr>` (table row) with:
- First `<td>` for movie title (gray, no feedback)
- Remaining cells use `FeedbackCell` component
- Hover effect on entire row

### [src/components/FeedbackCell.tsx](src/components/FeedbackCell.tsx)
**Before**: Rendered as `<div>` with label
**After**: Renders as `<td>` (table cell):
- Removed `label` prop (now in header)
- Added border styling for grid
- Adjusted padding and sizing for table cells
- Maintained all color-coding and arrow logic

## Benefits

1. **Clearer Visual Hierarchy**: Header row immediately shows what each column represents
2. **Easier to Compare**: Rows align perfectly, making it easy to scan down columns
3. **More Compact**: Uses space more efficiently than card-based layout
4. **Familiar UX**: Spreadsheet metaphor is universally understood
5. **Professional Look**: Clean grid structure looks polished
6. **Better Scanning**: Eye can easily follow columns to compare values
7. **Movie Title Prominence**: First column makes it clear which movie each row represents

## Example Gameplay View

```
┌─────────────────────────┬──────┬──────┬────────────┬────────────┬──────────┬─────────┐
│    MOVIE TITLE          │ MPAA │ YEAR │  GENRES    │LEAD ACTORS │ DIRECTOR │RT SCORE │
├─────────────────────────┼──────┼──────┼────────────┼────────────┼──────────┼─────────┤
│ The Shawshank Redemption│  R   │1994↓ │Drama,Crime │Tim, Morgan │Darabont ↑│  91% ↑  │
│                         │ 🟩   │ 🟥  │    🟨      │     🟥     │   🟥    │   🟥   │
├─────────────────────────┼──────┼──────┼────────────┼────────────┼──────────┼─────────┤
│ The Godfather           │  R   │1972↓ │Drama,Crime │ Marlon, Al │ Coppola  │  97%    │
│                         │ 🟩   │ 🟥  │    🟩      │     🟥     │   🟩    │   🟩   │
└─────────────────────────┴──────┴──────┴────────────┴────────────┴──────────┴─────────┘
```

In this example:
- Player is guessing movies directed by Francis Ford Coppola
- First guess: Shawshank Redemption (wrong, but right MPAA rating)
- Second guess: The Godfather (CORRECT! All green)
- Arrows show which direction to go for non-matches
- Genre column shows partial matches highlighted

## Technical Implementation

- Uses semantic HTML `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` elements
- Tailwind CSS for all styling
- Border-collapse for seamless grid
- Responsive with horizontal overflow on small screens
- Maintains all existing game logic (no changes to feedback calculation)
