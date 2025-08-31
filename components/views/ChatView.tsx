
import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { ConversationList } from '../chat/ConversationList';
import { ChatWindow } from '../chat/ChatWindow';

export const ChatView: React.FC = () => {
    const { conversations } = useContext(AppContext);
    const [selectedConversationId, setSelectedConversationId] = useState<string | null>(conversations[0]?.id || null);

    const selectedConversation = conversations.find(c => c.id === selectedConversationId);

    return (
        <div className="flex h-full">
            <ConversationList
                selectedConversationId={selectedConversationId}
                setSelectedConversationId={setSelectedConversationId}
            />
            {selectedConversation ? (
                <ChatWindow conversation={selectedConversation} />
            ) : (
                <div className="flex-1 flex items-center justify-center text-text-secondary">
                    Select a conversation to start chatting.
                </div>
            )}
        </div>
    );
};
