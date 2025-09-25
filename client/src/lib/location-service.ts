// India-wide Location Service for iPolice TrafficGuardian
// Supports dynamic location detection for all cities in India

export interface LocationData {
  coordinates: string;
  area: string;
  city: string;
  state: string;
  fullAddress: string;
  isInIndia: boolean;
}

export interface IndianCity {
  name: string;
  state: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  areas: string[];
}

// Major Indian cities with their boundaries and popular areas
export const INDIAN_CITIES: IndianCity[] = [
  // Karnataka
  {
    name: "Bengaluru",
    state: "Karnataka",
    coordinates: { lat: 12.9716, lng: 77.5946 },
    bounds: { north: 13.1394, south: 12.7348, east: 77.8746, west: 77.4106 },
    areas: ["Koramangala", "Indiranagar", "Whitefield", "Electronic City", "Marathahalli", "HSR Layout", "BTM Layout", "Jayanagar", "Rajajinagar", "Malleshwaram", "Yelahanka", "Hebbal", "JP Nagar", "Banashankari", "Basavanagudi"]
  },
  {
    name: "Mysuru",
    state: "Karnataka", 
    coordinates: { lat: 12.2958, lng: 76.6394 },
    bounds: { north: 12.3500, south: 12.2400, east: 76.7000, west: 76.5800 },
    areas: ["Saraswathipuram", "Kuvempunagar", "Vijayanagar", "Hebbal", "Nazarbad", "Chamundipuram"]
  },

  // Maharashtra
  {
    name: "Mumbai",
    state: "Maharashtra",
    coordinates: { lat: 19.0760, lng: 72.8777 },
    bounds: { north: 19.2700, south: 18.8900, east: 72.9800, west: 72.7700 },
    areas: ["Andheri", "Bandra", "Juhu", "Powai", "Worli", "Colaba", "Marine Drive", "Dadar", "Kurla", "Malad", "Borivali", "Thane", "Navi Mumbai"]
  },
  {
    name: "Pune",
    state: "Maharashtra",
    coordinates: { lat: 18.5204, lng: 73.8567 },
    bounds: { north: 18.6500, south: 18.4000, east: 73.9500, west: 73.7500 },
    areas: ["Koregaon Park", "Baner", "Wakad", "Hinjewadi", "Kothrud", "Deccan", "Camp", "Hadapsar", "Magarpatta", "Aundh"]
  },

  // Delhi NCR
  {
    name: "New Delhi",
    state: "Delhi",
    coordinates: { lat: 28.6139, lng: 77.2090 },
    bounds: { north: 28.8800, south: 28.4000, east: 77.3500, west: 76.8500 },
    areas: ["Connaught Place", "Khan Market", "Lajpat Nagar", "Karol Bagh", "Rajouri Garden", "Dwarka", "Rohini", "Janakpuri", "Vasant Kunj", "Saket"]
  },
  {
    name: "Gurgaon",
    state: "Haryana",
    coordinates: { lat: 28.4595, lng: 77.0266 },
    bounds: { north: 28.5500, south: 28.3500, east: 77.1500, west: 76.9000 },
    areas: ["Cyber City", "DLF Phase 1", "DLF Phase 2", "Sector 14", "Golf Course Road", "MG Road", "Udyog Vihar", "Sohna Road"]
  },

  // Tamil Nadu
  {
    name: "Chennai",
    state: "Tamil Nadu",
    coordinates: { lat: 13.0827, lng: 80.2707 },
    bounds: { north: 13.2500, south: 12.9000, east: 80.3500, west: 80.1500 },
    areas: ["T. Nagar", "Anna Nagar", "Adyar", "Velachery", "OMR", "ECR", "Mylapore", "Nungambakkam", "Guindy", "Tambaram"]
  },

  // Telangana
  {
    name: "Hyderabad",
    state: "Telangana",
    coordinates: { lat: 17.3850, lng: 78.4867 },
    bounds: { north: 17.5500, south: 17.2000, east: 78.6500, west: 78.2500 },
    areas: ["Banjara Hills", "Jubilee Hills", "HITEC City", "Gachibowli", "Kondapur", "Madhapur", "Secunderabad", "Begumpet", "Ameerpet"]
  },

  // West Bengal
  {
    name: "Kolkata",
    state: "West Bengal",
    coordinates: { lat: 22.5726, lng: 88.3639 },
    bounds: { north: 22.6500, south: 22.4500, east: 88.4500, west: 88.2500 },
    areas: ["Park Street", "Salt Lake", "New Town", "Ballygunge", "Alipore", "Howrah", "Esplanade", "Gariahat", "Rajarhat"]
  },

  // Gujarat
  {
    name: "Ahmedabad",
    state: "Gujarat",
    coordinates: { lat: 23.0225, lng: 72.5714 },
    bounds: { north: 23.1500, south: 22.9000, east: 72.7000, west: 72.4500 },
    areas: ["Satellite", "Vastrapur", "Bopal", "Prahlad Nagar", "Navrangpura", "CG Road", "Maninagar", "Ghatlodia"]
  }
];

