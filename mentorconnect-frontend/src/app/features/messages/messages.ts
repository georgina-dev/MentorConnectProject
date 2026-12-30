
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  sender: 'sent' | 'received';
  text: string;
  time: string;
}

interface Conversation {
  id: number;
  name: string;
  initials: string;
  lastMessage: string;
  lastMessageTime: string;
  messages: ChatMessage[];
}

@Component({
  selector: 'app-messages',
  imports: [FormsModule],
  templateUrl: './messages.html',
  styleUrl: './messages.css'
})
export class Messages {

  conversations: Conversation[] = [

    {
      id: 1,
      name: 'Daniel Mwangi',
      initials: 'DM',
      lastMessage: 'That sounds like a great idea!',
      lastMessageTime: '10:42 AM',
      messages: [
        {
          sender: 'received',
          text: 'Hello! I have been looking at your interest in web development. What are you currently working on?',
          time: '10:30 AM'
        },
        {
          sender: 'sent',
          text: "Hi Daniel! I'm currently learning Angular and building a mentorship platform.",
          time: '10:35 AM'
        },
        {
          sender: 'received',
          text: 'That sounds like a great idea! I would be happy to share some advice along the way.',
          time: '10:42 AM'
        }
      ]
    },

    {
      id: 2,
      name: 'Grace Wanjiku',
      initials: 'GW',
      lastMessage: "I'll share the resources with you.",
      lastMessageTime: 'Yesterday',
      messages: [
        {
          sender: 'received',
          text: 'Hello! It was lovely discussing your business ideas with you.',
          time: '2:10 PM'
        },
        {
          sender: 'sent',
          text: 'Thank you, Grace! Your advice was really helpful.',
          time: '2:15 PM'
        },
        {
          sender: 'received',
          text: "I'll share the resources with you.",
          time: '2:20 PM'
        }
      ]
    },

    {
      id: 3,
      name: 'Amina Hassan',
      initials: 'AH',
      lastMessage: 'Thank you for your help!',
      lastMessageTime: 'Monday',
      messages: [
        {
          sender: 'sent',
          text: 'How is your data science project coming along?',
          time: '9:00 AM'
        },
        {
          sender: 'received',
          text: 'It is coming along quite well. I have made some progress with the research.',
          time: '9:15 AM'
        },
        {
          sender: 'received',
          text: 'Thank you for your help!',
          time: '9:20 AM'
        }
      ]
    }

  ];

  selectedConversation: Conversation = this.conversations[0];

  selectConversation(conversation: Conversation): void {
    this.selectedConversation = conversation;
  }

  newMessage = '';

sendMessage(): void {
  const text = this.newMessage.trim();

  if (!text) {
    return;
  }

  this.selectedConversation.messages.push({
    sender: 'sent',
    text: text,
    time: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })
  });

  this.selectedConversation.lastMessage = text;
  this.selectedConversation.lastMessageTime = 'Just now';

  this.newMessage = '';
}

  searchTerm = '';

  get filteredConversations(): Conversation[] {
  const search = this.searchTerm.toLowerCase().trim();

  return this.conversations.filter(conversation =>
    conversation.name.toLowerCase().includes(search)
  );
}

}
