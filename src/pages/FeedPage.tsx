import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PostEditor from '../components/PostEditor';
import PostCard from '../components/PostCard';
import Modal from '../components/Modal';

const defaultPosts = [
    {
        id: 1,
        author: 'Theresa Webb',
        avatar: 'https://i.pravatar.cc/150?u=theresa',
        time: '5 mins ago',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        emoji: '😊'
    },
    {
        id: 2,
        author: 'John Doe',
        avatar: 'https://i.pravatar.cc/150?u=john',
        time: '5 mins ago',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        emoji: '👋'
    },
    {
        id: 3,
        author: 'Jane Doe',
        avatar: 'https://i.pravatar.cc/150?u=jane',
        time: '5 mins ago',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        emoji: '💀'
    }
];

const FeedPage: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [posts, setPosts] = useState(() => {
        const savedPosts = localStorage.getItem('foo-rum-posts');
        return savedPosts ? JSON.parse(savedPosts) : defaultPosts;
    });

    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('foo-rum-posts', JSON.stringify(posts));
    }, [posts]);

    const handleInteraction = (callback: () => void) => {
        if (!user) {
            setIsAuthModalOpen(true);
        } else {
            callback();
        }
    };

    const handlePublish = (content: string) => {
        const newPost = {
            id: Date.now(),
            author: user?.email.split('@')[0] || 'Anonymous',
            avatar: `https://i.pravatar.cc/150?u=${user?.email || 'anon'}`,
            time: 'Just now',
            content,
            emoji: '💬'
        };
        setPosts([newPost, ...posts]);
    };

    return (
        <div className="pb-20">
            <div className="max-w-[700px] mx-auto px-4">
                <header className="flex justify-between items-center py-8 mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 border-4 border-black rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-black rounded-full"></div>
                        </div>
                        <span className="font-bold text-xl">foo-rum</span>
                    </div>
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-gray-500 italic">Hello, {user.email}</span>
                            <button
                                onClick={() => {
                                    localStorage.removeItem('foo-rum-user');
                                    window.location.reload();
                                }}
                                className="flex items-center gap-2 text-sm font-bold text-gray-900 group"
                            >
                                Logout
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                            </button>
                        </div>
                    ) : (
                        <button onClick={() => navigate('/signin')} className="flex items-center gap-2 text-sm font-bold text-gray-900 group">
                            Login
                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                            </svg>
                        </button>
                    )}
                </header>

                <section className="space-y-6">
                    <PostEditor onPublish={(content: string) => handleInteraction(() => handlePublish(content))} />

                    <div className="space-y-8 mt-12">
                        {posts.map((post: any) => (
                            <PostCard
                                key={post.id}
                                {...post}
                                onInteraction={() => handleInteraction(() => alert('function not implemented'))}
                            />
                        ))}
                    </div>
                </section>
            </div>

            <Modal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                title="Sign in to continue"
                description="Sign in to access all the features on this app"
                actionText="Sign In"
                onAction={() => navigate('/signin')}
            />
        </div>
    );
};

export default FeedPage;
