/**
 * FitCore AI Pro - Scientific Calculation Engine
 * Replicates the native C++ algorithm in JavaScript for client-side execution.
 */

const CalculatorEngine = {
    compute(params) {
        const {
            weightKg = 72,
            heightCm = 175,
            age = 24,
            gender = 'male',
            goal = 'gain', // 'gain', 'maintain', 'loss'
            targetWeightKg = 76,
            activity = 'moderate',
            work = 'desk',
            sleepHours = 7.5,
            sleepQuality = 'normal',
            bodyType = 'skinnyFat',
            problemAreas = []
        } = params;

        // 1. Body Mass Index (BMI)
        const heightM = heightCm / 100;
        const bmi = +(weightKg / (heightM * heightM)).toFixed(1);
        let bmiCategory = 'Normal / Healthy Weight';
        let bmiColor = 'var(--primary)';

        if (bmi < 18.5) {
            bmiCategory = 'Underweight';
            bmiColor = 'var(--accent-orange)';
        } else if (bmi >= 25 && bmi < 29.9) {
            bmiCategory = 'Overweight';
            bmiColor = 'var(--accent-orange)';
        } else if (bmi >= 30) {
            bmiCategory = 'Obesity Class';
            bmiColor = 'var(--accent-red)';
        }

        // Ideal weight range for BMI 18.5 - 24.9
        const idealMin = +(18.5 * heightM * heightM).toFixed(1);
        const idealMax = +(24.9 * heightM * heightM).toFixed(1);

        // 2. Basal Metabolic Rate (BMR) - Mifflin-St Jeor
        let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
        bmr = gender === 'male' ? Math.round(bmr + 5) : Math.round(bmr - 161);

        // 3. Activity Multiplier
        const activityMultipliers = {
            sedentary: 1.200,
            light: 1.375,
            moderate: 1.550,
            veryActive: 1.725,
            athlete: 1.900
        };
        let multiplier = activityMultipliers[activity] || 1.55;

        // Work type adjustment
        if (work === 'labor') multiplier += 0.15;
        else if (work === 'standing') multiplier += 0.05;

        // Total Daily Energy Expenditure (TDEE)
        const tdee = Math.round(bmr * multiplier);

        // 4. Target Calories & Days to Goal
        let targetCal = tdee;
        let deltaWeight = Math.abs(targetWeightKg - weightKg);
        if (deltaWeight < 0.5) deltaWeight = 4.0; // default estimated benchmark

        let daysToGoal = 60;
        let proteinPerKg = 1.8;
        let workoutMinutes = 55;
        let workoutDays = 6;
        let goalSubText = '+400 kcal Surplus (Lean Bulking)';

        if (bodyType === 'skinnyFat') {
            // Body Recomposition Protocol for Skinny Fat (thin arms, belly fat)
            targetCal = Math.round(tdee - 220); // slight deficit
            proteinPerKg = 2.2; // very high protein for simultaneous muscle gain & fat drop
            workoutMinutes = 50;
            workoutDays = 5;
            daysToGoal = Math.round((deltaWeight * 7000) / 300);
            goalSubText = 'Body Recomposition (-220 kcal & 2.2g Protein/kg)';
        } else if (bodyType === 'potBelly') {
            // Visceral Pot Belly Fat Loss Protocol
            targetCal = Math.max(1250, tdee - 450);
            proteinPerKg = 2.1;
            workoutMinutes = 55;
            workoutDays = 5;
            daysToGoal = Math.round((deltaWeight * 7700) / 450);
            goalSubText = 'Visceral Fat Shred (-450 kcal & Low-GI Carbs)';
        } else if (bodyType === 'sideFat') {
            // Love Handles & Side Flanks Protocol
            targetCal = Math.max(1300, tdee - 350);
            proteinPerKg = 2.0;
            workoutMinutes = 50;
            workoutDays = 5;
            daysToGoal = Math.round((deltaWeight * 7500) / 350);
            goalSubText = 'Flank Shred Protocol (-350 kcal & Carb Cycle)';
        } else if (bodyType === 'skinny' || goal === 'gain') {
            targetCal = tdee + 450; // Clean Hypertrophy Surplus
            daysToGoal = Math.round((deltaWeight * 6500) / 450);
            proteinPerKg = 2.0;
            workoutMinutes = 48;
            workoutDays = 6;
            goalSubText = '+450 kcal Clean Hypertrophy Surplus';
        } else if (goal === 'loss' || bodyType === 'overweight') {
            targetCal = Math.max(1200, tdee - 500); // 500 kcal deficit
            daysToGoal = Math.round((deltaWeight * 7700) / 500);
            proteinPerKg = 2.2;
            workoutMinutes = 50;
            workoutDays = 5;
            goalSubText = '-500 kcal Deficit (Targeted Fat Cut)';
        } else {
            targetCal = tdee;
            daysToGoal = 365;
            proteinPerKg = 1.6;
            workoutMinutes = 45;
            workoutDays = 4;
            goalSubText = 'Maintenance (Lean Recomposition)';
        }

        // 5. Macronutrients
        const proteinGrams = Math.round(weightKg * proteinPerKg);
        const proteinKcal = proteinGrams * 4;
        const proteinPct = Math.round((proteinKcal / targetCal) * 100);

        // Healthy Fats (25% of calories)
        const fatsKcal = Math.round(targetCal * 0.25);
        const fatsGrams = Math.round(fatsKcal / 9);
        const fatsPct = 25;

        // Carbohydrates (Remainder)
        const carbsKcal = Math.max(0, targetCal - (proteinKcal + fatsKcal));
        const carbsGrams = Math.round(carbsKcal / 4);
        const carbsPct = 100 - (proteinPct + fatsPct);

        // 6. Hydration (35ml / kg + workout sweat allowance 0.8L)
        const waterLiters = +((weightKg * 0.035) + 0.8).toFixed(1);
        const waterGlasses = Math.ceil(waterLiters / 0.25);

        // 7. Maximum Natural Lean Mass Limit (Berkhan Model)
        const maxLeanMass = Math.round((heightCm - 100) * (gender === 'male' ? 1.0 : 0.88));

        // 8. Natural Strength Benchmarks
        const squat = Math.round(weightKg * 1.35);
        const bench = Math.round(weightKg * 1.00);
        const deadlift = Math.round(weightKg * 1.60);
        const ohp = Math.round(weightKg * 0.65);

        // 9. Sleep & Systemic Recovery Index
        let sleepFactor = Math.min(1.0, Math.max(0.4, sleepHours / 8.0));
        let qualityScore = sleepQuality === 'fresh' ? 1.0 : (sleepQuality === 'tired' ? 0.5 : 0.8);
        const recoveryScore = Math.round((sleepFactor * 0.6 + qualityScore * 0.4) * 100);

        return {
            bmi,
            bmiCategory,
            bmiColor,
            idealMin,
            idealMax,
            bmr,
            tdee,
            targetCal,
            goalSubText,
            daysToGoal,
            proteinGrams,
            proteinKcal,
            proteinPct,
            carbsGrams,
            carbsKcal,
            carbsPct,
            fatsGrams,
            fatsKcal,
            fatsPct,
            waterLiters,
            waterGlasses,
            workoutMinutes,
            workoutDays,
            maxLeanMass,
            squat,
            bench,
            deadlift,
            ohp,
            recoveryScore
        };
    }
};

window.CalculatorEngine = CalculatorEngine;
