import React, { useState, useContext, useRef } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { SparklesIcon, ImageIcon, XIcon } from '../icons/Icon';
import { generatePostCaption } from '../../services/geminiService';
import type { Post } from '../../types';

export const CreatePost: React.FC = () => {
    const { currentUser, addPost } = useContext(AppContext);
    const [caption, setCaption] = useState('');
    const [image, setImage] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleGenerateCaption = async () => {
      if (!caption.trim()) return;
      setIsGenerating(true);
      try {
        const aiCaption = await generatePostCaption(caption);
        setCaption(aiCaption);
      } catch (error) {
        console.error(error);
      } finally {
        setIsGenerating(false);
      }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if ((!caption.trim() && !image) || !currentUser) return;
      
      const newPost: Post = {
        id: `post-${Date.now()}`,
        userId: currentUser.id,
        caption,
        likes: 0,
        comments: [],
        timestamp: 'Just now'
      };
      if (image) {
        newPost.imageUrl = image;
      }
      addPost(newPost);
      setCaption('');
      setImage(null);
    };

    if (!currentUser) return null;

    const canPost = caption.trim() !== '' || image !== null;

    return (
        <div className="bg-secondary p-4 rounded-lg border border-border-color">
            <div className="flex items-start space-x-4">
                <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-12 h-12 rounded-full" />
                <div className="flex-1">
                    <form onSubmit={handleSubmit}>
                        <textarea
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                            placeholder={`What's on your mind, ${currentUser.name}?`}
                            className="w-full bg-primary p-2 border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent placeholder-text-secondary"
                            rows={3}
                        />

                        {image && (
                            <div className="mt-4 relative">
                                <img src={image} alt="Preview" className="rounded-lg max-h-80 w-full object-cover" />
                                <button
                                    type="button"
                                    onClick={() => setImage(null)}
                                    className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1 hover:bg-opacity-75 transition-opacity"
                                    aria-label="Remove image"
                                >
                                    <XIcon className="w-4 h-4" />
                                </button>
                            </div>
                        )}

                        <div className="flex justify-between items-center mt-2">
                           <div className="flex items-center space-x-2">
                               <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleImageChange}
                                    accept="image/*"
                                    className="hidden"
                                />
                               <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="p-2 text-text-secondary rounded-full hover:bg-accent/10 hover:text-accent"
                                    aria-label="Add image"
                               >
                                   <ImageIcon className="w-5 h-5"/>
                               </button>
                                <button 
                                    type="button"
                                    onClick={handleGenerateCaption}
                                    disabled={isGenerating || !caption.trim()}
                                    className="flex items-center px-3 py-1.5 text-sm text-accent rounded-md hover:bg-accent/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <SparklesIcon className="w-4 h-4 mr-2" />
                                    {isGenerating ? 'Generating...' : 'Generate with AI'}
                                </button>
                           </div>
                            <button 
                                type="submit"
                                disabled={!canPost}
                                className="px-4 py-2 bg-accent text-accent-text font-semibold rounded-lg hover:bg-accent-hover disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                            >
                                Post
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};