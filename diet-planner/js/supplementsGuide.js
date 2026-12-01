/**
 * FitCore AI Pro - Personalized Supplements Protocol
 * Evidence-based supplements (Take vs Avoid) with clinical safety notes.
 */

const SupplementsGuide = {
    getData(lang = 'en', goal = 'gain') {
        const isML = lang === 'ml';

        const takeList = [
            {
                name: isML ? "ക്രിയാറ്റിൻ മോണോഹൈഡ്രേറ്റ് (Creatine Monohydrate)" : "Creatine Monohydrate (Creapure)",
                dosage: "3 - 5g daily",
                desc: isML ? "മസിലുകളിലെ ATP എനർജി വർദ്ധിപ്പിക്കുന്നു. സ്ട്രെങ്തും മസിൽ വലിപ്പവും കൂടാൻ ഏറ്റവും വിശ്വസനീയമായ സപ്ലിമെന്റ്. ദിവസവും 3-4 ലിറ്റർ വെള്ളം കുടിക്കുക." : "Increases intramuscular phosphocreatine stores, directly augmenting lifting strength, power output, and intracellular hydration.",
                badge: isML ? "സ്വർണ്ണ നിലവാരം (Gold Standard)" : "Clinically Proven"
            },
            {
                name: isML ? "വേ പ്രോട്ടീൻ (Whey Protein Isolate / Concentrate)" : "Whey Protein Isolate / Concentrate",
                dosage: "1 scoop (25-30g protein)",
                desc: isML ? "ഭക്ഷണത്തിലൂടെ ആവശ്യത്തിന് പ്രോട്ടീൻ ലഭിക്കാൻ ബുദ്ധിമുട്ടുള്ളവർക്ക് ഏറ്റവും എളുപ്പത്തിൽ പ്രോട്ടീൻ ടാർഗെറ്റ് തികയ്ക്കാൻ സഹായിക്കുന്നു." : "Highest biological value and richest source of branch-chain amino acids (BCAAs, Leucine) for rapid muscle protein repair.",
                badge: isML ? "ശുദ്ധമായ പ്രോട്ടീൻ" : "Essential Macronutrient"
            },
            {
                name: isML ? "ഒമേഗ-3 ഫിഷ് ഓയിൽ (Omega-3 Fish Oil EPA/DHA)" : "Omega-3 Fish Oil (1000mg EPA/DHA)",
                dosage: "1 - 2 capsules with meals",
                desc: isML ? "സന്ധികളിലെ തേയ്മാനവും വേദനയും കുറയ്ക്കുന്നു. ഹൃദയാരോഗ്യത്തിനും തലച്ചോറിന്റെ പ്രവർത്തനത്തിനും അത്യുത്തമം." : "Reduces joint inflammation, lubricates synovial membranes, lowers triglycerides, and enhances muscle cellular insulin sensitivity.",
                badge: isML ? "സന്ധി സംരക്ഷണം" : "Joint & Heart Health"
            },
            {
                name: isML ? "വിറ്റാമിൻ D3 & K2" : "Vitamin D3 + K2 (MK-7)",
                dosage: "2000 - 4000 IU daily",
                desc: isML ? "സ്വാഭാവിക ടെസ്റ്റോസ്റ്റിറോൺ നിലനിർത്താനും എല്ലുകളുടെ ബലത്തിനും പ്രതിരോധശേഷിക്കും അത്യാവശ്യം." : "Regulates over 1,000 bodily genes, elevates bioavailable testosterone, and ensures optimal calcium absorption into bone matrices.",
                badge: isML ? "ഹോർമോൺ തുലനം" : "Endocrine Optimization"
            }
        ];

        const avoidList = [
            {
                name: isML ? "അനാബോളിക് സ്റ്റിറോയിഡുകൾ & SARMs (Steroids & SARMs)" : "Anabolic Steroids & Underground SARMs",
                risk: isML ? "അതീവ അപകടകരം (Extreme Danger)" : "Severe Endocrine Shutdown",
                desc: isML ? "ലിവർ, കിഡ്നി, ഹൃദയം എന്നിവ തകരാറിലാക്കും. സ്വന്തം ടെസ്റ്റോസ്റ്റിറോൺ ഉൽപ്പാദനം പൂർണ്ണമായി നിലയ്ക്കും. ഒരിക്കലും ഉപയോഗിക്കരുത്!" : "Permanently halts natural hypothalamic-pituitary-gonadal (HPG) axis, causes liver toxicity, cardiovascular strain, and severe mood instability.",
                badge: isML ? "നിയമവിരുദ്ധം & ഹാനികരം" : "Toxic / Banned"
            },
            {
                name: isML ? "ചീപ്പ് മാസ് ഗെയ്നറുകൾ (Sugar-Loaded Mass Gainers)" : "Cheap High-Sugar Mass Gainers",
                risk: isML ? "വയർ ചാടാൻ കാരണം (Fat Bomb)" : "Maltodextrin Sugar Overload",
                desc: isML ? "പ്രോട്ടീന് പകരം 80% ചീപ്പ് പഞ്ചസാരയും മാൾട്ടോഡെക്സ്ട്രിനും അടങ്ങിയവ. മസിലിന് പകരം അടിവയറ്റിൽ കൊഴുപ്പ് അടിഞ്ഞു കൂടും." : "Full of cheap maltodextrin fillers that trigger severe insulin spikes, driving immediate visceral fat storage rather than clean muscle.",
                badge: isML ? "പണം പാഴാക്കൽ" : "Waste of Money"
            },
            {
                name: isML ? "അളവറ്റ സ്റ്റിമുലന്റ് ഫാറ്റ് ബർണറുകൾ (Extreme Fat Burners)" : "Over-the-Counter Extreme Fat Burners",
                risk: isML ? "ഹൃദയമിടിപ്പ് ഉയർത്തുന്നു" : "Tachycardia & Adrenal Exhaustion",
                desc: isML ? "അമിതമായ അളവിൽ കൃത്രിമ കഫീനും അപകടകരമായ ഘടകങ്ങളും അടങ്ങിയവ. ഉറക്കമില്ലായ്മയ്ക്കും നെഞ്ചിടിപ്പിനും കാരണമാകും." : "Crammed with unlisted stimulants that spike resting blood pressure, cause chronic insomnia, and exhaust adrenal glands without burning fat.",
                badge: isML ? "ഹൃദയത്തിന് ദോഷം" : "High Cardiac Risk"
            },
            {
                name: isML ? "പ്രൊപ്രൈറ്ററി ബ്ലെൻഡ് പ്രീ-വർക്ക്ഔട്ടുകൾ (Hidden Formula Blends)" : "Proprietary Blends with Zero Label Transparency",
                risk: isML ? "ക്ലിനിക്കൽ ഡോസ് ഇല്ല" : "Underdosed Fillers",
                desc: isML ? "ഓരോ ഘടകങ്ങളും എത്ര മില്ലിഗ്രാം ഉണ്ടെന്ന് വ്യക്തമാക്കാത്ത സപ്ലിമെന്റുകൾ വാങ്ങരുത്. ഗുണനിലവാരം കുറഞ്ഞവയായിരിക്കും." : "Supplements hiding exact ingredient dosages behind 'proprietary blends' usually contain ineffective microscopic doses of active compounds.",
                badge: isML ? "സുതാര്യമല്ലാത്തവ" : "Avoid Ineffective Products"
            }
        ];

        return { takeList, avoidList };
    },

    render(containerId, lang = 'en', goal = 'gain') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const { takeList, avoidList } = this.getData(lang, goal);
        const isML = lang === 'ml';

        const takeHTML = takeList.map(item => `
            <div class="supp-item">
                <div class="supp-item-name">
                    <span>${item.name}</span>
                    <span class="supp-dosage">${item.dosage}</span>
                </div>
                <div style="font-size: 0.72rem; color: var(--primary); font-weight: 700; margin: 2px 0;">
                    <i class="fa-solid fa-check"></i> ${item.badge}
                </div>
                <div class="supp-item-desc">${item.desc}</div>
            </div>
        `).join('');

        const avoidHTML = avoidList.map(item => `
            <div class="supp-item">
                <div class="supp-item-name">
                    <span>${item.name}</span>
                    <span class="supp-dosage" style="color: var(--accent-red);">${item.risk}</span>
                </div>
                <div style="font-size: 0.72rem; color: var(--accent-red); font-weight: 700; margin: 2px 0;">
                    <i class="fa-solid fa-xmark"></i> ${item.badge}
                </div>
                <div class="supp-item-desc">${item.desc}</div>
            </div>
        `).join('');

        const takeTitle = isML ? "ഉപയോഗിക്കാവുന്ന സുരക്ഷിത സപ്ലിമെന്റുകൾ (Safe & Clinically Proven)" : "Safe & Recommended Supplements";
        const avoidTitle = isML ? "പൂർണ്ണമായും ഒഴിവാക്കേണ്ടവ (Dangerous & Banned)" : "Strictly Avoid (Toxic & Ineffective)";

        container.innerHTML = `
            <div class="supplements-col take">
                <div class="supp-header">
                    <i class="fa-solid fa-circle-check"></i> ${takeTitle}
                </div>
                ${takeHTML}
            </div>

            <div class="supplements-col avoid">
                <div class="supp-header">
                    <i class="fa-solid fa-triangle-exclamation"></i> ${avoidTitle}
                </div>
                ${avoidHTML}
            </div>
        `;
    }
};

window.SupplementsGuide = SupplementsGuide;
