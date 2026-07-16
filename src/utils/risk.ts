import type { Merchant } from "../data/merchants";
export function calculateRisk(merchant: Merchant): number {
  let score = 0;

  // Days inactive
  if (merchant.daysInactive > 30) score += 30;

  // Revenue declining
  if (merchant.revenueChange < -20) score += 25;

  // Low transactions
  if (merchant.transactions < 20) score += 20;

  // Many support tickets
  if (merchant.tickets > 5) score += 15;

  // Poor rating
  if (merchant.rating < 4) score += 10;

  return score;
}
export function getRiskLevel(score: number): string {
  if (score >= 70) return "High";
  if (score >= 40) return "Medium";
  return "Low";
}
export function getRecommendation(level: string): string {
  switch (level) {
    case "High":
      return "Call merchant within 24 hours and offer a retention incentive.";

    case "Medium":
      return "Send a personalized email with product recommendations.";

    default:
      return "Continue monitoring merchant activity.";
  }
}