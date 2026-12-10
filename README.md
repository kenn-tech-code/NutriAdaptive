# NutriAdaptive

**A Context-Aware Web-Based Nutritional Recommendation and Dynamic Meal Planning System**

NutriAdaptive is a responsive web application designed to generate personalized, multi-day meal plans tailored to a user's immediate physiological condition, mood, and spending budget—covering **Diet**, **Fitness**, **Lack of Sleep**, **Cravings**, and **Foods That Make Me Feel Full**. By pairing automated meal scheduling with quantitative macronutrient profiles, Philippine Peso (`₱`) / USD (`$`) budget tiers, and evidence-based health rationales, NutriAdaptive bridges the gap between daily food choices and real-world physical recovery.

---

## Key Features

* **4-Step Option-Based Onboarding:** Fast, tap-to-select setup for **Height Range**, **Weight Range**, **Current Mood/State**, and **Spending Budget Tier** (`$`, `$$`, `$$$`, or `All`).
* **5 Physiological State Modes:**
  * **Diet:** Calorie-smart meals for steady, healthy weight balance.
  * **Fitness:** High-protein fuel for muscle recovery and workouts.
  * **Lack of Sleep:** Magnesium- and tryptophan-rich meals to fight fatigue.
  * **Cravings:** Sub-selector (*Sweet, Savory, Crunchy, Comfort, Refreshing*) that swaps cravings for healthy equivalents.
  * **Foods That Make Me Feel Full:** High-fiber, high-volume dishes that promote satiety.
* **240 Filipino & Global Meal Catalog:** Features 240 distinct breakfasts, lunches, dinners, and snacks—highlighting everyday Philippine dishes alongside international cuisine, filtered by budget (`$`, `$$`, `$$$`) with zero day-to-day meal repetition.
* **Dual-Pathway Workflow:**
  * **Suggest Meal Plan:** Generates unique 1-, 3-, 5-, or 7-day meal schedules calibrated to target calories and health goals.
  * **View Meal List:** Browses a ranked catalog of condition- and budget-matched dishes.
* **Side-by-Side Nutritional Rationale & Macro Panel:** Displays exact calorie, protein, carbohydrate, and fat breakdowns, estimated meal cost, functional nutrients, core ingredients, and clear explanations of *why* each dish supports the user's current state.
* **Multi-User Personal Dashboard & Log History:** Supports isolated user accounts with calorie progress tracking, meal logging, saved multi-day plans, and a live database record viewer.

---

## Tech Stack

* **Frontend Prototype:** HTML5, CSS3, Vanilla JavaScript (ES6+)
* **Prototype Persistence:** Browser `localStorage` (Multi-user isolated storage)
* **Target Production Database:** PostgreSQL
* **Version Control & Deployment:** Git, GitHub
