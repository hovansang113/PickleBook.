import { authenticatedClient as client } from '../../auth';

/** @returns {Promise<import('../types').RewardSummary>} */
const getMySummary = async () => {
    const response = await client.get('/rewards/me/summary');
    return response.data;
};

/** @returns {Promise<import('../types').Reward[]>} */
const getActiveRewards = async () => {
    const response = await client.get('/rewards');
    return response.data;
};

/** @returns {Promise<import('../types').RewardRedemption>} */
const redeemReward = async (rewardId) => {
    const response = await client.post(`/rewards/${rewardId}/redeem`, null);
    return response.data;
};

/** @returns {Promise<import('../types').RewardRedemption[]>} */
const getMyRedemptions = async () => {
    const response = await client.get('/rewards/redemptions/me');
    return response.data;
};

export default { getMySummary, getActiveRewards, redeemReward, getMyRedemptions };
