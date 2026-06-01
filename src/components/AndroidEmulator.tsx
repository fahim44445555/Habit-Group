/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Smartphone,
  Wifi,
  Battery,
  Send,
  Trophy,
  CheckCircle,
  MessageSquare,
  TrendingUp,
  Plus,
  Bell,
  X,
  Target,
  Sparkles,
  Award,
  Flame,
  User,
  Zap,
  Archive,
  Clock,
  Edit3,
} from "lucide-react";
import { SimulatedUser, Habit, GroupMessage, FCMNotification } from "../types";

// Static Initial Users
const INITIAL_USERS: SimulatedUser[] = [
  { id: "user_alex", name: "Alex", email: "alex@circle.io", avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop", color: "#3B82F6", streak: 5, points: 340, completedTodayCount: 2 },
  { id: "user_emma", name: "Emma", email: "emma@circle.io", avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", color: "#10B981", streak: 12, points: 410, completedTodayCount: 1 },
  { id: "user_sofia", name: "Sofia", email: "sofia@circle.io", avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop", color: "#8B5CF6", streak: 3, points: 280, completedTodayCount: 0 },
  { id: "user_ryan", name: "Ryan", email: "ryan@circle.io", avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", color: "#F97316", streak: 0, points: 190, completedTodayCount: 0 },
  { id: "user_liam", name: "Liam", email: "liam@circle.io", avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", color: "#EC4899", streak: 4, points: 210, completedTodayCount: 1 },
  { id: "user_chloe", name: "Chloe", email: "chloe@circle.io", avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", color: "#06B6D4", streak: 1, points: 150, completedTodayCount: 0 },
  { id: "user_david", name: "David", email: "david@circle.io", avatarUrl: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=100&h=100&fit=crop", color: "#F59E0B", streak: 8, points: 300, completedTodayCount: 2 },
  { id: "user_zoe", name: "Zoe", email: "zoe@circle.io", avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop", color: "#A855F7", streak: 2, points: 240, completedTodayCount: 0 },
  { id: "user_mason", name: "Mason", email: "mason@circle.io", avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop", color: "#14B8A6", streak: 4, points: 200, completedTodayCount: 1 },
  { id: "user_lucas", name: "Lucas", email: "lucas@circle.io", avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop", color: "#6366F1", streak: 3, points: 270, completedTodayCount: 1 }
];

const INITIAL_HABITS: Habit[] = [
  { id: "habit_1", title: "Jog 5 Kilometers 🏃‍♂️", description: "Early morning cardiovascular activity", category: "Fitness", streak: 5, maxStreak: 14, history: { "2026-06-01": true, "2026-05-31": true, "2026-05-30": true, "2026-05-29": true, "2026-05-28": true }, createdAt: "2026-05-15T08:00:00Z", creatorId: "user_alex" },
  { id: "habit_2", title: "Mindfulness Space 🧘‍♀️", description: "Diaphragmatic loops breathing session", category: "Mind", streak: 12, maxStreak: 15, history: { "2026-06-01": true, "2026-05-31": true, "2026-05-30": true, "2026-05-29": true, "2026-05-28": true, "2026-05-27": true, "2026-05-26": true, "2026-05-25": true, "2026-05-24": true, "2026-05-23": true, "2026-05-22": true, "2026-05-21": true }, createdAt: "2026-05-10T11:00:00Z", creatorId: "user_emma" },
  { id: "habit_3", title: "Hydrate (3 Liters) 💧", description: "Track custom liquid intake and stay flush", category: "Health", streak: 8, maxStreak: 10, history: { "2026-06-01": true, "2026-05-31": true, "2026-05-30": true, "2026-05-29": true, "2026-05-28": true, "2026-05-27": true, "2026-05-26": true, "2026-05-25": true }, createdAt: "2026-05-12T07:00:00Z", creatorId: "user_david" },
  { id: "habit_4", title: "TypeScript & Kotlin Coding 📚", description: "Write standard algorithms or app logic", category: "Productivity", streak: 3, maxStreak: 6, history: { "2026-06-01": false, "2026-05-31": true, "2026-05-30": true, "2026-05-29": true }, createdAt: "2026-05-20T09:00:00Z", creatorId: "user_sofia" },
  { id: "habit_5", title: "Clean Room / Desk 🧼", description: "Maintain workspace and clean physical layout", category: "Routine", streak: 1, maxStreak: 3, history: { "2026-06-01": false, "2026-05-31": true }, createdAt: "2026-05-28T14:30:00Z", creatorId: "user_chloe" }
];

const INITIAL_CHAT: GroupMessage[] = [
  { id: "msg_1", senderId: "user_alex", senderName: "Alex", senderAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop", senderColor: "#3B82F6", text: "Hey collective! Let's lock in our 10-user group streaks today! 🔥", timestamp: "2026-06-01T09:00:00Z" },
  { id: "msg_2", senderId: "user_emma", senderName: "Emma", senderAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", senderColor: "#10B981", text: "Checked in my mindfulness already. Felt highly focused 🧘‍♀️✨", timestamp: "2026-06-01T09:12:00Z" },
  { id: "msg_3", senderId: "user_david", senderName: "David", senderAvatar: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=100&h=100&fit=crop", senderColor: "#F59E0B", text: "Drank 1.5L before noon! Easy water checks today.", timestamp: "2026-06-01T10:05:00Z" }
];

export default function AndroidEmulator() {
  // Mobile app persistent states
  const [users, setUsers] = useState<SimulatedUser[]>(() => {
    const saved = localStorage.getItem("hc_users");
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem("hc_habits");
    return saved ? JSON.parse(saved) : INITIAL_HABITS;
  });
  const [messages, setMessages] = useState<GroupMessage[]>(() => {
    const saved = localStorage.getItem("hc_messages");
    return saved ? JSON.parse(saved) : INITIAL_CHAT;
  });

  // Emulator-specific states
  const [activeUser, setActiveUser] = useState<SimulatedUser>(users[0]);
  const [activeTab, setActiveTab] = useState<"habits" | "leaderboard" | "chat" | "stats">("habits");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  
  // Custom alerts triggers
  const [fcmNotification, setFcmNotification] = useState<FCMNotification | null>(null);
  
  // Modal states
  const [newHabitModal, setNewHabitModal] = useState(false);
  const [newHabitTitle, setNewHabitTitle] = useState("");
  const [newHabitDesc, setNewHabitDesc] = useState("");
  const [newHabitCat, setNewHabitCat] = useState<Habit["category"]>("Routine");
  const [newHabitReminder, setNewHabitReminder] = useState(""); // 24hr string, e.g. "08:00"

  // Archive accordion toggler
  const [showArchived, setShowArchived] = useState(false);

  // Profile customization states
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [editDisplayName, setEditDisplayName] = useState(activeUser.name);
  const [editAvatarUrl, setEditAvatarUrl] = useState(activeUser.avatarUrl);
  
  // Predefined avatar selections for high-fidelity profile customization
  const PRESET_AVATARS = [
    { title: "Active Athlete", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" },
    { title: "Team Designer", url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
    { title: "Mindfulness Coach", url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" },
    { title: "Tech Founder", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" },
    { title: "Elite Runner", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" },
    { title: "Creative Writer", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" }
  ];
  
  // Chat input
  const [chatInput, setChatInput] = useState("");
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Synchronize edit values whenever active user switches
  useEffect(() => {
    setEditDisplayName(activeUser.name);
    setEditAvatarUrl(activeUser.avatarUrl);
  }, [activeUser]);

  // Handle Archiving / Unarchiving action
  const toggleArchiveHabit = (habitId: string) => {
    setHabits((prevHabits) => {
      return prevHabits.map((habit) => {
        if (habit.id === habitId) {
          const nextArchived = !habit.isArchived;
          triggerFCMNotification(
            nextArchived ? "Goal Archived 📂" : "Goal Restored 🔁",
            `Habit "${habit.title}" updated by ${activeUser.name}. Multipliers and completion history are stored securely in Firestore!`
          );
          return { ...habit, isArchived: nextArchived };
        }
        return habit;
      });
    });
  };

  // Handle scheduling a quick manual daily alarm simulation
  const simulateDailyReminder = (habit: Habit) => {
    if (!habit.reminderTime) return;
    triggerFCMNotification(
      "Daily Alarm Reminder ⏰",
      `FCM scheduler alert for task: "${habit.title}" preset at ${habit.reminderTime}! Complete today's goal to shield your streak of ${habit.streak} days!`
    );
  };

  // Handle saving the user profile customizations
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = editDisplayName.trim();
    if (!cleanName) return;

    // Update members list
    setUsers((prevUsers) => {
      const updated = prevUsers.map((u) => {
        if (u.id === activeUser.id) {
          const newUser = { ...u, name: cleanName, avatarUrl: editAvatarUrl };
          setActiveUser(newUser); // update current view identity
          return newUser;
        }
        return u;
      });
      return updated;
    });

    // Cascade: sync senders names and icons across group messaging for real-time fidelity
    setMessages((prevMsgs) => {
      return prevMsgs.map((msg) => {
        if (msg.senderId === activeUser.id) {
          return { ...msg, senderName: cleanName, senderAvatar: editAvatarUrl };
        }
        return msg;
      });
    });

    triggerFCMNotification(
      "Profile Customized! Profile updated",
      `${cleanName} customized display name & selected a new identity avatar.`
    );
    setProfileModalOpen(false);
  };

  // Sync to LS
  useEffect(() => {
    localStorage.setItem("hc_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("hc_habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("hc_messages", JSON.stringify(messages));
    if (activeTab === "chat") {
      scrollToChatBottom();
    }
  }, [messages, activeTab]);

  const scrollToChatBottom = () => {
    setTimeout(() => {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Switch identity
  const handleUserSwitch = (userId: string) => {
    const fetched = users.find((u) => u.id === userId);
    if (fetched) {
      setActiveUser(fetched);
    }
  };

  // Log Check-in completion toggle
  const toggleHabitComplete = (habitId: string) => {
    const targetDate = "2026-06-01"; // Fixed simulation today date
    const updatedHabits = habits.map((habit) => {
      if (habit.id === habitId) {
        const isCompleted = !(habit.history[targetDate]);
        const updatedHistory = { ...habit.history, [targetDate]: isCompleted };
        
        // Recalculate streak
        let streakCount = 0;
        let dateToCheck = new Date("2026-06-01");
        
        // If not completed today, check starting from yesterday
        if (!updatedHistory[dateToCheck.toISOString().split("T")[0]]) {
          dateToCheck.setDate(dateToCheck.getDate() - 1);
        }
        
        while (updatedHistory[dateToCheck.toISOString().split("T")[0]]) {
          streakCount++;
          dateToCheck.setDate(dateToCheck.getDate() - 1);
        }

        const maxStreak = Math.max(habit.maxStreak || 0, streakCount);

        // Adjust points and streak for active member
        setUsers((prevUsers) => {
          return prevUsers.map((u) => {
            if (u.id === activeUser.id) {
              const deltaPoints = isCompleted ? 15 : -15; // +15 points per daily logging
              const updatedPoints = Math.max(0, u.points + deltaPoints);
              
              // Recalculating combined user streak according to highest habit streak
              const userStreak = isCompleted ? Math.max(u.streak, streakCount) : u.streak;
              
              const updatedUser = {
                ...u,
                points: updatedPoints,
                streak: userStreak,
                completedTodayCount: isCompleted ? u.completedTodayCount + 1 : Math.max(0, u.completedTodayCount - 1),
              };

              // Sync Active Selected user state
              if (u.id === activeUser.id) {
                setActiveUser(updatedUser);
              }
              return updatedUser;
            }
            return u;
          });
        });

        // Trigger Simulated Push FCM
        if (isCompleted) {
          triggerFCMNotification(
            "Habit Logged! 🔁",
            `${activeUser.name} completed: "${habit.title}"! 🔥 Streak extends to ${streakCount} days (+15 points)`
          );
        }

        return {
          ...habit,
          history: updatedHistory,
          streak: streakCount,
          maxStreak,
        };
      }
      return habit;
    });

    setHabits(updatedHabits);
  };

  // Trigger push alert
  const triggerFCMNotification = (title: string, body: string) => {
    setFcmNotification({
      id: Math.random().toString(),
      title,
      body,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isRead: false,
    });
    // Auto erase FCM alert after 5 seconds
    setTimeout(() => {
      setFcmNotification(null);
    }, 6000);
  };

  // Handle adding new habit
  const handleCreateHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitTitle.trim()) return;

    const newHabit: Habit = {
      id: "habit_" + Date.now(),
      title: newHabitTitle,
      description: newHabitDesc || "Private group daily challenge",
      category: newHabitCat,
      streak: 0,
      maxStreak: 0,
      history: {},
      createdAt: new Date().toISOString(),
      creatorId: activeUser.id,
      isArchived: false,
      reminderTime: newHabitReminder || undefined,
    };

    setHabits([newHabit, ...habits]);
    setNewHabitTitle("");
    setNewHabitDesc("");
    setNewHabitCat("Routine");
    setNewHabitReminder("");
    setNewHabitModal(false);

    triggerFCMNotification(
      `New Habit Created ⏰`,
      `${activeUser.name} launched a new daily habit: "${newHabit.title}"!${newHabit.reminderTime ? ` Daily reminder scheduled for ${newHabit.reminderTime}.` : ""}`
    );
  };

  // Handle sending message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: GroupMessage = {
      id: "msg_" + Date.now(),
      senderId: activeUser.id,
      senderName: activeUser.name,
      senderAvatar: activeUser.avatarUrl,
      senderColor: activeUser.color,
      text: chatInput,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setChatInput("");
    scrollToChatBottom();
  };

  // Play sandbox simulation: Randomly trigger checkins for other players to see rankings swap!
  const handleSimulateGroupActivity = () => {
    // Pick a random user other than current active
    const otherUsers = users.filter((u) => u.id !== activeUser.id);
    const randomUser = otherUsers[Math.floor(Math.random() * otherUsers.length)];
    // Pick an uncompleted habit of that user, or random
    const randomHabitIndex = Math.floor(Math.random() * habits.length);
    const selectedHabit = habits[randomHabitIndex];

    const targetDate = "2026-06-01";
    const isCompleted = !selectedHabit.history[targetDate];

    // Trigger update
    const updatedHabits = habits.map((h) => {
      if (h.id === selectedHabit.id) {
        const updatedHistory = { ...h.history, [targetDate]: isCompleted };
        
        let streak = h.streak;
        if (isCompleted) streak = (h.streak || 0) + 1;

        return {
          ...h,
          history: updatedHistory,
          streak,
          maxStreak: Math.max(h.maxStreak, streak),
        };
      }
      return h;
    });

    setHabits(updatedHabits);

    setUsers((prevUsers) => {
      return prevUsers.map((u) => {
        if (u.id === randomUser.id) {
          const delta = isCompleted ? 15 : -15;
          return {
            ...u,
            points: Math.max(0, u.points + delta),
            streak: isCompleted ? Math.max(u.streak, (selectedHabit.streak || 0) + 1) : u.streak,
            completedTodayCount: isCompleted ? u.completedTodayCount + 1 : Math.max(0, u.completedTodayCount - 1),
          };
        }
        return u;
      });
    });

    if (isCompleted) {
      triggerFCMNotification(
        "FCM Group Update 🔔",
        `Circle alert: ${randomUser.name} checked off "${selectedHabit.title}"! 🔥 Streak is now ${selectedHabit.streak + 1} days!`
      );
    }
  };

  // Simulate group chat response
  const handleSimulateGroupChat = () => {
    const otherUsers = users.filter((u) => u.id !== activeUser.id);
    const randomUser = otherUsers[Math.floor(Math.random() * otherUsers.length)];

    const motivationResponses = [
      "Keep pushing guys, leaderboard is getting tight! 🏆",
      "Just finished my morning tasks! Loving the energy in this circle today. 🙌",
      "Let's make sure everyone hits their daily checks! Double points on streaks! 🔥",
      "Wow Sofia, killer streak progress chart there! 📈",
      "Almost forgot to hydration check! Thanks for the notification 💧",
      "Lets gooo! No days off! 💪"
    ];

    const randomResponse = motivationResponses[Math.floor(Math.random() * motivationResponses.length)];

    const newMsg: GroupMessage = {
      id: "msg_group_" + Date.now(),
      senderId: randomUser.id,
      senderName: randomUser.name,
      senderAvatar: randomUser.avatarUrl,
      senderColor: randomUser.color,
      text: randomResponse,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);
    triggerFCMNotification(
      `New chat from ${randomUser.name}`,
      `"${randomResponse}"`
    );
  };

  // Split into active vs archived habits
  const activeHabits = habits.filter((h) => !h.isArchived);
  const archivedHabits = habits.filter((h) => h.isArchived);

  // Calculate stats using active habits
  const totalCompletedToday = activeHabits.filter((h) => h.history["2026-06-01"] === true).length;
  const categories = ["All", "Fitness", "Mind", "Health", "Productivity", "Routine"];
  
  // Sorted leaderboard members
  const leaderboardUsers = [...users].sort((a, b) => b.points - a.points);
  
  const filteredHabits = categoryFilter === "All" 
    ? activeHabits 
    : activeHabits.filter(h => h.category === categoryFilter);

  return (
    <div className="flex flex-col xl:flex-row gap-6 items-start justify-center w-full max-w-7xl mx-auto p-2 sm:p-4">
      
      {/* Simulation Master Controller Console */}
      <div className="relative w-full xl:w-80 bg-slate-800 border border-slate-700/80 rounded-xl p-4 shadow-xl">
        <div className="flex items-center gap-2 border-b border-slate-700 pb-3 mb-4">
          <Zap className="h-5 w-5 text-amber-400" />
          <h3 className="text-sm font-semibold text-slate-100">Sandbox Controls</h3>
        </div>

        <p className="text-xs text-slate-400 mb-4 leading-normal">
          In a collaborative private group (limit 10), users interact core team-style. 
          Modify the dynamic layout below to simulate other users:
        </p>

        {/* User Picker */}
        <div className="mb-5">
          <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Select Active User Identity
          </label>
          <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {users.map((user) => {
              const isActive = user.id === activeUser.id;
              return (
                <button
                  key={user.id}
                  id={`btn-sim-user-${user.name.toLowerCase()}`}
                  onClick={() => handleUserSwitch(user.id)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-all ${
                    isActive
                      ? "bg-indigo-600/30 border border-indigo-500/80 text-white"
                      : "bg-slate-900/40 border border-transparent hover:bg-slate-700 text-slate-300 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                      className="h-6 w-6 rounded-full object-cover border"
                      style={{ borderColor: user.color }}
                    />
                    <span className="text-xs font-semibold">{user.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-slate-400">
                      {user.points} pts
                    </span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Simulations Actions */}
        <div className="space-y-2 border-t border-slate-700 pt-4">
          <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
            Trigger Real-time Inbound Activity
          </label>
          <button
            id="btn-simulate-habit"
            onClick={handleSimulateGroupActivity}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-indigo-600 hover:bg-indigo-500 text-slate-100 rounded-lg text-xs font-semibold transition-colors"
          >
            <CheckCircle className="h-4 w-4 text-emerald-300" />
            Simulate Other User Check-in
          </button>
          
          <button
            id="btn-simulate-chat"
            onClick={handleSimulateGroupChat}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-100 rounded-lg text-xs font-semibold transition-colors"
          >
            <MessageSquare className="h-4 w-4 text-indigo-400" />
            Simulate Other User Chat
          </button>
        </div>
      </div>

      {/* Android Device Shell */}
      <div className="relative mx-auto flex flex-col items-center">
        
        {/* Device Frame Wrapper */}
        <div className="relative w-[340px] h-[670px] bg-slate-950 rounded-[48px] border-[10px] border-slate-900 shadow-2xl overflow-hidden flex flex-col ring-4 ring-indigo-500/10">
          
          {/* Punch Hole Camera Cutout */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-slate-900/60 ml-auto mr-4"></span>
          </div>

          {/* Android Status Bar */}
          <div className="h-10 bg-slate-900 text-slate-200 px-7 flex items-end justify-between pb-1 text-[11px] select-none font-medium z-40">
            <span>11:43</span>
            <div className="flex items-center gap-1.5 pt-1.5">
              <Wifi className="h-3 w-3" />
              <Battery className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* FCM Slidedown Alert Banner */}
          {fcmNotification && (
            <div className="absolute top-11 left-3 right-3 bg-slate-900/95 border border-indigo-500/40 rounded-2xl p-3 shadow-2xl z-50 animate-bounce flex items-start gap-2.5 backdrop-blur-md">
              <div className="bg-indigo-600/20 p-1.5 rounded-xl border border-indigo-400/20">
                <Bell className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[11px] font-bold text-indigo-300 uppercase tracking-widest">
                  FCM Push Alert
                </h4>
                <p className="text-xs font-semibold text-white mt-0.5">{fcmNotification.title}</p>
                <p className="text-[10px] text-slate-300 mt-0.5 leading-normal">{fcmNotification.body}</p>
              </div>
              <button
                id="btn-close-fcm"
                onClick={() => setFcmNotification(null)}
                className="text-slate-400 hover:text-white p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}

          {/* Device Core Screen Content */}
          <div className="flex-1 bg-slate-950 flex flex-col text-slate-100 overflow-hidden relative">
            
            {/* App Head bar */}
            <div className="p-4 pt-1 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                  Habit Circle <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded-full border border-indigo-500/20">Main</span>
                </h1>
                <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1 leading-none">
                  <span>Simulating as <strong style={{ color: activeUser.color }}>{activeUser.name}</strong></span>
                  <button 
                    type="button"
                    id="btn-trigger-edit-profile"
                    onClick={() => setProfileModalOpen(true)}
                    className="p-0.5 rounded text-slate-500 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
                    title="Customize Profile"
                  >
                    <Edit3 className="h-2.5 w-2.5" />
                  </button>
                </p>
              </div>
              <div className="flex items-center gap-1">
                <span className="flex items-center text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                  <Flame className="h-3.5 w-3.5 fill-amber-500 mr-0.5 animate-pulse" />
                  {activeUser.streak}
                </span>
              </div>
            </div>

            {/* Simulated Screens */}
            <div className="flex-1 overflow-y-auto p-3.5 scrollbar-none pb-4">
              
              {/* TAB 1: HABITS */}
              {activeTab === "habits" && (
                <div className="space-y-4">
                  {/* Today tracker */}
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Today&apos;s Checklist</h4>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Completed: {activeHabits.filter(h => h.history["2026-06-01"] === true).length} of {activeHabits.length}
                      </p>
                    </div>
                    {/* Tiny visual progress wheel */}
                    <div className="relative h-10 w-10 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90">
                        <circle cx="20" cy="20" r="16" className="stroke-slate-800" strokeWidth="3" fill="transparent" />
                        <circle cx="20" cy="20" r="16" className="stroke-indigo-500" strokeWidth="3" fill="transparent" 
                          strokeDasharray={2 * Math.PI * 16}
                          strokeDashoffset={2 * Math.PI * 16 * (1 - (activeHabits.filter(h => h.history["2026-06-01"] === true).length / activeHabits.length || 0))}
                        />
                      </svg>
                      <span className="absolute text-[10px] font-bold">
                        {Math.round((activeHabits.filter(h => h.history["2026-06-01"] === true).length / activeHabits.length || 0) * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* Category Selection Filter */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        id={`btn-cat-filter-${cat.toLowerCase()}`}
                        onClick={() => setCategoryFilter(cat)}
                        className={`text-[9px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap border transition-all ${
                          categoryFilter === cat
                            ? "bg-slate-100 text-slate-900 border-white"
                            : "bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Habit List */}
                  <div className="space-y-2.5">
                    {filteredHabits.map((habit) => {
                      const isLoggedToday = habit.history["2026-06-01"] === true;
                      const creator = users.find(u => u.id === habit.creatorId) || users[0];
                      
                      return (
                        <div
                          key={habit.id}
                          className={`p-3 rounded-2xl border transition-all ${
                            isLoggedToday
                              ? "bg-slate-850/60 border-indigo-500/20"
                              : "bg-slate-900/60 border-slate-800 hover:border-slate-750"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                                  {habit.category}
                                </span>
                                <span className="text-[9px] text-slate-500 font-medium">By {creator.name}</span>
                                
                                {habit.reminderTime && (
                                  <span className="flex items-center gap-0.5 text-[8px] font-mono bg-indigo-950/50 text-indigo-300 border border-indigo-900/60 px-1 py-0.2 rounded-full">
                                    <Clock className="h-2.5 w-2.5" />
                                    {habit.reminderTime}
                                  </span>
                                )}
                              </div>
                              <h3 className={`text-xs font-bold mt-1.5 ${isLoggedToday ? "text-slate-400 line-through" : "text-white"}`}>
                                {habit.title}
                              </h3>
                              <p className="text-[10px] text-slate-500 mt-1 line-clamp-1 leading-normal">{habit.description}</p>
                            </div>
                            
                            {/* Fast Action checkbox toggle button */}
                            <button
                              id={`btn-toggle-habit-${habit.id}`}
                              onClick={() => toggleHabitComplete(habit.id)}
                              className={`flex items-center justify-center h-7 w-7 rounded-full border shrink-0 transition-all ${
                                isLoggedToday
                                  ? "bg-indigo-600/20 text-indigo-400 border-indigo-500"
                                  : "border-slate-700 text-slate-600 hover:border-indigo-500/50 hover:text-indigo-400"
                              }`}
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-slate-850 flex items-center justify-between text-[10px] text-slate-400">
                            <div className="flex items-center gap-2">
                              <span className="flex items-center text-amber-500 font-bold">
                                <Flame className="h-3.5 w-3.5 fill-amber-500 mr-0.5" />
                                {habit.streak} day streak
                              </span>
                              <span className="text-slate-500">Record: {habit.maxStreak}d</span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              {habit.reminderTime && (
                                <button
                                  type="button"
                                  id={`btn-test-reminder-${habit.id}`}
                                  onClick={() => simulateDailyReminder(habit)}
                                  className="p-1 bg-slate-950 border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 rounded-lg transition-all"
                                  title="Test Daily Reminder Alert (FCM)"
                                >
                                  <Bell className="h-3 w-3" />
                                </button>
                              )}
                              <button
                                type="button"
                                id={`btn-archive-habit-${habit.id}`}
                                onClick={() => toggleArchiveHabit(habit.id)}
                                className="p-1 bg-slate-950 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/50 rounded-lg transition-all"
                                title="Archive this habit goal"
                              >
                                <Archive className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Archived Habits collapsible section */}
                  {archivedHabits.length > 0 && (
                    <div className="mt-4 border-t border-slate-800/60 pt-3">
                      <button
                        type="button"
                        id="btn-toggle-archived"
                        onClick={() => setShowArchived(!showArchived)}
                        className="w-full flex items-center justify-between text-xs font-bold text-slate-400 hover:text-slate-200 py-1.5 px-2 hover:bg-slate-900/40 rounded-xl transition-all"
                      >
                        <span className="flex items-center gap-1.5">
                          <Archive className="h-3.5 w-3.5 text-rose-450" />
                          Archived Habits ({archivedHabits.length})
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {showArchived ? "Hide ▴" : "Show ▾"}
                        </span>
                      </button>

                      {showArchived && (
                        <div className="space-y-2 mt-2 pl-1 animate-fadeIn">
                          {archivedHabits.map((habit) => {
                            const creator = users.find(u => u.id === habit.creatorId) || users[0];
                            return (
                              <div
                                key={habit.id}
                                className="p-2.5 bg-slate-900/30 border border-slate-900 rounded-xl flex items-center justify-between gap-3 text-slate-400"
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1 flex-wrap">
                                    <span className="text-[7px] uppercase tracking-wider font-extrabold px-1 rounded bg-slate-950 text-slate-500 border border-slate-850">
                                      {habit.category}
                                    </span>
                                    <span className="text-[8px] text-slate-600 font-bold">By {creator.name}</span>
                                  </div>
                                  <h4 className="text-[11px] font-bold text-slate-400 mt-1 truncate">{habit.title}</h4>
                                </div>
                                <div className="flex items-center gap-1shrink-0">
                                  <button
                                    type="button"
                                    id={`btn-restore-${habit.id}`}
                                    onClick={() => toggleArchiveHabit(habit.id)}
                                    className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-[9px] rounded-lg border border-slate-800 transition-colors font-bold"
                                  >
                                    Restore
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Add Habit Prompt button */}
                  <button
                    id="btn-trigger-new-habit"
                    onClick={() => setNewHabitModal(true)}
                    className="w-full py-3 border border-dashed border-slate-800 text-slate-400 hover:text-white rounded-2xl flex items-center justify-center gap-1.5 text-xs font-semibold hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all mt-4"
                  >
                    <Plus className="h-4 w-4" />
                    Create Daily Habit
                  </button>
                </div>
              )}

              {/* TAB 2: LEADERBOARD */}
              {activeTab === "leaderboard" && (
                <div className="space-y-4">
                  <div className="text-center p-3.5 bg-gradient-to-br from-indigo-900/30 to-slate-900/50 border border-indigo-500/10 rounded-2xl">
                    <Trophy className="h-7 w-7 text-amber-400 mx-auto animate-pulse" />
                    <h3 className="text-xs font-extrabold text-slate-200 mt-2">Main Circle Rankings</h3>
                    <p className="text-[10px] text-slate-400 mt-1">10-user competitive leaderboard</p>
                  </div>

                  {/* Rank lists */}
                  <div className="space-y-1.5">
                    {leaderboardUsers.map((user, idx) => {
                      const isCurrent = user.id === activeUser.id;
                      const place = idx + 1;
                      
                      let trophyColor = "text-slate-400";
                      if (place === 1) trophyColor = "text-amber-400";
                      else if (place === 2) trophyColor = "text-slate-200";
                      else if (place === 3) trophyColor = "text-amber-600";

                      return (
                        <div
                          key={user.id}
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all ${
                            isCurrent
                              ? "bg-indigo-600/15 border-indigo-500/40 ring-1 ring-indigo-500/20"
                              : "bg-slate-900/40 border-slate-850"
                          }`}
                        >
                          <span className={`w-4 text-center text-xs font-mono font-black ${trophyColor}`}>
                            {place}
                          </span>

                          <img
                            src={user.avatarUrl}
                            alt={user.name}
                            referrerPolicy="no-referrer"
                            className="h-7 w-7 rounded-full object-cover border"
                            style={{ borderColor: user.color }}
                          />

                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-white truncate flex items-center gap-1">
                              {user.name}
                              {isCurrent && (
                                <span className="text-[8px] font-extrabold bg-indigo-500/20 text-indigo-400 px-1 py-0.2 rounded border border-indigo-500/20">
                                  You
                                </span>
                              )}
                            </h4>
                            <p className="text-[9px] text-slate-500 flex items-center gap-1 mt-0.5">
                              <CheckCircle className="h-2.5 w-2.5 text-slate-600" />
                              {user.completedTodayCount} done today
                            </p>
                          </div>

                          <div className="text-right">
                            <span className="text-xs font-bold text-slate-100 block">{user.points}</span>
                            <span className="text-[9px] text-slate-500 font-medium">points</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: GROUP CHAT */}
              {activeTab === "chat" && (
                <div className="flex flex-col h-[400px]">
                  {/* Messages Feed */}
                  <div className="flex-1 space-y-3 overflow-y-auto mb-3 pr-1 scrollbar-thin">
                    <p className="text-[9px] text-slate-500 text-center uppercase tracking-widest font-bold my-1">
                      Private Group Chat
                    </p>
                    
                    {messages.map((msg) => {
                      const isMe = msg.senderId === activeUser.id;
                      return (
                        <div key={msg.id} className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : ""}`}>
                          <img
                            src={msg.senderAvatar}
                            alt={msg.senderName}
                            referrerPolicy="no-referrer"
                            className="h-6 w-6 rounded-full object-cover shrink-0"
                            style={{ border: `1.5px solid ${msg.senderColor}` }}
                          />
                          <div className="flex flex-col max-w-[70%]">
                            {!isMe && (
                              <span className="text-[9px] font-bold mb-0.5 ml-1" style={{ color: msg.senderColor }}>
                                {msg.senderName}
                              </span>
                            )}
                            <div className={`p-2.5 rounded-2xl text-xs leading-normal font-medium ${
                              isMe
                                ? "bg-indigo-600 text-slate-100 rounded-br-none"
                                : "bg-slate-905 border border-slate-800 text-slate-200 rounded-bl-none"
                            }`}>
                              {msg.text}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={chatBottomRef}></div>
                  </div>

                  {/* Message Input fields */}
                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                      type="text"
                      placeholder={`Chat as ${activeUser.name}...`}
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="submit"
                      id="btn-submit-chat"
                      className="bg-indigo-600 p-2.5 text-white hover:bg-indigo-500 rounded-xl shrink-0 transition-colors"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 4: STREAKS VISUALS */}
              {activeTab === "stats" && (
                <div className="space-y-4">
                  <div className="bg-slate-900/60 border border-slate-805 rounded-2xl p-3.5">
                    <h3 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                      Weekly Progress Analytics
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-1">Completion ratios of main circle</p>

                    {/* Animated custom SVG Graph */}
                    <div className="mt-4 h-32 flex flex-col justify-end">
                      <div className="flex-1 flex items-end justify-between px-1 border-b border-slate-800 pb-1">
                        {[
                          { day: "M", val: 80 },
                          { day: "T", val: 65 },
                          { day: "W", val: 90 },
                          { day: "T", val: 75 },
                          { day: "F", val: 85 },
                          { day: "S", val: 40 },
                          { day: "S", val: 70 },
                        ].map((d, index) => (
                          <div key={index} className="flex flex-col items-center gap-1.5 w-7">
                            <div className="text-[8px] font-mono font-bold text-indigo-400">{d.val}%</div>
                            <div
                              className="w-3 bg-gradient-to-t from-indigo-700 to-indigo-500 rounded-t"
                              style={{ height: `${d.val * 0.8}px` }}
                            ></div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between px-1 mt-1.5 text-[9px] font-bold text-slate-500">
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                        <span>Sun</span>
                      </div>
                    </div>
                  </div>

                  {/* Active Grid Calendar Map for Selected User */}
                  <div className="bg-slate-900/60 border border-slate-805 rounded-2xl p-3.5">
                    <h3 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                      <Flame className="h-4 w-4 text-amber-500 fill-amber-500" />
                      Check-in Heatmap
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-1 mb-3">May - June 2026 logs grid</p>

                    {/* Heatmap simulation */}
                    <div className="grid grid-cols-7 gap-1.5 justify-center">
                      {Array.from({ length: 28 }).map((_, index) => {
                        const dayNum = index + 5;
                        const isLogged = dayNum % 3 !== 0; // Simulated logs
                        return (
                          <div
                            key={index}
                            className={`aspect-square w-full rounded flex items-center justify-center text-[8px] font-mono font-black ${
                              isLogged
                                ? "bg-emerald-600/30 text-emerald-300 border border-emerald-500/35"
                                : "bg-slate-950 text-slate-700 border border-slate-800/80"
                            }`}
                          >
                            {dayNum <= 31 ? dayNum : dayNum - 31}
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-end gap-3 mt-3 text-[9px] text-slate-500 font-bold">
                      <span className="flex items-center gap-1">
                        <span className="h-2 w-2 rounded bg-slate-950 border border-slate-800"></span> Missed
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="h-2 w-2 rounded bg-emerald-600/30 border border-emerald-500/35"></span> Checked
                      </span>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Material 3 Navigation Rails */}
            <div className="h-16 bg-slate-900 border-t border-slate-850 grid grid-cols-4 select-none z-40">
              <button
                id="btn-tab-habits"
                onClick={() => { setActiveTab("habits"); }}
                className={`flex flex-col items-center justify-center gap-1 transition-all ${
                  activeTab === "habits" ? "text-indigo-400 bg-slate-950/20" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <CheckCircle className="h-5 w-5" />
                <span className="text-[9px] font-bold">Checklist</span>
              </button>
              <button
                id="btn-tab-leaderboard"
                onClick={() => { setActiveTab("leaderboard"); }}
                className={`flex flex-col items-center justify-center gap-1 transition-all ${
                  activeTab === "leaderboard" ? "text-indigo-400 bg-slate-950/20" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Trophy className="h-5 w-5" />
                <span className="text-[9px] font-bold">Leaderboard</span>
              </button>
              <button
                id="btn-tab-chat"
                onClick={() => { setActiveTab("chat"); }}
                className={`flex flex-col items-center justify-center gap-1 transition-all ${
                  activeTab === "chat" ? "text-indigo-400 bg-slate-950/20" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <MessageSquare className="h-5 w-5" />
                <span className="text-[9px] font-bold">Chat</span>
              </button>
              <button
                id="btn-tab-stats"
                onClick={() => { setActiveTab("stats"); }}
                className={`flex flex-col items-center justify-center gap-1 transition-all ${
                  activeTab === "stats" ? "text-indigo-400 bg-slate-950/20" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <TrendingUp className="h-5 w-5" />
                <span className="text-[9px] font-bold">Streaks</span>
              </button>
            </div>

            {/* Simulated Android Gestures Notch */}
            <div className="h-1.5 w-28 bg-slate-800 rounded-full mx-auto mb-1.5 shrink-0 z-40"></div>

          </div>
        </div>
      </div>

      {/* NEW HABIT MODAL OVERLAY */}
      {newHabitModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 max-w-sm w-full rounded-2xl p-5 shadow-2xl relative">
            <button
              id="btn-close-new-habit"
              onClick={() => setNewHabitModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5 mb-4">
              <Target className="h-4.5 w-4.5 text-indigo-400" />
              Create Group Habit
            </h3>

            <form onSubmit={handleCreateHabit} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">
                  Habit Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Read 15 Pages 📖"
                  value={newHabitTitle}
                  onChange={(e) => setNewHabitTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">
                  Description
                </label>
                <textarea
                  placeholder="e.g. Expand mental models"
                  value={newHabitDesc}
                  onChange={(e) => setNewHabitDesc(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded-lg p-2.5 h-16 resize-none focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">
                  Category Tag
                </label>
                <select
                  value={newHabitCat}
                  onChange={(e) => setNewHabitCat(e.target.value as Habit["category"])}
                  className="w-full bg-slate-900 border border-slate-700 text-xs text-slate-300 rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Fitness">Fitness 💪</option>
                  <option value="Mind">Mind 🧘‍♀️</option>
                  <option value="Health">Health 💧</option>
                  <option value="Productivity">Productivity 📚</option>
                  <option value="Routine">Routine 🧼</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5 flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-indigo-400" />
                  Daily Reminder Time (FCM Trigger)
                </label>
                <input
                  type="time"
                  value={newHabitReminder}
                  onChange={(e) => setNewHabitReminder(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500 [color-scheme:dark]"
                />
                <span className="text-[9px] text-slate-500 mt-1 block">
                  Simulate automatic daily alarm reminders directly to members.
                </span>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  id="btn-cancel-new-habit"
                  onClick={() => setNewHabitModal(false)}
                  className="flex-1 py-2.5 border border-slate-750 text-slate-400 hover:text-white rounded-lg text-xs font-semibold hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="btn-create-habit-submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-all"
                >
                  Launch Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* USER PROFILE CUSTOMIZATION MODAL OVERLAY */}
      {profileModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 max-w-sm w-full rounded-2xl p-5 shadow-2xl relative">
            <button
              type="button"
              id="btn-close-profile"
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-700"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5 text-slate-100">
              <User className="h-4.5 w-4.5 text-indigo-400" />
              Customize Profile Settings
            </h3>
            <p className="text-[9px] text-slate-400 mb-4">
              Stored securely inside private circle Firestore documents
            </p>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your display name"
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-2">
                  Select Predefined Avatar
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {PRESET_AVATARS.map((av) => {
                    const isSelected = editAvatarUrl === av.url;
                    return (
                      <button
                        key={av.title}
                        type="button"
                        onClick={() => setEditAvatarUrl(av.url)}
                        title={av.title}
                        className={`p-1.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all bg-slate-900/40 cursor-pointer ${
                          isSelected
                            ? "border-indigo-500 bg-indigo-500/15 text-white"
                            : "border-slate-750 text-slate-450 hover:border-slate-600 hover:bg-slate-750/30"
                        }`}
                      >
                        <img
                          src={av.url}
                          alt={av.title}
                          className="h-8 w-8 rounded-full object-cover border border-slate-800"
                        />
                        <span className="text-[7.5px] font-bold text-center truncate w-full">{av.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  id="btn-cancel-profile-modal"
                  onClick={() => setProfileModalOpen(false)}
                  className="flex-1 py-2.5 border border-slate-750 text-slate-400 hover:text-white rounded-lg text-xs font-semibold hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="btn-profile-submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-all"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
