// Calculate parcel shipping charge on the server
const calculateCharge = (weightKg, serviceType = 'standard') => {
  let charge = 50 + 20 * weightKg;
  if (serviceType === 'express') {
    charge = charge * 1.5;
  }
  return Math.round(charge);
};

// Generate unique tracking ID: 'SP' + timestamp + 3 random digits
const generateTrackingId = () => {
  const randomDigits = Math.floor(100 + Math.random() * 900);
  return `SP${Date.now()}${randomDigits}`;
};

module.exports = {
  calculateCharge,
  generateTrackingId,
};
