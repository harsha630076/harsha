import { useState, useRef, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import TopHUD from "@/components/layout/top-hud";
import BottomNavigation from "@/components/layout/bottom-navigation";
import FileUpload from "@/components/ui/file-upload";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Send, Camera, Image, RotateCcw, Check, X, FileText, AlertTriangle, Navigation, RefreshCw } from "lucide-react";
import { useLocation } from "wouter";
import { cordovaCamera } from "@/lib/cordova-camera";
import { firebaseRealtime } from "@/lib/firebase-realtime";
import { mobileFileManager } from "@/lib/mobile-camera";

const reportSchema = z.object({
  description: z.string().min(10, "Description must be at least 10 characters"),
  location: z.string().min(3, "Location is required"),
  coordinates: z.string().optional(),
  violationType: z.string().min(1, "Violation type is required"),
});

type ReportFormData = z.infer<typeof reportSchema>;

// Mock current user ID
const CURRENT_USER_ID = 1;

type ReportStep = 'selection' | 'camera' | 'preview' | 'form';

export default function Report() {
  const [location, setLocation] = useLocation();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [currentStep, setCurrentStep] = useState<ReportStep>('selection');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<string>('');
  const [userCoordinates, setUserCoordinates] = useState<string>('');
  const [isGettingLocation, setIsGettingLocation] = useState<boolean>(false);

  // Safe setters to ensure only strings are stored
  const setSafeUserLocation = (location: any) => {
    try {
      if (typeof location === 'string') {
        setUserLocation(location);
        console.log('✅ Location set successfully:', location);
      } else if (location && typeof location === 'object') {
        // If it's an object, try to extract meaningful string representation
        const locationStr = location.toString ? location.toString() : JSON.stringify(location);
        console.warn('⚠️ Location object received, converting to string:', location);
        setUserLocation(locationStr);

        // Log for production monitoring
        if (process.env.NODE_ENV === 'production') {
          // In production, you might want to send this to your analytics service
          console.error('Production Alert: Location object received instead of string', { location, converted: locationStr });
        }
      } else {
        console.warn('⚠️ Invalid location data, using fallback');
        setUserLocation('Unknown Location');
      }
    } catch (error) {
      console.error('❌ Error in setSafeUserLocation:', error);
      setUserLocation('Location Error');
    }
  };

  const setSafeUserCoordinates = (coordinates: any) => {
    if (typeof coordinates === 'string') {
      setUserCoordinates(coordinates);
    } else if (coordinates && typeof coordinates === 'object') {
      // If it's an object, try to extract meaningful string representation
      const coordStr = coordinates.toString ? coordinates.toString() : JSON.stringify(coordinates);
      console.warn('Coordinates object received, converting to string:', coordinates);
      setUserCoordinates(coordStr);
    } else {
      setUserCoordinates('');
    }
  };
  const [currentTime, setCurrentTime] = useState<string>('');
  const [showCameraOptions, setShowCameraOptions] = useState<boolean>(false);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Network connectivity monitoring
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast({
        title: "🌐 Back Online",
        description: "Internet connection restored. You can now submit reports.",
      });
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast({
        title: "📡 Offline Mode",
        description: "No internet connection. Reports will be saved locally and synced when online.",
        variant: "destructive",
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [toast]);

  const form = useForm<ReportFormData>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      description: "",
      location: typeof userLocation === 'string' ? userLocation : "",
      coordinates: typeof userCoordinates === 'string' ? userCoordinates : "",
      violationType: "",
    },
  });

  // India-wide location support - Major cities and areas
  const INDIA_MAJOR_CITIES = [
    // Karnataka
    'Bengaluru, Karnataka',
    'Mysuru, Karnataka',
    'Hubli, Karnataka',
    'Mangaluru, Karnataka',
    'Belagavi, Karnataka',
    'Davangere, Karnataka',
    'Ballari, Karnataka',
    'Vijayapura, Karnataka',
    'Shivamogga, Karnataka',
    'Tumakuru, Karnataka',

    // Maharashtra
    'Mumbai, Maharashtra',
    'Pune, Maharashtra',
    'Nagpur, Maharashtra',
    'Nashik, Maharashtra',
    'Aurangabad, Maharashtra',
    'Solapur, Maharashtra',
    'Amravati, Maharashtra',
    'Kolhapur, Maharashtra',
    'Sangli, Maharashtra',
    'Akola, Maharashtra',

    // Delhi NCR
    'New Delhi, Delhi',
    'Gurgaon, Haryana',
    'Noida, Uttar Pradesh',
    'Faridabad, Haryana',
    'Ghaziabad, Uttar Pradesh',

    // Tamil Nadu
    'Chennai, Tamil Nadu',
    'Coimbatore, Tamil Nadu',
    'Madurai, Tamil Nadu',
    'Tiruchirappalli, Tamil Nadu',
    'Salem, Tamil Nadu',
    'Tirunelveli, Tamil Nadu',
    'Erode, Tamil Nadu',
    'Vellore, Tamil Nadu',

    // Telangana & Andhra Pradesh
    'Hyderabad, Telangana',
    'Warangal, Telangana',
    'Visakhapatnam, Andhra Pradesh',
    'Vijayawada, Andhra Pradesh',
    'Guntur, Andhra Pradesh',
    'Nellore, Andhra Pradesh',
    'Kurnool, Andhra Pradesh',
    'Rajahmundry, Andhra Pradesh',

    // Kerala
    'Kochi, Kerala',
    'Thiruvananthapuram, Kerala',
    'Kozhikode, Kerala',
    'Thrissur, Kerala',
    'Kollam, Kerala',
    'Palakkad, Kerala',
    'Alappuzha, Kerala',
    'Kannur, Kerala',

    // West Bengal
    'Kolkata, West Bengal',
    'Howrah, West Bengal',
    'Durgapur, West Bengal',
    'Asansol, West Bengal',
    'Siliguri, West Bengal',

    // Gujarat
    'Ahmedabad, Gujarat',
    'Surat, Gujarat',
    'Vadodara, Gujarat',
    'Rajkot, Gujarat',
    'Bhavnagar, Gujarat',
    'Jamnagar, Gujarat',
    'Gandhinagar, Gujarat',

    // Rajasthan
    'Jaipur, Rajasthan',
    'Jodhpur, Rajasthan',
    'Udaipur, Rajasthan',
    'Kota, Rajasthan',
    'Bikaner, Rajasthan',
    'Ajmer, Rajasthan',

    // Madhya Pradesh
    'Bhopal, Madhya Pradesh',
    'Indore, Madhya Pradesh',
    'Gwalior, Madhya Pradesh',
    'Jabalpur, Madhya Pradesh',
    'Ujjain, Madhya Pradesh',

    // Uttar Pradesh
    'Lucknow, Uttar Pradesh',
    'Kanpur, Uttar Pradesh',
    'Agra, Uttar Pradesh',
    'Varanasi, Uttar Pradesh',
    'Meerut, Uttar Pradesh',
    'Allahabad, Uttar Pradesh',

    // Punjab & Haryana
    'Chandigarh, Punjab',
    'Ludhiana, Punjab',
    'Amritsar, Punjab',
    'Jalandhar, Punjab',
    'Patiala, Punjab',
    'Bathinda, Punjab',

    // Other major cities
    'Bhubaneswar, Odisha',
    'Raipur, Chhattisgarh',
    'Ranchi, Jharkhand',
    'Patna, Bihar',
    'Guwahati, Assam',
    'Dehradun, Uttarakhand',
    'Shimla, Himachal Pradesh',
    'Jammu, Jammu and Kashmir',
    'Srinagar, Jammu and Kashmir',
    'Panaji, Goa'
  ];

  // Get location name from coordinates using reverse geocoding
  const getLocationFromCoordinates = async (lat: number, lng: number): Promise<string> => {
    try {
      console.log(`🔍 Reverse geocoding coordinates: ${lat}, ${lng}`);

      // Try multiple free reverse geocoding services for better coverage
      const geocodingServices = [
        // OpenStreetMap Nominatim (free, no API key required)
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
        // Backup service
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`
      ];

      for (const serviceUrl of geocodingServices) {
        try {
          console.log(`🌐 Trying geocoding service: ${serviceUrl.split('?')[0]}`);

          const response = await fetch(serviceUrl, {
            method: 'GET',
            headers: {
              'User-Agent': 'iPolice-TrafficGuardian/1.0'
            }
          });

          if (!response.ok) {
            console.warn(`❌ Geocoding service failed: ${response.status}`);
            continue;
          }

          const data = await response.json();
          console.log('📍 Geocoding response:', data);

          let locationName = '';

          // Handle OpenStreetMap Nominatim response
          if (data.display_name) {
            const address = data.address || {};
            const parts = [];

            // Build location name from address components
            if (address.neighbourhood || address.suburb || address.locality) {
              parts.push(address.neighbourhood || address.suburb || address.locality);
            }
            if (address.city || address.town || address.village) {
              parts.push(address.city || address.town || address.village);
            }
            if (address.state) {
              parts.push(address.state);
            }

            locationName = parts.length > 0 ? parts.join(', ') : data.display_name.split(',').slice(0, 2).join(',').trim();
          }
          // Handle BigDataCloud response
          else if (data.locality || data.city) {
            const parts = [];
            if (data.locality) parts.push(data.locality);
            if (data.city) parts.push(data.city);
            if (data.principalSubdivision) parts.push(data.principalSubdivision);
            locationName = parts.join(', ');
          }

          if (locationName && locationName.length > 0) {
            console.log(`✅ Location found: ${locationName}`);
            return locationName;
          }
        } catch (serviceError) {
          console.warn(`⚠️ Geocoding service error:`, serviceError);
          continue;
        }
      }

      // Fallback to coordinate-based detection for major Indian cities
      console.log('🏙️ Using fallback city detection...');
      if (lat >= 12.7 && lat <= 13.2 && lng >= 77.3 && lng <= 77.9) {
        return 'Koramangala, Bengaluru, Karnataka';
      } else if (lat >= 19.0 && lat <= 19.3 && lng >= 72.7 && lng <= 73.1) {
        return 'Andheri, Mumbai, Maharashtra';
      } else if (lat >= 28.4 && lat <= 28.9 && lng >= 76.8 && lng <= 77.3) {
        return 'Connaught Place, New Delhi, Delhi';
      } else if (lat >= 13.0 && lat <= 13.2 && lng >= 80.1 && lng <= 80.3) {
        return 'T. Nagar, Chennai, Tamil Nadu';
      } else if (lat >= 17.3 && lat <= 17.5 && lng >= 78.3 && lng <= 78.6) {
        return 'Banjara Hills, Hyderabad, Telangana';
      } else if (lat >= 18.4 && lat <= 18.7 && lng >= 73.7 && lng <= 74.0) {
        return 'Koregaon Park, Pune, Maharashtra';
      } else if (lat >= 22.4 && lat <= 22.8 && lng >= 88.2 && lng <= 88.5) {
        return 'Park Street, Kolkata, West Bengal';
      } else if (lat >= 23.0 && lat <= 23.3 && lng >= 72.4 && lng <= 72.7) {
        return 'Satellite, Ahmedabad, Gujarat';
      } else if (lat >= 26.8 && lat <= 27.0 && lng >= 75.6 && lng <= 75.9) {
        return 'Pink City, Jaipur, Rajasthan';
      } else if (lat >= 9.9 && lat <= 10.1 && lng >= 76.2 && lng <= 76.4) {
        return 'Marine Drive, Kochi, Kerala';
      } else {
        // Generic area name for unknown locations
        return `Area near ${lat.toFixed(3)}°N, ${lng.toFixed(3)}°E, India`;
      }
    } catch (error) {
      console.error('❌ Error getting location from coordinates:', error);
      return `Area near ${lat.toFixed(3)}°N, ${lng.toFixed(3)}°E, India`;
    }
  };

  // Define getCurrentLocation function outside useEffect so it can be reused
  const getCurrentLocation = async () => {
      if (navigator.geolocation) {
        setIsGettingLocation(true);
        const startTime = performance.now();
        console.log('🌍 Starting location detection...');

        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const endTime = performance.now();
              const detectionTime = Math.round(endTime - startTime);
              console.log(`📍 Location detected in ${detectionTime}ms:`, position);

              const { latitude, longitude } = position.coords;

              // Ensure coordinates are numbers
              if (typeof latitude !== 'number' || typeof longitude !== 'number') {
                throw new Error('Invalid coordinates received');
              }

              // Accept any location in India (no restrictions)
              const coordinates = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
              setSafeUserCoordinates(coordinates);

              // Get location name from coordinates
              const locationName = await getLocationFromCoordinates(latitude, longitude);

              // Use safe setter to ensure string
              setSafeUserLocation(locationName);

              toast({
                title: "Location Detected",
                description: `Location detected: ${locationName}`,
              });
              setIsGettingLocation(false);
            } catch (error) {
              console.error('Error processing location:', error);
              // Fallback to default location
              const defaultArea = 'New Delhi, Delhi';
              const defaultCoords = '28.6139, 77.2090';
              setSafeUserLocation(defaultArea);
              setSafeUserCoordinates(defaultCoords);

              toast({
                title: "Location Processing Error",
                description: "Using default location. You can update it manually.",
                variant: "default",
              });
              setIsGettingLocation(false);
            }
          },
          (error) => {
            console.error('Error getting location:', error);

            // Fallback to default location (can be any major Indian city)
            const defaultArea = 'New Delhi, Delhi';
            const defaultCoords = '28.6139, 77.2090'; // New Delhi coordinates
            setSafeUserLocation(defaultArea);
            setSafeUserCoordinates(defaultCoords);

            toast({
              title: "Location Access Required",
              description: "Using default location. You can update it manually or enable location access.",
              variant: "default",
            });
            setIsGettingLocation(false);
          }
        );
      } else {
        // Geolocation not supported - use default location
        const defaultArea = 'New Delhi, Delhi';
        const defaultCoords = '28.6139, 77.2090';
        setSafeUserLocation(defaultArea);
        setSafeUserCoordinates(defaultCoords);
        
        toast({
          title: "Geolocation Not Supported",
          description: "Using default location. You can update it manually.",
        });
        setIsGettingLocation(false);
      }
    };

  // Get current time and location on component mount
  useEffect(() => {
    const getCurrentTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString());
    };

    getCurrentTime();
    getCurrentLocation();
  }, []);

  // Update form location and coordinates when they change
  useEffect(() => {
    if (userLocation && typeof userLocation === 'string') {
      form.setValue('location', userLocation);
    }
  }, [userLocation, form]);

  useEffect(() => {
    if (userCoordinates && typeof userCoordinates === 'string') {
      form.setValue('coordinates', userCoordinates);
    }
  }, [userCoordinates, form]);

  // Auto-detect location when camera is opened or image is captured
  useEffect(() => {
    if (showCameraOptions || capturedImage || selectedFile) {
      console.log('📸 Camera/image activity detected, refreshing location...');

      // Add a small delay to ensure camera permissions are handled first
      const locationTimer = setTimeout(() => {
        getCurrentLocation();
      }, 500);

      return () => clearTimeout(locationTimer);
    }
  }, [showCameraOptions, capturedImage, selectedFile]);

  const startCamera = async () => {
    try {
      console.log('Starting camera capture with Cordova...');
      const imageDataUrl = await cordovaCamera.capturePhoto();
      
      if (imageDataUrl) {
        // Set the captured image directly
        setCapturedImage(imageDataUrl);
        setCurrentStep('preview');
        
        // Create file from base64 data
        try {
          const base64Data = imageDataUrl.split(',')[1] || imageDataUrl;
          const byteCharacters = atob(base64Data);
          const byteNumbers = new Array(byteCharacters.length);
          for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
          }
          const byteArray = new Uint8Array(byteNumbers);
          const blob = new Blob([byteArray], { type: 'image/jpeg' });
          const file = new File([blob], 'evidence.jpg', { type: 'image/jpeg' });
          setSelectedFile(file);
        } catch (conversionError) {
          console.warn("Direct file conversion failed, using base64 string:", conversionError);
          // Create a minimal file for form submission
          const mockFile = new File([''], 'evidence.jpg', { type: 'image/jpeg' });
          setSelectedFile(mockFile);
        }
        
        toast({
          title: "Photo Captured",
          description: "Photo captured successfully. Add details to complete your report.",
        });
      } else {
        throw new Error('No image captured');
      }
    } catch (error) {
      console.error('Camera error:', error);
      toast({
        title: "Camera Error",
        description: `Unable to capture photo: ${(error as Error).message}. Please try selecting from gallery.`,
        variant: "destructive",
      });
    }
  };

  const openGallery = async () => {
    try {
      console.log('Opening gallery with Cordova fallback...');
      const imageDataUrl = await cordovaCamera.selectPhoto();
      
      if (imageDataUrl) {
        // Set the captured image directly  
        setCapturedImage(imageDataUrl);
        setCurrentStep('preview');
        
        // Create file from base64 data
        try {
          const base64Data = imageDataUrl.split(',')[1] || imageDataUrl;
          const byteCharacters = atob(base64Data);
          const byteNumbers = new Array(byteCharacters.length);
          for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
          }
          const byteArray = new Uint8Array(byteNumbers);
          const blob = new Blob([byteArray], { type: 'image/jpeg' });
          const file = new File([blob], 'evidence.jpg', { type: 'image/jpeg' });
          setSelectedFile(file);
        } catch (conversionError) {
          console.warn("File conversion failed, using base64 string:", conversionError);
          const mockFile = new File([''], 'evidence.jpg', { type: 'image/jpeg' });
          setSelectedFile(mockFile);
        }
        
        toast({
          title: "Image Selected", 
          description: "Image selected from gallery",
        });
      }
    } catch (error) {
      console.error('Gallery access error:', error);
      toast({
        title: "Gallery Error",
        description: "Unable to access gallery",
        variant: "destructive",
      });
    }
  };

  // Check URL parameters for auto-triggering camera or gallery
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const cameraParam = urlParams.get('camera');
    const galleryParam = urlParams.get('gallery');

    // Check for image from home page camera/gallery
    const reportImage = sessionStorage.getItem('reportImage');
    const reportLocation = sessionStorage.getItem('reportLocation');
    const reportCoordinates = sessionStorage.getItem('reportCoordinates');

    if (reportImage) {
      // Image was captured/selected from home page
      setCapturedImage(reportImage);
      setCurrentStep('preview');

      // Set location data if available
      if (reportLocation) {
        setUserLocation(reportLocation);
        form.setValue('location', reportLocation);
      }
      if (reportCoordinates) {
        setUserCoordinates(reportCoordinates);
        form.setValue('coordinates', reportCoordinates);
      }

      // Clear session storage
      sessionStorage.removeItem('reportImage');
      sessionStorage.removeItem('reportLocation');
      sessionStorage.removeItem('reportCoordinates');

      return; // Don't process URL parameters if we have image from home page
    }

    if (cameraParam === 'true') {
      // Auto-start camera
      startCamera();
      // Clear URL parameters
      window.history.replaceState({}, '', '/report');
    } else if (galleryParam === 'true') {
      // Check if file was selected from gallery
      const fileData = sessionStorage.getItem('selectedFile');
      if (fileData) {
        try {
          const { name, type, data } = JSON.parse(fileData);
          // Convert base64 back to file
          fetch(data)
            .then(res => res.blob())
            .then(blob => {
              const file = new File([blob], name, { type });
              setSelectedFile(file);
              setCurrentStep('form');
            });
          // Clear session storage
          sessionStorage.removeItem('selectedFile');
        } catch (error) {
          console.error('Error processing gallery file:', error);
        }
      } else {
        // Fallback: open gallery if no file in session storage
        setTimeout(() => openGallery(), 100);
      }
      // Clear URL parameters
      window.history.replaceState({}, '', '/report');
    }
  }, []);

  // Auto-show overlay when on report page and no file selected (only if not coming from home page)
  useEffect(() => {
    if (currentStep === 'selection' && !selectedFile && !capturedImage) {
      // Check if we came from home page (would have session storage)
      const reportImage = sessionStorage.getItem('reportImage');
      if (!reportImage) {
        const timer = setTimeout(() => {
          setShowCameraOptions(true);
        }, 500); // Small delay for better UX
        return () => clearTimeout(timer);
      }
    }
  }, [currentStep, selectedFile, capturedImage]);

  const selectFromGallery = async () => {
    try {
      console.log('Selecting photo from gallery...');
      const imageDataUrl = await cordovaCamera.selectPhoto();
      
      if (imageDataUrl) {
        // Convert to File object for form submission
        const response = await fetch(imageDataUrl);
        const blob = await response.blob();
        const file = new File([blob], 'evidence.jpg', { type: 'image/jpeg' });
        
        setSelectedFile(file);
        setCapturedImage(imageDataUrl);
        setCurrentStep('preview');
        
        toast({
          title: "Photo Selected",
          description: "Photo selected from gallery. Add details to complete your report.",
        });
      } else {
        throw new Error('No image selected');
      }
    } catch (error) {
      console.error('Gallery selection error:', error);
      toast({
        title: "Gallery Error",
        description: `Unable to select photo: ${(error as Error).message}`,
        variant: "destructive",
      });
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    startCamera();
  };

  const usePhoto = async () => {
    if (capturedImage) {
      try {
        // Use mobile file manager to convert base64 to file
        const file = await mobileFileManager.base64ToFile(capturedImage, `violation-${Date.now()}.jpg`);
        setSelectedFile(file);
        setCurrentStep('form');
      } catch (error) {
        console.error('Error converting captured image:', error);
        toast({
          title: "Image Error",
          description: "Failed to process captured image. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        // Compress image for mobile storage
        const compressedFile = await mobileFileManager.compressImage(file);
        setSelectedFile(compressedFile);
        setCurrentStep('form');
      } catch (error) {
        console.error('Error processing selected file:', error);
        // Use original file if compression fails
        setSelectedFile(file);
        setCurrentStep('form');
      }
    }
  };

  const goBack = () => {
    if (currentStep === 'camera') {
      // Stop camera stream using mobile file manager
      const stream = videoRef.current?.srcObject as MediaStream;
      mobileFileManager.stopCameraStream(stream);
    }
    setCurrentStep('selection');
    setCapturedImage(null);
    setSelectedFile(null);
  };

  const createReportMutation = useMutation({
    mutationFn: async (data: ReportFormData) => {
      // Process media file for Firebase storage
      let mediaUrl = '';
      let mediaType = '';
      
      if (selectedFile) {
        try {
          // Compress image for mobile storage
          const compressedFile = await mobileFileManager.compressImage(selectedFile);
          // Convert to base64 for Firebase storage
          const base64Data = await mobileFileManager.fileToBase64(compressedFile);
          mediaUrl = base64Data;
          mediaType = compressedFile.type.startsWith('image/') ? 'image' : 'video';
        } catch (error) {
          console.warn('Failed to process media file:', error);
        }
      }

      // Use Firebase Realtime Database instead of mobile storage
      const report = await firebaseRealtime.createReport({
        title: "Traffic Violation Report Details",
        description: data.description,
        location: data.location,
        coordinates: data.coordinates,
        violationType: data.violationType,
        userId: CURRENT_USER_ID,
        mediaUrl,
        mediaType,
        verificationStatus: 'pending',
        timestamp: new Date().toISOString(),
        status: 'pending',
      });
      
      return report;
    },
    onSuccess: () => {
      toast({
        title: "Report Submitted",
        description: "Your violation report has been saved successfully.",
      });
      
      // Invalidate and refetch relevant queries
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      queryClient.invalidateQueries({ queryKey: ["/api/users", CURRENT_USER_ID, "stats"] });
      
      // Reset form and navigate to view reports
      form.reset();
      setSelectedFile(null);
      setCapturedImage(null);
      setCurrentStep('selection');
      setLocation("/view-reports");
    },
    onError: (error) => {
      console.error('Report submission error:', error);
      toast({
        title: "Error",
        description: "Failed to submit report. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ReportFormData) => {
    createReportMutation.mutate(data);
  };

  // Violation types with Indian context and bilingual support
  const violationTypes = [
    { value: "parking", label: "🚗 Illegal Parking / गलत पार्किंग" },
    { value: "signal", label: "🚦 Signal Violation / सिग्नल उल्लंघन" },
    { value: "speeding", label: "⚡ Over Speeding / तेज़ रफ़्तार" },
    { value: "lane", label: "🛣️ Wrong Lane / गलत लेन" },
    { value: "helmet", label: "🪖 No Helmet / हेलमेट नहीं" },
    { value: "seatbelt", label: "🔒 No Seatbelt / सीटबेल्ट नहीं" },
    { value: "phone", label: "📱 Phone While Driving / ड्राइविंग के दौरान फोन" },
    { value: "triple_riding", label: "🏍️ Triple Riding / तीन लोग बाइक पर" },
    { value: "wrong_side", label: "↔️ Wrong Side Driving / गलत दिशा में गाड़ी" },
    { value: "documents", label: "📄 Missing Documents / दस्तावेज़ नहीं" },
    { value: "noise", label: "🔊 Noise Pollution / ध्वनि प्रदूषण" },
    { value: "other", label: "⚠️ Other Violation / अन्य उल्लंघन" },
  ];

  // Render different steps
  const renderSelection = () => (
    <div className="px-4 py-6 flex flex-col justify-center items-center min-h-[calc(100vh-160px)]">
      <div className="text-center py-8">
        <AlertTriangle className="h-24 w-24 mx-auto text-red-500 mb-6" />
        <h1 className="text-2xl font-bold text-gray-800 mb-3">Report Traffic Violation</h1>
        <p className="text-gray-600 text-lg mb-2">Help make Indian roads safer 🇮🇳</p>
        <p className="text-gray-500 text-sm">Available across all major Indian cities</p>
        {!isOnline && (
          <p className="text-orange-500 text-xs mt-2 bg-orange-50 px-3 py-1 rounded-full">
            📡 Offline Mode - Reports will sync when online
          </p>
        )}
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );

  const renderCamera = () => (
    <div className="relative h-screen bg-black">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
        onLoadedMetadata={() => {
          console.log('Video metadata loaded');
        }}
        onError={(e) => {
          console.error('Video error:', e);
          toast({
            title: "Video Error",
            description: "There was an issue with the camera feed.",
            variant: "destructive",
          });
        }}
      />
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Camera Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top overlay */}
        <div className="bg-black/30 text-white p-4 text-center">
          <p className="text-sm">Position the violation in the frame and tap to capture</p>
        </div>
      </div>
      
      {/* Camera Controls */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center space-x-6">
        <Button
          onClick={goBack}
          variant="outline"
          size="lg"
          className="bg-white/90 border-white text-gray-800 hover:bg-white pointer-events-auto"
        >
          <X className="h-5 w-5" />
        </Button>
        
        <Button
          onClick={capturePhoto}
          size="lg"
          className="w-16 h-16 rounded-full bg-white border-4 border-gray-300 hover:bg-gray-100 pointer-events-auto shadow-xl"
        >
          <div className="w-12 h-12 rounded-full bg-white border-2 border-gray-400"></div>
        </Button>
        
        <Button
          onClick={() => {
            // Switch camera if available
            toast({
              title: "Camera Switch",
              description: "Camera switching not available in this device.",
            });
          }}
          variant="outline"
          size="lg"
          className="bg-white/90 border-white text-gray-800 hover:bg-white pointer-events-auto"
        >
          <RotateCcw className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );

  const renderPreview = () => (
    <div className="relative h-screen">
      {capturedImage && (
        <img
          src={capturedImage}
          alt="Captured"
          className="w-full h-full object-cover"
        />
      )}
      
      {/* Preview Controls */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center space-x-6">
        <Button
          onClick={retakePhoto}
          variant="outline"
          size="lg"
          className="bg-white/90 border-white text-gray-800 hover:bg-white flex items-center space-x-2"
        >
          <RotateCcw className="h-5 w-5" />
          <span>Retake</span>
        </Button>
        
        <Button
          onClick={usePhoto}
          size="lg"
          className="bg-[#115cc5] hover:bg-[#0d4a9f] text-white flex items-center space-x-2"
        >
          <Check className="h-5 w-5" />
          <span>Use Photo</span>
        </Button>
      </div>
    </div>
  );

  const renderForm = () => (
    <div className="px-4 py-6">
      <Card className="border border-gray-100 shadow-md">
        <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-t-lg">
          <CardTitle className="text-xl font-semibold flex items-center">
            <FileText className="h-6 w-6 mr-2" />
            Report Details
          </CardTitle>
          {currentTime && (
            <p className="text-green-100">Time: {currentTime}</p>
          )}
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Evidence Thumbnail */}
              {selectedFile && (
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Evidence</label>
                  <div className="relative">
                    {selectedFile.type.startsWith('image/') ? (
                      <img
                        src={URL.createObjectURL(selectedFile)}
                        alt="Evidence"
                        className="w-full h-48 object-cover rounded-lg border border-gray-200"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                        <div className="text-center">
                          <Camera className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-600">Video Evidence</p>
                          <p className="text-xs text-gray-500">{selectedFile.name}</p>
                        </div>
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
                      <Check className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              )}

              {/* Location */}
              {selectedFile && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center text-orange-700">
                          <MapPin className="h-4 w-4 mr-1" />
                          Area Name
                          {isGettingLocation && (
                            <span className="ml-2 text-xs text-orange-500 flex items-center">
                              <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                              Getting area name...
                            </span>
                          )}
                        </FormLabel>
                        <FormControl>
                          <div className="space-y-2">
                            <Input
                              placeholder="Enter location (e.g., Mumbai, Maharashtra)"
                              {...field}
                              className="border-orange-200 focus:border-orange-400"
                              list="india-cities"
                            />
                            <datalist id="india-cities">
                              {INDIA_MAJOR_CITIES.map((city, index) => (
                                <option key={index} value={city} />
                              ))}
                            </datalist>
                            <p className="text-xs text-orange-600">
                              iPolice is available across India. Select your city or enter manually.
                            </p>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {/* Coordinates Display with Refresh Button */}
                  {userCoordinates && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <label className="flex items-center text-sm font-medium text-orange-700">
                          <Navigation className="h-4 w-4 mr-1" />
                          GPS Coordinates
                        </label>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={getCurrentLocation}
                          disabled={isGettingLocation}
                          className="h-6 px-2 text-xs text-orange-600 hover:text-orange-700 hover:bg-orange-100 disabled:opacity-50"
                        >
                          <RefreshCw className={`h-3 w-3 mr-1 ${isGettingLocation ? 'animate-spin' : ''}`} />
                          {isGettingLocation ? 'Getting...' : 'Refresh'}
                        </Button>
                      </div>
                      <p className="text-sm text-orange-600 font-mono">
                        {typeof userCoordinates === 'string' ? userCoordinates : 'Invalid coordinates'}
                      </p>
                      <p className="text-xs text-orange-500 mt-1">
                        📍 Auto-updated when using camera
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Violation Type */}
              <FormField
                control={form.control}
                name="violationType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-red-700">
                      <AlertTriangle className="h-4 w-4 mr-1" />
                      Violation Type
                    </FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="border-red-200 focus:border-red-400">
                          <SelectValue placeholder="Select violation type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {violationTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-blue-700">
                      <FileText className="h-4 w-4 mr-1" />
                      Description
                    </FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Describe what happened in detail"
                        className="min-h-[100px] border-blue-200 focus:border-blue-400"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full bg-[var(--police-blue)] hover:bg-[var(--police-light)]"
                disabled={createReportMutation.isPending}
              >
                {createReportMutation.isPending ? (
                  "Submitting..."
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Report
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <TopHUD />
      
      <main className="max-w-md mx-auto bg-white min-h-screen pb-20">
        {currentStep === 'selection' && renderSelection()}
        {currentStep === 'camera' && renderCamera()}
        {currentStep === 'preview' && renderPreview()}
        {currentStep === 'form' && renderForm()}
      </main>

      {/* Camera Options Overlay - Fixed Centered Position */}
      {showCameraOptions && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowCameraOptions(false)}
        >
          <div 
            className="w-full max-w-sm bg-white rounded-3xl shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle Bar */}
            <div className="flex justify-center pt-4 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
            </div>
            
            <div className="px-6 pb-8">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Add Evidence
                </h3>
                <p className="text-sm text-gray-600">
                  Choose how to provide evidence for your report
                </p>
              </div>
              
              <div className="space-y-4">
                <Button
                  onClick={() => {
                    setShowCameraOptions(false);
                    startCamera();
                  }}
                  className="w-full h-16 text-lg bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white flex items-center justify-between px-6 shadow-xl rounded-2xl transform hover:scale-[1.02] transition-all duration-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Camera className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">Open Camera</div>
                      <div className="text-xs text-blue-100 opacity-90">Capture live evidence</div>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Button>
                
                <Button
                  onClick={() => {
                    setShowCameraOptions(false);
                    openGallery();
                  }}
                  variant="outline"
                  className="w-full h-16 text-lg border-2 border-purple-300/40 bg-gradient-to-br from-purple-50 via-purple-100 to-pink-50 hover:from-purple-100 hover:via-purple-150 hover:to-pink-100 text-purple-800 flex items-center justify-between px-6 rounded-2xl transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-200/60 rounded-full flex items-center justify-center">
                      <Image className="h-6 w-6 text-purple-700" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-purple-800">Open Gallery</div>
                      <div className="text-xs text-purple-600 opacity-80">Select existing photos</div>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-purple-200/40 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-purple-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation />
    </div>
  );
}
