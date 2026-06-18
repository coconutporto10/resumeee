// Site configuration and dummy data for easy editing

export const siteConfig = {
  name: "Katyani Home",
  tagline: "Your Home Away From Home",
  description:
    "Premium paying guest accommodation for students and working professionals",
  phone: "+91 9711332146",
  phone2: "+91 8920987294",
  whatsapp: "+919711332146",
  email: "katyanihome@gmail.com",
  address: "C 62A, Kiran Garden, Uttam Nagar, Near Nawada Metro Station, Pillar No 719, New Delhi - 110059",
  socialLinks: {
    instagram: "https://instagram.com/katyani_home",
    facebook: "https://facebook.com/katyanihome",
    twitter: "https://twitter.com/katyanihome",
    youtube: "https://youtube.com/@katyanihome",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5!2d77.0455!3d28.6239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sNawada%20Metro%20Station!5e0!3m2!1sen!2sin!4v1234567890",
};

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#rooms", label: "Rooms" },
  { href: "#amenities", label: "Amenities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
];

export const roomTypes = [
  {
    id: "single",
    name: "Single Sharing",
    description:
      "Perfect for those who value privacy and personal space. Fully furnished with all essential amenities.",
    price: 15000,
    originalPrice: 18000,
    features: [
      "Personal AC",
      "Attached bathroom",
      "Study table & chair",
      "Wardrobe",
      "High-speed WiFi",
      "Daily housekeeping",
    ],
    availability: "available",
    image: "/rooms/single-room.jpg",
  },
  {
    id: "double",
    name: "Double Sharing",
    description:
      "Ideal for those who enjoy company. Share space with a like-minded roommate in a spacious room.",
    price: 10000,
    originalPrice: 12000,
    features: [
      "Shared AC",
      "Attached bathroom",
      "Individual study tables",
      "Separate wardrobes",
      "High-speed WiFi",
      "Daily housekeeping",
    ],
    availability: "limited",
    image: "/rooms/double-room.jpg",
  },
  {
    id: "triple",
    name: "Triple Sharing",
    description:
      "Most affordable option with great community vibes. Perfect for students looking for budget-friendly stays.",
    price: 7500,
    originalPrice: 9000,
    features: [
      "AC room",
      "Common bathroom",
      "Study area",
      "Wardrobe space",
      "High-speed WiFi",
      "Daily housekeeping",
    ],
    availability: "available",
    image: "/rooms/triple-room.jpg",
  },
];

export const amenities = [
  {
    icon: "Wifi",
    name: "High-Speed WiFi",
    description: "100 Mbps fiber optic connection throughout",
  },
  {
    icon: "Snowflake",
    name: "Air Conditioning",
    description: "All rooms equipped with split ACs",
  },
  {
    icon: "WashingMachine",
    name: "Laundry Service",
    description: "Weekly laundry included in rent",
  },
  {
    icon: "UtensilsCrossed",
    name: "Homely Food",
    description: "3 meals + evening snacks daily",
  },
  {
    icon: "Cctv",
    name: "24/7 CCTV",
    description: "Complete security surveillance",
  },
  {
    icon: "Car",
    name: "Parking",
    description: "Dedicated two-wheeler parking",
  },
  {
    icon: "Zap",
    name: "Power Backup",
    description: "100% power backup with generator",
  },
  {
    icon: "Sparkles",
    name: "Housekeeping",
    description: "Daily room cleaning service",
  },
  {
    icon: "Droplets",
    name: "RO Water",
    description: "Purified drinking water 24/7",
  },
  {
    icon: "BookOpen",
    name: "Study Area",
    description: "Quiet common study room available",
  },
  {
    icon: "Shield",
    name: "Security",
    description: "Biometric entry & security guard",
  },
  {
    icon: "Heart",
    name: "First Aid",
    description: "First aid kit & emergency support",
  },
];

export const galleryImages = [
  {
    src: "/gallery/room-1.jpg",
    alt: "Spacious single room with modern furnishing",
    category: "rooms",
  },
  {
    src: "/gallery/common-area.jpg",
    alt: "Comfortable common area for socializing",
    category: "common",
  },
  {
    src: "/gallery/dining.jpg",
    alt: "Clean and hygienic dining area",
    category: "dining",
  },
  {
    src: "/gallery/room-2.jpg",
    alt: "Double sharing room with study setup",
    category: "rooms",
  },
  {
    src: "/gallery/kitchen.jpg",
    alt: "Modern kitchen with home-cooked meals",
    category: "dining",
  },
  {
    src: "/gallery/exterior.jpg",
    alt: "Building exterior with secure entry",
    category: "exterior",
  },
  {
    src: "/gallery/bathroom.jpg",
    alt: "Clean and well-maintained bathroom",
    category: "rooms",
  },
  {
    src: "/gallery/study-area.jpg",
    alt: "Quiet study area for focused work",
    category: "common",
  },
];

export const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Software Engineer",
    image: "/reviews/priya.jpg",
    rating: 5,
    text: "Been staying here for 8 months now. The food is amazing - just like home! Staff is super helpful and the location is perfect for my office commute.",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "MBA Student",
    image: "/reviews/rahul.jpg",
    rating: 5,
    text: "Best PG I&apos;ve stayed in! Clean rooms, great WiFi for online classes, and the study room is a blessing during exam season.",
  },
  {
    id: 3,
    name: "Ananya Patel",
    role: "Marketing Executive",
    image: "/reviews/ananya.jpg",
    rating: 4,
    text: "Very safe environment for girls. The owner aunty is like a guardian. Love the community events they organize on weekends!",
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "CA Aspirant",
    image: "/reviews/vikram.jpg",
    rating: 5,
    text: "Perfect for students preparing for competitive exams. Quiet environment, good food, and 24/7 power backup never lets me down.",
  },
  {
    id: 5,
    name: "Sneha Reddy",
    role: "Data Analyst",
    image: "/reviews/sneha.jpg",
    rating: 5,
    text: "The value for money is unbeatable. Premium amenities at affordable prices. Highly recommend Katyani Home to anyone new to Delhi!",
  },
];

