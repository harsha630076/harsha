// Cordova Camera Manager for APK environment
export class CordovaCameraManager {
  private static instance: CordovaCameraManager;
  
  static getInstance(): CordovaCameraManager {
    if (!CordovaCameraManager.instance) {
      CordovaCameraManager.instance = new CordovaCameraManager();
    }
    return CordovaCameraManager.instance;
  }

  // Check if we're running in Cordova environment
  private isCordovaEnvironment(): boolean {
    return !!(window as any).cordova && !!(window as any).Camera;
  }

  // Wait for Cordova to be ready
  private waitForCordova(): Promise<void> {
    return new Promise((resolve) => {
      if ((window as any).cordova) {
        resolve();
      } else {
        document.addEventListener('deviceready', () => resolve(), false);
      }
    });
  }

  // Capture photo using Cordova Camera plugin (for APK)
  async capturePhotoWithCordova(): Promise<string> {
    await this.waitForCordova();

    return new Promise((resolve, reject) => {
      const Camera = (window as any).Camera;
      
      if (!Camera) {
        reject(new Error('Cordova Camera plugin not available'));
        return;
      }

      const options = {
        quality: 80,
        destinationType: Camera.DestinationType.DATA_URL, // Return as base64 encoded string
        sourceType: Camera.PictureSourceType.CAMERA, // Use CAMERA, not PHOTOLIBRARY
        encodingType: Camera.EncodingType.JPEG,
        mediaType: Camera.MediaType.PICTURE,
        allowEdit: false,
        correctOrientation: true,
        saveToPhotoAlbum: false,
        targetWidth: 800,
        targetHeight: 600
      };

      const onSuccess = (imageData: string) => {
        console.log('Cordova camera capture successful');
        resolve(`data:image/jpeg;base64,${imageData}`);
      };

      const onFail = (message: string) => {
        console.error('Cordova camera capture failed:', message);
        reject(new Error(`Camera capture failed: ${message}`));
      };

      (navigator as any).camera.getPicture(onSuccess, onFail, options);
    });
  }

  // Web camera fallback for Replit preview
  async capturePhotoWithWebCamera(): Promise<string> {
    return new Promise(async (resolve, reject) => {
      try {
        // Create video element
        const video = document.createElement('video');
        video.style.position = 'fixed';
        video.style.top = '0';
        video.style.left = '0';
        video.style.width = '100%';
        video.style.height = '100%';
        video.style.zIndex = '9999';
        video.style.backgroundColor = 'black';
        video.autoplay = true;
        video.playsInline = true;

        // Create capture button
        const captureBtn = document.createElement('button');
        captureBtn.textContent = 'Capture Photo';
        captureBtn.style.position = 'fixed';
        captureBtn.style.bottom = '20px';
        captureBtn.style.left = '50%';
        captureBtn.style.transform = 'translateX(-50%)';
        captureBtn.style.zIndex = '10000';
        captureBtn.style.padding = '12px 24px';
        captureBtn.style.fontSize = '16px';
        captureBtn.style.backgroundColor = '#2563eb';
        captureBtn.style.color = 'white';
        captureBtn.style.border = 'none';
        captureBtn.style.borderRadius = '8px';
        captureBtn.style.cursor = 'pointer';

        // Create close button
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '×';
        closeBtn.style.position = 'fixed';
        closeBtn.style.top = '20px';
        closeBtn.style.right = '20px';
        closeBtn.style.zIndex = '10000';
        closeBtn.style.width = '40px';
        closeBtn.style.height = '40px';
        closeBtn.style.fontSize = '24px';
        closeBtn.style.backgroundColor = 'rgba(0,0,0,0.5)';
        closeBtn.style.color = 'white';
        closeBtn.style.border = 'none';
        closeBtn.style.borderRadius = '50%';
        closeBtn.style.cursor = 'pointer';

        // Add elements to DOM
        document.body.appendChild(video);
        document.body.appendChild(captureBtn);
        document.body.appendChild(closeBtn);

        // Get camera stream
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { 
            facingMode: 'environment',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }
        });

        video.srcObject = stream;

        // Cleanup function
        const cleanup = () => {
          stream.getTracks().forEach(track => track.stop());
          document.body.removeChild(video);
          document.body.removeChild(captureBtn);
          document.body.removeChild(closeBtn);
        };

        // Handle capture
        captureBtn.onclick = () => {
          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(video, 0, 0);
          
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          cleanup();
          resolve(dataUrl);
        };

        // Handle close
        closeBtn.onclick = () => {
          cleanup();
          reject(new Error('Camera capture cancelled'));
        };

      } catch (error) {
        reject(error);
      }
    });
  }

  // File picker fallback
  async capturePhotoWithFilePicker(): Promise<string> {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      
      // For mobile, try to open camera directly
      if (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        (input as any).capture = 'environment';
      }
      
      input.onchange = (event) => {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => {
            resolve(e.target?.result as string);
          };
          reader.onerror = () => reject(new Error('Failed to read file'));
          reader.readAsDataURL(file);
        } else {
          reject(new Error('No file selected'));
        }
      };
      
      input.click();
    });
  }

  // Main capture method with intelligent fallbacks
  async capturePhoto(): Promise<string> {
    console.log('Starting camera capture...');

    try {
      // Priority 1: Use Cordova camera plugin in APK environment
      if (this.isCordovaEnvironment()) {
        console.log('Using Cordova camera plugin for APK...');
        return await this.capturePhotoWithCordova();
      }

      // Priority 2: Use web camera for browser/Replit preview
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        console.log('Using web camera API for browser...');
        return await this.capturePhotoWithWebCamera();
      }

      // Priority 3: Fallback to file picker
      console.log('Using file picker fallback...');
      return await this.capturePhotoWithFilePicker();

    } catch (error) {
      console.error('Camera capture error:', error);
      
      // Try file picker as ultimate fallback
      try {
        console.log('Trying file picker as final fallback...');
        return await this.capturePhotoWithFilePicker();
      } catch (fallbackError) {
        throw new Error(`All camera methods failed: ${(error as Error).message}`);
      }
    }
  }
}

// Export singleton instance
export const cordovaCamera = CordovaCameraManager.getInstance();