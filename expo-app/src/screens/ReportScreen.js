import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Camera } from 'expo-camera';
import * as Location from 'expo-location';
import * as MediaLibrary from 'expo-media-library';
import FirebaseService from '../services/FirebaseService';

const { width, height } = Dimensions.get('window');

export default function ReportScreen({ navigation }) {
  const [step, setStep] = useState('selection'); // selection, camera, preview, form
  const [hasPermission, setHasPermission] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [locationText, setLocationText] = useState('');
  const [description, setDescription] = useState('');
  const [violationType, setViolationType] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const cameraRef = useRef();

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
      
      const locationStatus = await Location.requestForegroundPermissionsAsync();
      if (locationStatus.status === 'granted') {
        getCurrentLocation();
      }
    })();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const location = await Location.getCurrentPositionAsync({});
      setLocation(location);
      
      // Reverse geocode to get address
      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
      
      if (reverseGeocode.length > 0) {
        const address = reverseGeocode[0];
        const locationString = `${address.street || ''} ${address.city || ''}, ${address.region || ''}`.trim();
        setLocationText(locationString || 'Location not detected');
      }
    } catch (error) {
      console.error('Error getting location:', error);
      setLocationText('Location not detected'); // Default fallback
    }
  };

  const violationTypes = [
    { id: 'speeding', label: 'Speeding', icon: '🏃‍♂️' },
    { id: 'wrong_parking', label: 'Wrong Parking', icon: '🚗' },
    { id: 'signal_jump', label: 'Signal Jumping', icon: '🚦' },
    { id: 'wrong_lane', label: 'Wrong Lane', icon: '↔️' },
    { id: 'no_helmet', label: 'No Helmet', icon: '🏍️' },
    { id: 'other', label: 'Other', icon: '⚠️' },
  ];

  const handleViolationSelect = (type) => {
    setViolationType(type.id);
    setStep('camera');
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 0.8,
          base64: false,
        });
        setCapturedImage(photo.uri);
        setStep('preview');
      } catch (error) {
        console.error('Error taking picture:', error);
        Alert.alert('Error', 'Failed to take picture. Please try again.');
      }
    }
  };

  const retakePicture = () => {
    setCapturedImage(null);
    setStep('camera');
  };

  const proceedToForm = () => {
    setStep('form');
  };

  const submitReport = async () => {
    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a description for the violation.');
      return;
    }

    if (!locationText.trim()) {
      Alert.alert('Error', 'Location is required.');
      return;
    }

    setIsSubmitting(true);

    try {
      const reportData = {
        userId: '1', // Mock user ID
        description: description.trim(),
        location: locationText.trim(),
        violationType,
        coordinates: location ? `${location.coords.latitude},${location.coords.longitude}` : '',
        imageUri: capturedImage,
        verified: false,
        createdAt: new Date().toISOString(),
      };

      const result = await FirebaseService.createReport(reportData);

      if (result.success) {
        Alert.alert(
          'Success!',
          'Your report has been submitted successfully. Thank you for helping make Bengaluru safer!',
          [
            {
              text: 'OK',
              onPress: () => {
                // Reset form
                setStep('selection');
                setCapturedImage(null);
                setDescription('');
                setViolationType('');
                navigation.goBack();
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', 'Failed to submit report. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting report:', error);
      Alert.alert('Error', 'An error occurred while submitting your report.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderViolationSelection = () => (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report Violation</Text>
        <View style={styles.placeholder} />
      </View>
      
      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Select Violation Type</Text>
        <Text style={styles.sectionSubtitle}>
          Choose the type of traffic violation you want to report
        </Text>
        
        <View style={styles.violationGrid}>
          {violationTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={styles.violationCard}
              onPress={() => handleViolationSelect(type)}
            >
              <Text style={styles.violationIcon}>{type.icon}</Text>
              <Text style={styles.violationLabel}>{type.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );

  const renderCamera = () => {
    if (hasPermission === null) {
      return <View />;
    }
    if (hasPermission === false) {
      return (
        <View style={styles.container}>
          <Text style={styles.noAccessText}>No access to camera</Text>
        </View>
      );
    }

    return (
      <View style={styles.cameraContainer}>
        <StatusBar style="light" />
        <Camera style={styles.camera} type={Camera.Constants.Type.back} ref={cameraRef}>
          <View style={styles.cameraOverlay}>
            <View style={styles.cameraHeader}>
              <TouchableOpacity onPress={() => setStep('selection')} style={styles.cameraBackButton}>
                <Text style={styles.cameraBackText}>← Back</Text>
              </TouchableOpacity>
              <Text style={styles.cameraTitle}>Take Photo</Text>
              <View style={styles.placeholder} />
            </View>
            
            <View style={styles.cameraFooter}>
              <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
                <View style={styles.captureButtonInner} />
              </TouchableOpacity>
            </View>
          </View>
        </Camera>
      </View>
    );
  };

  const renderPreview = () => (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <TouchableOpacity onPress={retakePicture} style={styles.backButton}>
          <Text style={styles.backText}>← Retake</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Review Photo</Text>
        <TouchableOpacity onPress={proceedToForm} style={styles.nextButton}>
          <Text style={styles.nextText}>Next →</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.previewContainer}>
        <Image source={{ uri: capturedImage }} style={styles.previewImage} />
      </View>
    </View>
  );

  const renderForm = () => (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setStep('preview')} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report Details</Text>
        <View style={styles.placeholder} />
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.formSection}>
          <Text style={styles.inputLabel}>Violation Type</Text>
          <Text style={styles.selectedViolation}>
            {violationTypes.find(v => v.id === violationType)?.label || 'Unknown'}
          </Text>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.inputLabel}>Location</Text>
          <TextInput
            style={styles.textInput}
            value={locationText}
            onChangeText={setLocationText}
            placeholder="Enter location details"
            multiline
          />
        </View>

        <View style={styles.formSection}>
          <Text style={styles.inputLabel}>Description *</Text>
          <TextInput
            style={[styles.textInput, styles.descriptionInput]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe what you observed... (e.g., Vehicle running red light, License plate visible, Time of incident)"
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity
          style={[styles.submitButton, isSubmitting && styles.disabledButton]}
          onPress={submitReport}
          disabled={isSubmitting}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Submitting...' : 'Submit Report'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );

  switch (step) {
    case 'selection':
      return renderViolationSelection();
    case 'camera':
      return renderCamera();
    case 'preview':
      return renderPreview();
    case 'form':
      return renderForm();
    default:
      return renderViolationSelection();
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#1e40af',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    paddingVertical: 8,
  },
  nextButton: {
    paddingVertical: 8,
  },
  backText: {
    color: '#ffffff',
    fontSize: 16,
  },
  nextText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  placeholder: {
    width: 60,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 24,
  },
  violationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  violationCard: {
    width: (width - 60) / 2,
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  violationIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  violationLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1f2937',
    textAlign: 'center',
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cameraHeader: {
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  cameraBackButton: {
    paddingVertical: 8,
  },
  cameraBackText: {
    color: '#ffffff',
    fontSize: 16,
  },
  cameraTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cameraFooter: {
    alignItems: 'center',
    paddingBottom: 50,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ef4444',
  },
  noAccessText: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 16,
    marginTop: 100,
  },
  previewContainer: {
    flex: 1,
    padding: 24,
  },
  previewImage: {
    flex: 1,
    borderRadius: 12,
  },
  formSection: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  selectedViolation: {
    fontSize: 16,
    color: '#2563eb',
    backgroundColor: '#eff6ff',
    padding: 12,
    borderRadius: 8,
  },
  textInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1f2937',
  },
  descriptionInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#059669',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
  disabledButton: {
    opacity: 0.5,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});