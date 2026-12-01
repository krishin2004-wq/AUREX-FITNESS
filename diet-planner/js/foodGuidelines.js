/**
 * FitCore AI Pro - Food Guidelines Module
 * Foods to Eat vs Foods Strictly to Avoid
 */

const FoodGuidelines = {
    getData(lang = 'en', goal = 'gain', diet = 'nonVeg') {
        const isML = lang === 'ml';

        const foodsToEat = [
            {
                name: isML ? "മുട്ടയും ചിക്കൻ ബ്രെസ്റ്റും / മീൻ (സാൽമൺ, ചൂര, മത്തി)" : "Whole Eggs, Skinless Chicken Breast & Fatty Fish (Sardines/Salmon)",
                category: isML ? "ഉയർന്ന പ്രോട്ടീൻ & ഒമേഗ-3" : "High Bioavailable Protein & Omega-3",
                desc: isML ? "മസിൽ നിർമ്മാണത്തിന് ഏറ്റവും അനുയോജ്യമായ അമിനോ ആസിഡുകൾ നൽകുന്നു. ദിവസവും ആവശ്യത്തിന് കഴിക്കുക." : "Highest biological value for muscle protein synthesis and joint recovery.",
                icon: "fa-solid fa-drumstick-bite"
            },
            {
                name: isML ? "പനീർ, സോയ ചങ്ക്‌സ് & തൈര് / ഗ്രീക്ക് യോഗർട്ട്" : "Low-Fat Paneer, Soya Chunks, Lentils & Greek Yogurt",
                category: isML ? "വെജിറ്റേറിയൻ പ്രോട്ടീൻ & ഗട്ട് ബാക്ടീരിയ" : "Plant & Dairy Protein with Probiotics",
                desc: isML ? "ദഹനത്തെ മെച്ചപ്പെടുത്തുന്നു, ശരീരത്തിലെ പ്രോട്ടീൻ ലെവൽ കൃത്യമായി നിലനിർത്തുന്നു." : "Sustained-release casein protein and gut-healthy probiotics for better digestion.",
                icon: "fa-solid fa-cheese"
            },
            {
                name: isML ? "ഓട്സ്, തവിടുള്ള അരി, മധുരക്കിഴങ്ങ് & ചെറുപയർ" : "Rolled Oats, Brown/Matta Rice, Sweet Potatoes & Sprouted Moong",
                category: isML ? "കോംപ്ലക്സ് കാർബോഹൈഡ്രേറ്റ് & ഫൈബർ" : "Complex Low-GI Carbs & Dietary Fiber",
                desc: isML ? "രക്തത്തിലെ പഞ്ചസാര പെട്ടെന്ന് ഉയർത്താതെ ദിവസം മുഴുവൻ കട്ട എനർജി നൽകുന്നു." : "Steady glycogen release to power intense lifting sessions without insulin spikes.",
                icon: "fa-solid fa-wheat-awn"
            },
            {
                name: isML ? "ബദാം, വാൽനട്ട്സ്, ചിയാ സീഡ്സ് & ഒലിവ് ഓയിൽ" : "Almonds, Walnuts, Chia Seeds & Cold-Pressed Olive Oil",
                category: isML ? "ആരോഗ്യകരമായ കൊഴുപ്പുകൾ (Healthy Fats)" : "Essential Healthy Fats & Heart Health",
                desc: isML ? "ടെസ്റ്റോസ്റ്റിറോൺ പോലുള്ള പ്രധാന ഹോർമോണുകൾ ശരിയായ അളവിൽ ഉൽപ്പാദിപ്പിക്കാൻ അത്യാവശ്യമാണ്." : "Vital for testosterone and anabolic hormone synthesis and joint lubrication.",
                icon: "fa-solid fa-seedling"
            },
            {
                name: isML ? "ചീര, ബ്രോക്കോളി, പച്ചക്കറികൾ & ബെറികൾ" : "Fresh Spinach, Broccoli, Cucumbers & Citrus Fruits / Berries",
                category: isML ? "മൈക്രോ ന്യൂട്രിയന്റ്സ് & ആന്റിഓക്‌സിഡന്റ്സ്" : "Micronutrients, Potassium & Antioxidants",
                desc: isML ? "പേശികളുടെ ക്ഷീണം കുറയ്ക്കാനും പ്രതിരോധശേഷി വർദ്ധിപ്പിക്കാനും സഹായിക്കുന്നു." : "Combats oxidative stress from heavy gym training and speeds up recovery.",
                icon: "fa-solid fa-carrot"
            }
        ];

        const foodsToAvoid = [
            {
                name: isML ? "റിഫൈൻഡ് വൈറ്റ് ഷുഗർ, സോഫ്റ്റ് ഡ്രിങ്ക്‌സ് & മിഠായികൾ" : "Refined White Sugar, Carbonated Sodas & Artificial Syrups",
                category: isML ? "ഇൻസുലിൻ സ്പൈക്കും കൊഴുപ്പ് വർദ്ധനവും" : "Insulin Spikes & Immediate Visceral Fat Storage",
                desc: isML ? "വയറ്റിൽ കൊഴുപ്പ് അടിഞ്ഞു കൂടാനും പെട്ടെന്ന് ക്ഷീണം തോന്നാനും ഇടയാക്കുന്നു. പൂർണ്ണമായി നിർത്തുക." : "Spikes blood glucose, triggers inflammation, and prevents effective fat oxidation.",
                icon: "fa-solid fa-ban"
            },
            {
                name: isML ? "ട്രാൻസ് ഫാറ്റ്, വറുത്ത പലഹാരങ്ങൾ & ബേക്കറി എണ്ണ പലഹാരങ്ങൾ" : "Trans Fats, Deep-Fried Bakery Snacks & Reused Vegetable Oils",
                category: isML ? "ഹൃദയാരോഗ്യ തകരാറും ഇൻഫ്ലമേഷനും" : "Arterial Clogging & Severe Muscle Inflammation",
                desc: isML ? "മസിൽ റിക്കവറി തടസ്സപ്പെടുത്തുകയും ഹൃദയ ധമനികളിൽ കൊഴുപ്പ് അടിയാൻ കാരണമാവുകയും ചെയ്യുന്നു." : "Contains oxidized lipids that impair muscle protein synthesis and slow recovery.",
                icon: "fa-solid fa-triangle-exclamation"
            },
            {
                name: isML ? "പ്രോസസ്സ് ചെയ്ത ജങ്ക് ഫുഡ് & പ്രിസർവേറ്റീവ് ചേർത്ത മാംസം" : "Ultra-Processed Fast Food, Instant Noodles & Processed Sausages",
                category: isML ? "അമിത സോഡിയവും വിഷാംശവും" : "Excess Sodium, Water Retention & Preservatives",
                desc: isML ? "രക്തസമ്മർദ്ദം ഉയർത്താനും ശരീരത്തിൽ നീർക്കെട്ട് (Water retention) ഉണ്ടാക്കാനും സാധ്യതയുണ്ട്." : "Leads to bloating, high blood pressure, and sluggish digestion during training.",
                icon: "fa-solid fa-burger"
            },
            {
                name: isML ? "മദ്യപാനം & ഉയർന്ന ആൽക്കഹോൾ അടങ്ങിയ പാനീയങ്ങൾ" : "Excessive Alcohol & Binge Drinking",
                category: isML ? "മസിൽ നഷ്ടപ്പെടലും ഡീഹൈഡ്രേഷനും" : "Dehydration & Muscle Protein Inhibition",
                desc: isML ? "ടെസ്റ്റോസ്റ്റിറോൺ അളവ് 40% വരെ താഴ്ത്തുന്നു, മസിലുകൾ ഉരുകിപ്പോകാൻ (Catabolism) കാരണമാകുന്നു." : "Depresses testosterone synthesis, severely dehydrates cells, and halts muscle repair.",
                icon: "fa-solid fa-wine-bottle"
            },
            {
                name: isML ? "ഗുണനിലവാരമില്ലാത്ത പഞ്ചസാര നിറഞ്ഞ മാസ് ഗെയ്നറുകൾ" : "Cheap Sugar-Loaded Mass Gainers with Fillers",
                category: isML ? "കൃത്രിമ മധുരവും വയറിളക്കവും" : "Maltodextrin Sugar Bomb & Gut Distress",
                desc: isML ? "മസിലിന് പകരം അനാവശ്യ വയറു ചാടാൻ കാരണമാകുന്ന വിലകുറഞ്ഞ മാസ് ഗെയ്നറുകൾ ഒഴിവാക്കുക." : "Full of cheap maltodextrin that causes digestive distress and rapid fat accumulation.",
                icon: "fa-solid fa-skull-crossbones"
            }
        ];

        return { foodsToEat, foodsToAvoid };
    },

    render(containerId, lang = 'en', goal = 'gain', diet = 'nonVeg') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const { foodsToEat, foodsToAvoid } = this.getData(lang, goal, diet);

        const eatHTML = foodsToEat.map(f => `
            <div class="food-item-pill">
                <i class="${f.icon}"></i>
                <div>
                    <strong>${f.name}</strong>
                    <div style="font-size: 0.78rem; color: var(--primary); font-weight: 600;">${f.category}</div>
                    <span>${f.desc}</span>
                </div>
            </div>
        `).join('');

        const avoidHTML = foodsToAvoid.map(f => `
            <div class="food-item-pill">
                <i class="${f.icon}"></i>
                <div>
                    <strong>${f.name}</strong>
                    <div style="font-size: 0.78rem; color: var(--accent-red); font-weight: 600;">${f.category}</div>
                    <span>${f.desc}</span>
                </div>
            </div>
        `).join('');

        const isML = lang === 'ml';
        const eatTitle = isML ? "കഴിക്കേണ്ട പ്രധാന ഭക്ഷണങ്ങൾ (Power Foods to Eat)" : "Recommended Power Foods (Must Eat)";
        const avoidTitle = isML ? "പൂർണ്ണമായും ഒഴിവാക്കേണ്ട ഭക്ഷണങ്ങൾ (Strictly Avoid)" : "Strictly Avoid (Harmful Foods)";

        container.innerHTML = `
            <div class="food-col-card eat">
                <div class="food-col-header">
                    <i class="fa-solid fa-circle-check"></i> ${eatTitle}
                </div>
                <div class="food-item-list">
                    ${eatHTML}
                </div>
            </div>

            <div class="food-col-card avoid">
                <div class="food-col-header">
                    <i class="fa-solid fa-circle-xmark"></i> ${avoidTitle}
                </div>
                <div class="food-item-list">
                    ${avoidHTML}
                </div>
            </div>
        `;
    }
};

window.FoodGuidelines = FoodGuidelines;
