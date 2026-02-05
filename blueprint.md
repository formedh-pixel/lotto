# Lotto Generator

## Overview

A simple and beautiful lottery number generator application.

## Project Outline

*   **Version 1.4:**
    *   **Features:**
        *   Installed Pinia for state management.
        *   Created a Pinia store to manage the history of generated lotto numbers.
        *   Updated `LottoGenerator.vue` and `ManualAutoGenerator.vue` to save generated numbers to the store.
        *   Created a `Statistics.vue` component to display the history and frequency of generated numbers.
        *   The '통계' button now displays the statistics view.
    *   **Design:**
        *   The statistics view shows a history of generated numbers with timestamps.
        *   The statistics view also shows the frequency of each number with a bar chart.

*   **Version 1.3:**
    *   **Features:**
        *   Navigate to a new screen when the '수동+자동' button is clicked.
        *   Display a grid of 45 number buttons.
        *   Allow the user to select up to 6 numbers.
        *   Automatically select the remaining numbers to make a total of 6.
        *   Display the final 6 numbers.
        *   A "back" button to return to the main screen.
    *   **Design:**
        *   Clear visual distinction for selected numbers.

*   **Version 1.2:**
    *   **Features:**
        *   Navigate to a new screen when the '입장' button is clicked.
        *   Generate 6 unique random numbers between 1 and 45.
        *   Display the generated lottery numbers.
        *   A "back" button to return to the main screen.
    *   **Design:**
        *   Visually appealing presentation of the generated numbers.

*   **Version 1.1:**
    *   **Features:**
        *   Display the main title "로또 생성기".
        *   Display three buttons: '입장', '통계', and '수동+자동'.
    *   **Design:**
        *   Modern and clean user interface with a "neumorphic" style.
        *   Visually appealing typography and color scheme.
        *   Responsive layout for different screen sizes.

*   **Version 1.0:**
    *   **Features:**
        *   Display the main title "로또 생성기".
    *   **Design:**
        *   Modern and clean user interface.

## Current Request

*   **Goal:** The user wants to manage the generated numbers as a list and view this data on the statistics screen.
*   **Steps:**
    1.  Install Pinia for state management.
    2.  Create a store to manage the list of generated numbers.
    3.  Modify the number generation logic to add the generated numbers to the store.
    4.  Create a new statistics component to display the list of numbers.
    5.  Connect the '통계' button to the new statistics component.
    6.  Update `blueprint.md` to reflect the new feature.
