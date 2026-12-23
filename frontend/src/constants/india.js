export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

// Serviceable pincodes by city
export const SERVICEABLE_PINCODES = {
  'Bengaluru': {
    ranges: [
      { start: 560001, end: 560103 },
    ],
    city: 'Bengaluru',
    state: 'Karnataka',
  },
  'Hyderabad': {
    ranges: [
      { start: 500001, end: 500089 },
    ],
    city: 'Hyderabad',
    state: 'Telangana',
  },
  'Mumbai': {
    ranges: [
      { start: 400001, end: 400099 },
    ],
    city: 'Mumbai',
    state: 'Maharashtra',
  },
  'Delhi': {
    ranges: [
      { start: 110001, end: 110096 },
    ],
    city: 'Delhi',
    state: 'Delhi',
  },
  'Chennai': {
    ranges: [
      { start: 600001, end: 600117 },
    ],
    city: 'Chennai',
    state: 'Tamil Nadu',
  },
};

export const isServiceablePincode = (pincode) => {
  const pincodeNum = parseInt(pincode, 10);

  for (const city in SERVICEABLE_PINCODES) {
    const { ranges } = SERVICEABLE_PINCODES[city];
    for (const range of ranges) {
      if (pincodeNum >= range.start && pincodeNum <= range.end) {
        return { serviceable: true, city, ...SERVICEABLE_PINCODES[city] };
      }
    }
  }

  return { serviceable: false };
};

export const DELIVERY_FEES = {
  FREE_ABOVE: 499,
  STANDARD_FEE: 40,
};
