/**
 * FitCore AI Pro - Body Inspection & Problem Area Diagnostic Engine
 * Analyzes Somatotypes, Fat Distribution (Visceral Belly, Love Handles, Skinny Fat),
 * and provides targeted dietary and biomechanical corrective protocols.
 */

const BodyInspection = {
    getDiagnostics(bodyType = 'skinnyFat', problemAreas = [], lang = 'en') {
        const isML = lang === 'ml';

        const data = {
            skinny: {
                title: isML ? "മെലിഞ്ഞ ശരീരം (Skinny / Ectomorph Hardgainer)" : "Skinny / Ectomorph (Hardgainer)",
                badge: isML ? "മെറ്റബോളിസം വളരെ ഉയർന്നത്" : "Hyper-Fast Metabolism",
                badgeColor: "var(--accent-orange)",
                description: isML 
                    ? "കൈകാലുകൾ വളരെ മെലിഞ്ഞിരിക്കുന്ന അവസ്ഥ. മെറ്റബോളിസം വളരെ വേഗതയുള്ളതായതിനാൽ എത്ര ഭക്ഷണം കഴിച്ചാലും ഭാരം കൂടാൻ ബുദ്ധിമുട്ടുന്നു. മസിൽ മാസ് കുറവായിരിക്കും."
                    : "Characterized by thin bone structure, low muscle mass, and extremely fast basal metabolic burn. Hard to put on size despite eating normal portions.",
                rootCause: isML
                    ? "കലോറി ഡെഫിസിറ്റും അപര്യാപ്തമായ പ്രോട്ടീൻ ആഗിരണവും. സാധാരണ ഭക്ഷണത്തിൽ നിന്നുള്ള കലോറി ദൈനംദിന ആവശ്യങ്ങൾക്ക് തികയാതെ വരുന്നു."
                    : "Consistent subtle caloric deficit, high non-exercise activity thermogenesis (NEAT), and insufficient liquid caloric density.",
                dietaryBlueprint: {
                    calorieStrategy: isML ? "കൺട്രോൾഡ് കലോറി സർപ്ലസ് (+400 - 500 kcal)" : "Hypertrophic Calorie Surplus (+450 - 500 kcal/day)",
                    macroSplit: isML ? "പ്രോട്ടീൻ: 25% • കാർബോഹൈഡ്രേറ്റ്: 55% • ഹെൽത്തി ഫാറ്റ്സ്: 20%" : "Protein: 25% • Carbs: 55% • Fats: 20%",
                    powerFoods: isML 
                        ? [
                            "പീനട്ട് ബട്ടർ, നേന്ത്രപ്പഴം, പാൽ, ഓട്സ് എന്നിവ ചേർത്ത ഹൈ-കലോറി ഷേക്ക്",
                            "മുഴുവൻ മുട്ടകൾ (മഞ്ഞക്കരു ഉൾപ്പെടെ 4 എണ്ണം ദിവസവും)",
                            "നെയ്യ്, ഒലിവ് ഓയിൽ ചേർത്ത മട്ടയരി / ചപ്പാത്തി",
                            "ബദാം, കശുവണ്ടി, വാൽനട്ട്സ് (ദിവസവും 2 പിടി)",
                            "ഉരുളക്കിഴങ്ങ്, മധുരക്കിഴങ്ങ്, പനീർ / ചിക്കൻ ബ്രെസ്റ്റ്"
                        ] : [
                            "High-calorie whole shakes (Milk + Oats + Banana + 2 tbsp Natural Peanut Butter)",
                            "Whole eggs (3-4 whole eggs daily with yolk for cholesterol hormone synthesis)",
                            "Complex dense carbs (Sweet potatoes, Matta rice cooked with healthy fats)",
                            "Nuts & seeds mix (Handful of almonds, cashews, and walnuts twice daily)",
                            "Low-fat paneer, Greek yogurt, and chicken breast"
                        ],
                    dietRules: isML
                        ? [
                            "ദിവസവും 3 വലിയ ഭക്ഷണങ്ങൾക്ക് പകരം 5-6 ഇടവേളകളിലായി ഭക്ഷണം കഴിക്കുക.",
                            "ഭക്ഷണത്തിന് മുൻപ് വെള്ളം കുടിച്ച് വയർ നിറയ്ക്കരുത്. ഭക്ഷണം കഴിഞ്ഞ് 30 മിനിറ്റിന് ശേഷം മാത്രം വെള്ളം കുടിക്കുക.",
                            "ലിക്വിഡ് കലോറികൾ (ഷേക്കുകൾ) ഡയറ്റിൽ ഉൾപ്പെടുത്തുക, ഇത് ദഹിക്കാൻ എളുപ്പമാണ്."
                        ] : [
                            "Eat 5-6 smaller nutrient-dense meals throughout the day instead of 3 heavy meals.",
                            "Never drink large volumes of water immediately before meals to avoid early satiety.",
                            "Leverage calorie-dense liquid nutrition (smoothies) for rapid, effortless glycogen loading."
                        ]
                },
                trainingCorrection: isML
                    ? "നീണ്ട കാർഡിയോ വ്യായാമങ്ങൾ പൂർണ്ണമായി ഒഴിവാക്കുക! 45 മിനിറ്റിൽ കൂടാതെ ഹെവി കോമ്പൗണ്ട് ലിഫ്റ്റുകൾ (സ്ക്വാറ്റ്, ബെഞ്ച് പ്രെസ്സ്, ഡെഡ്ലിഫ്റ്റ്) 6-8 റെപ്പുകളിൽ ചെയ്യുക."
                    : "Zero long-distance marathon cardio. Keep resistance lifting capped at 45-50 minutes focusing strictly on heavy compound movements (Squats, Bench, Deadlift, Overhead Press) in the 6-8 hypertrophy rep range.",
                supplementFocus: isML ? "ക്രിയാറ്റിൻ മോണോഹൈഡ്രേറ്റ് (5g) + വേ പ്രോട്ടീൻ" : "Creatine Monohydrate (5g daily) + Whey Protein Isolate"
            },

            skinnyFat: {
                title: isML ? "സ്കിന്നി ഫാറ്റ് (Skinny Fat / ശരീരഘടന അസന്തുലിതാവസ്ഥ)" : "Skinny Fat (Normal Weight Obesity)",
                badge: isML ? "ബോഡി റീകോമ്പോസിഷൻ അത്യാവശ്യം" : "Requires Body Recomposition",
                badgeColor: "var(--accent-purple)",
                description: isML 
                    ? "കൈകളും കാലുകളും മെലിഞ്ഞിരിക്കുകയും എന്നാൽ അടിവയറ്റിലും ഇടുപ്പിലും കൊഴുപ്പ് അടിഞ്ഞുകൂടുകയും ചെയ്യുന്ന അവസ്ഥ. മസിൽ കുറവും ശരീരത്തിൽ കൊഴുപ്പ് കൂടുതലുമുള്ള അവസ്ഥയാണിത്."
                    : "Characterized by thin arms/shoulders paired with localized soft visceral fat on the lower belly and flanks. High body fat percentage despite looking skinny in clothing.",
                rootCause: isML
                    ? "സ്ട്രെസ് മൂലം ഉയരുന്ന കോർട്ടിസോൾ ഹോർമോൺ, കുറഞ്ഞ പ്രോട്ടീൻ ഡയറ്റ്, അമിതമായ മധുരപലഹാരങ്ങൾ, ഒപ്പം ഇരിപ്പുരീതി മൂലമുള്ള ആന്റീരിയർ പെൽവിക് ടിൽറ്റ് (വയർ മുന്നിലേക്ക് തള്ളുന്നത്)."
                    : "Chronic insulin spikes from refined snacks, low muscle tone, high cortisol depositing fat around the navel, and anterior pelvic tilt (APT) pushing the abdomen forward.",
                dietaryBlueprint: {
                    calorieStrategy: isML ? "നേരിയ കലോറി ഡെഫിസിറ്റ് (-200 - 250 kcal) അല്ലെങ്കിൽ മെയിന്റനൻസ്" : "Slight Deficit (-200 to -250 kcal) or Maintenance Recomposition",
                    macroSplit: isML ? "പ്രോട്ടീൻ: 35-40% • കാർബോഹൈഡ്രേറ്റ്: 35% • ഹെൽത്തി ഫാറ്റ്സ്: 25%" : "Protein: 38% • Carbs: 37% • Fats: 25%",
                    powerFoods: isML
                        ? [
                            "ഉയർന്ന പ്രോട്ടീൻ: മുട്ടയുടെ വെള്ള (Egg whites), ചിക്കൻ ബ്രെസ്റ്റ്, മീൻ, സോയാ ചങ്ക്സ്",
                            "ഇൻസുലിൻ നിയന്ത്രിക്കാൻ: ആപ്പിൾ സിഡർ വിനാഗിരി (ഭക്ഷണത്തിന് മുൻപ് 1 സ്പൂൺ വെള്ളത്തിൽ)",
                            "ഫൈബർ: ചീര, ബ്രോക്കോളി, വെള്ളരിക്ക, പച്ചക്കറി സാലഡുകൾ",
                            "കറുവപ്പട്ട (Cinnamon) ചേർത്ത ഗ്രീൻ ടീ (രക്തത്തിലെ പഞ്ചസാര താഴ്ത്താൻ)",
                            "തവിടുള്ള അരി, ചെറുപയർ, ഓട്സ് (Low Glycemic Carbs)"
                        ] : [
                            "Ultra-high bioavailable protein: Egg whites, white fish, grilled chicken, soya chunks",
                            "Insulin sensitizers: 1 tbsp Raw Apple Cider Vinegar in warm water before meals",
                            "High soluble fiber: Raw cucumbers, steamed broccoli, spinach, and chia seeds",
                            "Ceylon cinnamon + unsweetened green tea (EGCG) to optimize glucose disposal",
                            "Low glycemic slow-digesting carbs: Rolled oats, sprouted mung dal, quinoa"
                        ],
                    dietRules: isML
                        ? [
                            "പഞ്ചസാര, മൈദ, ബേക്കറി പലഹാരങ്ങൾ 100% നിർത്തുക - ഇതാണ് സ്കിന്നി ഫാറ്റിന്റെ പ്രധാന വില്ലൻ!",
                            "പ്രോട്ടീൻ അളവ് ശരീരഭാരത്തിന്റെ കിലോഗ്രാമിന് 2.0 - 2.2 ഗ്രാം ഉറപ്പാക്കുക (ഇത് കൊഴുപ്പ് കുറയ്ക്കാനും ഒപ്പം മസിൽ വളർത്താനും സഹായിക്കും).",
                            "കാർബോഹൈഡ്രേറ്റ് രാത്രിയിൽ പരമാവധി കുറച്ച് വർക്ക്ഔട്ടിന് മുൻപും ശേഷവുമായി ക്രമീകരിക്കുക (Carb Timing)."
                        ] : [
                            "Strict zero-tolerance on refined white sugar, white flour, and sweetened beverages.",
                            "Keep daily protein exceptionally high (2.0g - 2.2g per kg) to force simultaneous fat loss and muscle retention.",
                            "Carb timing: Consume 75% of your daily carbohydrates in your pre and post-workout meals only."
                        ]
                },
                trainingCorrection: isML
                    ? "വയർ കുറയ്ക്കാൻ ക്രഞ്ചുകൾ മാത്രം ചെയ്യരുത്! ഹെവി വെയ്റ്റ് ലിഫ്റ്റിംഗും കോർ ആന്റി-റൊട്ടേഷൻ വ്യായാമങ്ങളും (പ്ലാങ്ക്സ്, പല്ലോഫ് പ്രെസ്സ്, ഫാർമേഴ്സ് വാക്ക്) ചെയ്യുക. ഒപ്പം ഇടുപ്പിലെ ആന്റീരിയർ പെൽവിക് ടിൽറ്റ് മാറ്റാൻ ഹിപ് ഫ്ലെക്സർ സ്ട്രെച്ചിങ് ചെയ്യുക."
                    : "Do NOT waste time on 500 abdominal crunches! Focus on progressive overload strength lifting + anti-rotational core stabilization (Pallof Press, RKC Plank, Farmer's Carries). Stretch tight psoas/hip flexors and strengthen glutes to reverse anterior pelvic tilt.",
                supplementFocus: isML ? "അശ്വഗന്ധ KSM-66 (കോർട്ടിസോൾ കുറയ്ക്കാൻ) + വേ പ്രോട്ടീൻ ഐസൊലേറ്റ്" : "Ashwagandha KSM-66 (lowers belly cortisol) + Whey Protein Isolate (Zero Lactose)"
            },

            potBelly: {
                title: isML ? "വയർ ചാടിയ ശരീരം (Visceral Belly / ആന്തരിക കൊഴുപ്പ്)" : "Visceral Pot Belly (Abdominal Adiposity)",
                badge: isML ? "ഇൻസുലിൻ റെസിസ്റ്റൻസ് മുന്നറിയിപ്പ്" : "High Visceral Adipose Risk",
                badgeColor: "var(--accent-red)",
                description: isML
                    ? "അടിവയറും മുകൾവയറും മുന്നിലേക്ക് വീർത്തുനിൽക്കുന്ന അവസ്ഥ. ഇത് ആന്തരികാവയവങ്ങൾക്ക് ചുറ്റും കൊഴുപ്പ് (Visceral Fat) അടിയുന്നതിന്റെ ലക്ഷണമാണ്. ഫാറ്റി ലിവർ, ഉയർന്ന രക്തസമ്മർദ്ദം എന്നിവയ്ക്ക് സാധ്യതയുണ്ട്."
                    : "Distended abdomen indicating visceral adipose tissue packed around liver, pancreas, and intestines. Frequently accompanied by hyperinsulinemia and high systemic inflammation.",
                rootCause: isML
                    ? "അമിതമായ അന്നജം (Carbohydrates), പഞ്ചസാര അടങ്ങിയ ശീതളപാനീയങ്ങൾ, മദ്യപാനം, അർദ്ധരാത്രിയിലെ ഭക്ഷണം, ഉദാസീനമായ ജീവിതശൈലി."
                    : "High glycemic dietary spikes, liquid fructose, alcohol consumption, late-night heavy carb dinners, and prolonged sedentary posture.",
                dietaryBlueprint: {
                    calorieStrategy: isML ? "നിയന്ത്രിത കലോറി ഡെഫിസിറ്റ് (-400 - 500 kcal/day)" : "Targeted Calorie Deficit (-400 to -500 kcal/day)",
                    macroSplit: isML ? "പ്രോട്ടീൻ: 35% • കാർബോഹൈഡ്രേറ്റ്: 30% • ഹെൽത്തി ഫാറ്റ്സ്: 35%" : "Protein: 35% • Carbs: 30% • Healthy Fats: 35%",
                    powerFoods: isML
                        ? [
                            "നാരുകളടങ്ങിയ പച്ചക്കറികൾ: പാവയ്ക്ക, വെണ്ടയ്ക്ക, മുരിങ്ങയില, ചീര (ഇൻസുലിൻ ബാലൻസ് ചെയ്യാൻ)",
                            "മീൻ കറി (സാൽമൺ, മത്തി - ഒമേഗ-3 കൊഴുപ്പ് അലിയിക്കാൻ സഹായിക്കുന്നു)",
                            "ഇഞ്ചി, വെളുത്തുള്ളി, മഞ്ഞൾ ചേർത്ത നാടൻ കറികൾ",
                            "കട്ടൻ ചായ / ഗ്രീൻ ടീ നാരങ്ങാനീര് ചേർത്തത്",
                            "ആപ്പിൾ സിഡർ വിനാഗിരി, ഉലുവ വെള്ളം (രാവിലെ വെറുംവയറ്റിൽ)"
                        ] : [
                            "High-potassium vegetables: Bitter gourd, okra, moringa leaves, and deep greens",
                            "Omega-3 fatty fish (Sardines, Mackerel, Salmon) to suppress visceral inflammation",
                            "Metabolic roots: Fresh ginger, raw garlic, and golden turmeric",
                            "Unsweetened green tea with lemon (boosts hepatic fat oxidation)",
                            "Fenugreek seed water or Apple Cider Vinegar on an empty stomach in the morning"
                        ],
                    dietRules: isML
                        ? [
                            "16:8 ഇന്റർമിറ്റന്റ് ഫാസ്റ്റിംഗ് (Intermittent Fasting): രാത്രി 8 മണിക്ക് ഭക്ഷണം കഴിഞ്ഞ് അടുത്ത ദിവസം ഉച്ചയ്ക്ക് 12 മണിക്ക് മാത്രം ആദ്യ ഭക്ഷണം കഴിക്കുക. ഇത് ശരീരത്തിലെ അടിഞ്ഞ കൊഴുപ്പ് അലിയിക്കാൻ സഹായിക്കും.",
                            "മദ്യം, ബിയർ, കോളകൾ, കാർബണേറ്റഡ് പാനീയങ്ങൾ എന്നിവ 100% പൂർണ്ണമായും ഒഴിവാക്കുക.",
                            "രാത്രി അത്താഴത്തിൽ അരിഭക്ഷണങ്ങൾ ഒഴിവാക്കി വെജിറ്റബിൾ സൂപ്പോ സാലഡോ ഗ്രിൽഡ് ചിക്കനോ മാത്രം കഴിക്കുക."
                        ] : [
                            "Adopt 16:8 Intermittent Fasting (16 hrs fasting, 8 hrs eating window) to dramatically deplete liver glycogen and stimulate lipolysis.",
                            "100% elimination of alcohol, beer, sodas, and packaged fruit juices.",
                            "Zero-carb dinners: Shift evening meals strictly to lean protein + massive fibrous green salads or clear bone/vegetable broth."
                        ]
                },
                trainingCorrection: isML
                    ? "ദിവസവും 8,000 - 10,000 സ്റ്റെപ്പുകൾ വേഗത്തിൽ നടക്കുക (NEAT). ആഴ്ചയിൽ 4 ദിവസം ജിമ്മിൽ വെയ്റ്റ് ട്രെയിനിംഗും തുടർന്ന് 15 മിനിറ്റ് ഇൻക്ലൈൻ ട്രെഡ്മിൽ നടത്തവും ചെയ്യുക."
                    : "Non-negotiable 8,000 to 10,000 daily steps (Zone 1-2 walking). Perform heavy multi-joint resistance training 4 days a week followed by 15 minutes of 12% incline walking.",
                supplementFocus: isML ? "ബെർബെറിൻ / ഉലുവ സത്ത് + ഒമേഗ-3 ഫിഷ് ഓയിൽ (2000mg)" : "Berberine HCL (Glucose control) + Omega-3 Fish Oil (2,000mg EPA/DHA)"
            },

            sideFat: {
                title: isML ? "സൈഡ് ഫാറ്റ് / ലവ് ഹാൻഡിൽസ് (Love Handles & Lower Back Flanks)" : "Love Handles / Side Flanks Fat",
                badge: isML ? "സ്ട്രെസ്സും ഇൻസുലിൻ സെൻസിറ്റിവിറ്റിയും" : "Cortisol & Estrogen Flank Storage",
                badgeColor: "var(--accent-orange)",
                description: isML
                    ? "അരക്കെട്ടിന്റെ ഇരുവശങ്ങളിലും പിന്നിലും ടയർ പോലെ കൊഴുപ്പ് മുഴച്ചുനിൽക്കുന്ന അവസ്ഥ. ജീൻസും പാന്റും ഇടുമ്പോൾ വശങ്ങളിലേക്ക് തള്ളിനിൽക്കുന്നത് ഇതാണ്."
                    : "Stubborn lipid deposition around the iliac crest and lumbar back flanks. Extremely sensitive to elevated evening cortisol and poor carbohydrate partitioning.",
                rootCause: isML
                    ? "ഉറക്കക്കുറവ്, ജോലിയിലെ അമിതമായ മാനസിക സമ്മർദ്ദം (സ്ട്രെസ്), പ്രോസസ്സ് ചെയ്ത അന്നജം, ദീർഘനേരം ഒരേ ഇരുപ്പ് ഇരിക്കുന്നത്."
                    : "Chronic sleep deprivation, psychological workplace stress, elevated cortisol-to-testosterone ratio, and prolonged slouching.",
                dietaryBlueprint: {
                    calorieStrategy: isML ? "മോഡറേറ്റ് കലോറി ഡെഫിസിറ്റ് (-350 kcal/day) & കാർബ് സൈക്ലിംഗ്" : "Targeted Deficit (-350 kcal) + Carbohydrate Cycling",
                    macroSplit: isML ? "പ്രോട്ടീൻ: 35% • കാർബോഹൈഡ്രേറ്റ്: 35% • ഹെൽത്തി ഫാറ്റ്സ്: 30%" : "Protein: 35% • Carbs: 35% • Fats: 30%",
                    powerFoods: isML
                        ? [
                            "അവക്കാഡോ, ഒലിവ് ഓയിൽ, ഫ്ളാക്സ് സീഡ്സ് (ഹോർമോൺ തുലനത്തിന്)",
                            "സിട്രസ് പഴങ്ങൾ: ഓറഞ്ച്, നാരങ്ങ, നെല്ലിക്ക (വിറ്റാമിൻ സി സ്ട്രെസ് കുറയ്ക്കുന്നു)",
                            "ചൂര മീൻ, മുട്ട, പനീർ, ബീൻസ്",
                            "മഗ്നീഷ്യം അടങ്ങിയ മത്തങ്ങ കുരുക്കൾ (Pumpkin seeds)",
                            "കാമോമൈൽ ടീ അല്ലെങ്കിൽ ഗ്രീൻ ടീ (വൈകുന്നേരം)"
                        ] : [
                            "Avocado, extra-virgin olive oil, and crushed flaxseeds for hormone optimization",
                            "High Vitamin-C fruits (Amla / Indian gooseberry, oranges, lemons) to blunt cortisol",
                            "Lean wild fish, pasture-raised eggs, paneer, and kidney beans",
                            "Pumpkin seeds (Rich in bioavailable magnesium for deeper CNS relaxation)",
                            "Chamomile tea or decaf green tea in the late evening"
                        ],
                    dietRules: isML
                        ? [
                            "കാർബ് സൈക്ലിംഗ് (Carb Cycling): വർക്ക്ഔട്ട് ചെയ്യുന്ന ദിവസങ്ങളിൽ മാത്രം നല്ല കാർബോഹൈഡ്രേറ്റ് കഴിക്കുക, വിശ്രമ ദിവസങ്ങളിൽ കാർബ്സ് പകുതിയായി കുറയ്ക്കുക.",
                            "വൈകുന്നേരം 7 മണിക്ക് ശേഷം കഫീൻ, കോഫി, പ്രീ-വർക്ക്ഔട്ട് എന്നിവ പൂർണ്ണമായി നിർത്തുക.",
                            "ദിവസവും രാത്രി 10:30 ന് മുൻപ് ഉറങ്ങാൻ കിടക്കുക (ഉറക്കം ശരിയായാൽ സൈഡ് ഫാറ്റ് 50% വേഗത്തിൽ കുറയും)."
                        ] : [
                            "Carb Cycling: Higher complex carbs strictly on heavy lifting days; drop carbohydrates by 40% on rest/cardio days.",
                            "Caffeine cutoff at 2:00 PM to prevent late-night cortisol elevation.",
                            "Prioritize 8 hours of solid sleep; optimal circadian rhythm directly mobilizes stubborn flank fat."
                        ]
                },
                trainingCorrection: isML
                    ? "സൈഡ് ബെൻഡുകൾ (Side bends) ചെയ്ത് ഇടുപ്പ് വലുതാക്കരുത്! പകരം സൈഡ് പ്ലാങ്ക്സ് (Side Planks), റൊട്ടേഷണൽ കേബിൾ ചോപ്സ്, ഹെവി ഡെഡ്ലിഫ്റ്റ്, ചിൻ-അപ്സ് എന്നിവ ചെയ്യുക."
                    : "NEVER perform weighted dumbbell side bends—they hypertrophy the obliques and widen your waist! Instead, do Side Planks, Pallof presses, Barbell Deadlifts, and Weighted Pull-Ups to build a wide V-taper back that makes love handles look smaller.",
                supplementFocus: isML ? "മഗ്നീഷ്യം ഗ്ലൈസിനേറ്റ് (Magnesium Glycinate) + വിറ്റാമിൻ സി" : "Magnesium Glycinate (400mg before bed) + Vitamin C (1000mg)"
            },

            overweight: {
                title: isML ? "അമിതഭാരം / കൂടിയ കൊഴുപ്പ് (Endomorph / Generalized Adiposity)" : "Endomorph / High Body Fat",
                badge: isML ? "മെറ്റബോളിക് റീസെറ്റ് ആവശ്യം" : "Metabolic Reset Required",
                badgeColor: "var(--accent-red)",
                description: isML
                    ? "ശരീരത്തിൽ മൊത്തത്തിൽ കൊഴുപ്പ് കൂടുതലുള്ള അവസ്ഥ. എല്ലുകളുടെ ഘടന വലുതും തടി പെട്ടെന്ന് കൂടുന്നതുമായ പ്രകൃതം."
                    : "Wider bone frame with high generalized subcutaneous and visceral adiposity. Carbohydrate-sensitive with slower metabolic clearance.",
                rootCause: isML
                    ? "വർഷങ്ങളായുള്ള അമിത കലോറി ഉപഭോഗം, ഇൻസുലിൻ സെൻസിറ്റിവിറ്റി കുറഞ്ഞത്, വ്യായാമക്കുറവ്."
                    : "Long-term chronic caloric surplus, insulin blunting, and low muscle-to-fat ratio.",
                dietaryBlueprint: {
                    calorieStrategy: isML ? "സുരക്ഷിതമായ 500 kcal ഡെഫിസിറ്റ് (-500 kcal/day = ആഴ്ചയിൽ 0.5kg കുറവ്)" : "Structured 500 kcal Deficit (0.5 kg fat loss/week)",
                    macroSplit: isML ? "പ്രോട്ടീൻ: 40% • കാർബോഹൈഡ്രേറ്റ്: 25% • ഹെൽത്തി ഫാറ്റ്സ്: 35%" : "Protein: 40% • Carbs: 25% • Healthy Fats: 35%",
                    powerFoods: isML
                        ? [
                            "മുട്ടയുടെ വെള്ള, ചിക്കൻ ബ്രെസ്റ്റ്, മീൻ, ടോഫു, പനീർ",
                            "കൂടുതൽ പച്ചക്കറികൾ: കോളിഫ്ലവർ, കാബേജ്, വെള്ളരിക്ക, ചീര",
                            "കട്ടൻ കാപ്പി, ഗ്രീൻ ടീ, നാരങ്ങാവെള്ളം (പഞ്ചസാരയില്ലാതെ)",
                            "ചെറുപയർ, കടല (മിതമായ അളവിൽ)"
                        ] : [
                            "Lean satiating proteins: Egg whites, chicken breast, steamed fish, tofu",
                            "High-volume low-calorie cruciferous vegetables: Cauliflower, cabbage, cucumber",
                            "Sugar-free green tea, black coffee, and mint lemon water",
                            "Sprouted beans and legumes in strictly weighed portions"
                        ],
                    dietRules: isML
                        ? [
                            "എല്ലാ പ്രധാന ഭക്ഷണത്തിലും പകുതി ഭാഗം പച്ചക്കറി സാലഡുകൾ കൊണ്ട് നിറയ്ക്കുക (Volume Eating).",
                            "ഭക്ഷണത്തിൽ എണ്ണയുടെയും വെളിച്ചെണ്ണയുടെയും ഉപയോഗം വളരെ കുറയ്ക്കുക (ദിവസവും പരമാവധി 2 സ്പൂൺ മാത്രം).",
                            "എല്ലാ ദിവസവും ഒരേ സമയത്ത് മാത്രം ആഹാരം കഴിക്കുക."
                        ] : [
                            "Volume Eating: Fill 50% of your lunch and dinner plate with raw leafy greens or steamed veggies.",
                            "Measure cooking oil with a teaspoon (limit to 2 tsp daily); hidden cooking fats derail deficits.",
                            "Stick to regular meal timing windows to stabilize daily insulin output."
                        ]
                },
                trainingCorrection: isML
                    ? "ആഴ്ചയിൽ 5 ദിവസം ജിമ്മിൽ സ്ട്രെങ്ത് ട്രെയിനിംഗ് + ദിവസേന 10,000 സ്റ്റെപ്പുകൾ നടത്തം."
                    : "5 days/week progressive strength training + 10,000 brisk steps every day without fail.",
                supplementFocus: isML ? "വേ പ്രോട്ടീൻ ഐസൊലേറ്റ് + മൾട്ടിവിറ്റാമിൻ & മിനറൽസ്" : "Whey Protein Isolate + Comprehensive Multivitamin/Mineral"
            },

            athletic: {
                title: isML ? "മസ്കുലർ / അത്‌ലറ്റിക് ലീൻ (Mesomorph / Athletic Foundation)" : "Mesomorph / Athletic Lean Foundation",
                badge: isML ? "മികച്ച അനാബോളിക് അവസ്ഥ" : "Optimal Anabolic State",
                badgeColor: "var(--primary)",
                description: isML
                    ? "നല്ല തോളുകളും വീതിയുള്ള നെഞ്ചും കുറഞ്ഞ അരക്കെട്ടുമുള്ള അനുയോജ്യമായ ശരീരപ്രകൃതി. പെട്ടെന്ന് മസിൽ വെക്കാനും ആവശ്യമെങ്കിൽ കൊഴുപ്പ് കുറയ്ക്കാനും എളുപ്പമാണ്."
                    : "Naturally athletic bone structure, wide shoulders, narrow waist, and efficient nutrient partitioning.",
                rootCause: isML ? "ഉയർന്ന ഇൻസുലിൻ സെൻസിറ്റിവിറ്റിയും നല്ല മസിൽ-ടു-ഫാറ്റ് അനുപാതവും." : "High insulin sensitivity and superior hormonal profile.",
                dietaryBlueprint: {
                    calorieStrategy: isML ? "മെയിന്റനൻസ് അല്ലെങ്കിൽ നേരിയ ക്ലീൻ സർപ്ലസ് (+200 - 300 kcal)" : "Maintenance or Clean Lean Bulk (+200 to +300 kcal)",
                    macroSplit: isML ? "പ്രോട്ടീൻ: 30% • കാർബോഹൈഡ്രേറ്റ്: 45% • ഹെൽത്തി ഫാറ്റ്സ്: 25%" : "Protein: 30% • Carbs: 45% • Fats: 25%",
                    powerFoods: isML
                        ? [
                            "ചിക്കൻ ബ്രെസ്റ്റ്, ബീഫ് / മീൻ, മുട്ടകൾ",
                            "മട്ടയരി, ഓട്സ്, പാസ്ത, ബ്രെഡ്",
                            "പഴങ്ങൾ, സാലഡുകൾ, നട്ട്സ്"
                        ] : [
                            "Quality animal & plant proteins: Chicken, fish, whole eggs, paneer",
                            "Clean complex carb sources: Matta rice, oats, whole wheat pasta",
                            "Fresh colorful berries, citrus fruits, and mixed nuts"
                        ],
                    dietRules: isML
                        ? [
                            "പ്രോഗ്രസീവ് ഓവർലോഡ് കൃത്യമായി നടപ്പാക്കുക, ഓരോ ആഴ്ചയും ലിഫ്റ്റ് ചെയ്യുന്ന വെയ്റ്റ് വർദ്ധിപ്പിക്കുക.",
                            "7-8 മണിക്കൂർ ഗാഢനിദ്ര നിർബന്ധമാക്കുക."
                        ] : [
                            "Apply progressive overload consistently in your gym journal.",
                            "Maintain 7.5+ hours of restorative sleep to support natural testosterone."
                        ]
                },
                trainingCorrection: isML
                    ? "പുഷ് / പുൾ / ലെഗ്സ് സ്പ്ലിറ്റിൽ ഹെവി കോമ്പൗണ്ട് & ഐസൊലേഷൻ വ്യായാമങ്ങൾ കൃത്യമായ ഫോമിൽ ചെയ്യുക."
                    : "Execute Push/Pull/Legs split with heavy compound progression and strict hypertrophy isolation.",
                supplementFocus: isML ? "ക്രിയാറ്റിൻ മോണോഹൈഡ്രേറ്റ് + ഒമേഗ-3" : "Creatine Monohydrate (5g) + Omega-3 (1000mg)"
            }
        };

        return data[bodyType] || data['skinnyFat'];
    },

    render(containerId, bodyType = 'skinnyFat', problemAreas = [], lang = 'en') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const info = this.getDiagnostics(bodyType, problemAreas, lang);
        const isML = lang === 'ml';

        const foodsList = info.dietaryBlueprint.powerFoods.map(f => `<li><i class="fa-solid fa-check" style="color: var(--primary);"></i> <span>${f}</span></li>`).join('');
        const rulesList = info.dietaryBlueprint.dietRules.map(r => `<li><i class="fa-solid fa-circle-arrow-right" style="color: var(--accent-cyan);"></i> <span>${r}</span></li>`).join('');

        // Specific problem areas callouts
        let problemAreasBadges = '';
        if (problemAreas && problemAreas.length > 0) {
            problemAreasBadges = `
                <div style="margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap;">
                    <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">
                        ${isML ? 'തിരിച്ചറിഞ്ഞ പ്രധാന പ്രശ്നങ്ങൾ:' : 'Identified Focus Problem Areas:'}
                    </span>
                    ${problemAreas.map(p => `<span class="workout-day-badge" style="background: rgba(245, 158, 11, 0.15); color: var(--accent-orange); border-color: rgba(245, 158, 11, 0.3); font-size: 0.78rem;">${p}</span>`).join('')}
                </div>
            `;
        }

        container.innerHTML = `
            <div class="body-diagnostic-card">
                <div class="body-diag-header">
                    <div>
                        <div class="body-diag-badge" style="background: ${info.badgeColor}22; color: ${info.badgeColor}; border: 1px solid ${info.badgeColor}55;">
                            <i class="fa-solid fa-fingerprint"></i> ${info.badge}
                        </div>
                        <h4 style="font-size: 1.25rem; font-weight: 800; color: var(--text-primary); margin-top: 6px;">
                            ${info.title}
                        </h4>
                        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-top: 4px; line-height: 1.5;">
                            ${info.description}
                        </p>
                        ${problemAreasBadges}
                    </div>
                </div>

                <!-- Root Cause Box -->
                <div style="padding: 12px 16px; background: rgba(255, 255, 255, 0.03); border-radius: var(--radius-sm); border-left: 3px solid var(--accent-cyan); margin: 14px 0;">
                    <div style="font-size: 0.8rem; font-weight: 700; color: var(--accent-cyan); text-transform: uppercase;">
                        <i class="fa-solid fa-magnifying-glass"></i> ${isML ? 'ശരീരത്തിൽ ഇത് സംഭവിക്കാനുള്ള പ്രധാന കാരണം:' : 'Physiological Root Cause:'}
                    </div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 4px; line-height: 1.45;">
                        ${info.rootCause}
                    </div>
                </div>

                <!-- Targeted Blueprint Grid -->
                <div class="blueprint-grid">
                    <!-- Left: Diet Blueprint -->
                    <div class="lifestyle-subcard">
                        <h5 style="font-size: 0.95rem; font-weight: 700; color: var(--primary); margin-bottom: 8px;">
                            <i class="fa-solid fa-utensils"></i> ${isML ? 'പ്രത്യേക ഡയറ്റ് പരിഹാരം (Targeted Diet)' : 'Targeted Diet Blueprint'}
                        </h5>
                        <div style="font-size: 0.82rem; font-family: var(--font-mono); color: var(--accent-orange); margin-bottom: 8px; font-weight: 600;">
                            ⚡ ${info.dietaryBlueprint.calorieStrategy}
                        </div>
                        <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 10px;">
                            ${info.dietaryBlueprint.macroSplit}
                        </div>
                        <ul class="lifestyle-tips-list">
                            ${foodsList}
                        </ul>
                    </div>

                    <!-- Right: Training & Correction Blueprint -->
                    <div class="lifestyle-subcard">
                        <h5 style="font-size: 0.95rem; font-weight: 700; color: var(--accent-cyan); margin-bottom: 8px;">
                            <i class="fa-solid fa-person-running"></i> ${isML ? 'വർക്ക്ഔട്ടും വ്യായാമ തിരുത്തലുകളും' : 'Biomechanical Training Fix'}
                        </h5>
                        <p style="font-size: 0.84rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 12px;">
                            ${info.trainingCorrection}
                        </p>
                        
                        <div style="margin-top: 10px; border-top: 1px solid var(--border-color); padding-top: 10px;">
                            <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent-purple); display: block; margin-bottom: 4px;">
                                <i class="fa-solid fa-capsules"></i> ${isML ? 'ശുപാർശ ചെയ്യുന്ന പ്രധാന സപ്ലിമെന്റ്:' : 'Recommended Targeted Supplement:'}
                            </span>
                            <span style="font-size: 0.84rem; color: var(--text-primary); font-weight: 600;">
                                ${info.supplementFocus}
                            </span>
                        </div>

                        <div style="margin-top: 10px; border-top: 1px solid var(--border-color); padding-top: 10px;">
                            <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent-orange); display: block; margin-bottom: 4px;">
                                <i class="fa-solid fa-list-check"></i> ${isML ? 'പാലിക്കേണ്ട സുവർണ്ണ നിയമങ്ങൾ:' : 'Golden Rules:'}
                            </span>
                            <ul class="lifestyle-tips-list">
                                ${rulesList}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};

window.BodyInspection = BodyInspection;
