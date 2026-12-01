/**
 * FitCore AI Pro - Application Master Controller
 * Integrates all modules, manages state, renders UI, and binds interactive events.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Current State
    const state = {
        gender: 'male',
        weightKg: 72,
        heightCm: 175,
        age: 24,
        goal: 'gain',
        targetWeightKg: 76,
        activity: 'moderate',
        diet: 'nonVeg',
        sleepHours: 7.5,
        sleepQuality: 'normal',
        work: 'desk',
        bodyType: 'skinnyFat',
        problemAreas: ['Lower Belly Fat', 'Love Handles'],
        selectedWorkoutDay: 'mon',
        selectedMealDay: 'mon',
        currentLang: 'ml',
        waterDrunkGlasses: 0,
        totalGlasses: 13
    };

    // DOM Elements
    const dietForm = document.getElementById('dietForm');
    const languageSelect = document.getElementById('languageSelect');
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const btnPrintPlan = document.getElementById('btnPrintPlan');
    const btnOpenCpp = document.getElementById('btnOpenCpp');
    const btnCloseCpp = document.getElementById('btnCloseCpp');
    const modalCpp = document.getElementById('modalCpp');
    const doctorChatForm = document.getElementById('doctorChatForm');
    const doctorInputText = document.getElementById('doctorInputText');
    const doctorChatWindow = document.getElementById('doctorChatWindow');
    const quickQuestionsScroll = document.getElementById('quickQuestionsScroll');
    const journalForm = document.getElementById('journalForm');

    // 1. Initialize Form Values & Read State
    function readFormValues() {
        const genderEl = document.querySelector('input[name="gender"]:checked');
        const goalEl = document.querySelector('input[name="goal"]:checked');
        const weightInput = document.getElementById('inputWeight');
        const heightInput = document.getElementById('inputHeight');
        const ageInput = document.getElementById('inputAge');
        const targetWeightInput = document.getElementById('inputTargetWeight');
        const activitySelect = document.getElementById('selectActivity');
        const dietSelect = document.getElementById('selectDiet');
        const sleepHoursSelect = document.getElementById('selectSleepHours');
        const sleepQualitySelect = document.getElementById('selectSleepQuality');
        const workTypeSelect = document.getElementById('selectWorkType');

        if (genderEl) state.gender = genderEl.value;
        if (goalEl) state.goal = goalEl.value;
        if (weightInput) state.weightKg = parseFloat(weightInput.value) || 72;
        if (heightInput) state.heightCm = parseFloat(heightInput.value) || 175;
        if (ageInput) state.age = parseInt(ageInput.value, 10) || 24;
        if (targetWeightInput && targetWeightInput.value) {
            state.targetWeightKg = parseFloat(targetWeightInput.value) || (state.weightKg + 4);
        } else {
            state.targetWeightKg = state.goal === 'gain' ? state.weightKg + 4 : (state.goal === 'loss' ? state.weightKg - 5 : state.weightKg);
        }
        if (activitySelect) state.activity = activitySelect.value;
        if (dietSelect) state.diet = dietSelect.value;
        if (sleepHoursSelect) state.sleepHours = parseFloat(sleepHoursSelect.value) || 7.5;
        if (sleepQualitySelect) state.sleepQuality = sleepQualitySelect.value;
        if (workTypeSelect) state.work = workTypeSelect.value;

        const bodyTypeSelect = document.getElementById('selectBodyType');
        if (bodyTypeSelect) state.bodyType = bodyTypeSelect.value;

        const problemAreaBoxes = document.querySelectorAll('input[name="problemArea"]:checked');
        state.problemAreas = Array.from(problemAreaBoxes).map(cb => cb.value);
    }

    // 2. Compute and Update All Views
    function updateAll() {
        readFormValues();

        // A. Run Scientific Calculations
        const results = CalculatorEngine.compute({
            weightKg: state.weightKg,
            heightCm: state.heightCm,
            age: state.age,
            gender: state.gender,
            goal: state.goal,
            targetWeightKg: state.targetWeightKg,
            activity: state.activity,
            work: state.work,
            sleepHours: state.sleepHours,
            sleepQuality: state.sleepQuality,
            bodyType: state.bodyType,
            problemAreas: state.problemAreas
        });

        // B. Update Metrics Row
        const valTargetCal = document.getElementById('valTargetCal');
        const subTargetCal = document.getElementById('subTargetCal');
        const valDaysToGoal = document.getElementById('valDaysToGoal');
        const subDaysToGoal = document.getElementById('subDaysToGoal');
        const valBmr = document.getElementById('valBmr');
        const valTdee = document.getElementById('valTdee');
        const valBmi = document.getElementById('valBmi');
        const subBmi = document.getElementById('subBmi');
        const valIdealWeight = document.getElementById('valIdealWeight');
        const valWater = document.getElementById('valWater');
        const subWater = document.getElementById('subWater');
        const valWorkout = document.getElementById('valWorkout');
        const subWorkout = document.getElementById('subWorkout');

        if (valTargetCal) valTargetCal.innerHTML = `${results.targetCal.toLocaleString()} <span class="metric-unit">kcal/day</span>`;
        if (subTargetCal) subTargetCal.textContent = results.goalSubText;
        if (valDaysToGoal) valDaysToGoal.innerHTML = `${results.daysToGoal} <span class="metric-unit">${state.currentLang === 'ml' ? 'ദിവസങ്ങൾ' : 'Days'}</span>`;
        if (subDaysToGoal) {
            const isML = state.currentLang === 'ml';
            subDaysToGoal.textContent = state.goal === 'gain' 
                ? (isML ? "മസിൽ ഭാരം കൂട്ടാൻ" : "Estimated Hypertrophy Target") 
                : (state.goal === 'loss' ? (isML ? "ഫാറ്റ് കുറയ്ക്കാൻ" : "Fat Loss Timeline") : (isML ? "മെയിന്റനൻസ്" : "Ongoing Maintenance"));
        }
        if (valBmr) valBmr.innerHTML = `${results.bmr.toLocaleString()} <span class="metric-unit">kcal</span>`;
        if (valTdee) valTdee.innerHTML = `${results.tdee.toLocaleString()} <span class="metric-unit">kcal</span>`;
        if (valBmi) valBmi.textContent = results.bmi;
        if (subBmi) {
            subBmi.textContent = results.bmiCategory;
            subBmi.style.color = results.bmiColor;
        }
        if (valIdealWeight) valIdealWeight.innerHTML = `${results.idealMin} - ${results.idealMax} <span class="metric-unit">kg</span>`;
        if (valWater) valWater.innerHTML = `${results.waterLiters} <span class="metric-unit">Liters</span>`;
        if (subWater) subWater.textContent = `${results.waterGlasses} glasses (250ml each)`;
        if (valWorkout) valWorkout.innerHTML = `${results.workoutMinutes} <span class="metric-unit">mins</span>`;
        if (subWorkout) subWorkout.textContent = `${results.workoutDays} days per week (Sun Rest)`;

        state.totalGlasses = results.waterGlasses;

        // C. Update Macronutrients
        const valProteinG = document.getElementById('valProteinG');
        const valProteinCal = document.getElementById('valProteinCal');
        const barProtein = document.getElementById('barProtein');

        const valCarbsG = document.getElementById('valCarbsG');
        const valCarbsCal = document.getElementById('valCarbsCal');
        const barCarbs = document.getElementById('barCarbs');

        const valFatsG = document.getElementById('valFatsG');
        const valFatsCal = document.getElementById('valFatsCal');
        const barFats = document.getElementById('barFats');

        if (valProteinG) valProteinG.textContent = `${results.proteinGrams}g`;
        if (valProteinCal) valProteinCal.textContent = `${results.proteinKcal} kcal (${results.proteinPct}%)`;
        if (barProtein) barProtein.style.width = `${Math.min(100, results.proteinPct)}%`;

        if (valCarbsG) valCarbsG.textContent = `${results.carbsGrams}g`;
        if (valCarbsCal) valCarbsCal.textContent = `${results.carbsKcal} kcal (${results.carbsPct}%)`;
        if (barCarbs) barCarbs.style.width = `${Math.min(100, results.carbsPct)}%`;

        if (valFatsG) valFatsG.textContent = `${results.fatsGrams}g`;
        if (valFatsCal) valFatsCal.textContent = `${results.fatsKcal} kcal (${results.fatsPct}%)`;
        if (barFats) barFats.style.width = `${Math.min(100, results.fatsPct)}%`;

        // D. Update Strength Benchmarks
        const benchSquat = document.getElementById('benchSquat');
        const benchBench = document.getElementById('benchBench');
        const benchDeadlift = document.getElementById('benchDeadlift');
        const benchOhp = document.getElementById('benchOhp');
        const maxLeanMass = document.getElementById('maxLeanMass');

        if (benchSquat) benchSquat.textContent = `${results.squat} kg`;
        if (benchBench) benchBench.textContent = `${results.bench} kg`;
        if (benchDeadlift) benchDeadlift.textContent = `${results.deadlift} kg`;
        if (benchOhp) benchOhp.textContent = `${results.ohp} kg`;
        if (maxLeanMass) maxLeanMass.textContent = `${results.maxLeanMass} kg`;

        // E. Render Submodules
        if (window.BodyInspection) {
            BodyInspection.render('bodyInspectionContainer', state.bodyType, state.problemAreas, state.currentLang);
        }
        if (window.FoodGuidelines) {
            FoodGuidelines.render('foodGuidelinesContainer', state.currentLang, state.goal, state.diet);
        }
        if (window.SleepWorkAssessment) {
            SleepWorkAssessment.render('lifestyleContainer', {
                sleepHours: state.sleepHours,
                sleepQuality: state.sleepQuality,
                work: state.work
            }, state.currentLang);
        }
        if (window.WorkoutRoutine) {
            WorkoutRoutine.renderDay('exerciseListContainer', state.selectedWorkoutDay, state.currentLang);
        }
        if (window.MealPlan) {
            MealPlan.renderDay('mealListContainer', state.selectedMealDay, state.diet, state.currentLang);
        }
        if (window.SupplementsGuide) {
            SupplementsGuide.render('supplementsContainer', state.currentLang, state.goal);
        }
        if (window.SkinHygiene) {
            SkinHygiene.render('skinRulesGrid', 'infectionsGrid', state.currentLang);
        }
        if (window.WorkoutTiming) {
            WorkoutTiming.updateUI(state.currentLang);
        }
        if (window.BodyTracker) {
            BodyTracker.render('journalHistoryBody', state.currentLang);
        }

        renderWaterTracker();
        renderQuickQuestions();
    }

    // 3. Render Interactive Hydration Tracker Glasses
    function renderWaterTracker() {
        const grid = document.getElementById('waterGlassesGrid');
        const statusText = document.getElementById('waterStatusText');
        if (!grid) return;

        grid.innerHTML = '';
        for (let i = 1; i <= state.totalGlasses; i++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `glass-btn ${i <= state.waterDrunkGlasses ? 'filled' : ''}`;
            btn.title = `Glass ${i} (250ml)`;
            btn.innerHTML = `<i class="fa-solid fa-glass-water"></i>`;
            btn.addEventListener('click', () => {
                if (state.waterDrunkGlasses === i) {
                    state.waterDrunkGlasses = i - 1;
                } else {
                    state.waterDrunkGlasses = i;
                }
                renderWaterTracker();
            });
            grid.appendChild(btn);
        }

        const pct = Math.round((state.waterDrunkGlasses / state.totalGlasses) * 100);
        if (statusText) {
            const isML = state.currentLang === 'ml';
            statusText.textContent = isML
                ? `പൂർത്തിയായത്: ${state.waterDrunkGlasses} / ${state.totalGlasses} ഗ്ലാസ് (${pct}%)`
                : `Completed: ${state.waterDrunkGlasses} / ${state.totalGlasses} glasses (${pct}%)`;
        }
    }

    // 4. Render Quick Medical Questions
    function renderQuickQuestions() {
        if (!quickQuestionsScroll || !window.DoctorConsultant) return;
        const questions = DoctorConsultant.getQuickQuestions(state.currentLang);
        quickQuestionsScroll.innerHTML = questions.map(item => `
            <button type="button" class="quick-chip" data-query="${item.q}">
                ${item.text}
            </button>
        `).join('');

        quickQuestionsScroll.querySelectorAll('.quick-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const query = chip.getAttribute('data-query');
                askDoctor(query);
            });
        });
    }

    // 5. Ask Doctor Handler
    function askDoctor(query) {
        if (!query || !doctorChatWindow || !window.DoctorConsultant) return;

        // User Bubble
        const userBubble = document.createElement('div');
        userBubble.className = 'chat-bubble user';
        userBubble.textContent = query;
        doctorChatWindow.appendChild(userBubble);

        // Doctor Answer
        const answer = DoctorConsultant.answerQuery(query, state, state.currentLang);
        setTimeout(() => {
            const docBubble = document.createElement('div');
            docBubble.className = 'chat-bubble doctor';
            docBubble.innerHTML = answer;
            doctorChatWindow.appendChild(docBubble);
            doctorChatWindow.scrollTop = doctorChatWindow.scrollHeight;
        }, 300);

        doctorChatWindow.scrollTop = doctorChatWindow.scrollHeight;
    }

    // Bind Doctor Form Submit
    if (doctorChatForm) {
        doctorChatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = doctorInputText.value.trim();
            if (text) {
                askDoctor(text);
                doctorInputText.value = '';
            }
        });
    }

    // 6. Bind Journal Form Submit (Body Tracker)
    if (journalForm) {
        journalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const logWeight = parseFloat(document.getElementById('logWeight').value) || state.weightKg;
            const logWaist = parseFloat(document.getElementById('logWaist').value) || 0;
            const logEnergy = document.getElementById('logEnergy').value || '⚡⚡⚡⚡';
            const logNotes = document.getElementById('logNotes').value.trim();
            const logDate = document.getElementById('logDate').value || new Date().toISOString().split('T')[0];

            if (window.BodyTracker) {
                BodyTracker.addEntry({
                    id: Date.now(),
                    date: logDate,
                    weight: logWeight,
                    waist: logWaist,
                    energy: logEnergy,
                    notes: logNotes
                });
                BodyTracker.render('journalHistoryBody', state.currentLang);
                journalForm.reset();
                document.getElementById('logDate').value = new Date().toISOString().split('T')[0];
            }
        });
    }

    // 7. Bind Workout Day Tabs
    const workoutDaysTabNav = document.getElementById('workoutDaysTabNav');
    if (workoutDaysTabNav) {
        workoutDaysTabNav.addEventListener('click', (e) => {
            const btn = e.target.closest('.day-tab-btn');
            if (!btn) return;
            workoutDaysTabNav.querySelectorAll('.day-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.selectedWorkoutDay = btn.getAttribute('data-wday');
            if (window.WorkoutRoutine) {
                WorkoutRoutine.renderDay('exerciseListContainer', state.selectedWorkoutDay, state.currentLang);
            }
        });
    }

    // 8. Bind Meal Day Tabs
    const daysTabNav = document.getElementById('daysTabNav');
    if (daysTabNav) {
        daysTabNav.addEventListener('click', (e) => {
            const btn = e.target.closest('.day-tab-btn');
            if (!btn) return;
            daysTabNav.querySelectorAll('.day-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.selectedMealDay = btn.getAttribute('data-day');
            if (window.MealPlan) {
                MealPlan.renderDay('mealListContainer', state.selectedMealDay, state.diet, state.currentLang);
            }
        });
    }

    // 9. Form Submission
    if (dietForm) {
        dietForm.addEventListener('submit', (e) => {
            e.preventDefault();
            updateAll();
            // Smooth scroll to results on mobile
            if (window.innerWidth <= 1024) {
                document.querySelector('.results-container').scrollIntoView({ behavior: 'smooth' });
            }
        });

        // Live update on input changes
        dietForm.querySelectorAll('input, select').forEach(input => {
            input.addEventListener('change', () => {
                updateAll();
            });
        });
    }

    // 10. Multi-Language Switcher
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            state.currentLang = e.target.value;
            if (window.I18n) {
                I18n.setLanguage(state.currentLang);
            }
            updateAll();
        });
    }

    // 11. Dark / Light Theme Toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            if (themeIcon) {
                themeIcon.className = newTheme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
            }
            try {
                localStorage.setItem('fitcore_theme', newTheme);
            } catch (err) {}
        });

        // Restore saved theme
        try {
            const savedTheme = localStorage.getItem('fitcore_theme');
            if (savedTheme) {
                document.documentElement.setAttribute('data-theme', savedTheme);
                if (themeIcon) {
                    themeIcon.className = savedTheme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
                }
            }
        } catch (err) {}
    }

    // 12. C++ Modal Code Viewer Controls
    if (btnOpenCpp && modalCpp) {
        btnOpenCpp.addEventListener('click', () => {
            modalCpp.classList.add('active');
        });
    }
    if (btnCloseCpp && modalCpp) {
        btnCloseCpp.addEventListener('click', () => {
            modalCpp.classList.remove('active');
        });
    }
    if (modalCpp) {
        modalCpp.addEventListener('click', (e) => {
            if (e.target === modalCpp) modalCpp.classList.remove('active');
        });
    }

    // 13. PDF Print Button
    if (btnPrintPlan) {
        btnPrintPlan.addEventListener('click', () => {
            window.print();
        });
    }

    // Set today's date in journal input if element exists
    const logDateInput = document.getElementById('logDate');
    if (logDateInput) {
        logDateInput.value = new Date().toISOString().split('T')[0];
    }

    // Initial Language & Calculations Trigger
    if (languageSelect) {
        state.currentLang = languageSelect.value || 'ml';
    }
    if (window.I18n) {
        I18n.setLanguage(state.currentLang);
    }
    updateAll();
});
