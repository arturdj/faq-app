interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  createdAt?: string;
  updatedAt?: string;
  tags?: string[];
}

interface FAQData {
  faqs: FAQItem[];
  categories: string[];
  lastUpdated: string;
  version: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isAdmin: boolean;
}

interface GitHubConfig {
  owner: string;
  repo: string;
  branch: string;
  filePath: string;
}

interface PullRequest {
  title: string;
  body: string;
  head: string;
  base: string;
}

export type { FAQItem, FAQData, User, GitHubConfig, PullRequest };
