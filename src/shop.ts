export const phone = '+91 87147 90106'
export const phoneLink = 'tel:+918714790106'
export const directions = 'https://maps.app.goo.gl/1MYtbcAKfvJYjDq27'
export const area = 'East Moozhikkal, PO Chelavoor'
export const city = 'Kozhikode, Kerala 673571'

const timeZone = 'Asia/Kolkata'
const hoursFormat = new Intl.DateTimeFormat('en-GB', { timeZone, hour: 'numeric', hourCycle: 'h23' })
const dayFormat = new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'short' })

export function shopStatus(now = new Date()) {
  const day = dayFormat.format(now)
  const hour = Number(hoursFormat.format(now))
  const opensAt = day === 'Sun' ? 10 : 9
  const closesAt = 20

  if (hour >= opensAt && hour < closesAt) {
    return { open: true, label: 'Open now · closes at 8 PM' }
  }

  if (hour < opensAt) {
    return { open: false, label: `Closed · opens at ${opensAt} AM` }
  }

  const tomorrowOpensAt = day === 'Sat' ? 10 : 9
  return { open: false, label: `Closed · opens tomorrow at ${tomorrowOpensAt} AM` }
}

export function whatsapp(message?: string) {
  const link = 'https://wa.me/918714790106'
  return message ? `${link}?text=${encodeURIComponent(message)}` : link
}

export type Product = {
  name: string
  category: string
  description: string
  image: string
  imageAlt: string
  enquiry: string
}

export const products: Product[] = [
  {
    name: 'Vehicle batteries',
    category: 'Automotive',
    description: 'Batteries for bikes, cars and other vehicles.',
    image: 'vehicle-batteries',
    imageAlt: 'A car battery alongside a smaller motorcycle battery',
    enquiry: 'a battery for my vehicle',
  },
  {
    name: 'Inverters & inverter batteries',
    category: 'Home backup',
    description: 'Inverters, UPS units and replacement batteries.',
    image: 'inverter-backup',
    imageAlt: 'A home inverter and a tall tubular backup battery',
    enquiry: 'an inverter or replacement inverter battery',
  },
  {
    name: 'Lithium power systems',
    category: 'Home backup',
    description: 'Lithium-ion inverters and compatible batteries.',
    image: 'lithium-power',
    imageAlt: 'A wall-mounted inverter and a lithium battery module',
    enquiry: 'a lithium-ion inverter or battery',
  },
  {
    name: 'Rooftop solar',
    category: 'Solar',
    description: 'Solar kits and fitting for your property.',
    image: 'solar-panels',
    imageAlt: 'Two photovoltaic panels in warm sunlight',
    enquiry: 'a rooftop solar setup',
  },
  {
    name: 'Bike tyres',
    category: 'Automotive',
    description: 'Motorcycle tyres for everyday riding.',
    image: 'bike-tyres',
    imageAlt: 'Motorcycle tyres with visible road tread',
    enquiry: 'tyres for my bike',
  },
  {
    name: 'Engine oil',
    category: 'Automotive',
    description: 'Engine oil for routine vehicle maintenance.',
    image: 'engine-oil',
    imageAlt: 'Two sealed containers of engine oil',
    enquiry: 'engine oil for my vehicle',
  },
]

export type Service = {
  id: string
  name: string
  description: string
  imageAlt: string
  location: string
  enquiry: string
}

export const services: Service[] = [
  {
    id: 'battery-fitting',
    name: 'Battery testing & fitting',
    description: 'Bring your vehicle in for a battery health check or a vehicle electrical check-up. We can help select and fit a replacement battery.',
    imageAlt: 'A mechanic testing a battery under an open car bonnet',
    location: 'In-store',
    enquiry: 'battery testing or fitting',
  },
  {
    id: 'inverter-installation',
    name: 'Inverter installation',
    description: 'We install home backup systems on-site and can help you choose an inverter and battery for your power needs.',
    imageAlt: 'A technician working on a home inverter installation',
    location: 'On-site',
    enquiry: 'on-site inverter installation',
  },
  {
    id: 'solar-installation',
    name: 'Solar surveys & fitting',
    description: 'Ask us about a rooftop site survey, solar kit selection and installation.',
    imageAlt: 'An installer securing rooftop solar panels with palms in the background',
    location: 'On-site',
    enquiry: 'a solar site survey and installation',
  },
  {
    id: 'tyre-service',
    name: 'Tyre fitting & air filling',
    description: 'Drop by for bike tyre fitting or an air pressure check and refill.',
    imageAlt: 'A mechanic checking air pressure on a motorcycle tyre',
    location: 'In-store',
    enquiry: 'bike tyre fitting or air filling',
  },
]

export const brands = [
  ['Exide', 'Batteries'],
  ['Amaron', 'Batteries'],
  ['SF Sonic', 'Batteries'],
  ['Microtex', 'Batteries'],
  ['Luminous', 'Inverters'],
  ['V-Guard', 'Inverters'],
  ['MRF', 'Tyres'],
  ['Apollo', 'Tyres'],
]
