const parcelEvents = require('../events/parcelEvents');

// Simulate sending an SMS notification in the background (2-second delay)
parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, customerEmail }) => {
  try {
    console.log(
      `[NOTIFY] start ${new Date().toISOString()} - ${trackingId} to ${destinationCity} (${customerEmail})`
    );
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(`[NOTIFY] done ${new Date().toISOString()} - ${trackingId}`);
  } catch (error) {
    console.error(`[NOTIFY] error ${new Date().toISOString()}:`, error.message);
  }
});
