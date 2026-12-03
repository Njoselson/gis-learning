# Big idea 2: counts mislead; rates compare

**Weeks 2 and 3** · used again on Days 14, 24 and 26

> [!IMPORTANT]
> A map of raw counts mostly shows where people (or buildings) are. To compare places fairly, divide by the right
> denominator and turn the count into a rate.

## You already know this from exposure

A bright patch in a photo might be a bright surface, or just a part of the frame that got more light. To compare
surfaces you have to account for the light. Counts work the same way: a neighbourhood with many cafés might just have
many people. Dividing by the population (or the area, or the number of homes) is like correcting for exposure before
comparing brightness.

## From points to a fair map

```mermaid
flowchart LR
    A["Points<br/>cafés, murals, incidents"] --> B["Count per area<br/>Count points in polygon"]
    B --> C["Divide by a denominator<br/>residents, homes, km²"]
    C --> D["Guard small numbers<br/>hide areas under a threshold"]
    D --> E["Look at the histogram<br/>then pick classes"]
    E --> F["Sequential colours<br/>and a methods note"]
```

## Choosing classes is like setting levels

Before colouring a map, QGIS splits the values into classes. That's tonal mapping, and the methods behave like tools
you know:

| Method | Photo equivalent | Good for | Risk |
| --- | --- | --- | --- |
| Equal interval | Linear levels | Data spread evenly | Skewed data ends up almost all in one class |
| Quantile (equal count) | Histogram equalization | Ranking places | Tiny differences look dramatic, the way equalization amplifies noise |
| Natural breaks (Jenks) | Placing breaks at gaps in the histogram | Data with clear clusters | Breaks are hard to explain to readers |

**Always look at the histogram first.** QGIS shows it in the Graduated symbology panel.

**Colour:** use a **sequential** palette (light to dark) for low-to-high values, and a **diverging** one only when
there's a meaningful middle, like the regional average. Avoid rainbow palettes: our eyes don't read hue as an order,
and they fail for colour-blind readers.

## Small numbers are noisy

A statistical sector with 20 residents and 2 cafés has 100 cafés per 1,000 residents. That's not a café capital,
it's noise, like a few photons in a dark exposure. Hide or merge areas below a threshold (for example, fewer than 100
residents) and say so in the legend.

## The worked numbers

- **Bengaluru (Day 10):** 75 of the city's 205 pubs (37%) sit within 1 km of a metro station, but only about 30% of
  people live there. Per 100,000 residents that's about **2.1** pubs near the metro and **1.6** elsewhere.
- **New York (Days 8 and 11):** after the join, **10** of the 195 neighbourhoods have more than 100,000 people per square
  mile. The densest is Yorkville, at about 159,000.

## Common mistakes

1. **Mapping raw counts** and calling the darkest area "the worst". It's usually just the biggest or most populated.
2. **Trusting the default classification.** QGIS defaults are a starting point, not a decision.
3. **Comparing rates across different-sized areas** without saying so. Results change with the areas you count in
   (the *modifiable areal unit problem*), the way cropping changes what a photo seems to say.

## Check yourself

1. Two Brussels sectors each have 12 murals. One has 300 residents, the other 3,000. Which has more murals per 1,000 residents?
2. Your quantile map shows a dramatic pattern, but the histogram is one tall spike with a long tail. What should you try?
3. Why put the raw count in a web map's tooltip, next to the rate?

<details>
<summary>Answers</summary>

1. The first: 40 per 1,000, against 4 per 1,000 for the second.
2. Try natural breaks or manual breaks at round numbers, and compare. Quantile on spiky data turns small differences
   into different colours.
3. Readers can see when a high rate rests on a small number, and judge it for themselves.

</details>
