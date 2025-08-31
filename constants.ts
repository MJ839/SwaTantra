import type { User, Post, Conversation, Notification, Server } from './types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Eleanor Vance',
    username: 'evance',
    avatarUrl: 'https://picsum.photos/id/1027/200/200',
    headline: 'Senior Frontend Engineer at Innovate Inc.',
    bio: 'Crafting beautiful and intuitive user experiences with React and TypeScript. Passionate about design systems and performance. Coffee enthusiast.',
    location: 'San Francisco, CA',
    connections: 3,
    connectionIds: ['user-2', 'user-3', 'user-4'],
    skills: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'Tailwind CSS', 'Figma'],
    experience: [
      { title: 'Senior Frontend Engineer', company: 'Innovate Inc.', period: '2021 - Present', description: 'Leading frontend development for the main product suite.', logoUrl: 'https://picsum.photos/id/1/32/32' },
      { title: 'Frontend Developer', company: 'Tech Solutions', period: '2018 - 2021', description: 'Built and maintained client-facing web applications.', logoUrl: 'https://picsum.photos/id/2/32/32' },
    ],
    lifeProfile: {
      bannerUrl: 'https://picsum.photos/id/1015/1200/300',
      personalBio: 'Finding beauty in the everyday. When I\'m not coding, you can find me hiking with my dog or exploring new coffee shops. 🌲☕️',
      gallery: [
        'https://picsum.photos/id/1016/400/400',
        'https://picsum.photos/id/1018/400/400',
        'https://picsum.photos/id/1019/400/400',
        'https://picsum.photos/id/1025/400/400',
      ],
      interests: ['Hiking', 'Photography', 'Coffee', 'Indie Music', 'Documentaries'],
    }
  },
  {
    id: 'user-2',
    name: 'Marcus Holloway',
    username: 'mholloway',
    avatarUrl: 'https://picsum.photos/id/1005/200/200',
    headline: 'Cybersecurity Analyst | Ethical Hacker',
    bio: 'Protecting digital assets and infrastructure. Always learning, always adapting.',
    location: 'New York, NY',
    connections: 1,
    connectionIds: ['user-1'],
    skills: ['Penetration Testing', 'Network Security', 'Python', 'Cryptography'],
    experience: [
       { title: 'Cybersecurity Analyst', company: 'SecureNet', period: '2019 - Present', description: 'Monitoring and defending against cyber threats.', logoUrl: 'https://picsum.photos/id/3/32/32' },
    ],
    lifeProfile: {
        bannerUrl: 'https://picsum.photos/id/20/1200/300',
        personalBio: 'In the digital shadows, I find clarity. Exploring the intersection of technology and security. My hobbies include retro gaming and building custom keyboards.',
        gallery: [
            'https://picsum.photos/id/30/400/400',
            'https://picsum.photos/id/31/400/400',
            'https://picsum.photos/id/32/400/400',
        ],
        interests: ['Retro Gaming', 'Mechanical Keyboards', 'CTF Competitions', 'Sci-Fi Films'],
    }
  },
    {
    id: 'user-3',
    name: 'Chloe Price',
    username: 'cprice',
    avatarUrl: 'https://picsum.photos/id/1011/200/200',
    headline: 'UX/UI Designer at Creative Minds',
    bio: 'Designing user-centric interfaces that are both beautiful and functional. Lover of punk rock and dogs.',
    location: 'Seattle, WA',
    connections: 2,
    connectionIds: ['user-1', 'user-4'],
    skills: ['UI Design', 'UX Research', 'Prototyping', 'Figma', 'Adobe XD'],
    experience: [
      { title: 'UX/UI Designer', company: 'Creative Minds', period: '2020 - Present', description: 'Designing intuitive user flows and pixel-perfect interfaces.', logoUrl: 'https://picsum.photos/id/4/32/32' },
    ],
     lifeProfile: {
        bannerUrl: 'https://picsum.photos/id/1040/1200/300',
        personalBio: 'Fueled by creativity, punk rock, and a rebellious spirit. I spend my free time sketching, attending local shows, and taking my dog on adventures.',
        gallery: [
            'https://picsum.photos/id/1041/400/400',
            'https://picsum.photos/id/1042/400/400',
        ],
        interests: ['Sketching', 'Live Music', 'Animal Rescue', 'Vintage Clothes'],
    }
  },
    {
    id: 'user-4',
    name: 'Frank Bowers',
    username: 'fbowers',
    avatarUrl: 'https://picsum.photos/id/1012/200/200',
    headline: 'Project Manager at BuildIt Corp',
    bio: 'Agile enthusiast, making sure projects are delivered on time and on budget.',
    location: 'Austin, TX',
    connections: 2,
    connectionIds: ['user-1', 'user-3'],
    skills: ['Agile Methodologies', 'Scrum', 'Jira', 'Project Planning', 'Risk Management'],
    experience: [
      { title: 'Project Manager', company: 'BuildIt Corp', period: '2017 - Present', description: 'Managing cross-functional teams to deliver complex software projects.', logoUrl: 'https://picsum.photos/id/5/32/32' },
    ]
  }
];

export const mockCurrentUser = mockUsers[0];

