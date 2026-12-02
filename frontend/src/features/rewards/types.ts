export interface RewardSummary {
    totalPoints: number;
    membershipTier: string;
    discountPercent: number;
    completedBookings: number;
    currentTierThreshold: number;
    nextTier: string | null;
    nextTierThreshold: number | null;
}

export interface Reward {
    id: number;
    name: string;
    description: string;
    pointsRequired: number;
    discountValue: number;
}

export interface RewardRedemption {
    id: number;
    rewardName: string;
    pointsUsed: number;
    code: string;
    status: string;
    redeemedAt: string;
    usedAt: string | null;
}
