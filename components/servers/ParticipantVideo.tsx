import React, { useEffect, useRef } from 'react';
import type { User } from '../../types';
import { MicOffIcon } from '../icons/Icon';

interface ParticipantVideoProps {
    user: User;
    stream: MediaStream | null;
    isMuted: boolean;
    isLocalPlayer?: boolean;
}

export const ParticipantVideo: React.FC<ParticipantVideoProps> = ({ user, stream, isMuted, isLocalPlayer = false }) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    const hasVideo = stream?.getVideoTracks().some(track => track.enabled && !track.muted);

    useEffect(() => {
        if (videoRef.current && stream) {
            if (videoRef.current.srcObject !== stream) {
                videoRef.current.srcObject = stream;
            }
        }
    }, [stream]);

    return (
        <div className={`bg-secondary rounded-lg aspect-video flex items-center justify-center relative overflow-hidden group transition-all ${isLocalPlayer ? 'border-2 border-accent shadow-lg shadow-accent/20' : 'border-2 border-transparent'}`}>
            {hasVideo ? (
                <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    muted={isLocalPlayer} 
                    className={`w-full h-full object-cover ${isLocalPlayer && stream?.getVideoTracks()[0].label.includes('screen') === false ? '-scale-x-100' : ''}`} 
                />
            ) : (
                <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full border-4 border-border-color" />
            )}
            
            <div className="absolute bottom-2 left-2 flex items-center space-x-2 bg-black/50 px-2 py-1 rounded-md text-sm font-semibold">
                <span>{isLocalPlayer ? `${user.name} (You)` : user.name}</span>
                {isMuted && <MicOffIcon className="w-4 h-4 text-red-500" />}
            </div>
        </div>
    );
};