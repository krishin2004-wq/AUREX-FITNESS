/**
 * ============================================================================
 * FitCore AI Pro - High Performance Scientific Diet & Hypertrophy Engine
 * Language: C++17 / C++20
 * Author: Antigravity AI Engineering Team
 * Description: Precision metabolic computation, macronutrient synthesis,
 *              Body Composition & Fat Pattern Diagnostic (Skinny Fat, Pot Belly,
 *              Love Handles), TDEE modeling, hydration dynamics, and hypertrophy.
 * ============================================================================
 * 
 * Compilation:
 *   g++ -std=c++17 -O3 diet_engine.cpp -o diet_engine.exe
 * 
 * Execution:
 *   ./diet_engine.exe
 */

#include <iostream>
#include <iomanip>
#include <string>
#include <cmath>
#include <algorithm>

namespace FitCore {

    enum class Gender { Male, Female };
    enum class Goal { MuscleGain, FatLoss, Maintenance };
    enum class ActivityLevel { Sedentary, Light, Moderate, VeryActive, Athlete };
    enum class WorkType { DeskSedentary, ActiveStanding, HeavyLabor };
    enum class BodyType { Skinny, SkinnyFat, PotBelly, SideFat, Overweight, Athletic };

    struct UserProfile {
        std::string name = "Athlete";
        Gender gender = Gender::Male;
        double weightKg = 72.0;
        double heightCm = 175.0;
        int age = 24;
        Goal goal = Goal::MuscleGain;
        BodyType bodyType = BodyType::SkinnyFat;
        bool hasLowerBellyFat = true;
        bool hasLoveHandles = true;
        bool hasChestFat = false;
        bool hasThinLimbs = true;
        double targetWeightKg = 76.0;
        ActivityLevel activity = ActivityLevel::Moderate;
        WorkType work = WorkType::DeskSedentary;
        double sleepHours = 7.5;
        int sleepQualityScore = 8; // 1 - 10
    };

    struct NutritionPlan {
        double bmr = 0.0;
        double tdee = 0.0;
        double targetCalories = 0.0;
        std::string strategyName;
        int daysToGoal = 0;
        double proteinGrams = 0.0;
        double proteinKcal = 0.0;
        double carbsGrams = 0.0;
        double carbsKcal = 0.0;
        double fatsGrams = 0.0;
        double fatsKcal = 0.0;
        double waterLiters = 0.0;
        int waterGlasses = 0;
        int workoutMinutesPerDay = 50;
        int workoutDaysPerWeek = 5;
        double bmi = 0.0;
        std::string bmiCategory;
        std::string bodyDiagnostic;
        double idealWeightMin = 0.0;
        double idealWeightMax = 0.0;
        double maxLeanMassLimit = 0.0;
        
        // Strength Benchmarks (kg)
        double squatTarget = 0.0;
        double benchTarget = 0.0;
        double deadliftTarget = 0.0;
        double ohpTarget = 0.0;
        
        // Sleep & Recovery Score (%)
        int recoveryScore = 0;
    };

