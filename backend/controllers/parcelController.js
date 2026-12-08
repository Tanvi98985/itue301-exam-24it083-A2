const Hub = require('../models/Hub');
const Customer = require('../models/Customer');
const Parcel = require('../models/Parcel');
const parcelEvents = require('../events/parcelEvents');
const { calculateCharge, generateTrackingId } = require('../utils/parcelHelpers');

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

// POST /api/v1/parcels
const bookParcel = async (req, res, next) => {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    // (a) Verify origin hub exists and is operational
    const originHub = await Hub.findById(originHubId);
    if (!originHub || !originHub.isOperational) {
      return res.status(400).json({
        success: false,
        message: 'Origin hub does not exist or is not currently operational.',
      });
    }

    // (b) Compute charge on the server and ignore any client-supplied charge
    const resolvedServiceType = serviceType || 'standard';
    const charge = calculateCharge(weightKg, resolvedServiceType);

    // (c) Generate unique tracking ID
    const trackingId = generateTrackingId();

    // (d) Save parcel, emit background notification event, and return 201 immediately
    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId,
      destinationCity: destinationCity.trim(),
      weightKg,
      serviceType: resolvedServiceType,
      charge,
    });

    const customer = await Customer.findById(req.user.id).select('email');
    parcelEvents.emit('parcel-booked', {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      customerEmail: customer ? customer.email : '',
    });

    res.status(201).json({
      success: true,
      parcel,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/parcels/my
const getMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('originHubId', 'name city');

    res.status(200).json({
      success: true,
      parcels,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/v1/parcels/:id/cancel
const cancelParcel = async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found.',
      });
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden. You can only cancel your own parcels.',
      });
    }

    if (parcel.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel parcel with status '${parcel.status}'. Only 'booked' parcels can be cancelled.`,
      });
    }

    parcel.status = 'cancelled';
    await parcel.save();

    res.status(200).json({
      success: true,
      parcel,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/v1/parcels/:id/status
const updateParcelStatus = async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found.',
      });
    }

    const currentIndex = FLOW.indexOf(parcel.status);
    if (currentIndex === -1 || currentIndex >= FLOW.length - 1) {
      return res.status(400).json({
        success: false,
        message: `Parcel status '${parcel.status}' cannot be advanced further.`,
      });
    }

    const nextStatus = FLOW[currentIndex + 1];

    // If client explicitly provides a status, ensure it matches the next step in FLOW
    if (req.body && req.body.status !== undefined) {
      const requestedIndex = FLOW.indexOf(req.body.status);
      if (requestedIndex !== currentIndex + 1) {
        return res.status(400).json({
          success: false,
          message: `Invalid status transition from '${parcel.status}' to '${req.body.status}'. Next valid status is '${nextStatus}'.`,
        });
      }
    }

    parcel.status = nextStatus;
    await parcel.save();

    res.status(200).json({
      success: true,
      parcel,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  bookParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus,
};
