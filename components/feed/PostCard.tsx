
import React, { useContext } from 'react';
import type { Post } from '../../types';
import { AppContext } from '../../contexts/AppContext';
import { HeartIcon, MessageCircleIcon, Share2Icon, MoreHorizontalIcon } from '../icons/Icon';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { users } = useContext(AppContext);
  const author = users.find(u => u.id === post.userId);

  if (!author) return null;

  return (
    <div className="bg-secondary border border-border-color rounded-lg overflow-hidden">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center">
          <img src={author.avatarUrl} alt={author.name} className="w-10 h-10 rounded-full" />
          <div className="ml-3">
            <p className="font-semibold text-text-primary">{author.name}</p>
            <p className="text-xs text-text-secondary">{post.timestamp}</p>
          </div>
        </div>
        <button className="text-text-secondary hover:text-text-primary">
          <MoreHorizontalIcon className="w-5 h-5" />
        </button>
      </div>

      <p className="px-4 pb-4 text-text-primary whitespace-pre-wrap">{post.caption}</p>

      {post.imageUrl && (
        <img src={post.imageUrl} alt="Post content" className="w-full h-auto" />
      )}

      <div className="p-4 flex justify-between items-center text-text-secondary">
        <div className="flex items-center space-x-2">
            <HeartIcon className="w-5 h-5" />
            <span>{post.likes}</span>
        </div>
        <div className="flex items-center space-x-2">
            <MessageCircleIcon className="w-5 h-5" />
            <span>{post.comments.length} Comments</span>
        </div>
      </div>

      <div className="border-t border-border-color p-2 flex items-center space-x-2">
        <button className="flex-1 flex items-center justify-center p-2 rounded-md hover:bg-border-color transition-colors duration-200">
            <HeartIcon className="w-6 h-6 mr-2 text-text-secondary"/>
            <span className="font-semibold text-text-secondary">Like</span>
        </button>
        <button className="flex-1 flex items-center justify-center p-2 rounded-md hover:bg-border-color transition-colors duration-200">
            <MessageCircleIcon className="w-6 h-6 mr-2 text-text-secondary"/>
            <span className="font-semibold text-text-secondary">Comment</span>
        </button>
        <button className="flex-1 flex items-center justify-center p-2 rounded-md hover:bg-border-color transition-colors duration-200">
            <Share2Icon className="w-6 h-6 mr-2 text-text-secondary"/>
            <span className="font-semibold text-text-secondary">Share</span>
        </button>
      </div>
    </div>
  );
};
