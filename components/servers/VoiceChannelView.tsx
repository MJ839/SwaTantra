import React, { useState, useContext, useEffect, useRef } from 'react';
import type { Channel, User } from '../../types';
import { AppContext } from '../../contexts/AppContext';
import { Volume2Icon, MicIcon, MicOffIcon, VideoIcon, VideoOffIcon, ScreenShareIcon, PhoneIcon, XIcon } from '../icons/Icon';
import { ParticipantVideo } from './ParticipantVideo';

const CallControlButton: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string, 'aria-label': string }> = (props) => (
    <button onClick={props.onClick} aria-label={props['aria-label']} className={`p-3 bg-secondary rounded-full hover:bg-border-color transition-colors ${props.className}`}>
        {props.children}
    </button>
);

// FIX: Added missing interface for component props.
interface VoiceChannelViewProps {
    channel: Channel;
}

const ErrorDisplay: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => (
    <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-red-600/90 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-4 z-50">
        <span>{message}</span>
        <button onClick={onClose} aria-label="Close error message">
            <XIcon className="w-5 h-5" />
        </button>
    </div>
);


export const VoiceChannelView: React.FC<VoiceChannelViewProps> = ({ channel }) => {
    const { currentUser, users } = useContext(AppContext);
    const [isJoined, setIsJoined] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOn, setIsVideoOn] = useState(false);
    const [isScreenSharing, setIsScreenSharing] = useState(false);
    const [localStream, setLocalStream] = useState<MediaStream | null>(null);
    const [mediaError, setMediaError] = useState<string | null>(null);
    const userMediaStream = useRef<MediaStream | null>(null);

    // Filter out current user for mock display
    const mockParticipants = users.slice(0, 3).filter(u => u.id !== currentUser?.id);
    
    const cleanupStreams = () => {
        localStream?.getTracks().forEach(track => track.stop());
        userMediaStream.current?.getTracks().forEach(track => track.stop());
        setLocalStream(null);
        userMediaStream.current = null;
    };

    const handleJoin = async () => {
        setMediaError(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            stream.getVideoTracks().forEach(track => track.enabled = false);
            
            userMediaStream.current = stream;
            setLocalStream(stream);
            setIsJoined(true);
            setIsVideoOn(false);
            setIsMuted(false);
            setIsScreenSharing(false);
        } catch (error) {
            console.error("Error accessing media devices.", error);
            setMediaError("Could not access camera and microphone. Please check browser permissions.");
        }
    };

    const handleLeave = () => {
        cleanupStreams();
        setIsJoined(false);
    };

    const toggleAudio = () => {
        if (!localStream) return;
        localStream.getAudioTracks().forEach(track => {
            track.enabled = !track.enabled;
        });
        setIsMuted(prev => !prev);
    };

    const stopScreenShare = () => {
        if (!isScreenSharing || !userMediaStream.current) return;
        
        localStream?.getTracks().forEach(track => track.stop());
        setLocalStream(userMediaStream.current);
        userMediaStream.current.getVideoTracks().forEach(track => track.enabled = false);
        
        setIsScreenSharing(false);
        setIsVideoOn(false);
    };

    const toggleVideo = () => {
        if (isScreenSharing) {
            stopScreenShare();
            return;
        }
        const newVideoState = !isVideoOn;
        if (userMediaStream.current) {
            userMediaStream.current.getVideoTracks().forEach(track => track.enabled = newVideoState);
        }
        setIsVideoOn(newVideoState);
    };

    const startScreenShare = async () => {
        setMediaError(null);
        if (isScreenSharing) return;
        try {
            const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
            
            screenStream.getVideoTracks()[0].onended = () => {
                stopScreenShare();
            };
            
            setIsScreenSharing(true);
            setIsVideoOn(true);
            setLocalStream(screenStream);
        } catch (error) {
            console.error("Error starting screen share.", error);
            if (error instanceof DOMException && error.name === 'NotAllowedError') {
                setMediaError("Screen sharing permission was denied. The app may need to be run in a context that allows it.");
            } else {
                setMediaError("An error occurred while trying to start screen sharing.");
            }
        }
    };
    
    useEffect(() => {
        return () => {
            cleanupStreams();
        };
    }, []);

    if (!currentUser) return null;

    if (!isJoined) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center bg-primary p-8 text-center relative">
                {mediaError && <ErrorDisplay message={mediaError} onClose={() => setMediaError(null)} />}
                <Volume2Icon className="w-24 h-24 text-text-secondary mb-4" />
                <h2 className="text-3xl font-bold mb-2">You are viewing <span className="text-accent">{channel.name}</span></h2>
                <p className="text-text-secondary mb-8">Ready to jump in and start talking?</p>
                <button onClick={handleJoin} className="px-8 py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors text-xl">
                    Join Voice
                </button>
            </div>
        );
    }
    
    const participants: User[] = [currentUser, ...mockParticipants];

    return (
        <div className="flex-1 flex flex-col bg-primary relative">
            {mediaError && <ErrorDisplay message={mediaError} onClose={() => setMediaError(null)} />}
            <header className="h-16 flex-shrink-0 flex items-center justify-between px-4 border-b border-border-color">
                <div className="flex items-center">
                    <Volume2Icon className="w-6 h-6 text-text-secondary" />
                    <h2 className="ml-2 font-semibold text-lg text-text-primary">{channel.name}</h2>
                </div>
                 <p className="text-sm font-semibold text-green-400">Voice Connected</p>
            </header>
            
            <div className="flex-1 p-4 grid gap-4 overflow-y-auto [grid-template-columns:repeat(auto-fill,minmax(min(100%,350px),1fr))]">
                {participants.map(user => (
                    <ParticipantVideo
                        key={user.id}
                        user={user}
                        stream={user.id === currentUser.id ? localStream : null}
                        isMuted={user.id === currentUser.id ? isMuted : Math.random() > 0.5}
                        isLocalPlayer={user.id === currentUser.id}
                    />
                ))}
            </div>

            <footer className="p-2 bg-secondary/50 border-t border-border-color flex items-center justify-between">
                {currentUser && (
                    <div className="flex items-center">
                        <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-10 h-10 rounded-full" />
                        <div className="ml-3">
                            <p className="font-semibold text-sm">{currentUser.name}</p>
                            <p className="text-xs text-text-secondary">#{currentUser.username}</p>
                        </div>
                    </div>
                )}
                <div className="flex items-center space-x-2">
                    <CallControlButton onClick={toggleAudio} aria-label={isMuted ? 'Unmute' : 'Mute'}>
                        {isMuted ? <MicOffIcon className="w-5 h-5 text-red-500"/> : <MicIcon className="w-5 h-5" />}
                    </CallControlButton>
                     <CallControlButton onClick={toggleVideo} aria-label={isVideoOn ? 'Turn off camera' : 'Turn on camera'}>
                        {isVideoOn ? <VideoIcon className="w-5 h-5 text-green-500" /> : <VideoOffIcon className="w-5 h-5" />}
                    </CallControlButton>
                    <CallControlButton onClick={startScreenShare} aria-label="Share screen" className={isScreenSharing ? 'text-green-500' : ''}>
                        <ScreenShareIcon className="w-5 h-5" />
                    </CallControlButton>
                    <CallControlButton onClick={handleLeave} className="bg-red-600 hover:bg-red-700" aria-label="Disconnect">
                        <PhoneIcon className="w-5 h-5"/>
                    </CallControlButton>
                </div>
            </footer>
        </div>
    );
};