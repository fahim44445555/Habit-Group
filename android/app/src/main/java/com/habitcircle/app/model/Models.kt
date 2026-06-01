package com.habitcircle.app.model

import com.google.firebase.Timestamp

data class Member(
    val uid: String = "",
    val displayName: String = "",
    val email: String = "",
    val avatarUrl: String = "",
    val colorHex: String = "#3F51B5",
    val streak: Int = 0,
    val totalPoints: Int = 0,
    val lastActive: Timestamp = Timestamp.now()
)

data class Habit(
    val id: String = "",
    val title: String = "",
    val description: String = "",
    val category: String = "Routine", // Health, Fitness, Mind, Productivity, Routine
    val creatorId: String = "",
    val streak: Int = 0,
    val maxStreak: Int = 0,
    val history: Map<String, Boolean> = emptyMap(), // "yyyy-MM-dd" -> true
    val createdAt: Timestamp = Timestamp.now()
)

data class ChatMessage(
    val id: String = "",
    val senderId: String = "",
    val senderName: String = "",
    val senderAvatar: String = "",
    val senderColor: String = "#3F51B5",
    val text: String = "",
    val timestamp: Timestamp = Timestamp.now()
)