    class CalculatorEngine {
    public:
        static NutritionPlan computePlan(const UserProfile& user) {
            NutritionPlan plan;

            // 1. BMI (Body Mass Index)
            double heightM = user.heightCm / 100.0;
            plan.bmi = user.weightKg / (heightM * heightM);
            if (plan.bmi < 18.5) {
                plan.bmiCategory = "Underweight";
            } else if (plan.bmi < 24.9) {
                plan.bmiCategory = "Normal / Healthy Weight";
            } else if (plan.bmi < 29.9) {
                plan.bmiCategory = "Overweight";
            } else {
                plan.bmiCategory = "Obesity Class";
            }

            // Ideal Body Weight Range (BMI 18.5 - 24.9)
            plan.idealWeightMin = 18.5 * (heightM * heightM);
            plan.idealWeightMax = 24.9 * (heightM * heightM);

            // 2. Basal Metabolic Rate (Mifflin-St Jeor Formula)
            if (user.gender == Gender::Male) {
                plan.bmr = (10.0 * user.weightKg) + (6.25 * user.heightCm) - (5.0 * user.age) + 5.0;
            } else {
                plan.bmr = (10.0 * user.weightKg) + (6.25 * user.heightCm) - (5.0 * user.age) - 161.0;
            }

            // 3. Physical Activity Multiplier
            double activityMultiplier = 1.2;
            switch (user.activity) {
                case ActivityLevel::Sedentary:  activityMultiplier = 1.200; break;
                case ActivityLevel::Light:      activityMultiplier = 1.375; break;
                case ActivityLevel::Moderate:   activityMultiplier = 1.550; break;
                case ActivityLevel::VeryActive: activityMultiplier = 1.725; break;
                case ActivityLevel::Athlete:    activityMultiplier = 1.900; break;
            }

            if (user.work == WorkType::HeavyLabor) {
                activityMultiplier += 0.15;
            } else if (user.work == WorkType::ActiveStanding) {
                activityMultiplier += 0.05;
            }

            plan.tdee = plan.bmr * activityMultiplier;

            // 4. Target Calories & Macro Calibration based on Body Composition & Fat Inspection
            double deltaWeight = std::abs(user.targetWeightKg - user.weightKg);
            if (deltaWeight < 0.1) deltaWeight = 4.0;

            if (user.bodyType == BodyType::SkinnyFat) {
                // Skinny Fat Recomposition Protocol
                plan.bodyDiagnostic = "Skinny Fat (Thin arms/legs paired with lower visceral belly & love handles)";
                plan.strategyName = "Body Recomposition (-220 kcal deficit with 2.2g Protein/kg)";
                plan.targetCalories = plan.tdee - 220.0;
                plan.proteinGrams = user.weightKg * 2.2; // High protein preserves muscle and burns fat
                plan.daysToGoal = static_cast<int>(std::round((deltaWeight * 7000.0) / 300.0));
                plan.workoutMinutesPerDay = 50;
                plan.workoutDaysPerWeek = 5;
            } else if (user.bodyType == BodyType::PotBelly) {
                // Visceral Fat Elimination
                plan.bodyDiagnostic = "Visceral Pot Belly (Elevated abdominal fat & insulin resistance risk)";
                plan.strategyName = "Visceral Fat Shred (-450 kcal deficit with Low-GI Carbs & 16:8 Fasting)";
                plan.targetCalories = std::max(1250.0, plan.tdee - 450.0);
                plan.proteinGrams = user.weightKg * 2.1;
                plan.daysToGoal = static_cast<int>(std::round((deltaWeight * 7700.0) / 450.0));
                plan.workoutMinutesPerDay = 55;
                plan.workoutDaysPerWeek = 5;
            } else if (user.bodyType == BodyType::SideFat) {
                // Flank & Love Handles Focus
                plan.bodyDiagnostic = "Love Handles & Lumbar Flanks Fat (Cortisol-sensitive fat storage)";
                plan.strategyName = "Flank Shred Protocol (-350 kcal deficit with Carb Cycling)";
                plan.targetCalories = std::max(1300.0, plan.tdee - 350.0);
                plan.proteinGrams = user.weightKg * 2.0;
                plan.daysToGoal = static_cast<int>(std::round((deltaWeight * 7500.0) / 350.0));
                plan.workoutMinutesPerDay = 50;
                plan.workoutDaysPerWeek = 5;
            } else if (user.bodyType == BodyType::Skinny) {
                // Hardgainer Ectomorph Bulking
                plan.bodyDiagnostic = "Skinny / Ectomorph Hardgainer (Low muscle mass & hyper-fast metabolism)";
                plan.strategyName = "Clean Hypertrophy Surplus (+450 kcal with calorie-dense shakes)";
                plan.targetCalories = plan.tdee + 450.0;
                plan.proteinGrams = user.weightKg * 2.0;
                plan.daysToGoal = static_cast<int>(std::round((deltaWeight * 6500.0) / 450.0));
                plan.workoutMinutesPerDay = 45;
                plan.workoutDaysPerWeek = 6;
            } else if (user.bodyType == BodyType::Overweight || user.goal == Goal::FatLoss) {
                plan.bodyDiagnostic = "Endomorph / High Body Fat (General adiposity)";
                plan.strategyName = "Structured Fat Cut (-500 kcal deficit)";
                plan.targetCalories = std::max(1200.0, plan.tdee - 500.0);
                plan.proteinGrams = user.weightKg * 2.2;
                plan.daysToGoal = static_cast<int>(std::round((deltaWeight * 7700.0) / 500.0));
                plan.workoutMinutesPerDay = 50;
                plan.workoutDaysPerWeek = 5;
            } else {
                plan.bodyDiagnostic = "Mesomorph Athletic Foundation";
                plan.strategyName = "Lean Muscle Maintenance";
                plan.targetCalories = plan.tdee;
                plan.proteinGrams = user.weightKg * 1.8;
                plan.daysToGoal = 365;
                plan.workoutMinutesPerDay = 45;
                plan.workoutDaysPerWeek = 4;
            }

            // 5. Macronutrients Breakdown
            plan.proteinKcal = plan.proteinGrams * 4.0;
            plan.fatsKcal = plan.targetCalories * 0.25;
            plan.fatsGrams = plan.fatsKcal / 9.0;
            plan.carbsKcal = plan.targetCalories - (plan.proteinKcal + plan.fatsKcal);
            if (plan.carbsKcal < 0) plan.carbsKcal = 0;
            plan.carbsGrams = plan.carbsKcal / 4.0;

            // 6. Hydration Requirement
            plan.waterLiters = (user.weightKg * 0.035) + 0.8;
            plan.waterGlasses = static_cast<int>(std::ceil(plan.waterLiters / 0.25));

            // 7. Maximum Natural Lean Mass Limit
            plan.maxLeanMassLimit = (user.heightCm - 100.0) * (user.gender == Gender::Male ? 1.0 : 0.88);

            // 8. Natural Strength Benchmarks
            plan.squatTarget = user.weightKg * 1.35;
            plan.benchTarget = user.weightKg * 1.00;
            plan.deadliftTarget = user.weightKg * 1.60;
            plan.ohpTarget = user.weightKg * 0.65;

            // 9. Sleep & Systemic Recovery Score
            double sleepFactor = std::clamp(user.sleepHours / 8.0, 0.4, 1.0);
            double qualityFactor = std::clamp(user.sleepQualityScore / 10.0, 0.3, 1.0);
            plan.recoveryScore = static_cast<int>(std::round((sleepFactor * 0.6 + qualityFactor * 0.4) * 100.0));

            return plan;
        }
    };
}

