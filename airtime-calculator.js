const startingAirtime = 1000;
const costPerMinute = 15;
const callMinutes = 12;

const callCost = costPerMinute * callMinutes;
const remainingAirtime = startingAirtime - callCost;

console.log(`After a ${callMinutes}-minute call, you have ₦${remainingAirtime} of airtime left.`);
