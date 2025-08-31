
import React, { useContext } from 'react';
import { CreatePost } from '../feed/CreatePost';
import { PostCard } from '../feed/PostCard';
import { AppContext } from '../../contexts/AppContext';

export const FeedView: React.FC = () => {
  const { posts } = useContext(AppContext);

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <CreatePost />
      <div className="mt-8 space-y-6">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};
