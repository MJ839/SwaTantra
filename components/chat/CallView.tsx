import React, { useState, useEffect, useRef } from 'react';
import type { User } from '../../types';
import { MicIcon, MicOffIcon, VideoIcon, VideoOffIcon, PhoneIcon } from '../icons/Icon';

interface CallViewProps {
  participant: User;
  currentUser: User;
  callType: 'audio' | 'video';
  onEndCall: () => void;
}

const CallControlButton: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string, 'aria-label': string }> = (props) => (
    <button onClick={props.onClick} aria-label={props['aria-label']} className={`p-4 bg-white/10 rounded-full hover:bg-white/20 transition-colors ${props.className}`}>
        {props.children}
    </button>
);

export const CallView: React.FC<CallViewProps> = ({ participant, callType, onEndCall }) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(callType === 'video');
  const localVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const startMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: callType === 'video',
          audio: true,
        });
        
        if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
        }
        
        stream.getVideoTracks().forEach(track => track.enabled = callType === 'video');
        setLocalStream(stream);

      } catch (error) {
        console.error("Error accessing media devices.", error);
        alert("Could not access camera/microphone. Please check permissions.");
        onEndCall();
      }
    };

    startMedia();

    return () => {
      localStream?.getTracks().forEach(track => track.stop());
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [callType]);

  const toggleAudio = () => {
    if (!localStream) return;
    localStream.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;
    });
    setIsMuted(prev => !prev);
  };

  const toggleVideo = () => {
      if (!localStream) return;
      const newVideoState = !isVideoOn;
      localStream.getVideoTracks().forEach(track => {
          track.enabled = newVideoState;
      });
      setIsVideoOn(newVideoState);
  };

  return (
    <div className="fixed inset-0 bg-primary z-50 flex flex-col items-center justify-center text-white">
        {/* Remote participant view */}
        <div className="absolute inset-0 flex items-center justify-center">
            <img src={participant.avatarUrl} alt={participant.name} className="w-48 h-48 rounded-full blur-sm opacity-50" />
            <div className="text-center absolute">
                <p className="text-4xl font-bold">{participant.name}</p>
                <p className="text-lg text-text-secondary">Calling...</p>
            </div>
        </div>

        {/* Local user preview */}
        <video 
            ref={localVideoRef} 
            autoPlay 
            playsInline 
            muted 
            className={`absolute bottom-24 right-5 w-48 h-auto bg-black rounded-lg shadow-2xl transition-opacity duration-300 ${isVideoOn ? 'opacity-100' : 'opacity-0'}`} 
            style={{ transform: 'scaleX(-1)' }}
        />

        {/* Call Controls */}
        <div className="absolute bottom-8 flex items-center space-x-4">
            <CallControlButton onClick={toggleAudio} aria-label={isMuted ? 'Unmute' : 'Mute'}>
                {isMuted ? <MicOffIcon className="w-6 h-6 text-red-400"/> : <MicIcon className="w-6 h-6" />}
            </CallControlButton>
            {callType === 'video' && (
                <CallControlButton onClick={toggleVideo} aria-label={isVideoOn ? 'Turn off camera' : 'Turn on camera'}>
                    {isVideoOn ? <VideoIcon className="w-6 h-6" /> : <VideoOffIcon className="w-6 h-6" />}
                </CallControlButton>
            )}
             <CallControlButton onClick={onEndCall} className="bg-red-600 hover:bg-red-700" aria-label="End call">
                <PhoneIcon className="w-6 h-6"/>
            </CallControlButton>
        </div>
    </div>
  );
};
