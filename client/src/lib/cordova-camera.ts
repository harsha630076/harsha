// Cordova Camera Implementation for APK
// This replaces the web camera API with proper Cordova camera plugin

interface CordovaCamera {
  getPicture: (
    successCallback: (imageData: string) => void,
    errorCallback: (error: string) => void,
    options: CameraOptions
  ) => void;
}

interface CameraOptions {
  quality?: number;
  destinationType?: number;
  sourceType?: number;
  encodingType?: number;
  targetWidth?: number;
  targetHeight?: number;
  mediaType?: number;
  allowEdit?: boolean;
  correctOrientation?: boolean;
  saveToPhotoAlbum?: boolean;
}

declare global {
  interface Window {
    Camera?: {
      DestinationType: {
        DATA_URL: number;
        FILE_URI: number;
      };
      PictureSourceType: {
        CAMERA: number;
        PHOTOLIBRARY: number;
        SAVEDPHOTOALBUM: number;
      };
      EncodingType: {
        JPEG: number;
        PNG: number;
      };
      MediaType: {
        PICTURE: number;
        VIDEO: number;
        ALLMEDIA: number;
      };
    };
    navigator: {
      camera?: CordovaCamera;
    } & Navigator;
  }
}

export class CordovaCameraManager {
  private isCordovaAvailable(): boolean {
    return !!(window.navigator?.camera && window.Camera);
  }

  private isDeviceReady(): Promise<void> {
    return new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        document.addEventListener('deviceready', () => resolve(), false);
      }
    });
  }

  async takePicture(): Promise<string> {
    if (!this.isCordovaAvailable()) {
      throw new Error('Cordova camera plugin not available');
    }

    await this.isDeviceReady();

    return new Promise((resolve, reject) => {
      const options: CameraOptions = {
        quality: 80,
        destinationType: window.Camera!.DestinationType.DATA_URL,
        sourceType: window.Camera!.PictureSourceType.CAMERA,
        encodingType: window.Camera!.EncodingType.JPEG,
        targetWidth: 800,
        targetHeight: 600,
        mediaType: window.Camera!.MediaType.PICTURE,
        allowEdit: false,
        correctOrientation: true,
        saveToPhotoAlbum: false
      };

      window.navigator.camera!.getPicture(
        (imageData: string) => {
          const base64Image = `data:image/jpeg;base64,${imageData}`;
          resolve(base64Image);
        },
        (error: string) => {
          console.error('Camera error:', error);
          reject(new Error(`Camera failed: ${error}`));
        },
        options
      );
    });
  }

  async selectFromGallery(): Promise<string> {
    if (!this.isCordovaAvailable()) {
      throw new Error('Cordova camera plugin not available');
    }

    await this.isDeviceReady();

    return new Promise((resolve, reject) => {
      const options: CameraOptions = {
        quality: 80,
        destinationType: window.Camera!.DestinationType.DATA_URL,
        sourceType: window.Camera!.PictureSourceType.PHOTOLIBRARY,
        encodingType: window.Camera!.EncodingType.JPEG,
        targetWidth: 800,
        targetHeight: 600,
        mediaType: window.Camera!.MediaType.PICTURE,
        allowEdit: false,
        correctOrientation: true
      };

      window.navigator.camera!.getPicture(
        (imageData: string) => {
          const base64Image = `data:image/jpeg;base64,${imageData}`;
          resolve(base64Image);
        },
        (error: string) => {
          console.error('Gallery selection error:', error);
          reject(new Error(`Gallery selection failed: ${error}`));
        },
        options
      );
    });
  }

  // Fallback for web environment during development
  async webCameraFallback(): Promise<string> {
    return new Promise((resolve, reject) => {
      // Create file input for web fallback
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.capture = 'environment'; // Prefer camera if available
      
      input.onchange = (event) => {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => {
            const result = e.target?.result as string;
            if (result) {
              resolve(result);
            } else {
              reject(new Error('Failed to read image file'));
            }
          };
          reader.onerror = () => {
            reject(new Error('Failed to read image file'));
          };
          reader.readAsDataURL(file);
        } else {
          reject(new Error('No file selected'));
        }
      };
      
      (input as any).oncancel = () => {
        reject(new Error('File selection cancelled'));
      };
      
      // Trigger file selection
      input.click();
    });
  }

  // Universal camera method that works in both Cordova and web
  async capturePhoto(): Promise<string> {
    try {
      if (this.isCordovaAvailable()) {
        console.log('Using Cordova camera for photo capture');
        return await this.takePicture();
      } else {
        console.log('Using web camera fallback');
        return await this.webCameraFallback();
      }
    } catch (error) {
      console.error('Photo capture failed:', error);
      throw error;
    }
  }

  // Universal gallery method
  async selectPhoto(): Promise<string> {
    try {
      if (this.isCordovaAvailable()) {
        console.log('Using Cordova gallery selection');
        return await this.selectFromGallery();
      } else {
        // Web fallback for gallery selection
        return new Promise((resolve, reject) => {
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = 'image/*';
          
          input.onchange = (event) => {
            const file = (event.target as HTMLInputElement).files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (e) => {
                resolve(e.target?.result as string);
              };
              reader.readAsDataURL(file);
            } else {
              reject(new Error('No file selected'));
            }
          };
          
          input.click();
        });
      }
    } catch (error) {
      console.error('Photo selection failed:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const cordovaCamera = new CordovaCameraManager();