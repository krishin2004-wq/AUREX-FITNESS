/**
 * FitCore AI Pro - 6-Day Structured Workout Routine (Mon - Sat, Sunday Rest)
 * Push / Pull / Legs Split with sets, reps, and form execution instructions.
 */

const WorkoutRoutine = {
    getSchedule(lang = 'en') {
        const isML = lang === 'ml';

        return {
            mon: {
                title: isML ? "തിങ്കൾ: ചെസ്റ്റ്, ട്രൈസെപ്സ് & ഷോൾഡർ (Push Day A)" : "Monday: Chest, Triceps & Front Delts (Push Day A)",
                split: isML ? "പുഷ് ഡേ (Push Day)" : "Push Day",
                duration: "55 mins",
                exercises: [
                    {
                        name: isML ? "ബാർബെൽ ഫ്ലാറ്റ് ബെഞ്ച് പ്രെസ്സ്" : "Barbell Flat Bench Press",
                        muscle: isML ? "നെഞ്ച് (Pectoralis Major)" : "Mid Chest (Pectoralis Major)",
                        sets: "4 sets x 8-10 reps",
                        tips: isML ? "ഷോൾഡർ ബ്ലേഡുകൾ ലോക്ക് ചെയ്ത് ബാർ നെഞ്ചിലേക്ക് പതുക്കെ ഇറക്കുക." : "Retract scapulae, 2-sec eccentric descent to mid-chest, power up."
                    },
                    {
                        name: isML ? "ഇൻക്ലൈൻ ഡംബെൽ പ്രെസ്സ്" : "Incline Dumbbell Press (30°)",
                        muscle: isML ? "മുകൾ നെഞ്ച് (Upper Clavicular Head)" : "Upper Chest (Clavicular Head)",
                        sets: "3 sets x 10-12 reps",
                        tips: isML ? "30 ഡിഗ്രി ഇൻക്ലൈനിൽ ഡംബെൽ നെഞ്ചിന്റെ വികാസം അനുഭവപ്പെടുന്ന രീതിയിൽ ചെയ്യുക." : "Set bench at 30 degrees to minimize anterior delt takeover."
                    },
                    {
                        name: isML ? "കേബിൾ ചെസ്റ്റ് ഫ്ലൈസ് / പെക്ക് ഡെക്ക്" : "Cable Chest Flyes / Pec Deck",
                        muscle: isML ? "നെഞ്ചിന്റെ സങ്കോചം (Inner Chest)" : "Inner Chest Squeeze & Stretch",
                        sets: "3 sets x 12-15 reps",
                        tips: isML ? "കൈകൾ കൂട്ടിയോജിപ്പിക്കുമ്പോൾ നെഞ്ച് പരമാവധി സങ്കോചിപ്പിച്ച് 1 സെക്കൻഡ് പിടിക്കുക." : "Hold peak contraction for 1 second at the midline."
                    },
                    {
                        name: isML ? "ഓവർഹെഡ് ഡംബെൽ ട്രൈസെപ്സ് എക്സ്റ്റൻഷൻ" : "Overhead Dumbbell Triceps Extension",
                        muscle: isML ? "ട്രൈസെപ്സ് ലോംഗ് ഹെഡ്" : "Triceps Long Head",
                        sets: "3 sets x 12 reps",
                        tips: isML ? "കൈമുട്ടുകൾ കൂടുതൽ പുറത്തേക്ക് പോകാതെ തലയ്ക്ക് പിന്നിലേക്ക് ഇറക്കുക." : "Keep elbows tucked in to maximally recruit the long head."
                    },
                    {
                        name: isML ? "ട്രൈസെപ്സ് കേബിൾ റോപ്പ് പുഷ് ഡൗൺ" : "Cable Rope Triceps Pushdown",
                        muscle: isML ? "ട്രൈസെപ്സ് ലാറ്ററൽ ഹെഡ്" : "Triceps Lateral & Medial Head",
                        sets: "3 sets x 12-15 reps",
                        tips: isML ? "താഴേക്ക് എത്തുമ്പോൾ റോപ്പ് രണ്ട് വശങ്ങളിലേക്കും പരമാവധി വിടർത്തുക." : "Flare the rope at bottom lockout for extreme tricep pump."
                    }
                ]
            },
            tue: {
                title: isML ? "ചൊവ്വ: ബാക്ക്, ബൈസെപ്സ് & റിയർ ഡെൽറ്റ്സ് (Pull Day A)" : "Tuesday: Back, Biceps & Rear Delts (Pull Day A)",
                split: isML ? "പുൾ ഡേ (Pull Day)" : "Pull Day",
                duration: "55 mins",
                exercises: [
                    {
                        name: isML ? "ലാറ്റ് പുൾഡൗൺ / പുൾ അപ്സ്" : "Wide-Grip Lat Pulldowns / Pull-Ups",
                        muscle: isML ? "ലാറ്റുകൾ (Lats Width)" : "Latissimus Dorsi (Back Width)",
                        sets: "4 sets x 8-10 reps",
                        tips: isML ? "കൈകൾ കൊണ്ടല്ല, പുറം മസിലുകൾ ഉപയോഗിച്ച് ബാർ താഴേക്ക് വലിക്കുക." : "Drive with elbows down, not arms; avoid swinging torso."
                    },
                    {
                        name: isML ? "ബെന്റ് ഓവർ ബാർബെൽ റോസ്" : "Bent-Over Barbell Rows",
                        muscle: isML ? "ബാക്ക് തിക്ക്നസ്സ് & റോംബോയിഡ്സ്" : "Upper Back, Lats & Rhomboids",
                        sets: "4 sets x 8-10 reps",
                        tips: isML ? "നട്ടെല്ല് വളയാതെ 45 ഡിഗ്രി ചരിഞ്ഞ് ബാർ വയറ്റിലേക്ക് വലിക്കുക." : "Hinge hips at 45°, maintain neutral spine, row to belly button."
                    },
                    {
                        name: isML ? "സീറ്റഡ് കേബിൾ റോസ്" : "Seated Cable Rows (V-Bar)",
                        muscle: isML ? "നടുഭാഗം (Mid-Traps)" : "Mid Back & Lower Lats",
                        sets: "3 sets x 10-12 reps",
                        tips: isML ? "മുൻപോട്ട് വലിയുമ്പോൾ നല്ല സ്ട്രെച്ചും പിന്നിലേക്ക് വലിക്കുമ്പോൾ സ്ക്വീസും നൽകുക." : "Full lat stretch on return, squeeze shoulder blades together."
                    },
                    {
                        name: isML ? "ബാർബെൽ / EZ ബാർ ബൈസെപ്സ് കേൾസ്" : "EZ-Bar Standing Biceps Curls",
                        muscle: isML ? "ബൈസെപ്സ് (Biceps Brachii)" : "Biceps Brachii Peak",
                        sets: "3 sets x 10-12 reps",
                        tips: isML ? "ശരീരം ആട്ടാതെ കൈമുട്ടുകൾ ശരീരത്തോട് ചേർത്തുപിടിച്ച് ചെയ്യുക." : "Strict form without swinging; squeeze biceps at the top."
                    },
                    {
                        name: isML ? "ഇൻക്ലൈൻ ഡംബെൽ ഹാമർ കേൾസ്" : "Incline Dumbbell Hammer Curls",
                        muscle: isML ? "ബ്രേക്കിയാലിസ് & ഫോർ ആംസ്" : "Brachialis & Forearm Thickness",
                        sets: "3 sets x 12 reps",
                        tips: isML ? "കൈത്തണ്ടയുടെ കരുത്തിനും ബൈസെപ്സ് വീതി കൂട്ടാനും ഏറ്റവും മികച്ച വ്യായാമം." : "Neutral grip to thicken the brachialis muscle underneath."
                    }
                ]
            },
            wed: {
                title: isML ? "ബുധൻ: കാലുകൾ & വയർ (Legs & Abs Day A)" : "Wednesday: Quadriceps, Hamstrings, Calves & Core",
                split: isML ? "ലെഗ് ഡേ (Leg Day)" : "Leg Day",
                duration: "60 mins",
                exercises: [
                    {
                        name: isML ? "ബാർബെൽ ബാക്ക് സ്ക്വാറ്റ്സ്" : "Barbell Back Squats",
                        muscle: isML ? "ക്വാഡ്രിസെപ്സ് & ഗ്ലൂട്ട്സ്" : "Quadriceps & Gluteal Complex",
                        sets: "4 sets x 8-10 reps",
                        tips: isML ? "ഉപ്പൂറ്റിയിൽ ഭാരം കൊടുത്ത് തുടകൾ തറയ്ക്ക് സമാന്തരമായി താഴേക്ക് ഇറക്കുക." : "Hit parallel depth, brace core with Valsalva maneuver."
                    },
                    {
                        name: isML ? "ലെഗ് പ്രെസ്സ് മെഷീൻ" : "Heavy Leg Press (45 Degree)",
                        muscle: isML ? "തുടകളും ഗ്ലൂട്ട്സും" : "Quad Sweep & Glutes",
                        sets: "3 sets x 10-12 reps",
                        tips: isML ? "മുട്ടുകൾ ലോക്ക് ചെയ്യാതെ നിയന്ത്രണത്തോടെ ചെയ്യുക." : "Do not lock knees completely at lockout to protect patella."
                    },
                    {
                        name: isML ? "ഡംബെൽ റൊമാനിയൻ ഡെഡ്ലിഫ്റ്റ് (RDL)" : "Romanian Deadlift (RDL)",
                        muscle: isML ? "ഹാംസ്ട്രിംഗ്സ് & ലോവർ ബാക്ക്" : "Hamstrings & Posterior Chain",
                        sets: "3 sets x 10-12 reps",
                        tips: isML ? "ഇടുപ്പ് പിന്നിലേക്ക് തള്ളി ഹാംസ്ട്രിംഗ്സ് നന്നായി വലിയുന്നത് അനുഭവിക്കുക." : "Hinge hips back, feel intense stretch in hamstrings without curving back."
                    },
                    {
                        name: isML ? "സ്റ്റാൻഡിങ് കാഫ് റൈസസ്" : "Standing Calf Raises",
                        muscle: isML ? "കണങ്കാലുകൾ (Calves Gastrocnemius)" : "Calf Gastrocnemius",
                        sets: "4 sets x 15-20 reps",
                        tips: isML ? "താഴേക്ക് ഇറങ്ങുമ്പോൾ നല്ല സ്ട്രെച്ചും മുകളിലേക്ക് ഉയരുമ്പോൾ 2 സെക്കൻഡ് ഹോൾഡും ചെയ്യുക." : "Pause for 2 seconds at peak stretch and peak contraction."
                    },
                    {
                        name: isML ? "ഹാങ്ങിങ് ലെഗ് റൈസസ് & പ്ലാങ്ക്" : "Hanging Leg Raises & Core Plank",
                        muscle: isML ? "അബ്ഡോമിനൽസ് & കോർ" : "Lower Abs & Deep Core Stability",
                        sets: "3 sets x 15 reps + 60s Plank",
                        tips: isML ? "വയറിലെ മസിലുകൾ മുറുക്കിപ്പിടിച്ച് കാൽ ഉയർത്തുക." : "Curl pelvis upward, not just swinging hip flexors."
                    }
                ]
            },
            thu: {
                title: isML ? "വ്യാഴം: ഷോൾഡേഴ്സ് & ട്രൈസെപ്സ് (Push Day B)" : "Thursday: Deltoids, Traps & Triceps Focus",
                split: isML ? "ഷോൾഡർ ഫോക്കസ്" : "Shoulder Hypertrophy",
                duration: "50 mins",
                exercises: [
                    {
                        name: isML ? "സീറ്റഡ് ഡംബെൽ ഷോൾഡർ പ്രെസ്സ്" : "Seated Dumbbell Shoulder Press",
                        muscle: isML ? "മുൻ/മധ്യ ഷോൾഡർ (Anterior & Medial Delts)" : "Anterior & Lateral Deltoids",
                        sets: "4 sets x 8-10 reps",
                        tips: isML ? "ഡംബെൽ കാതുകളുടെ നിരപ്പിൽ നിന്ന് തലയ്ക്ക് മുകളിലേക്ക് ഉയർത്തുക." : "Press vertically, do not arch lower back off bench."
                    },
                    {
                        name: isML ? "ഡംബെൽ ലാറ്ററൽ റൈസസ്" : "Dumbbell Lateral Raises",
                        muscle: isML ? "ഷോൾഡർ വീതി (Side Delts Width)" : "Side Deltoid (Shoulder Cap Width)",
                        sets: "4 sets x 12-15 reps",
                        tips: isML ? "കൈമുട്ടുകൾ ചെറുതായി മടക്കി തോളിന്റെ നിരപ്പിലേക്ക് ഉയർത്തുക." : "Lead with elbows, slight forward torso lean to isolate lateral delt."
                    },
                    {
                        name: isML ? "കേബിൾ ഫേസ് പുൾസ്" : "Cable Face Pulls with External Rotation",
                        muscle: isML ? "പിൻ ഷോൾഡർ & റോട്ടേറ്റർ കഫ്" : "Rear Delts & Rotator Cuff Health",
                        sets: "4 sets x 15 reps",
                        tips: isML ? "തോളിന്റെ ആരോഗ്യത്തിനും കൂന് നിവർത്താനും അത്യുത്തമം." : "Pull rope toward bridge of nose while externally rotating hands."
                    },
                    {
                        name: isML ? "ബാർബെൽ / ഡംബെൽ ഷ്രഗ്സ്" : "Heavy Dumbbell Shrugs",
                        muscle: isML ? "ട്രാപ്പുകൾ (Upper Traps)" : "Upper Trapezius",
                        sets: "3 sets x 12 reps",
                        tips: isML ? "തോൾ തിരിക്കാതെ നേരെ മുകളിലേക്ക് ഉയർത്തി 2 സെക്കൻഡ് പിടിക്കുക." : "Straight up elevation; never roll shoulders backward."
                    }
                ]
            },
            fri: {
                title: isML ? "വെള്ളി: ബാക്ക്, ലാറ്റ്സ് & ബൈസെപ്സ് (Pull Day B)" : "Friday: Upper Back Thickness & Arm Super-Pump",
                split: isML ? "ബാക്ക് & ആംസ്" : "Back & Arms",
                duration: "55 mins",
                exercises: [
                    {
                        name: isML ? "ടി-ബാർ റോസ് / ചെസ്റ്റ് സപ്പോർട്ടഡ് റോസ്" : "T-Bar Rows / Chest-Supported Rows",
                        muscle: isML ? "നടുപുറം (Middle Back Thickness)" : "Mid-Back Thickness & Traps",
                        sets: "4 sets x 8-10 reps",
                        tips: isML ? "നെഞ്ച് സപ്പോർട്ട് ഉള്ളതിനാൽ അരക്കെട്ടിന് ആയാസമില്ലാതെ ബാക്ക് വർക്ക് ചെയ്യാം." : "Eliminate lower-back momentum, pure lat and rhomboid contraction."
                    },
                    {
                        name: isML ? "ക്ലോസ്-ഗ്രിപ്പ് കേബിൾ പുൾഡൗൺ" : "Close-Grip Neutral Lat Pulldown",
                        muscle: isML ? "താഴത്തെ ലാറ്റുകൾ (Lower Lats)" : "Lower Lat Insertion",
                        sets: "3 sets x 10-12 reps",
                        tips: isML ? "കൈമുട്ടുകൾ ശരീരത്തോട് ചേർത്ത് നെഞ്ചിലേക്ക് വലിക്കുക." : "Drive elbows deep into your back pocket."
                    },
                    {
                        name: isML ? "പ്രീച്ചർ കേൾസ് (Preacher Curls)" : "EZ-Bar Preacher Curls",
                        muscle: isML ? "ബൈസെപ്സ് ഷോർട്ട് ഹെഡ്" : "Biceps Short Head Isolation",
                        sets: "3 sets x 10-12 reps",
                        tips: isML ? "കൈകൾ അനങ്ങാതെ പാഡിൽ ഉറപ്പിച്ച് ബൈസെപ്സ് മാത്രം ഉപയോഗിക്കുക." : "Strict isolation preventing shoulder cheating."
                    },
                    {
                        name: isML ? "റിവേഴ്സ് കേബിൾ കേൾസ്" : "Reverse Grip Cable Curls",
                        muscle: isML ? "കൈത്തണ്ട (Forearms Brachioradialis)" : "Forearms & Brachioradialis",
                        sets: "3 sets x 15 reps",
                        tips: isML ? "ഗ്രിപ്പ് സ്ട്രെങ്തിനും ഫോർ ആംസ് കരുത്തിനും." : "Builds thick forearms and iron grip strength."
                    }
                ]
            },
            sat: {
                title: isML ? "ശനി: ലെഗ്സ്, ഹാംസ്ട്രിംഗ്സ് & ആക്റ്റീവ് കണ്ടീഷനിംഗ്" : "Saturday: Posterior Chain, Hamstrings & Conditioning",
                split: isML ? "ലെഗ്സ് & കണ്ടീഷനിംഗ്" : "Legs & Conditioning",
                duration: "50 mins",
                exercises: [
                    {
                        name: isML ? "ഡംബെൽ വാക്കിംഗ് ലഞ്ചസ്" : "Dumbbell Walking Lunges",
                        muscle: isML ? "തുടകളും ഗ്ലൂട്ട്സും" : "Glutes, Quads & Dynamic Balance",
                        sets: "3 sets x 20 total strides",
                        tips: isML ? "ഓരോ ചുവടിലും മുൻ കാൽമുട്ട് 90 ഡിഗ്രിയിൽ താഴേക്ക് വരിക." : "Keep torso upright, take deep controlled strides."
                    },
                    {
                        name: isML ? "ലൈയിങ് ലെഗ് കേൾസ് മെഷീൻ" : "Lying Hamstring Leg Curls",
                        muscle: isML ? "ഹാംസ്ട്രിംഗ്സ് (Hamstrings Peak)" : "Hamstring Biceps Femoris",
                        sets: "4 sets x 10-12 reps",
                        tips: isML ? "ഇടുപ്പ് ബെഞ്ചിൽ നിന്ന് പൊന്താതെ നിയന്ത്രിച്ചു ചെയ്യുക." : "Keep hips pressed flat into bench, slow 3-second negative descent."
                    },
                    {
                        name: isML ? "സീറ്റഡ് കാഫ് റൈസസ്" : "Seated Calf Raises",
                        muscle: isML ? "സോളിയസ് മസിൽ (Soleus)" : "Soleus Muscle (Deep Calf)",
                        sets: "4 sets x 15 reps",
                        tips: isML ? "ഇരുന്നുകൊണ്ടുള്ള കാഫ് വ്യായാമം സോളിയസ് മസിലിനെ വലുതാക്കുന്നു." : "Directly isolates the soleus for wider lower legs."
                    },
                    {
                        name: isML ? "15 മിനിറ്റ് ഇൻക്ലൈൻ ട്രെഡ്മിൽ വാക്ക്" : "15-Min Incline Treadmill Walk (Zone 2)",
                        muscle: isML ? "ഹൃദയാരോഗ്യം & ഫാറ്റ് ബേൺ" : "Cardiovascular & Active Recovery",
                        sets: "15 mins continuous @ 10-12% incline, 4.5 km/h",
                        tips: isML ? "ഓടാതെ വേഗത്തിൽ നടക്കുക. മസിൽ നഷ്ടപ്പെടാതെ കൊഴുപ്പ് കത്താൻ ഏറ്റവും ഉത്തമം." : "Gentle incline walking keeps heart in fat-burning Zone 2."
                    }
                ]
            },
            sun: {
                title: isML ? "ഞായർ: സമ്പൂർണ്ണ വിശ്രമം (Strict Rest & Muscular Repair)" : "Sunday: Strict Biological Rest & Muscular Recovery",
                split: isML ? "വിശ്രമ ദിനം (Rest Day)" : "Rest Day",
                duration: "0 mins (Rest)",
                exercises: [
                    {
                        name: isML ? "സമ്പൂർണ്ണ വിശ്രമം (No Gym Workouts)" : "No Heavy Lifting / Complete CNS Recovery",
                        muscle: isML ? "നാഡീവ്യൂഹവും പേശികളും" : "Central Nervous System & Skeletal Muscle",
                        sets: "Full Day Recovery",
                        tips: isML ? "മസിൽ വളരുന്നത് വിശ്രമിക്കുമ്പോഴാണ്! 7 ദിവസവും ജിമ്മിൽ പോയാൽ ഓവർട്രെയിനിങ് വരികയും മസിൽ ചുരുങ്ങുകയും ചെയ്യും." : "Muscles grow and repair during biological downtime. Heavy training 7 days a week triggers catabolic cortisol spikes."
                    },
                    {
                        name: isML ? "പ്രോട്ടീനും പോഷകാഹാരവും മുടക്കരുത്" : "Maintain Full Daily Protein & Hydration Targets",
                        muscle: isML ? "ശരീരത്തിന്റെ പുനർനിർമ്മാണം" : "Continuous Tissue Synthesis",
                        sets: "Full Daily Targets",
                        tips: isML ? "ജിമ്മിൽ പോകാത്ത ദിവസവും നിശ്ചിത പ്രോട്ടീനും വെള്ളവും കൃത്യമായി കഴിക്കണം." : "Recovery requires amino acids. Never skip your daily protein or water on rest days."
                    },
                    {
                        name: isML ? "ലഘുവായ സായാഹ്ന നടത്തം (Optional)" : "20-Min Casual Leisure Walk & Foam Rolling",
                        muscle: isML ? "രക്തയോട്ടം മെച്ചപ്പെടുത്തൽ" : "Lactic Acid Clearance",
                        sets: "20 minutes light walk",
                        tips: isML ? "മസിലുകളിലെ പിടുത്തം മാറാൻ ഒരു ചെറുനടത്തം നല്ലതാണ്." : "Promotes gentle systemic circulation to flush metabolic waste products."
                    }
                ]
            }
        };
    },

    renderDay(containerId, day = 'mon', lang = 'en') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const schedule = this.getSchedule(lang);
        const dayData = schedule[day] || schedule['mon'];

        container.innerHTML = dayData.exercises.map(ex => `
            <div class="exercise-item">
                <div>
                    <div class="exercise-title">
                        <i class="fa-solid fa-dumbbell" style="color: var(--primary);"></i>
                        ${ex.name}
                    </div>
                    <span class="exercise-muscle"><i class="fa-solid fa-bullseye"></i> ${ex.muscle}</span>
                </div>
                <div class="exercise-sets-reps">${ex.sets}</div>
                <div class="exercise-tips"><i class="fa-solid fa-circle-info" style="color: var(--accent-orange);"></i> ${ex.tips}</div>
            </div>
        `).join('');
    }
};

window.WorkoutRoutine = WorkoutRoutine;
