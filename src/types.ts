/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SimulatedUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  color: string;
  streak: number;
  points: number;
  completedTodayCount: number;
}

export interface Habit {
  id: string;
  title: string;
  description: string;
  category: "Health" | "Fitness" | "Mind" | "Productivity" | "Routine";
  streak: number;
  maxStreak: number;
  history: Record<string, boolean>; // 'YYYY-MM-DD' -> true
  createdAt: string;
  creatorId: string;
  isArchived?: boolean;
  reminderTime?: string; // "HH:MM" 24h format, e.g. "08:30"
}

export interface GroupMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  senderColor: string;
  text: string;
  timestamp: string; // ISO String
}

export interface FCMNotification {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  isRead: boolean;
}

export interface AndroidFile {
  name: string;
  path: string;
  language: "kotlin" | "gradle" | "xml" | "json";
  content: string;
}