// Reverse geocoding service using multiple APIs for better coverage
export class LocationService {
  private static readonly GEOCODING_APIS = [
    {
      name: 'OpenStreetMap Nominatim',
      url: (lat: number, lng: number) => 
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`,
      parseResponse: (data: any) => ({
        area: data.address?.suburb || data.address?.neighbourhood || data.address?.hamlet || '',
        city: data.address?.city || data.address?.town || data.address?.village || '',
        state: data.address?.state || '',
        country: data.address?.country || ''
      })
    },
    {
      name: 'BigDataCloud',
      url: (lat: number, lng: number) => 
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
      parseResponse: (data: any) => ({
        area: data.locality || data.localityInfo?.administrative?.[3]?.name || '',
        city: data.city || data.localityInfo?.administrative?.[2]?.name || '',
        state: data.principalSubdivision || data.localityInfo?.administrative?.[1]?.name || '',
        country: data.countryName || ''
      })
    }
  ];

  static async getCurrentLocation(): Promise<LocationData | null> {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const locationData = await this.getLocationFromCoordinates(latitude, longitude);
          resolve(locationData);
        },
        (error) => {
          console.error("Geolocation error:", error);
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  }

  static async getLocationFromCoordinates(lat: number, lng: number): Promise<LocationData> {
    // Check if location is in India first
    const isInIndia = this.isLocationInIndia(lat, lng);
    
    if (!isInIndia) {
      return {
        coordinates: `${lat.toFixed(6)},${lng.toFixed(6)}`,
        area: "Unknown Area",
        city: "Unknown City", 
        state: "Unknown State",
        fullAddress: "Location outside India",
        isInIndia: false
      };
    }

    // Try to get detailed location using reverse geocoding
    const geocodedLocation = await this.reverseGeocode(lat, lng);
    
    if (geocodedLocation) {
      return {
        coordinates: `${lat.toFixed(6)},${lng.toFixed(6)}`,
        area: geocodedLocation.area || this.getAreaFromCoordinates(lat, lng),
        city: geocodedLocation.city || this.getCityFromCoordinates(lat, lng),
        state: geocodedLocation.state || this.getStateFromCoordinates(lat, lng),
        fullAddress: `${geocodedLocation.area || this.getAreaFromCoordinates(lat, lng)}, ${geocodedLocation.city || this.getCityFromCoordinates(lat, lng)}, ${geocodedLocation.state || this.getStateFromCoordinates(lat, lng)}`,
        isInIndia: true
      };
    }

    // Fallback to coordinate-based detection
    const city = this.getCityFromCoordinates(lat, lng);
    const state = this.getStateFromCoordinates(lat, lng);
    const area = this.getAreaFromCoordinates(lat, lng);

    return {
      coordinates: `${lat.toFixed(6)},${lng.toFixed(6)}`,
      area,
      city,
      state,
      fullAddress: `${area}, ${city}, ${state}`,
      isInIndia: true
    };
  }

  private static async reverseGeocode(lat: number, lng: number): Promise<any> {
    for (const api of this.GEOCODING_APIS) {
      try {
        const response = await fetch(api.url(lat, lng));
        if (response.ok) {
          const data = await response.json();
          const parsed = api.parseResponse(data);
          
          if (parsed.city && parsed.state) {
            return parsed;
          }
        }
      } catch (error) {
        console.warn(`${api.name} geocoding failed:`, error);
        continue;
      }
    }
    return null;
  }

  private static isLocationInIndia(lat: number, lng: number): boolean {
    // India's approximate boundaries
    const INDIA_BOUNDS = {
      north: 37.6,   // Kashmir
      south: 6.4,    // Kanyakumari  
      east: 97.25,   // Arunachal Pradesh
      west: 68.7     // Gujarat
    };

    return lat >= INDIA_BOUNDS.south && lat <= INDIA_BOUNDS.north &&
           lng >= INDIA_BOUNDS.west && lng <= INDIA_BOUNDS.east;
  }

  private static getCityFromCoordinates(lat: number, lng: number): string {
    for (const city of INDIAN_CITIES) {
      if (lat >= city.bounds.south && lat <= city.bounds.north &&
          lng >= city.bounds.west && lng <= city.bounds.east) {
        return city.name;
      }
    }
    
    // Fallback based on general regions
    if (lat >= 12.7 && lat <= 13.2 && lng >= 77.3 && lng <= 77.9) return "Bengaluru";
    if (lat >= 19.0 && lat <= 19.3 && lng >= 72.7 && lng <= 73.1) return "Mumbai";
    if (lat >= 28.4 && lat <= 28.9 && lng >= 76.8 && lng <= 77.3) return "New Delhi";
    if (lat >= 13.0 && lat <= 13.2 && lng >= 80.1 && lng <= 80.3) return "Chennai";
    if (lat >= 17.2 && lat <= 17.6 && lng >= 78.2 && lng <= 78.7) return "Hyderabad";
    if (lat >= 18.4 && lat <= 18.7 && lng >= 73.7 && lng <= 74.0) return "Pune";
    if (lat >= 22.4 && lat <= 22.7 && lng >= 88.2 && lng <= 88.5) return "Kolkata";
    
    return "Unknown City";
  }

  private static getStateFromCoordinates(lat: number, lng: number): string {
    // Karnataka
    if (lat >= 11.5 && lat <= 18.5 && lng >= 74.0 && lng <= 78.5) return "Karnataka";
    // Maharashtra  
    if (lat >= 15.6 && lat <= 22.0 && lng >= 72.6 && lng <= 80.9) return "Maharashtra";
    // Delhi
    if (lat >= 28.4 && lat <= 28.9 && lng >= 76.8 && lng <= 77.3) return "Delhi";
    // Tamil Nadu
    if (lat >= 8.0 && lat <= 13.5 && lng >= 76.2 && lng <= 80.3) return "Tamil Nadu";
    // Telangana
    if (lat >= 15.8 && lat <= 19.9 && lng >= 77.2 && lng <= 81.8) return "Telangana";
    // West Bengal
    if (lat >= 21.5 && lat <= 27.2 && lng >= 85.8 && lng <= 89.9) return "West Bengal";
    // Gujarat
    if (lat >= 20.1 && lat <= 24.7 && lng >= 68.2 && lng <= 74.5) return "Gujarat";
    // Haryana
    if (lat >= 27.6 && lat <= 30.9 && lng >= 74.4 && lng <= 77.6) return "Haryana";
    
    return "Unknown State";
  }

  private static getAreaFromCoordinates(lat: number, lng: number): string {
    const city = INDIAN_CITIES.find(city => 
      lat >= city.bounds.south && lat <= city.bounds.north &&
      lng >= city.bounds.west && lng <= city.bounds.east
    );

    if (city && city.areas.length > 0) {
      // Return a random area from the city for demo purposes
      // In a real app, you'd use more precise coordinate mapping
      return city.areas[Math.floor(Math.random() * city.areas.length)];
    }

    return "Central Area";
  }

  // Generate diverse Indian names and areas for leaderboard
  static generateIndianLeaderboardData(count: number = 30) {
    const indianNames = [
      "Rajesh Kumar", "Priya Sharma", "Sneha Reddy", "Arjun Nair", "Deepika Singh",
      "Vikram Patel", "Ananya Iyer", "Rohit Krishnan", "Kavya Rao", "Suresh Gowda",
      "Meera Joshi", "Ravi Shankar", "Pooja Hegde", "Kiran Kumar", "Lakshmi Nair",
      "Manoj Gowda", "Divya Rao", "Sanjay Reddy", "Neha Patel", "Ramesh Kumar",
      "Sowmya Iyer", "Gopal Singh", "Rashid Ahmed", "Varsha Joshi", "Harish Gowda",
      "Shweta Sharma", "Naveen Kumar", "Preethi Rao", "Sunil Reddy", "Amit Gupta"
    ];

    const allAreas: string[] = [];
    INDIAN_CITIES.forEach(city => {
      city.areas.forEach(area => {
        allAreas.push(`${area}, ${city.name}`);
      });
    });

    return Array.from({ length: count }, (_, index) => ({
      rank: index + 1,
      name: indianNames[index % indianNames.length],
      area: allAreas[Math.floor(Math.random() * allAreas.length)],
      points: Math.max(1000, 9000 - (index * 200) + Math.floor(Math.random() * 400)),
      reports: Math.max(10, 200 - (index * 5) + Math.floor(Math.random() * 20)),
      id: 100 + index
    }));
  }
}