export const faqs = [
  {
    question: "What is the minimum stay duration?",
    answer:
      "We require a minimum stay of 3 months. For shorter stays, please contact us directly as we may accommodate based on availability.",
  },
  {
    question: "What are the food timings?",
    answer:
      "Breakfast: 7:30 AM - 9:30 AM, Lunch: 12:30 PM - 2:30 PM, Evening Snacks: 5:00 PM - 6:00 PM, Dinner: 8:00 PM - 10:00 PM",
  },
  {
    question: "Is there a security deposit?",
    answer:
      "Yes, we require a refundable security deposit equivalent to 2 months rent, which is returned at the time of checkout after deducting any damages.",
  },
  {
    question: "Are visitors allowed?",
    answer:
      "Yes, visitors are allowed in the common area during visiting hours (10 AM - 8 PM). Overnight guests are not permitted.",
  },
  {
    question: "What is the notice period for vacating?",
    answer:
      "We require a 30-day notice period before vacating. Rent for the notice period will be adjusted from the security deposit if not served.",
  },
  {
    question: "Is there a curfew time?",
    answer:
      "Yes, the main gate closes at 11 PM on weekdays and 12 AM on weekends. Late entry can be arranged by informing the manager in advance.",
  },
];

export const nearbyPlaces = [
  { type: "metro", name: "Nawada Metro Station", distance: "2 min walk" },
  { type: "college", name: "IP University", distance: "5 km" },
  { type: "college", name: "GGSIPU West Campus", distance: "4 km" },
  { type: "office", name: "Janakpuri District Centre", distance: "3 km" },
  { type: "hospital", name: "DDU Hospital", distance: "4 km" },
  { type: "metro", name: "Uttam Nagar East Metro", distance: "1.5 km" },
];
