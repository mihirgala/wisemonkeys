export interface User {
  id: string;
  name: string;
  handle: string;
  avatarUrl?: string;
  followers?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  author: User;
  views: number;
  slug: string;
}

export interface QuestionPost {
  id: string;
  title: string;
  author: User;
  answers: number;
  views: number;
  slug: string;
}

export const DUMMY_USERS: User[] = [
  { id: '1', name: 'Amey Lad', handle: '25_ameylad', followers: '1.2k', avatarUrl: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: 'Manav', handle: 'manav', followers: '850', avatarUrl: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', name: 'Vaibhav Kokare', handle: 'Vaibhav Kokare', followers: '420', avatarUrl: 'https://i.pravatar.cc/150?u=3' },
  { id: '4', name: 'Adnan Shaikh', handle: 'adnanshaikh', followers: '2.1k', avatarUrl: 'https://i.pravatar.cc/150?u=4' },
  { id: '5', name: 'Pallavi Bagde', handle: 'pallavibagde', followers: '5.4k', avatarUrl: 'https://i.pravatar.cc/150?u=5' },
];

export const DUMMY_BLOGS: BlogPost[] = [
  { id: 'b1', title: 'MIDDLE CLASS MELODIES!!', author: DUMMY_USERS[0], views: 15500, slug: 'middle-class-melodies' },
  { id: 'b2', title: 'Safeguarding Your Data: The Importance of Wireless Encryption', author: DUMMY_USERS[1], views: 11500, slug: 'safeguarding-data' },
  { id: 'b3', title: 'Firewall in Computer Network', author: DUMMY_USERS[2], views: 42401, slug: 'firewall-computer-network' },
  { id: 'b4', title: 'Social Engineering Attacks', author: DUMMY_USERS[3], views: 11501, slug: 'social-engineering-attacks' },
];

export const DUMMY_QUESTIONS: QuestionPost[] = [
  { id: 'q1', title: 'Difference models of R Pi', author: DUMMY_USERS[4], answers: 5, views: 3501, slug: 'difference-models-r-pi' },
  { id: 'q2', title: 'Setting objectives', author: DUMMY_USERS[0], answers: 2, views: 4500, slug: 'setting-objectives' },
  { id: 'q3', title: 'state and explain different network topology ?', author: DUMMY_USERS[1], answers: 8, views: 3202, slug: 'network-topology' },
  { id: 'q4', title: 'How to implement binary search in Python?', author: DUMMY_USERS[2], answers: 12, views: 8900, slug: 'binary-search-python' },
  { id: 'q5', title: 'What is the best way to learn React in 2024?', author: DUMMY_USERS[3], answers: 45, views: 15000, slug: 'learn-react-2024' },
  { id: 'q6', title: 'Difference between UI and UX?', author: DUMMY_USERS[4], answers: 14, views: 6700, slug: 'ui-vs-ux' },
];
