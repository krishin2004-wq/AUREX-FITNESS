/**
 * FitCore AI Pro - Sleep & Work Lifestyle Assessment Module
 * Evaluates Sleep duration, quality, work stress, and circadian recovery.
 */

const SleepWorkAssessment = {
    evaluate(params, lang = 'en') {
        const {
            sleepHours = 7.5,
            sleepQuality = 'normal',
            work = 'desk'
        } = params;

        const isML = lang === 'ml';

        // Recovery Index (0 - 100)
        let sleepScore = Math.min(100, Math.round((sleepHours / 8.0) * 100));
        if (sleepQuality === 'fresh') sleepScore = Math.min(100, sleepScore + 10);
        else if (sleepQuality === 'tired') sleepScore = Math.max(30, sleepScore - 20);

        let sleepStatus = isML ? "ആരോഗ്യകരമായ ഉറക്കം (Optimal)" : "Optimal Sleep Recovery";
        let sleepColor = "var(--primary)";

        if (sleepHours < 6) {
            sleepStatus = isML ? "ഉറക്കക്കുറവ് (Sleep Deprivation - Risk of Cortisol Spike)" : "Sleep Deficit - High Cortisol Warning";
            sleepColor = "var(--accent-red)";
        } else if (sleepHours >= 6 && sleepHours < 7) {
            sleepStatus = isML ? "ശരാശരി ഉറക്കം (Borderline Recovery)" : "Moderate Rest - Room for Optimization";
            sleepColor = "var(--accent-orange)";
        }

        // Sleep Tips
        const sleepTips = isML ? [
            "ഗ്രോത്ത് ഹോർമോൺ (HGH) ഉൽപ്പാദനം 80% നടക്കുന്നത് രാത്രിയിലെ ഗാഢനിദ്രയിലാണ്. കുറഞ്ഞത് 7-8 മണിക്കൂർ ഉറങ്ങുക.",
            "കിടക്കുന്നതിന് 1 മണിക്കൂർ മുൻപ് മൊബൈൽ ഫോൺ, ലാപ്ടോപ്പ് എന്നിവയുടെ നീല വെളിച്ചം (Blue light) പൂർണ്ണമായി ഒഴിവാക്കുക.",
            "വൈകുന്നേരം 5 മണിക്ക് ശേഷം കോഫി, പ്രീ-വർക്ക്ഔട്ട് തുടങ്ങിയ കഫീൻ അടങ്ങിയ പാനീയങ്ങൾ ഒഴിവാക്കുക.",
            "മുറിയിൽ നല്ല ഇരുട്ടും തണുപ്പും നിലനിർത്തുന്നത് മെലാറ്റോണിൻ ഹോർമോൺ ഉൽപ്പാദനത്തിന് സഹായിക്കും."
        ] : [
            "80% of natural Growth Hormone (HGH) and tissue repair occurs during deep Stage 3-4 REM sleep.",
            "Cut off smartphone / laptop screens at least 45 minutes before bed to allow melatonin surge.",
            "Avoid pre-workouts, coffee, or energy drinks within 6 hours of bedtime (caffeine half-life is 5-7 hrs).",
            "Keep your bedroom cool (19-21°C) and pitch dark to maximize deep restorative sleep cycles."
        ];

        // Work Impact Tips
        let workTitle = isML ? "ഡെസ്ക് ജോലിയും വ്യായാമവും (Desk Job Assessment)" : "Sedentary Desk Job Protocol";
        let workTips = [];

        if (work === 'labor') {
            workTitle = isML ? "കഠിനമായ ശാരീരിക അധ്വാനം (Heavy Physical Labor)" : "Heavy Labor & High Physical Work";
            workTips = isML ? [
                "ജോലിയിൽ കഠിനമായ അധ്വാനം ഉള്ളതിനാൽ ജിമ്മിലെ വർക്ക്ഔട്ട് സമയം 45 മിനിറ്റിൽ കൂടുതൽ നീട്ടരുത്.",
                "ശരീരത്തിൽ ജലാംശം നഷ്ടപ്പെടാതിരിക്കാൻ ആവശ്യത്തിന് ഇലക്ട്രോലൈറ്റുകളും വെള്ളവും ദിവസം മുഴുവൻ കുടിക്കുക.",
                "മസിലുകൾക്ക് കൂടുതൽ വിശ്രമവും അധിക കലോറിയും ഉറപ്പുവരുത്തുക."
            ] : [
                "Limit gym resistance sessions to 40-50 minutes to prevent overtaxing the central nervous system (CNS).",
                "Increase daily calorie surplus by an extra 150-200 kcal and ensure consistent hydration with electrolytes.",
                "Prioritize joint-friendly mobility and deload weeks every 6-8 weeks."
            ];
        } else if (work === 'standing') {
            workTitle = isML ? "കൂടുതൽ സമയം നിന്നുകൊണ്ടുള്ള ജോലി (Active Standing Job)" : "Active Standing / Walking Job";
            workTips = isML ? [
                "കാലുകളിലെ രക്തയോട്ടം മെച്ചപ്പെടുത്താനും വേദന ഒഴിവാക്കാനും സ്ട്രെച്ചിങ് വ്യായാമങ്ങൾ ചെയ്യുക.",
                "നല്ല സപ്പോർട്ട് ഉള്ള പാദരക്ഷകൾ ഉപയോഗിക്കുക, വർക്ക്ഔട്ടിൽ ലെഗ് ഡേ കഴിഞ്ഞാൽ നല്ല വിശ്രമം നൽകുക."
            ] : [
                "Perform dynamic hamstring, hip flexor, and calf stretches after work shifts.",
                "Use ergonomic supportive footwear to avoid plantar fasciitis and lower-back fatigue."
            ];
        } else {
            // Desk job
            workTips = isML ? [
                "ഓരോ 45 മിനിറ്റിലും സീറ്റിൽ നിന്ന് എഴുന്നേറ്റ് 2 മിനിറ്റ് നടക്കുകയും സ്ട്രെച്ച് ചെയ്യുകയും ചെയ്യുക.",
                "കഴുത്തും നട്ടെല്ലും വളയാതെ കംപ്യൂട്ടർ സ്ക്രീൻ കണ്ണിന്റെ നിരപ്പിൽ ക്രമീകരിക്കുക (Ergonomic Posture).",
                "ഹിപ് ഫ്ലെക്സറുകളും നെഞ്ചും വലിയുന്ന സ്ട്രെച്ചുകൾ വ്യായാമത്തിന് മുൻപ് നിർബന്ധമായും ചെയ്യുക."
            ] : [
                "Stand up and walk for 2 minutes every 45-60 minutes to reactivate glutes and hip flexors.",
                "Maintain ergonomic lumbar support to prevent anterior pelvic tilt and cervical neck strain.",
                "Incorporate thoracic spine rotations and doorway chest stretches before your lifting sessions."
            ];
        }

        return {
            sleepScore,
            sleepStatus,
            sleepColor,
            sleepTips,
            workTitle,
            workTips
        };
    },

    render(containerId, params, lang = 'en') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const data = this.evaluate(params, lang);
        const isML = lang === 'ml';

        const sleepTipsList = data.sleepTips.map(t => `<li><i class="fa-solid fa-moon"></i> <span>${t}</span></li>`).join('');
        const workTipsList = data.workTips.map(t => `<li><i class="fa-solid fa-briefcase"></i> <span>${t}</span></li>`).join('');

        const sleepHeaderTitle = isML ? "ഉറക്കവും റിക്കവറിയും (Sleep & CNS Recovery)" : "Sleep & Systemic Recovery";
        const workHeaderTitle = data.workTitle;

        container.innerHTML = `
            <div class="lifestyle-eval-grid">
                <!-- Sleep Subcard -->
                <div class="lifestyle-subcard">
                    <div class="lifestyle-score-gauge">
                        <div>
                            <div style="font-weight: 700; color: var(--text-primary); font-size: 0.95rem;">
                                <i class="fa-solid fa-bed" style="color: var(--accent-purple);"></i> ${sleepHeaderTitle}
                            </div>
                            <span style="font-size: 0.8rem; color: ${data.sleepColor}; font-weight: 600;">${data.sleepStatus}</span>
                        </div>
                        <div class="score-badge">${data.sleepScore}%</div>
                    </div>
                    <ul class="lifestyle-tips-list">
                        ${sleepTipsList}
                    </ul>
                </div>

                <!-- Work Subcard -->
                <div class="lifestyle-subcard">
                    <div class="lifestyle-score-gauge">
                        <div>
                            <div style="font-weight: 700; color: var(--text-primary); font-size: 0.95rem;">
                                <i class="fa-solid fa-person-digging" style="color: var(--accent-orange);"></i> ${workHeaderTitle}
                            </div>
                            <span style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 600;">
                                ${isML ? "ജോലിയിലെ ക്ഷീണം ക്രമീകരിക്കൽ" : "Work Strain Optimization"}
                            </span>
                        </div>
                        <div class="score-badge" style="color: var(--accent-orange); font-size: 1.1rem;"><i class="fa-solid fa-shield-halved"></i></div>
                    </div>
                    <ul class="lifestyle-tips-list">
                        ${workTipsList}
                    </ul>
                </div>
            </div>
        `;
    }
};

window.SleepWorkAssessment = SleepWorkAssessment;
