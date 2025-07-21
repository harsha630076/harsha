import React from "react";
import { Button } from "@/components/ui/button";
import { Camera, Image } from "lucide-react";

interface EvidencePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EvidencePopup({ isOpen, onClose }: EvidencePopupProps) {

  const handleCameraClick = () => {
    onClose();
    // Navigate to camera functionality
    window.location.href = '/report';
  };

  const handleGalleryClick = () => {
    onClose();
    // Navigate to gallery functionality
    window.location.href = '/report';
  };

  return (
    <div 
      className={`fixed inset-0 bg-black z-[60] transition-opacity duration-300 ${
        isOpen ? 'bg-opacity-50' : 'bg-opacity-0 pointer-events-none'
      }`}
      onClick={onClose}
    >
      <div 
        className={`absolute bottom-0 left-0 right-0 max-w-md mx-auto bg-white rounded-t-3xl shadow-2xl transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ paddingBottom: '5rem' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle Bar */}
        <div className="flex justify-center pt-3 pb-2">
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
              onClick={handleCameraClick}
              className="w-full h-20 text-lg bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white flex items-center justify-between px-8 shadow-xl rounded-2xl transform hover:scale-[1.02] transition-all duration-200 border border-blue-400/20"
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
              onClick={handleGalleryClick}
              variant="outline"
              className="w-full h-20 text-lg border-2 border-purple-300/40 bg-gradient-to-br from-purple-50 via-purple-100 to-pink-50 hover:from-purple-100 hover:via-purple-150 hover:to-pink-100 text-purple-800 flex items-center justify-between px-8 rounded-2xl transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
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
  );
}