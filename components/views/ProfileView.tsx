import React, { useContext, useState, useRef } from 'react';
import type { User, Experience } from '../../types';
import { AppContext } from '../../contexts/AppContext';
import { EditIcon, CameraIcon } from '../icons/Icon';

interface ProfileViewProps {
  user: User;
  setActiveView: (view: string, userId: string) => void;
}

const ProfileHeader: React.FC<{ user: User; isOwner: boolean; editMode: boolean; onAvatarChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ user, isOwner, editMode, onAvatarChange }) => {
    const avatarInputRef = useRef<HTMLInputElement>(null);
    return (
        <div className="bg-secondary border border-border-color rounded-lg">
            <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/seed/${user.id}/1200/300)` }}></div>
            <div className="p-6 relative">
                <div className="relative w-32 h-32">
                    <img src={user.avatarUrl} alt={user.name} className="w-32 h-32 rounded-full absolute -top-20 left-0 border-4 border-secondary" />
                    {isOwner && editMode && (
                        <>
                            <input type="file" accept="image/*" ref={avatarInputRef} onChange={onAvatarChange} className="hidden" />
                             <button onClick={() => avatarInputRef.current?.click()} className="absolute -top-20 left-0 w-32 h-32 bg-black/50 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                <CameraIcon className="w-8 h-8 text-white" />
                            </button>
                        </>
                    )}
                </div>
                <div className="mt-2">
                    <h2 className="text-3xl font-bold">{user.name}</h2>
                    <p className="text-text-secondary">{user.headline}</p>
                    <p className="text-sm text-text-secondary mt-1">{user.location}</p>
                    <p className="text-sm text-accent font-semibold mt-1">{user.connections} connections</p>
                    <div className="mt-4 flex space-x-2">
                        <button className="px-4 py-2 bg-accent text-accent-text font-semibold rounded-lg hover:bg-accent-hover transition-colors">Connect</button>
                        <button className="px-4 py-2 bg-border-color text-text-primary font-semibold rounded-lg hover:bg-gray-700 transition-colors">Message</button>
                    </div>
                </div>
            </div>
        </div>
    )
};

const EditableField: React.FC<{ value: string; onChange: (value: string) => void; isEditing: boolean; multiline?: boolean; placeholder?: string; className?: string }> = ({ value, onChange, isEditing, multiline, placeholder, className }) => {
    if (isEditing) {
        if (multiline) {
            return <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={`w-full bg-primary p-2 border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent ${className}`} rows={5} />;
        }
        return <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={`w-full bg-primary p-2 border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent ${className}`} />;
    }
    return <p className={`text-text-primary whitespace-pre-wrap ${className}`}>{value}</p>;
};

const ConnectionCard: React.FC<{ connection: User; setActiveView: (view: string, userId: string) => void; }> = ({ connection, setActiveView }) => (
    <div className="flex flex-col text-center p-4 border border-border-color rounded-lg bg-primary h-full">
        <button className="group focus:outline-none w-full flex-grow flex flex-col items-center" onClick={() => setActiveView('profile', connection.id)}>
            <div className="flex-grow flex flex-col items-center">
                <img src={connection.avatarUrl} alt={connection.name} className="w-20 h-20 rounded-full mb-2 transition-transform duration-300 group-hover:scale-105" />
                <h5 className="font-semibold text-text-primary group-hover:underline">{connection.name}</h5>
                <p className="text-xs text-text-secondary my-3 flex-grow">{connection.headline}</p>
            </div>
        </button>
        <button className="w-full mt-auto flex-shrink-0 px-3 py-1 text-sm border border-accent text-accent font-semibold rounded-full hover:bg-accent/10 transition-colors">
            Message
        </button>
    </div>
);

export const ProfileView: React.FC<ProfileViewProps> = ({ user, setActiveView }) => {
    const { users, currentUser, updateUser } = useContext(AppContext);
    const [activeTab, setActiveTab] = useState<'work' | 'life'>('work');
    const [editMode, setEditMode] = useState(false);
    const [editedUser, setEditedUser] = useState<User>(user);
    
    const isOwner = currentUser?.id === user.id;
    const connections = users.filter(u => user.connectionIds?.includes(u.id));

    const bannerInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);

    const handleEditToggle = () => {
        if (!editMode) {
            setEditedUser(user); // Reset changes when entering edit mode
        }
        setEditMode(!editMode);
    };

    const handleCancel = () => {
        setEditMode(false);
        // No need to reset, as we do it on entering edit mode
    };

    const handleSave = () => {
        updateUser(editedUser);
        setEditMode(false);
    };
    
    const handleFieldChange = (field: keyof User, value: any) => {
        setEditedUser(prev => ({ ...prev, [field]: value }));
    };

    const handleLifeProfileChange = (field: keyof User['lifeProfile'], value: any) => {
        setEditedUser(prev => ({ ...prev, lifeProfile: { ...prev.lifeProfile!, [field]: value } }));
    };

    const handleExperienceChange = (index: number, field: keyof Experience, value: string) => {
        const newExperience = [...editedUser.experience];
        newExperience[index] = { ...newExperience[index], [field]: value };
        handleFieldChange('experience', newExperience);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => callback(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => handleFileChange(e, url => handleFieldChange('avatarUrl', url));
    const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => handleFileChange(e, url => handleLifeProfileChange('bannerUrl', url));
    const handleGalleryAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFileChange(e, url => {
            if (editedUser.lifeProfile) {
                handleLifeProfileChange('gallery', [...editedUser.lifeProfile.gallery, url]);
            }
        });
    };

    const TabButton: React.FC<{ label: string; tabName: 'work' | 'life' }> = ({ label, tabName }) => (
        <button onClick={() => setActiveTab(tabName)} className={`px-6 py-3 text-base font-semibold transition-colors focus:outline-none ${activeTab === tabName ? 'border-b-2 border-accent text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}>
            {label}
        </button>
    );
    
    const userToDisplay = editMode ? editedUser : user;
    if (!userToDisplay.lifeProfile) userToDisplay.lifeProfile = { bannerUrl: '', personalBio: '', gallery: [], interests: [] };

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <ProfileHeader user={userToDisplay} isOwner={isOwner} editMode={editMode} onAvatarChange={handleAvatarChange}/>
            
            <div className="mt-6">
                <div className="flex justify-between items-center border-b border-border-color">
                    <div>
                        <TabButton label="Work" tabName="work" />
                        <TabButton label="Life" tabName="life" />
                    </div>
                    {isOwner && (
                        <div className="flex space-x-2 pr-4">
                            {editMode ? (
                                <>
                                    <button onClick={handleCancel} className="px-4 py-1.5 bg-border-color text-text-primary font-semibold rounded-lg hover:bg-gray-700 transition-colors">Cancel</button>
                                    <button onClick={handleSave} className="px-4 py-1.5 bg-accent text-accent-text font-semibold rounded-lg hover:bg-accent-hover transition-colors">Save</button>
                                </>
                            ) : (
                                <button onClick={handleEditToggle} className="flex items-center px-4 py-1.5 bg-border-color text-text-primary font-semibold rounded-lg hover:bg-gray-700 transition-colors">
                                    <EditIcon className="w-4 h-4 mr-2" /> Edit Profile
                                </button>
                            )}
                        </div>
                    )}
                </div>
                
                <div className="pt-6">
                    {activeTab === 'work' ? (
                        <div className="space-y-6">
                            <div className="bg-secondary border border-border-color rounded-lg p-6">
                                <h3 className="text-xl font-bold mb-4">About</h3>
                                <EditableField value={userToDisplay.bio} onChange={val => handleFieldChange('bio', val)} isEditing={editMode} multiline placeholder="Your professional bio..." />
                            </div>
                            <div className="bg-secondary border border-border-color rounded-lg p-6">
                                <h3 className="text-xl font-bold mb-4">Experience</h3>
                                <div className="space-y-6">
                                    {userToDisplay.experience.map((exp, index) => (
                                        <div key={index} className="flex space-x-4">
                                            <img src={exp.logoUrl} alt={`${exp.company} logo`} className="w-12 h-12 mt-1"/>
                                            <div className="flex-1">
                                                {editMode ? (
                                                    <div className="space-y-2">
                                                        <input value={exp.title} onChange={e => handleExperienceChange(index, 'title', e.target.value)} placeholder="Title" className="w-full bg-primary p-2 border border-border-color rounded-md" />
                                                        <input value={exp.company} onChange={e => handleExperienceChange(index, 'company', e.target.value)} placeholder="Company" className="w-full bg-primary p-2 border border-border-color rounded-md" />
                                                        <input value={exp.period} onChange={e => handleExperienceChange(index, 'period', e.target.value)} placeholder="Period (e.g., 2021 - Present)" className="w-full bg-primary p-2 border border-border-color rounded-md" />
                                                        <textarea value={exp.description} onChange={e => handleExperienceChange(index, 'description', e.target.value)} placeholder="Description" className="w-full bg-primary p-2 border border-border-color rounded-md" rows={3}></textarea>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <h4 className="font-semibold text-lg">{exp.title}</h4>
                                                        <p className="text-text-primary">{exp.company}</p>
                                                        <p className="text-sm text-text-secondary">{exp.period}</p>
                                                        <p className="mt-2 text-text-primary">{exp.description}</p>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-secondary border border-border-color rounded-lg p-6">
                                <h3 className="text-xl font-bold mb-4">Skills</h3>
                                {editMode ? (
                                    <EditableField value={userToDisplay.skills.join(', ')} onChange={val => handleFieldChange('skills', val.split(',').map(s => s.trim()))} isEditing={true} placeholder="Enter skills, separated by commas" />
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {user.skills.map(skill => <span key={skill} className="px-3 py-1 bg-primary border border-border-color rounded-full text-sm font-medium text-text-secondary">{skill}</span>)}
                                    </div>
                                )}
                            </div>
                            {connections.length > 0 && (
                                <div className="bg-secondary border border-border-color rounded-lg p-6">
                                    <h3 className="text-xl font-bold mb-4">Connections ({user.connections})</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {connections.map(conn => <ConnectionCard key={conn.id} connection={conn} setActiveView={setActiveView} />)}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                       <div className="space-y-6">
                            <div className="relative">
                                <img src={userToDisplay.lifeProfile?.bannerUrl} alt={`${userToDisplay.name}'s banner`} className="w-full h-64 object-cover rounded-lg" />
                                {isOwner && editMode && (
                                    <>
                                        <input type="file" accept="image/*" ref={bannerInputRef} onChange={handleBannerChange} className="hidden" />
                                        <button onClick={() => bannerInputRef.current?.click()} className="absolute top-2 right-2 flex items-center px-3 py-1.5 bg-black/60 text-white font-semibold rounded-lg hover:bg-black/80 transition-colors">
                                           <EditIcon className="w-4 h-4 mr-2" /> Edit Banner
                                        </button>
                                    </>
                                )}
                            </div>
                             <div className="bg-secondary border border-border-color rounded-lg p-6">
                                <h3 className="text-xl font-bold mb-4">About Me</h3>
                                <EditableField value={userToDisplay.lifeProfile?.personalBio || ''} onChange={val => handleLifeProfileChange('personalBio', val)} isEditing={editMode} multiline placeholder="Your personal bio..."/>
                            </div>
                             <div className="bg-secondary border border-border-color rounded-lg p-6">
                                <h3 className="text-xl font-bold mb-4">Gallery</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {userToDisplay.lifeProfile?.gallery.map((imgUrl, index) => (
                                        <div key={index} className="aspect-square rounded-lg overflow-hidden">
                                             <img src={imgUrl} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />
                                        </div>
                                    ))}
                                    {isOwner && editMode && (
                                        <>
                                            <input type="file" accept="image/*" ref={galleryInputRef} onChange={handleGalleryAdd} className="hidden" />
                                            <button onClick={() => galleryInputRef.current?.click()} className="aspect-square rounded-lg border-2 border-dashed border-border-color flex items-center justify-center text-text-secondary hover:bg-border-color hover:text-text-primary">
                                                <span>Add Photo</span>
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div className="bg-secondary border border-border-color rounded-lg p-6">
                                <h3 className="text-xl font-bold mb-4">Interests</h3>
                                {editMode ? (
                                    <EditableField value={userToDisplay.lifeProfile?.interests.join(', ') || ''} onChange={val => handleLifeProfileChange('interests', val.split(',').map(s => s.trim()))} isEditing={true} placeholder="Enter interests, separated by commas" />
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {userToDisplay.lifeProfile?.interests.map(interest => <span key={interest} className="px-3 py-1 bg-primary border border-border-color rounded-full text-sm font-medium text-text-secondary">{interest}</span>)}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};