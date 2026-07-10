// Validation schema for BluRyde booking requests.

export const bookingSchema = {
  pickupLocation: {
    minLength: 2,
    maxLength: 120,
  },
  dropoffLocation: {
    minLength: 2,
    maxLength: 120,
  },
  travelDate: {
    required: true,
  },
  passengerCount: {
    min: 1,
    max: 8,
  },
  contactName: {
    minLength: 2,
    maxLength: 80,
  },
  contactPhone: {
    minLength: 7,
    maxLength: 15,
  },
} as const;
