import { ref, computed } from 'vue'

import car1 from '../assets/cars/car-1.jpg'
import car2 from '../assets/cars/car-2.jpg'
import car3 from '../assets/cars/car-3.jpg'
import car4 from '../assets/cars/car-4.jpg'
import car5 from '../assets/cars/car-5.jpg'
import car6 from '../assets/cars/car-6.jpg'
import car7 from '../assets/cars/car-7.jpg'
import car8 from '../assets/cars/car-8.jpg'
import car9 from '../assets/cars/car-9.jpg'
import car10 from '../assets/cars/car-10.jpg'
import car11 from '../assets/cars/car-11.jpg'
import car12 from '../assets/cars/car-12.jpg'
import car13 from '../assets/cars/car-13.jpg'
import car14 from '../assets/cars/car-14.jpg'
import car15 from '../assets/cars/car-15.jpg'
import car16 from '../assets/cars/car-16.jpg'
import car17 from '../assets/cars/car-17.jpg'
import car18 from '../assets/cars/car-18.jpg'
import car19 from '../assets/cars/car-19.jpg'
import car20 from '../assets/cars/car-20.jpg'
import car21 from '../assets/cars/car-21.jpg'
import car22 from '../assets/cars/car-22.jpg'
import car23 from '../assets/cars/car-23.jpg'
import car24 from '../assets/cars/car-24.jpg'
import car25 from '../assets/cars/car-25.jpg'
import car26 from '../assets/cars/car-26.jpg'
import car27 from '../assets/cars/car-27.jpg'
import car28 from '../assets/cars/car-28.jpg'
import car29 from '../assets/cars/car-29.jpg'
import car30 from '../assets/cars/car-30.jpg'
import car31 from '../assets/cars/car-31.jpg'
import car32 from '../assets/cars/car-32.jpg'
import car33 from '../assets/cars/car-33.jpg'
import car34 from '../assets/cars/car-34.jpg'
import car35 from '../assets/cars/car-35.jpg'
import car36 from '../assets/cars/car-36.jpeg'
import car37 from '../assets/cars/car-37.jpg'
import car38 from '../assets/cars/car-38.jpg'
import car39 from '../assets/cars/car-39.jpg'
import car40 from '../assets/cars/car-40.jpg'
// PLACEHOLDER DETAILS -- these images are real, but the names/years/prices/mileage
// below are just plausible placeholders so the site works immediately. Go through
// and replace each with the actual details for that specific car.
const cars = ref([
  { id: 'car-1', name: 'Toyota RAV4', category: 'SUV', year: 2018, color: 'White', mileageKm: 45000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 45000, salePrice: 16000000, status: 'available', image: car1, gallery: [car1], description: 'Reliable, comfortable SUV -- great for both city driving and longer trips.' },
  { id: 'car-2', name: 'Toyota Corolla', category: 'Sedan', year: 2017, color: 'Silver', mileageKm: 62000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'rent', rentPricePerDay: 30000, salePrice: null, status: 'available', image: car2, gallery: [car2], description: 'Economical and dependable daily driver.' },
  { id: 'car-3', name: 'Toyota Land Cruiser Prado', category: 'SUV', year: 2020, color: 'Black', mileageKm: 28000, transmission: 'Automatic', fuel: 'Diesel', seats: 7, listingType: 'rent', rentPricePerDay: 120000, salePrice: null, status: 'available', image: car3, gallery: [car3], description: 'Spacious and rugged -- ideal for family trips and upcountry roads.' },
  { id: 'car-4', name: 'Nissan X-Trail', category: 'SUV', year: 2016, color: 'Grey', mileageKm: 71000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 40000, salePrice: 13500000, status: 'available', image: car4, gallery: [car4], description: 'Versatile crossover with plenty of room for luggage.' },
  { id: 'car-5', name: 'Toyota Vitz', category: 'Hatchback', year: 2019, color: 'Red', mileageKm: 35000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'rent', rentPricePerDay: 25000, salePrice: null, status: 'available', image: car5, gallery: [car5], description: 'Compact and fuel-efficient -- perfect for getting around the city.' },
  { id: 'car-6', name: 'Honda CR-V', category: 'SUV', year: 2017, color: 'Blue', mileageKm: 58000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'sale', rentPricePerDay: null, salePrice: 15200000, status: 'available', image: car6, gallery: [car6], description: 'Well-maintained family SUV, ready for a new owner.' },
  { id: 'car-7', name: 'Toyota Hiace', category: 'Van', year: 2015, color: 'White', mileageKm: 89000, transmission: 'Manual', fuel: 'Diesel', seats: 14, listingType: 'rent', rentPricePerDay: 65000, salePrice: null, status: 'available', image: car7, gallery: [car7], description: 'Spacious van for group travel, airport shuttles, or events.' },
  { id: 'car-8', name: 'Toyota Land Cruiser 300', category: 'SUV', year: 2022, color: 'White', mileageKm: 15000, transmission: 'Automatic', fuel: 'Diesel', seats: 7, listingType: 'both', rentPricePerDay: 180000, salePrice: 95000000, status: 'available', image: car8, gallery: [car8], description: 'Flagship Land Cruiser -- full-time 4WD, well maintained, low mileage.' },
  { id: 'car-9', name: 'Kia Sportage', category: 'SUV', year: 2018, color: 'Black', mileageKm: 52000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'rent', rentPricePerDay: 42000, salePrice: null, status: 'available', image: car9, gallery: [car9], description: 'Stylish and practical mid-size SUV.' },
  { id: 'car-10', name: 'Mazda Demio', category: 'Hatchback', year: 2016, color: 'Silver', mileageKm: 68000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'sale', rentPricePerDay: null, salePrice: 8500000, status: 'available', image: car10, gallery: [car10], description: 'Compact and economical -- a great first car.' },
  { id: 'car-11', name: 'Toyota Fortuner', category: 'SUV', year: 2019, color: 'Grey', mileageKm: 41000, transmission: 'Automatic', fuel: 'Diesel', seats: 7, listingType: 'rent', rentPricePerDay: 85000, salePrice: null, status: 'available', image: car11, gallery: [car11], description: 'Powerful and comfortable, great for both city and rough terrain.' },
  { id: 'car-12', name: 'Kia Optima', category: 'Sedan', year: 2016, color: 'Black', mileageKm: 74000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'rent', rentPricePerDay: 35000, salePrice: null, status: 'rented', image: car12, gallery: [car12], description: 'Smooth, comfortable sedan for city driving and business trips.' },
  { id: 'car-13', name: 'Toyota Premio', category: 'Sedan', year: 2015, color: 'White', mileageKm: 81000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 32000, salePrice: 10500000, status: 'available', image: car13, gallery: [car13], description: 'Comfortable and quiet ride, popular choice for daily commuting.' },
  { id: 'car-14', name: 'Suzuki Vitara', category: 'SUV', year: 2017, color: 'Orange', mileageKm: 49000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'rent', rentPricePerDay: 38000, salePrice: null, status: 'available', image: car14, gallery: [car14], description: 'Compact SUV with character -- easy to park, fun to drive.' },
  { id: 'car-15', name: 'Toyota Wish', category: 'Van', year: 2016, color: 'Silver', mileageKm: 63000, transmission: 'Automatic', fuel: 'Petrol', seats: 7, listingType: 'rent', rentPricePerDay: 40000, salePrice: null, status: 'available', image: car15, gallery: [car15], description: 'Practical 7-seater, great for family outings.' },
  { id: 'car-16', name: 'Land Rover Discovery', category: 'SUV', year: 2018, color: 'Black', mileageKm: 55000, transmission: 'Automatic', fuel: 'Diesel', seats: 7, listingType: 'sale', rentPricePerDay: null, salePrice: 42000000, status: 'available', image: car16, gallery: [car16], description: 'Premium SUV with a commanding presence and full off-road capability.' },
  { id: 'car-17', name: 'Toyota Allion', category: 'Sedan', year: 2017, color: 'Grey', mileageKm: 57000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'rent', rentPricePerDay: 33000, salePrice: null, status: 'available', image: car17, gallery: [car17], description: 'Reliable sedan, smooth handling, low fuel consumption.' },
  { id: 'car-18', name: 'Subaru Forester', category: 'SUV', year: 2016, color: 'Blue', mileageKm: 66000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'sale', rentPricePerDay: null, salePrice: 12800000, status: 'available', image: car18, gallery: [car18], description: 'All-wheel drive SUV, great for Rwanda\'s hilly terrain.' },
  { id: 'car-19', name: 'Toyota Passo', category: 'Hatchback', year: 2018, color: 'White', mileageKm: 32000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'rent', rentPricePerDay: 24000, salePrice: null, status: 'available', image: car19, gallery: [car19], description: 'Small, nimble, and easy on fuel -- ideal for city errands.' },
  { id: 'car-20', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car20, gallery: [car20], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-21', name: 'bmw', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car21, gallery: [car21], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-22', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car22, gallery: [car22], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-23', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car23, gallery: [car23], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-24', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car24, gallery: [car24], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-25', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car25, gallery: [car25], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-26', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car26, gallery: [car26], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-27', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car27, gallery: [car27], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-28', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car28, gallery: [car28], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-29', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car29, gallery: [car29], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-30', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car30, gallery: [car30], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-31', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car31, gallery: [car31], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-32', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car32, gallery: [car32], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-33', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car33, gallery: [car33], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-34', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car34, gallery: [car34], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-35', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car35, gallery: [car35], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-36', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car36, gallery: [car36], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-37', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car37, gallery: [car37], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-38', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car38, gallery: [car38], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-39', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car39, gallery: [car39], description: 'Executive sedan with a refined ride, ideal for business travel.' },
  { id: 'car-40', name: 'Mercedes-Benz C-Class', category: 'Sedan', year: 2017, color: 'Black', mileageKm: 47000, transmission: 'Automatic', fuel: 'Petrol', seats: 5, listingType: 'both', rentPricePerDay: 70000, salePrice: 28000000, status: 'available', image: car40, gallery: [car40], description: 'Executive sedan with a refined ride, ideal for business travel.' },
])

const categories = computed(() => ['All', ...new Set(cars.value.map((c) => c.category))])

export function useCars() {
  function getCarById(id) {
    return cars.value.find((c) => c.id === id)
  }

  function formatRWF(amount) {
    if (amount == null) return null
    return new Intl.NumberFormat('en-RW', { style: 'currency', currency: 'RWF', maximumFractionDigits: 0 }).format(amount)
  }

  function formatKm(km) {
    if (km == null) return null
    return new Intl.NumberFormat('en-US').format(km) + ' km'
  }

  return { cars, categories, getCarById, formatRWF, formatKm }
}