export const mockPosts: Post[] = [
  {
    id: 'post-1',
    userId: 'user-3',
    imageUrl: 'https://picsum.photos/id/10/800/600',
    caption: 'Just finished a new branding concept for a client. Really happy with how the colors came together. What do you all think? #uidesign #ux #branding',
    likes: 128,
    comments: [
      { id: 'c-1', userId: 'user-1', text: 'This looks amazing, Chloe! 🔥', timestamp: '2h ago' },
      { id: 'c-2', userId: 'user-4', text: 'Great work! The palette is perfect.', timestamp: '1h ago' }
    ],
    timestamp: '3h ago'
  },
  {
    id: 'post-2',
    userId: 'user-2',
    caption: 'Attended a fascinating talk on zero-trust architecture today. The future of cybersecurity is all about assuming breach and verifying everything. #cybersecurity #infosec #zerotrust',
    likes: 76,
    comments: [],
    timestamp: '8h ago'
  },
  {
    id: 'post-3',
    userId: 'user-1',
    imageUrl: 'https://picsum.photos/id/24/800/600',
    caption: 'Weekend hike to clear the head. Sometimes you need to disconnect to reconnect. 🌲',
    likes: 250,
    comments: [
        { id: 'c-3', userId: 'user-3', text: 'So jealous! Looks beautiful.', timestamp: '1d ago' },
    ],
    timestamp: '1d ago'
  }
];

export const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    participantIds: ['user-1', 'user-2'],
    messages: [
      { id: 'm-1', senderId: 'user-2', text: 'Hey, did you see the latest CVE report?', timestamp: '10:30 AM' },
      { id: 'm-2', senderId: 'user-1', text: 'Not yet, was just about to look. Anything major?', timestamp: '10:31 AM' },
      { id: 'm-3', senderId: 'user-2', text: 'A big one for Apache Struts. We should probably check our legacy systems.', timestamp: '10:31 AM' },
    ]
  },
  {
    id: 'conv-2',
    participantIds: ['user-1', 'user-3'],
    messages: [
      { id: 'm-4', senderId: 'user-3', text: 'Hey! I have that wireframe ready for you to look at.', timestamp: 'Yesterday' },
      { id: 'm-5', senderId: 'user-1', text: 'Awesome, send it over! Excited to see it.', timestamp: 'Yesterday' },
    ]
  },
   {
    id: 'conv-3',
    participantIds: ['user-1', 'user-4'],
    messages: [
      { id: 'm-6', senderId: 'user-4', text: 'Quick question about the Q3 roadmap. Do you have a minute?', timestamp: 'Monday' },
    ]
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'comment',
    userId: 'user-4',
    postId: 'post-1',
    read: false,
    timestamp: '1h ago'
  },
  {
    id: 'notif-2',
    type: 'like',
    userId: 'user-3',
    postId: 'post-3',
    read: false,
    timestamp: '3h ago'
  },
  {
    id: 'notif-3',
    type: 'connection',
    userId: 'user-2',
    read: false,
    timestamp: '1d ago'
  },
  {
    id: 'notif-4',
    type: 'message',
    userId: 'user-3',
    read: true,
    timestamp: '2d ago'
  }
];

export const mockServers: Server[] = [
    {
        id: 'server-1',
        name: 'React Developers',
        iconUrl: 'https://picsum.photos/id/40/200/200',
        memberIds: ['user-1', 'user-3', 'user-4'],
        channels: [
            {
                id: 'chan-1-1', name: 'general', type: 'text', messages: [
                    {id: 'cm-1', userId: 'user-3', text: 'Hey everyone! Welcome to the server.', timestamp: '10:00 AM'},
                    {id: 'cm-2', userId: 'user-1', text: 'Glad to be here! Working on a cool project with the new React 19 features.', timestamp: '10:02 AM'},
                ]
            },
            { id: 'chan-1-2', name: 'react-19', type: 'text', messages: [] },
            { id: 'chan-1-3', name: 'help-and-support', type: 'text', messages: [] },
            { id: 'chan-1-4', name: 'Lounge', type: 'voice' },
            { id: 'chan-1-5', name: 'Pair Programming', type: 'voice' },
        ]
    },
    {
        id: 'server-2',
        name: 'Design Hub',
        iconUrl: 'https://picsum.photos/id/10/200/200',
        memberIds: ['user-1', 'user-3'],
        channels: [
            { id: 'chan-2-1', name: 'inspiration', type: 'text', messages: [ {id: 'cm-3', userId: 'user-3', text: 'Just dropped a new branding concept in the feed, check it out!', timestamp: '1:15 PM'} ] },
            { id: 'chan-2-2', name: 'figma-tips', type: 'text', messages: [] },
            { id: 'chan-2-3', name: 'Design Critique', type: 'voice' },
        ]
    },
    {
        id: 'server-3',
        name: 'CyberSec Crew',
        iconUrl: 'https://picsum.photos/id/0/200/200',
        memberIds: ['user-2'],
        channels: [
            { id: 'chan-3-1', name: 'latest-threats', type: 'text', messages: [] },
            { id: 'chan-3-2', name: 'War Room', type: 'voice' },
        ]
    }
];