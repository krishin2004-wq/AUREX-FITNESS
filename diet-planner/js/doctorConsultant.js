/**
 * FitCore AI Pro - Doctor Consultant & User Opinion Board
 * Provides evidence-based sports physician & clinical nutrition advice in Malayalam & English.
 */

const DoctorConsultant = {
    getQuickQuestions(lang = 'en') {
        const isML = lang === 'ml';
        if (isML) {
            return [
                { q: "സ്കിന്നി ഫാറ്റ് (Skinny Fat) മാറ്റാൻ എന്താണ് വഴി?", text: "സ്കിന്നി ഫാറ്റ് മാറ്റാൻ" },
                { q: "സൈഡ് ഫാറ്റും (Love Handles) അടിവയറും എങ്ങനെ കുറയ്ക്കാം?", text: "സൈഡ് ഫാറ്റ് & ഇടുപ്പ്" },
                { q: "വയറിലെ കൊഴുപ്പ് മാത്രം കുറയ്ക്കാൻ എന്താണ് വഴി?", text: "വയറിലെ കൊഴുപ്പ്" },
                { q: "സ്ക്വാറ്റ് ചെയ്യുമ്പോൾ മുട്ട് വേദന വരുന്നത് എന്തുകൊണ്ട്?", text: "മുട്ട് വേദന" },
                { q: "ക്രിയാറ്റിൻ കഴിക്കുന്നത് കിഡ്നിക്ക് ദോഷകരമാണോ?", text: "ക്രിയാറ്റിൻ സേഫ് ആണോ?" },
                { q: "വേ പ്രോട്ടീൻ കഴിച്ചാൽ മുഖക്കുരു വരുമോ?", text: "പ്രോട്ടീൻ & മുഖക്കുരു" },
                { q: "ശരീരഭാരം കൂടാൻ (Skinny to Muscular) എന്ത് ചെയ്യണം?", text: "മെലിഞ്ഞ ശരീരം വണ്ണം വെക്കാൻ" },
                { q: "ഉറക്കം ശരിയായില്ലെങ്കിൽ മസിൽ വളർച്ച നിലയ്ക്കുമോ?", text: "ഉറക്കവും മസിൽ വളർച്ചയും" }
            ];
        }
        return [
            { q: "How to fix Skinny Fat (thin arms, lower belly fat)?", text: "Fix Skinny Fat" },
            { q: "How to eliminate stubborn Love Handles & flank fat?", text: "Love Handles Fix" },
            { q: "How to target stubborn belly fat fast?", text: "Belly Fat Reduction" },
            { q: "Why do my knees hurt during heavy squats?", text: "Squat Knee Pain" },
            { q: "Is Creatine Monohydrate safe for kidneys?", text: "Creatine Safety" },
            { q: "Does whey protein cause acne or bloating?", text: "Whey Acne & Digestion" },
            { q: "What should hardgainers eat for fast muscle gain?", text: "Hardgainer Nutrition" },
            { q: "How much does poor sleep harm hypertrophy?", text: "Sleep & Muscle Repair" }
        ];
    },

    answerQuery(query, userProfile = {}, lang = 'en') {
        const isML = lang === 'ml';
        const q = (query || '').toLowerCase().trim();

        // 1. KNEE PAIN / JOINT SORENESS
        if (q.includes('knee') || q.includes('joint') || q.includes('മുട്ട്') || q.includes('സന്ധി') || q.includes('വേദന') || q.includes('pain')) {
            if (isML) {
                return `🩺 <strong>സ്പോർട്സ് ഫിസിഷ്യൻ നിർദ്ദേശം (ഡോക്ടർ മറുപടി):</strong><br><br>
                1. <strong>ടെക്നിക് പരിശോധിക്കുക:</strong> സ്ക്വാറ്റ് ചെയ്യുമ്പോൾ കാൽമുട്ടുകൾ ഉള്ളിലേക്ക് വളയാതെ (Knee cave-in) കാൽവിരലുകളുടെ നേരെ പുറത്തേക്ക് വിടുക. ഉപ്പൂറ്റി തറയിൽ ഉറപ്പിച്ചിരിക്കണം.<br>
                2. <strong>വാം അപ്പ് നിർബന്ധം:</strong> ഹെവി ലിഫ്റ്റിങ്ങിന് മുൻപ് 5 മിനിറ്റ് സൈക്ലിംഗും ക്വാഡ്രിസെപ്സ്, ഹാംസ്ട്രിംഗ്സ് സ്ട്രെച്ചിംഗും ചെയ്യുക.<br>
                3. <strong>സപ്ലിമെന്റേഷൻ:</strong> സന്ധികളുടെ വഴക്കത്തിനായി <strong>Omega-3 Fish Oil (1000mg)</strong> ദിവസവും ഭക്ഷണത്തോടൊപ്പം കഴിക്കുക.<br>
                4. വേദന 48 മണിക്കൂറിൽ കൂടുതൽ നീണ്ടുനിൽക്കുകയോ നീർക്കെട്ട് ഉണ്ടാവുകയോ ചെയ്താൽ ഭാരം കുറച്ച് വ്യായാമം ചെയ്യുക, ആവശ്യമെങ്കിൽ ഒരു ഓർത്തോപീഡിക് ഡോക്ടറെ നേരിൽ കാണുക.`;
            }
            return `🩺 <strong>Clinical Sports Physician Assessment:</strong><br><br>
            1. <strong>Biomechanics Check:</strong> Ensure your knees track outwards directly over your toes during squats; prevent knee valgus (knees caving inward). Keep heels firmly glued to the ground.<br>
            2. <strong>Warm-up & Mobility:</strong> Perform 5 mins light bike warm-up followed by bodyweight goblet squats and hip mobility drills before touching the barbell.<br>
            3. <strong>Joint Recovery:</strong> Supplement with <strong>Omega-3 Fish Oil (1,000 - 2,000mg EPA/DHA)</strong> daily to manage intra-articular inflammation.<br>
            4. If pain is sharp or accompanied by swelling, cease axial loading squats immediately and consult an orthopedic specialist.`;
        }

        // 2.5 SKINNY FAT RECOMPOSITION
        if (q.includes('skinny fat') || q.includes('സ്കിന്നി ഫാറ്റ്') || q.includes('സ്കിന്നിഫാറ്റ്')) {
            if (isML) {
                return `🩺 <strong>സ്കിന്നി ഫാറ്റിനുള്ള ക്ലിനിക്കൽ സ്പോർട്സ് ഡോക്ടർ പരിഹാരം:</strong><br><br>
                1. <strong>പട്ടിണി കിടക്കരുത് (Never Starve):</strong> സ്കിന്നി ഫാറ്റ് ഉള്ളവർ കലോറി കുത്തനെ കുറച്ചാൽ കൈകാലുകൾ വീണ്ടും മെലിഞ്ഞുപോവുകയും വയറിലെ കൊഴുപ്പ് മാറ്റമില്ലാതെ നിൽക്കുകയും ചെയ്യും.<br>
                2. <strong>ബോഡി റീകോമ്പോസിഷൻ (Body Recomposition):</strong> നേരിയ കലോറി കുറവ് (-200 kcal മാത്രം) നിലനിർത്തി പ്രോട്ടീൻ അളവ് <strong>2.2g/kg</strong> ആയി ഉയർത്തുക. ഇത് ഒരേ സമയം കൊഴുപ്പ് കുറയ്ക്കാനും മസിൽ വെക്കാനും സഹായിക്കും.<br>
                3. <strong>കാർഡിയോ മാറ്റിവെച്ച് ഹെവി ലിഫ്റ്റിംഗ്:</strong> ട്രെഡ്മില്ലിൽ കൂടുതൽ ഓടാതെ ആഴ്ചയിൽ 4-5 ദിവസം ജിമ്മിൽ സ്ക്വാറ്റ്, ഡെഡ്ലിഫ്റ്റ്, പുൾ-അപ്സ് തുടങ്ങിയ ഹെവി കോമ്പൗണ്ട് ലിഫ്റ്റുകൾ ചെയ്യുക.<br>
                4. <strong>പോസ്ചർ തിരുത്തൽ:</strong> പലരിലും വയർ മുന്നിലേക്ക് തള്ളിനിൽക്കുന്നത് <strong>ആന്റീരിയർ പെൽവിക് ടിൽറ്റ് (Anterior Pelvic Tilt)</strong> മൂലമാണ്. ഇതിന് പ്ലാങ്ക്, ഹിപ് ഫ്ലെക്സർ സ്ട്രെച്ചിങ്, ഗ്ലൂട്ട് ബ്രിഡ്ജുകൾ എന്നിവ ചെയ്യുക.`;
            }
            return `🩺 <strong>Clinical Skinny Fat Recomposition Protocol:</strong><br><br>
            1. <strong>Do NOT Enter Crash Starvation Deficits:</strong> Severe calorie cuts melt away remaining limb muscle while stubborn lower abdominal visceral fat persists.<br>
            2. <strong>Target Body Recomposition:</strong> Maintain a slight deficit (-200 kcal) with exceptionally high protein (<strong>2.2g/kg</strong> bodyweight) to trigger simultaneous fat oxidation and muscle protein synthesis.<br>
            3. <strong>Prioritize Heavy Resistance Training:</strong> Stop chronic cardio. Lift in the 6-10 rep range with progressive overload on Squats, Deadlifts, and Weighted Rows.<br>
            4. <strong>Correct Anterior Pelvic Tilt (APT):</strong> Strengthen dormant glutes and transverse abdominis with RKC Planks, Deadbugs, and stretch tight hip flexors to tuck the pelvis back into neutral alignment.`;
        }

        // 2.6 SIDE FAT / LOVE HANDLES
        if (q.includes('side fat') || q.includes('love handle') || q.includes('flank') || q.includes('സൈഡ് ഫാറ്റ്') || q.includes('ലവ് ഹാൻഡിൽ') || q.includes('ഇടുപ്പ്')) {
            if (isML) {
                return `🩺 <strong>സൈഡ് ഫാറ്റും ലവ് ഹാൻഡിൽസും കുറയ്ക്കാനുള്ള ഡോക്ടർ നിർദ്ദേശം:</strong><br><br>
                1. <strong>ഡംബെൽ സൈഡ് ബെൻഡുകൾ ചെയ്യരുത്:</strong> ഡംബെൽ ഒരു കൈയിൽ പിടിച്ച് വശങ്ങളിലേക്ക് വളയുന്ന സൈഡ് ബെൻഡുകൾ ഒരിക്കലും ചെയ്യരുത്! അത് ഇടുപ്പിലെ ഒബ്ലിക്സ് മസിലുകളെ വലുതാക്കി ഇടുപ്പിന്റെ വീതി കൂട്ടുകയേ ഉള്ളൂ.<br>
                2. <strong>കോർട്ടിസോൾ & ഉറക്കം:</strong> അരക്കെട്ടിന്റെ വശങ്ങളിലെ കൊഴുപ്പ് സ്ട്രെസ് ഹോർമോണായ കോർട്ടിസോളുമായി നേരിട്ട് ബന്ധപ്പെട്ടിരിക്കുന്നു. ദിവസവും 8 മണിക്കൂർ ഉറങ്ങുക, വൈകുന്നേരങ്ങളിൽ കഫീൻ ഒഴിവാക്കുക.<br>
                3. <strong>വി-ടേപ്പർ ബാക്ക് നിർമ്മിക്കുക:</strong> ലാറ്റ്സ്, ഷോൾഡേഴ്സ് എന്നിവ വികസിപ്പിക്കുന്നതിലൂടെ (Lat pulldowns, Lateral raises) അരക്കെട്ട് കാഴ്ചയിൽ വളരെ ചെറുതായി തോന്നും.<br>
                4. <strong>കാർബ് സൈക്ലിംഗ്:</strong> വർക്ക്ഔട്ട് ദിവസങ്ങളിൽ മാത്രം നല്ല കാർബോഹൈഡ്രേറ്റ് കഴിക്കുക, ബാക്കി ദിവസങ്ങളിൽ പച്ചക്കറികളും പ്രോട്ടീനും കൂടുതൽ കഴിക്കുക.`;
            }
            return `🩺 <strong>Clinical Love Handles & Flanks Protocol:</strong><br><br>
            1. <strong>Stop Weighted Dumbbell Side Bends:</strong> Side bends hypertrophy the obliques and broaden your waist circumference! Replace them with anti-rotational core stabilizers like Pallof Presses and Side Planks.<br>
            2. <strong>Cortisol & Adrenal Control:</strong> Flank adipose is dense in cortisol receptors. Fix your sleep rhythm (7.5-8.5 hrs) and discontinue stimulants after 2 PM.<br>
            3. <strong>Build a V-Taper:</strong> Hypertrophying lateral delts and wide upper lats creates an optical taper that visually shrinks your waistline dramatically.<br>
            4. <strong>Carb Cycling:</strong> Restrict starches to peri-workout windows on heavy lifting days; emphasize fiber and lean protein on off days.`;
        }
        if (q.includes('creatine') || q.includes('ക്രിയാറ്റിൻ') || q.includes('കിഡ്നി') || q.includes('kidney')) {
            if (isML) {
                return `🩺 <strong>ഡോക്ടറുടെ ക്ലിനിക്കൽ റിപ്പോർട്ട്:</strong><br><br>
                1. <strong>സുരക്ഷിതത്വം:</strong> ക്രിയാറ്റിൻ മോണോഹൈഡ്രേറ്റ് (Creatine Monohydrate) ലോകത്ത് ഏറ്റവും കൂടുതൽ ഗവേഷണം നടത്തി തെളിയിക്കപ്പെട്ടതും 100% സുരക്ഷിതമായ സപ്ലിമെന്റുമാണ്. ആരോഗ്യവാനായ ഒരാളുടെ കിഡ്നിയെ ഇത് യാതൊരു വിധത്തിലും ദോഷകരമായി ബാധിക്കില്ല.<br>
                2. <strong>ഡോസേജ്:</strong> ദിവസവും <strong>3 - 5 ഗ്രാം</strong> മാത്രം കഴിക്കുക. അനാവശ്യമായ ലോഡിംഗ് ഫേസിന്റെ ആവശ്യമില്ല.<br>
                3. <strong>ജലാംശം:</strong> ക്രിയാറ്റിൻ കഴിക്കുമ്പോൾ ദിവസവും കുറഞ്ഞത് <strong>3.5 മുതൽ 4 ലിറ്റർ വരെ വെള്ളം</strong> നിർബന്ധമായും കുടിക്കണം.`;
            }
            return `🩺 <strong>Clinical Sports Nutrition Assessment:</strong><br><br>
            1. <strong>Safety Profile:</strong> Creatine Monohydrate is the most clinically researched ergogenic aid worldwide. Extensive long-term peer-reviewed studies confirm it causes zero renal (kidney) damage in healthy individuals.<br>
            2. <strong>Optimal Dosage:</strong> Take <strong>3 - 5 grams daily</strong> with water or carb-rich food. High loading phases (20g/day) are unnecessary.<br>
            3. <strong>Hydration Protocol:</strong> Ensure at least 3.5 Liters of water daily to maintain cellular hydration and prevent mild stomach cramping.`;
        }

        // 3. BELLY FAT / WEIGHT LOSS
        if (q.includes('belly') || q.includes('fat') || q.includes('വയർ') || q.includes('കൊഴുപ്പ്') || q.includes('തടി')) {
            if (isML) {
                return `🩺 <strong>ഡോക്ടറുടെ ഡയറ്റ് & വെയിറ്റ് ലോസ് മാർഗ്ഗനിർദ്ദേശം:</strong><br><br>
                1. <strong>സ്പോട്ട് റിഡക്ഷൻ അസാധ്യമാണ്:</strong> വയറ്റിലെ കൊഴുപ്പ് മാത്രം ഒറ്റയടിക്ക് കുറയ്ക്കാൻ ഒരു വ്യായാമത്തിനും കഴിയില്ല. ശരീരത്തിലെ ആകെ കൊഴുപ്പ് (Overall Body Fat) കുറയുമ്പോൾ വയറും സ്വാഭാവികമായി കുറയും.<br>
                2. <strong>കലോറി ഡെഫിസിറ്റ്:</strong> നിങ്ങളുടെ മെയിന്റനൻസ് കലോറിയേക്കാൾ <strong>400-500 kcal കുറച്ച്</strong> ദിവസവും കഴിക്കുക.<br>
                3. <strong>നടത്തവും പ്രോട്ടീനും:</strong> ദിവസവും 8,000 - 10,000 സ്റ്റെപ്പുകൾ നടക്കുക, മസിൽ നഷ്ടപ്പെടാതിരിക്കാൻ ശരീരഭാരത്തിന്റെ കിലോഗ്രാമിന് 2 ഗ്രാം പ്രോട്ടീൻ കഴിക്കുക.<br>
                4. മധുരപലഹാരങ്ങളും ജങ്ക് ഫുഡും പൂർണ്ണമായി നിർത്തുക.`;
            }
            return `🩺 <strong>Clinical Fat Loss Advisory:</strong><br><br>
            1. <strong>Spot Reduction is a Myth:</strong> You cannot lose fat from just your abdominal area alone. Systemic adipose tissue reduction through a caloric deficit is the only physiological method.<br>
            2. <strong>Caloric Deficit:</strong> Maintain a <strong>300 - 500 kcal deficit</strong> below your maintenance TDEE consistently for 8-12 weeks.<br>
            3. <strong>NEAT & Protein:</strong> Target 8,000 - 10,000 steps daily (NEAT) and consume 2.0g protein/kg bodyweight to protect skeletal muscle.<br>
            4. Eliminate sugary beverages, trans fats, and midnight snacking completely.`;
        }

        // 4. SLEEP & HYPERTROPHY
        if (q.includes('sleep') || q.includes('ഉറക്കം') || q.includes('ക്ഷീണം') || q.includes('rest') || q.includes('tired')) {
            if (isML) {
                return `🩺 <strong>ഉറക്കത്തെയും മസിൽ വളർച്ചയെയും കുറിച്ചുള്ള ഡോക്ടറുടെ മറുപടി:</strong><br><br>
                1. <strong>ഹോർമോൺ പ്രവർത്തനം:</strong> മസിലുകൾ വളരുന്നത് ജിമ്മിൽ വെച്ചല്ല, രാത്രി ഉറങ്ങുമ്പോഴാണ്! ആവശ്യത്തിന് ഉറങ്ങിയില്ലെങ്കിൽ കോർട്ടിസോൾ (സ്ട്രെസ് ഹോർമോൺ) വർദ്ധിക്കുകയും മസിലുകൾ നഷ്ടപ്പെടുകയും ചെയ്യും.<br>
                2. <strong>സമയം:</strong> ദിവസവും രാത്രി <strong>7 മുതൽ 8 മണിക്കൂർ വരെ</strong> ഗാഢനിദ്ര നിർബന്ധമാണ്.<br>
                3. <strong>റിക്കവറി ടിപ്പ്:</strong> ഉറങ്ങുന്നതിന് അരമണിക്കൂർ മുൻപ് ചെറുചൂടുവെള്ളത്തിൽ കുളിക്കുന്നതും ഫോൺ മാറ്റിവെക്കുന്നതും നല്ല ഉറക്കം ലഭിക്കാൻ സഹായിക്കും.`;
            }
            return `🩺 <strong>Sleep & Neuro-Endocrine Guidance:</strong><br><br>
            1. <strong>Anabolic Hormone Synthesis:</strong> Muscle hypertrophy happens during recovery, not inside the gym. Sleep deprivation elevates cortisol by up to 45%, blunting muscle protein synthesis.<br>
            2. <strong>Target Window:</strong> Aim for <strong>7.5 - 8.5 hours</strong> of uninterrupted sleep every night.<br>
            3. <strong>Sleep Hygiene:</strong> Discontinue smartphone and laptop screens 45 minutes prior to bedtime. A dark, quiet, cool room triggers optimal melatonin release.`;
        }

        // 5. WHEY PROTEIN & ACNE / DIGESTION
        if (q.includes('whey') || q.includes('acne') || q.includes('മുഖക്കുരു') || q.includes('വയറു') || q.includes('ദഹനം')) {
            if (isML) {
                return `🩺 <strong>വേ പ്രോട്ടീനും ദഹനവും സംബന്ധിച്ച ഡോക്ടറുടെ അഭിപ്രായം:</strong><br><br>
                1. <strong>ലാക്ടോസ് അലർജി:</strong> വേ പ്രോട്ടീൻ കോൺസെൻട്രേറ്റ് കഴിക്കുമ്പോൾ വയർ കമ്പിക്കുകയോ മുഖക്കുരു വരികയോ ചെയ്താൽ നിങ്ങൾക്ക് നേരിയ ലാക്ടോസ് ഇൻടോളറൻസ് ഉണ്ടാകാം. ഇതിന് പരിഹാരമായി <strong>Whey Protein Isolate</strong> അല്ലെങ്കിൽ പ്ലാന്റ് പ്രോട്ടീൻ ഉപയോഗിക്കുക.<br>
                2. <strong>വെള്ളം കുടിക്കുക:</strong> ദിവസവും ആവശ്യത്തിന് വെള്ളവും നാരുകളടങ്ങിയ പച്ചക്കറികളും ഭക്ഷണത്തിൽ ഉൾപ്പെടുത്തുക.`;
            }
            return `🩺 <strong>Dermatological & Digestive Assessment:</strong><br><br>
            1. <strong>Lactose & IGF-1 Spikes:</strong> If Whey Protein Concentrate causes acne or bloating, switch immediately to <strong>Whey Protein Isolate (Zero Lactose)</strong> or a high-grade Pea/Brown Rice Plant Protein.<br>
            2. <strong>Gut Flora:</strong> Incorporate Greek yogurt, probiotic curd, and fiber to support smooth intestinal absorption.`;
        }

        // DEFAULT GENERAL CLINICAL ADVICE
        if (isML) {
            return `🩺 <strong>ഡോക്ടർ FitCore MD വിലയിരുത്തൽ:</strong><br><br>
            നിങ്ങൾ പങ്കുവെച്ച അഭിപ്രായം ശ്രദ്ധാപൂർവ്വം വായിച്ചു. ഒരു ഫിറ്റ്നസ് ദിനചര്യ വിജയകരമാകാൻ മൂന്ന് കാര്യങ്ങൾ പ്രധാനമാണ്:<br>
            1. <strong>ചിട്ടയായ ഡയറ്റ്:</strong> ശരീരഭാരത്തിനനുസരിച്ചുള്ള പ്രോട്ടീനും കൃത്യമായ കലോറിയും ദിവസവും നിലനിർത്തുക.<br>
            2. <strong>കൃത്യമായ വ്യായാമം:</strong> ആഴ്ചയിൽ 5-6 ദിവസം ഓരോ ദിവസവും 50-60 മിനിറ്റ് മാത്രം വ്യായാമം ചെയ്യുക. ഞായറാഴ്ച നിർബന്ധമായും വിശ്രമിക്കുക.<br>
            3. <strong>ഉറക്കവും സമാധാനവും:</strong> 7-8 മണിക്കൂർ ഉറക്കം മസിൽ റിക്കവറിക്ക് കൂടിയേ തീരൂ.<br>
            പ്രത്യേകം എന്തെങ്കിലും ആരോഗ്യ പ്രശ്നങ്ങളോ സംശയങ്ങളോ ഉണ്ടെങ്കിൽ കൂടുതൽ വ്യക്തമായി ചോദിക്കാവുന്നതാണ്.`;
        }
        return `🩺 <strong>Clinical Physician Opinion & Guidance:</strong><br><br>
        Thank you for sharing your feedback and query. From a clinical sports science perspective, consistent progression relies on three non-negotiables:<br>
        1. <strong>Targeted Nutrition:</strong> Hit your daily protein benchmark (1.8g - 2.2g per kg bodyweight) and structured caloric target.<br>
        2. <strong>Training Intensity & Recovery:</strong> Keep workout sessions intense but cap them at 50-60 minutes to manage cortisol, and preserve Sunday strictly for tissue repair.<br>
        3. <strong>Systemic Sleep:</strong> 7.5+ hours of quality sleep to ensure optimal testosterone and growth hormone signaling.<br>
        Feel free to ask any specific question regarding joint pain, supplements, or dietary timing!`;
    }
};

window.DoctorConsultant = DoctorConsultant;
