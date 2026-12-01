/**
 * FitCore AI Pro - 7-Day Personalized Meal Schedule
 * Comprehensive nutrient timing: Morning, Mid-Morning, Lunch, Pre-Workout, Post-Workout, Dinner, Bedtime.
 */

const MealPlan = {
    getPlan(diet = 'nonVeg', lang = 'en') {
        const isML = lang === 'ml';
        const isVeg = diet === 'vegetarian';

        const baseMeals = {
            mon: [
                {
                    time: "07:30 AM",
                    slot: isML ? "പ്രാതൽ (Breakfast)" : "High-Protein Breakfast",
                    food: isVeg 
                        ? (isML ? "3 മൾട്ടിഗ്രെയിൻ ദോശ + 150g പനീർ ബുർജി + 5 കുതിർത്ത ബദാം" : "3 Multigrain Dosas + 150g Paneer Bhurji + 5 Soaked Almonds")
                        : (isML ? "3 മുഴുവൻ മുട്ട പുഴുങ്ങിയത് + 2 ബ്രൗൺ ബ്രെഡ് ടോസ്റ്റ് + 1 പാത്രം ഓട്സ് പാൽ ചേർത്തത്" : "3 Whole Boiled Eggs + 2 Slices Brown Bread + Rolled Oats in Skim Milk"),
                    desc: isML ? "മസിലിന് ആദ്യ ഡോസ് അമിനോ ആസിഡും ദിവസം മുഴുവൻ നിൽക്കുന്ന ഊർജ്ജവും നൽകുന്നു." : "Fast and medium digesting proteins paired with complex low-glycemic carbohydrates.",
                    macros: "32g Protein • 55g Carbs • 14g Fats"
                },
                {
                    time: "11:00 AM",
                    slot: isML ? "ഉച്ചയ്ക്ക് മുൻപുള്ള ലഘുഭക്ഷണം (Mid-Morning)" : "Mid-Morning Fuel",
                    food: isML ? "1 ആപ്പിൾ / ഏത്തപ്പഴം + ഒരു പിടി വാൽനട്ട്സും നിലക്കടലയും + ഗ്രീൻ ടീ" : "1 Ripe Banana / Green Apple + Handful of Walnuts & Roasted Peanuts + Unsweetened Green Tea",
                    desc: isML ? "രക്തത്തിലെ പഞ്ചസാരയുടെ അളവ് നിലനിർത്താനും ഉച്ചഭക്ഷണം വരെ വിശപ്പ് നിയന്ത്രിക്കാനും." : "Healthy fats and antioxidants to sustain cognitive focus and metabolic rate.",
                    macros: "8g Protein • 30g Carbs • 9g Fats"
                },
                {
                    time: "01:30 PM",
                    slot: isML ? "ഉച്ചഭക്ഷണം (Lunch)" : "Nutrient-Dense Lunch",
                    food: isVeg
                        ? (isML ? "1 കപ്പ് മട്ടയരി / 2 ചപ്പാത്തി + 1 കപ്പ് ചെറുപയർ പരിപ്പ് കറി + 100g സോയാ ചങ്ക്സ് ഫ്രൈ + സാലഡ്" : "1 Cup Matta/Brown Rice + 2 Phulkas + 1 Bowl Moong Dal + 100g Soya Chunks + Salad")
                        : (isML ? "1 കപ്പ് മട്ടയരി + 180g ചിക്കൻ ബ്രെസ്റ്റ് കറി അല്ലെങ്കിൽ മീൻ കറി (ചൂര/മത്തി) + ഇലക്കറികൾ + സാലഡ്" : "1 Cup Matta Rice + 180g Grilled Chicken Breast / Fish Curry (Sardines/Mackerel) + Steamed Greens & Salad"),
                    desc: isML ? "ശരീരത്തിന് ആവശ്യമായ പ്രോട്ടീൻ, നാരുകൾ, ഒമേഗ-3 എന്നിവ സമീകൃതമായി നൽകുന്നു." : "Primary daily fuel replenishing liver glycogen and providing sustained amino acids.",
                    macros: "44g Protein • 68g Carbs • 15g Fats"
                },
                {
                    time: "04:30 PM",
                    slot: isML ? "പ്രീ-വർക്ക്ഔട്ട് (Pre-Workout - 45 മി മുൻപ്)" : "Pre-Workout Primer (45 min before)",
                    food: isML ? "1 ഏത്തപ്പഴം + 1 സ്പൂൺ പീനട്ട് ബട്ടർ ചേർത്ത ബ്രെഡ് + ബ്ലാക്ക് കോഫി (പഞ്ചസാരയില്ലാതെ)" : "1 Banana + 1 Tbsp Natural Peanut Butter on Toast + 1 Cup Black Coffee",
                    desc: isML ? "കഠിനമായ വെയ്റ്റ് ലിഫ്റ്റിംഗിന് ഉടനടി ലഭിക്കുന്ന ഗ്ലൈക്കോജൻ എനർജിയും കഫീൻ ഫോക്കസും." : "Rapidly digestible carbs to fuel heavy lifts without causing digestive heaviness.",
                    macros: "7g Protein • 38g Carbs • 8g Fats"
                },
                {
                    time: "06:45 PM",
                    slot: isML ? "പോസ്റ്റ്-വർക്ക്ഔട്ട് (Post-Workout)" : "Post-Workout Recovery (Anabolic Window)",
                    food: isVeg
                        ? (isML ? "1 സ്കൂപ്പ് പ്ലാന്റ്/വേ പ്രോട്ടീൻ വെള്ളത്തിൽ + 4 ഈത്തപ്പഴം" : "1 Scoop Whey Isolate / Plant Protein in Water + 4 Soft Dates")
                        : (isML ? "1 സ്കൂപ്പ് വേ പ്രോട്ടീൻ അല്ലെങ്കിൽ 4 മുട്ടയുടെ വെള്ള പുഴുങ്ങിയത് + 1 നേന്ത്രപ്പഴം / കരിക്കിൻ വെള്ളം" : "1 Scoop Whey Protein in Water (or 4 Egg Whites) + 1 Banana / Fresh Coconut Water"),
                    desc: isML ? "ജിമ്മിൽ ക്ഷീണിച്ച മസിൽ ടിഷ്യു അടിയന്തിരമായി റിപ്പയർ ചെയ്യാനുള്ള 'അനാബോളിക് വിൻഡോ' സമയം." : "Crucial muscle protein synthesis window; rapid leucine influx halts muscle catabolism.",
                    macros: "28g Protein • 32g Carbs • 2g Fats"
                },
                {
                    time: "08:30 PM",
                    slot: isML ? "അത്താഴം (Dinner)" : "Lean Recovery Dinner",
                    food: isVeg
                        ? (isML ? "2 ഗോതമ്പ് ചപ്പാത്തി + 150g പനീർ ടിക്ക / തോരൻ + തൈര് + പച്ചക്കറി സൂപ്പ്" : "2 Whole Wheat Rotis + 150g Grilled Paneer Stir-Fry + Curd & Veggie Soup")
                        : (isML ? "2 ഗോതമ്പ് ചപ്പാത്തി + 150g മീൻ പൊള്ളിച്ചത് അല്ലെങ്കിൽ ചിക്കൻ ഗ്രിൽ ചെയ്തത് + പച്ചക്കറി തോരൻ" : "2 Whole Wheat Rotis + 160g Grilled Fish / Steamed Chicken Breast + Sautéed Green Beans"),
                    desc: isML ? "രാത്രിയിൽ കാർബോഹൈഡ്രേറ്റ് കുറച്ച് പ്രോട്ടീൻ ഉറപ്പാക്കി കൊഴുപ്പ് അടിയുന്നത് തടയുന്നു." : "Low-carb, high-protein setting the stage for steady nighttime amino acid delivery.",
                    macros: "36g Protein • 42g Carbs • 12g Fats"
                },
                {
                    time: "10:15 PM",
                    slot: isML ? "കിടക്കുന്നതിന് മുൻപ് (Bedtime)" : "Pre-Bedtime Recovery",
                    food: isML ? "1 ഗ്ലാസ് ഇളം ചൂടുള്ള മഞ്ഞൾ പാൽ (മധുരമില്ലാതെ) + 4 വാൽനട്ട്സ്" : "1 Cup Warm Golden Turmeric Milk (Low-Fat) + 4 Walnuts",
                    desc: isML ? "രാത്രി ഉറങ്ങുമ്പോൾ മസിൽ തേയ്മാനം വരാതിരിക്കാനും ഗാഢനിദ്ര ലഭിക്കാനും സഹായിക്കുന്നു." : "Casein-rich dairy and anti-inflammatory curcumin promote uninterrupted REM sleep.",
                    macros: "8g Protein • 10g Carbs • 5g Fats"
                }
            ]
        };

        // Tuesday variations
        baseMeals.tue = JSON.parse(JSON.stringify(baseMeals.mon));
        baseMeals.tue[0].food = isVeg
            ? (isML ? "1 വലിയ ബൗൾ അവൽ നനച്ചത് / ഉപ്പുമാവ് + 100g റോസ്റ്റഡ് പനീർ + 1 ഗ്ലാസ് സോയ പാൽ" : "1 Large Bowl Poha / Upma + 100g Roasted Paneer + 1 Glass Soy Milk")
            : (isML ? "4 മുട്ടയുടെ ബുർജി (Scrambled) പച്ചക്കറികൾ ചേർത്തത് + 2 ബ്രൗൺ ബ്രെഡ് + ഓറഞ്ച്" : "4 Egg Bhurji with Bell Peppers & Spinach + 2 Brown Bread Slices + 1 Orange");
        baseMeals.tue[2].food = isVeg
            ? (isML ? "1 കപ്പ് ചോറ് + രാജ്മ കറി (Kidney Beans) + പച്ചക്കറി തോരൻ + സാലഡ്" : "1 Cup Rice + Rajma Curry (Kidney Beans) + Cabbage Thoran + Fresh Salad")
            : (isML ? "1 കപ്പ് മട്ടയരി + 160g ചൂര മീൻ വറ്റിച്ചത് + ചീരത്തോരൻ + തൈര്" : "1 Cup Matta Rice + 160g Tuna Fish Curry + Spinach Thoran + Probiotic Curd");

        // Wednesday variations
        baseMeals.wed = JSON.parse(JSON.stringify(baseMeals.mon));
        baseMeals.wed[0].food = isVeg
            ? (isML ? "2 സ്റ്റഫ്ഡ് പനീർ പറാത്ത (എണ്ണ കുറച്ച്) + തൈര് + ഒരു പിടി ബദാം" : "2 Stuffed Paneer Rotis + Probiotic Curd + Handful of Almonds")
            : (isML ? "3 മുട്ട ഓംലെറ്റ് + പുഴുങ്ങിയ മധുരക്കിഴങ്ങ് (Sweet Potato) + ബ്ലാക്ക് കോഫി" : "3-Egg Veggie Omelet + Boiled Sweet Potato Slices + Black Coffee");

        // Thursday variations
        baseMeals.thu = JSON.parse(JSON.stringify(baseMeals.mon));
        baseMeals.thu[2].food = isVeg
            ? (isML ? "2 ചപ്പാത്തി + 150g കടലക്കറി + പുഴുങ്ങിയ ബ്രോക്കോളി & കാരറ്റ്" : "2 Rotis + 1 Bowl Chana Masala (Black Chickpeas) + Steamed Broccoli & Carrots")
            : (isML ? "1 കപ്പ് ചോറ് + 180g ചിക്കൻ സ്റ്റ്യൂ / കറി + പച്ചക്കറി സാലഡ്" : "1 Cup Rice + 180g Chicken Stew with Sweet Potato & Veggies + Salad");

        // Friday variations
        baseMeals.fri = JSON.parse(JSON.stringify(baseMeals.mon));
        baseMeals.fri[0].food = isVeg
            ? (isML ? "ഓട്സ് ഖിച്ചിടി പയറും പച്ചക്കറികളും ചേർത്തത് + 100g ടോഫു / പനീർ" : "Oats Khichdi with Mixed Lentils & Veggies + 100g Tofu / Paneer")
            : (isML ? "3 പുഴുങ്ങിയ മുട്ട + 1 കപ്പ് പാൽ ചേർത്ത ഓട്സ് + ചിയാ സീഡ്സ്" : "3 Boiled Eggs + 1 Bowl Rolled Oats with Chia Seeds & Berries");

        // Saturday variations
        baseMeals.sat = JSON.parse(JSON.stringify(baseMeals.mon));
        baseMeals.sat[2].food = isVeg
            ? (isML ? "ഹെൽത്തി വെജിറ്റബിൾ പനീർ പുലാവ് + റൈത്ത + വറുത്ത നിലക്കടല" : "High-Protein Vegetable & Paneer Pulao + Cucumber Raita + Roasted Peanuts")
            : (isML ? "ഹെൽത്തി ചിക്കൻ ബിരിയാണി (ഓയിൽ കുറച്ച്, കൂടുതൽ ചിക്കൻ പീസുകൾ) + റൈത്ത + സാലഡ്" : "Clean High-Protein Chicken Biryani (Low-Oil, Lean Breast Pieces) + Curd Raita + Salad");

        // Sunday (Rest Day Clean Feast)
        baseMeals.sun = JSON.parse(JSON.stringify(baseMeals.mon));
        baseMeals.sun[0].food = isML ? "2 ഗോതമ്പ് ദോശ / ഇഡ്ഡലി + സാമ്പാർ + 3 മുട്ട / പനീർ + ഇളനീർ" : "2 Whole Wheat Dosas / Idlis + Sambar + 3 Eggs / Paneer + Fresh Tender Coconut";
        baseMeals.sun[2].food = isVeg
            ? (isML ? "ഞായർ സ്പെഷ്യൽ: മട്ടയരി + പരിപ്പ് പായസം (ശർക്കര കുറച്ച്) + പനീർ ബട്ടർ മസാല (ലൈറ്റ്) + അവിയൽ" : "Sunday Clean Feast: Matta Rice + Dal + Light Paneer Masala + Kerala Aviyal + Curd")
            : (isML ? "ഞായർ സ്പെഷ്യൽ: മട്ടയരി + നാടൻ ചിക്കൻ കറി + മീൻ വറുത്തത് (എയർ ഫ്രൈ / ഷാലോ) + അവിയൽ" : "Sunday Clean Feast: Matta Rice + Naadan Chicken Curry + Air-Fried Fish + Mixed Kerala Aviyal");

        return baseMeals;
    },

    renderDay(containerId, day = 'mon', diet = 'nonVeg', lang = 'en') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const schedule = this.getPlan(diet, lang);
        const dayMeals = schedule[day] || schedule['mon'];

        container.innerHTML = dayMeals.map(m => `
            <div class="meal-slot-item">
                <div class="meal-time-badge">
                    <span class="time">${m.time}</span>
                    <span class="slot-name">${m.slot}</span>
                </div>
                <div class="meal-content">
                    <div class="meal-food-title"><i class="fa-solid fa-utensils" style="color: var(--primary);"></i> ${m.food}</div>
                    <div class="meal-food-desc">${m.desc}</div>
                    <div class="meal-macros-pill">
                        <i class="fa-solid fa-chart-pie"></i> ${m.macros}
                    </div>
                </div>
            </div>
        `).join('');
    }
};

window.MealPlan = MealPlan;