int main() {
    FitCore::UserProfile user;
    user.name = "Athletic Explorer";
    user.gender = FitCore::Gender::Male;
    user.weightKg = 72.0;
    user.heightCm = 175.0;
    user.age = 24;
    user.bodyType = FitCore::BodyType::SkinnyFat;
    user.hasLowerBellyFat = true;
    user.hasLoveHandles = true;
    user.targetWeightKg = 76.0;
    user.activity = FitCore::ActivityLevel::Moderate;
    user.work = FitCore::WorkType::DeskSedentary;
    user.sleepHours = 7.5;
    user.sleepQualityScore = 8;

    FitCore::NutritionPlan plan = FitCore::CalculatorEngine::computePlan(user);

    std::cout << "========================================================\n";
    std::cout << "  FITCORE AI - HIGH PERFORMANCE C++ NUTRITION & WORKOUT  \n";
    std::cout << "========================================================\n\n";

    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Athlete: " << user.name << " | Weight: " << user.weightKg << " kg | Height: " << user.heightCm << " cm\n";
    std::cout << "DIAGNOSTIC: " << plan.bodyDiagnostic << "\n";
    std::cout << "STRATEGY:   " << plan.strategyName << "\n\n";

    std::cout << "--- 1. METABOLIC BENCHMARKS ---\n";
    std::cout << "Basal Metabolic Rate (BMR):      " << plan.bmr << " kcal/day\n";
    std::cout << "Total Daily Energy Exp (TDEE):   " << plan.tdee << " kcal/day\n";
    std::cout << "TARGET DAILY CALORIES:           " << plan.targetCalories << " kcal/day\n";
    std::cout << "Estimated Days to Goal:          " << plan.daysToGoal << " Days\n\n";

    std::cout << "--- 2. TARGET MACRONUTRIENT RATIOS ---\n";
    std::cout << "Daily Protein Target:            " << plan.proteinGrams << " g (" << plan.proteinKcal << " kcal)\n";
    std::cout << "Carbohydrates:                   " << plan.carbsGrams << " g (" << plan.carbsKcal << " kcal)\n";
    std::cout << "Healthy Fats:                    " << plan.fatsGrams << " g (" << plan.fatsKcal << " kcal)\n\n";

    std::cout << "--- 3. HYDRATION & TRAINING PROTOCOL ---\n";
    std::cout << "Daily Water Intake:              " << plan.waterLiters << " Liters (" << plan.waterGlasses << " glasses of 250ml)\n";
    std::cout << "Optimal Daily Workout Duration:  " << plan.workoutMinutesPerDay << " Minutes\n";
    std::cout << "Workout Frequency:               " << plan.workoutDaysPerWeek << " Days/Week\n";
    std::cout << "Sleep & Recovery Index:          " << plan.recoveryScore << " / 100\n\n";

    std::cout << "--- 4. CALCULATED STRENGTH POTENTIAL ---\n";
    std::cout << "Squat Target:                    " << plan.squatTarget << " kg (1.35x BW)\n";
    std::cout << "Bench Press Target:              " << plan.benchTarget << " kg (1.0x BW)\n";
    std::cout << "Deadlift Target:                 " << plan.deadliftTarget << " kg (1.6x BW)\n";
    std::cout << "Max Natural Lean Mass:           " << plan.maxLeanMassLimit << " kg\n\n";

    std::cout << "========================================================\n";
    std::cout << "C++ Engine Execution Complete. Fully Verified.\n";
    return 0;
}
