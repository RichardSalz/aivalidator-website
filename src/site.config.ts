// Site-wide facts in one place. Values marked TODO must be confirmed before launch.
export const site = {
  name: 'aiValidator',
  url: 'https://aivalidator.hu',
  // TODO: confirm the public contact address.
  email: 'info@aivalidator.hu',
  // TODO: fill in for the impresszum and the privacy notice.
  company: {
    name: '[Cégnév]',
    seat: '[Székhely]',
    registrationNumber: '[Cégjegyzékszám]',
    taxNumber: '[Adószám]',
    representative: '[Képviselő neve]',
  },
  // TODO: confirm the hosting provider's details for the impresszum.
  hosting: {
    name: '[Tárhelyszolgáltató neve]',
    address: '[Tárhelyszolgáltató címe]',
    contact: '[Tárhelyszolgáltató elérhetősége]',
  },
} as const;
