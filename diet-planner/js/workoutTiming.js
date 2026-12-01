/**
 * FitCore AI Pro - Workout & Nutrient Timing Windows
 */

const WorkoutTiming = {
    getData(lang = 'en') {
        const isML = lang === 'ml';

        return {
            reason: isML 
                ? "ജിമ്മിൽ 60-70 മിനിറ്റിൽ കൂടുതൽ വ്യായാമം ചെയ്യുന്നത് കോർട്ടിസോൾ (സ്ട്രെസ് ഹോർമോൺ) വർദ്ധിക്കാനും മസിൽ ഉരുകിപ്പോകാനും (Catabolism) കാരണമാകും. അതിനാൽ 45-60 മിനിറ്റ് സമയം കട്ട ഇന്റൻസിറ്റിയിൽ വ്യായാമം ചെയ്യുന്നതാണ് ഏറ്റവും ശാസ്ത്രീയമായ രീതി."
                : "Training for more than 70 minutes causes cortisol spikes, triggering muscle catabolism. Keeping high training intensity within 45-60 minutes is the optimal scientific hypertrophic sweet spot.",
            preTitle: isML ? "ജിമ്മിന് 45 - 60 മിനിറ്റ് മുൻപ് (Pre-Workout)" : "45 - 60 Minutes Before Gym (Pre-Workout)",
            preDesc: isML 
                ? "പെട്ടെന്ന് ദഹിക്കുന്ന കോംപ്ലക്സ് കാർബോഹൈഡ്രേറ്റും ലഘുവായ പ്രോട്ടീനും (ഉദാ: 1 നേന്ത്രപ്പഴം + പീനട്ട് ബട്ടർ ടോസ്റ്റ് അല്ലെങ്കിൽ ബ്ലാക്ക് കോഫി + ഓട്സ്). ദഹനത്തെ മന്ദീഭവിപ്പിക്കുന്ന അമിത കൊഴുപ്പും എണ്ണയും ഒഴിവാക്കുക."
                : "Easily digestible complex carbs + light protein (e.g. 1 banana + peanut butter toast or black coffee + rolled oats). Avoid heavy fat and high fiber to prevent sluggish digestion.",
            intraTitle: isML ? "ജിം വ്യായാമം ചെയ്യുന്ന സമയം (Intra-Workout)" : "During Workout Session (Intra-Workout)",
            intraDesc: isML 
                ? "ഓരോ 15 മിനിറ്റിലും 150-200ml വെള്ളം കുറേശ്ശെ കുടിക്കുക. കഠിനമായി വിയർക്കുന്നവർ ഒരു നുള്ള് ഇന്തുപ്പും അല്പം നാരങ്ങാനീരും ചേർത്ത വെള്ളം കുടിക്കുന്നത് മസിൽ കയറുന്നത് (Muscle cramps) തടയും."
                : "Sip 150-200ml water every 15 minutes. For heavy sweating, add a pinch of Himalayan pink salt and lemon to maintain sodium/potassium electrolyte balance and prevent muscle cramps.",
            postTitle: isML ? "ജിം കഴിഞ്ഞ് 30 - 45 മിനിറ്റിനുള്ളിൽ (Anabolic Window)" : "Within 30 - 45 Minutes (Anabolic Window)",
            postDesc: isML 
                ? "ഏറ്റവും പ്രധാനപ്പെട്ട മസിൽ റിപ്പയർ സമയം! 25-35 ഗ്രാം ഉയർന്ന നിലവാരമുള്ള പ്രോട്ടീൻ (വേ പ്രോട്ടീൻ / 4 മുട്ടയുടെ വെള്ള / പനീർ) ഒപ്പം വേഗത്തിൽ ദഹിക്കുന്ന കാർബോഹൈഡ്രേറ്റും (കരിക്കിൻ വെള്ളം / നേന്ത്രപ്പഴം / ചോറ്) കഴിക്കുക."
                : "Crucial muscle repair window! Consume 25-35g fast-absorbing bioavailable protein (Whey Protein / 4 egg whites / paneer) alongside quick carbs (sweet potato / banana / coconut water) to replenish glycogen and halt breakdown."
        };
    },

    updateUI(lang = 'en') {
        const data = this.getData(lang);
        const reasonEl = document.getElementById('workoutReasonText');
        const preTitleEl = document.getElementById('timingPreTitle');
        const preDescEl = document.getElementById('timingPreDesc');
        const intraTitleEl = document.getElementById('timingIntraTitle');
        const intraDescEl = document.getElementById('timingIntraDesc');
        const postTitleEl = document.getElementById('timingPostTitle');
        const postDescEl = document.getElementById('timingPostDesc');

        if (reasonEl) reasonEl.textContent = data.reason;
        if (preTitleEl) preTitleEl.textContent = data.preTitle;
        if (preDescEl) preDescEl.textContent = data.preDesc;
        if (intraTitleEl) intraTitleEl.textContent = data.intraTitle;
        if (intraDescEl) intraDescEl.textContent = data.intraDesc;
        if (postTitleEl) postTitleEl.textContent = data.postTitle;
        if (postDescEl) postDescEl.textContent = data.postDesc;
    }
};

window.WorkoutTiming = WorkoutTiming;
