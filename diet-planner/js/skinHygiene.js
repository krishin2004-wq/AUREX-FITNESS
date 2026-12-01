/**
 * FitCore AI Pro - Dermatologist Gym Skin & Towel Hygiene Protocol
 */

const SkinHygiene = {
    getData(lang = 'en') {
        const isML = lang === 'ml';

        const rules = [
            {
                title: isML ? "ജിം കഴിഞ്ഞയുടൻ കുളിക്കുക (Immediate Shower)" : "Immediate Post-Workout Shower",
                desc: isML ? "വ്യായാമം കഴിഞ്ഞ് 20-30 മിനിറ്റിനുള്ളിൽ ആന്റി-ബാക്ടീരിയൽ സോപ്പ് ഉപയോഗിച്ച് കുളിക്കുക. വിയർപ്പുള്ള വസ്ത്രത്തിൽ ഇരിക്കരുത്." : "Wash off dried sweat, sebum, and gym bacteria within 20-30 minutes using salicylic acid or tea-tree wash to clear pores.",
                icon: "fa-solid fa-shower"
            },
            {
                title: isML ? "ജിം വസ്ത്രങ്ങൾ അണുവിമുക്തമാക്കുക" : "Wash Workout Clothes After EVERY Use",
                desc: isML ? "വ്യായാമം ചെയ്ത വസ്ത്രങ്ങൾ രണ്ടാമത് ഉപയോഗിക്കരുത്. ചൂടുവെള്ളത്തിൽ കഴുകി നല്ല വെയിലിൽ ഉണക്കുക." : "Never re-wear sweaty gym shirts or shorts. Moisture traps fungal spores and thrives in gym bags.",
                icon: "fa-solid fa-shirt"
            },
            {
                title: isML ? "മെഷീനുകൾ തുടച്ച ശേഷം മാത്രം ഉപയോഗിക്കുക" : "Disinfect Benches Before Lying Down",
                desc: isML ? "മറ്റുള്ളവരുടെ വിയർപ്പ് പറ്റിയിരിക്കുന്ന ബെഞ്ചുകളിൽ ടവ്വൽ വിരിച്ച് മാത്രം കിടക്കുക. നേരിട്ട് ചർമ്മം തട്ടരുത്." : "Always spray gym sanitizer and lay your machine towel flat across the bench before lying down.",
                icon: "fa-solid fa-spray-can-sparkles"
            },
            {
                title: isML ? "കൈകൾ കൊണ്ട് മുഖത്ത് തൊടാതിരിക്കുക" : "Never Touch Your Face with Gym Hands",
                desc: isML ? "ഡംബെല്ലിലും ബാർബെല്ലിലും പതിനായിരക്കണക്കിന് ബാക്ടീരിയകളുണ്ട്. മുഖത്തെ വിയർപ്പ് മാറ്റാൻ ഫെയ്സ് ടവ്വൽ മാത്രം ഉപയോഗിക്കുക." : "Dumbbell handles harbor high colonies of Staph aureus. Blot face sweat strictly using your dedicated face towel.",
                icon: "fa-solid fa-hand-dots"
            }
        ];

        const infections = isML ? [
            "റിംഗ് വേം (Fungal Ringworm / ചിരങ്ങ്)",
            "ഫോളിക്കുലൈറ്റിസ് (Folliculitis / രോമകൂപങ്ങളിലെ പഴുപ്പ്)",
            "ജിം ബാക്ക് ആക്നെ (Gym Back Acne / മുതുകിലെ കുരുക്കൾ)",
            "സ്റ്റാഫ് അണുബാധ (Staph Bacterial Infection)"
        ] : [
            "Fungal Ringworm (Tinea Corporis)",
            "Folliculitis (Infected Hair Follicles)",
            "Severe Gym Back Acne (Bacne)",
            "Staphylococcus Aureus Infection"
        ];

        return { rules, infections };
    },

    render(rulesContainerId, infectionsContainerId, lang = 'en') {
        const rulesContainer = document.getElementById(rulesContainerId);
        const infectionsContainer = document.getElementById(infectionsContainerId);
        const { rules, infections } = this.getData(lang);

        if (rulesContainer) {
            rulesContainer.innerHTML = rules.map(r => `
                <div class="skin-rule-card">
                    <h5><i class="${r.icon}"></i> ${r.title}</h5>
                    <p>${r.desc}</p>
                </div>
            `).join('');
        }

        if (infectionsContainer) {
            infectionsContainer.innerHTML = infections.map(inf => `
                <div class="infection-tag"><i class="fa-solid fa-shield-virus"></i> ${inf}</div>
            `).join('');
        }
    }
};

window.SkinHygiene = SkinHygiene;
