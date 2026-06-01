/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AndroidFile } from "../types";

export const androidFilesList: AndroidFile[] = [
  {
    name: "build.gradle.kts (App)",
    path: "app/build.gradle.kts",
    language: "gradle",
    content: `plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
    alias(libs.plugins.google.services)
}

android {
    namespace = "com.habitcircle.app"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.habitcircle.app"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_21
        targetCompatibility = JavaVersion.VERSION_21
    }
    kotlinOptions {
        jvmTarget = "21"
    }
    buildFeatures {
        compose = true
    }
}

dependencies {
    // AndroidX & Jetpack Compose Core
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.compose.material3)
    implementation(libs.androidx.navigation.compose)
    implementation(libs.androidx.lifecycle.viewmodel.compose)

    // Firebase (BOM for version alignment)
    implementation(platform(libs.firebase.bom))
    implementation(libs.firebase.analytics)
    implementation(libs.firebase.auth)
    implementation(libs.firebase.firestore)
    implementation(libs.firebase.messaging)

    // Coroutines & Kotlin Ext
    implementation(libs.kotlinx.coroutines.play.services)

    // UI Tools / Icons
    implementation(libs.androidx.compose.material.icons.extended)

    // Dev & Test
    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.espresso.core)
    androidTestImplementation(platform(libs.androidx.compose.bom))
    androidTestImplementation(libs.androidx.compose.ui.test.junit4)
    debugImplementation(libs.androidx.compose.ui.tooling)
    debugImplementation(libs.androidx.compose.ui.test.manifest)
}`
  },
  {
    name: "AndroidManifest.xml",
    path: "app/src/main/AndroidManifest.xml",
    language: "xml",
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.habitcircle.app">

    <!-- Permissions for Network & FCM -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.HabitCircle"
        android:name=".HabitCircleApplication">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:theme="@style/Theme.HabitCircle">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <!-- Firebase Cloud Messaging service -->
        <service
            android:name=".service.MyFirebaseMessagingService"
            android:exported="false">
            <intent-filter>
                <action android:name="com.google.firebase.MESSAGING_EVENT" />
            </intent-filter>
        </service>

        <meta-data
            android:name="com.google.firebase.messaging.default_notification_channel_id"
            android:value="habit_circle_channels" />
    </application>

</manifest>`
  },
  {
    name: "Models.kt",
    path: "app/src/main/java/com/habitcircle/app/model/Models.kt",
    language: "kotlin",
    content: `package com.habitcircle.app.model

import com.google.firebase.Timestamp

// Member details in private group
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

// Habit model for standard habits
data class Habit(
    val id: String = "",
    val title: String = "",
    val description: String = "",
    val category: String = "Routine", // Health, Fitness, Mind, Productivity, Routine
    val creatorId: String = "",
    val streak: Int = 0,
    val maxStreak: Int = 0,
    val history: Map<String, Boolean> = emptyMap(), // "yyyy-MM-dd" -> true
    val createdAt: Timestamp = Timestamp.now(),
    val isArchived: Boolean = false,
    val reminderTime: String? = null // e.g., "08:15" 24h format
)

// Group Chat Message
data class ChatMessage(
    val id: String = "",
    val senderId: String = "",
    val senderName: String = "",
    val senderAvatar: String = "",
    val senderColor: String = "#3F51B5",
    val text: String = "",
    val timestamp: Timestamp = Timestamp.now()
)`
  },
  {
    name: "FirestoreRepository.kt",
    path: "app/src/main/java/com/habitcircle/app/repository/FirestoreRepository.kt",
    language: "kotlin",
    content: `package com.habitcircle.app.repository

import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import com.google.firebase.firestore.FieldValue
import com.habitcircle.app.model.Member
import com.habitcircle.app.model.Habit
import com.habitcircle.app.model.ChatMessage
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.tasks.await
import java.time.LocalDate

class FirestoreRepository {
    private val firestore = FirebaseFirestore.getInstance()

    // 10-User private group limit enforced
    private val groupMembersCollection = firestore.collection("groups").document("main_circle").collection("members")
    private val habitsCollection = firestore.collection("groups").document("main_circle").collection("habits")
    private val chatCollection = firestore.collection("groups").document("main_circle").collection("chat")

    // Fetch and observe group members (limit 10)
    fun observeMembers(): Flow<List<Member>> = callbackFlow {
        val listener = groupMembersCollection
            .orderBy("totalPoints", Query.Direction.DESCENDING)
            .limit(10)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    close(error)
                    return@addSnapshotListener
                }
                val members = snapshot?.toObjects(Member::class.java) ?: emptyList()
                trySend(members)
            }
        awaitClose { listener.remove() }
    }

    // Register member in private circle
    suspend fun joinCircle(member: Member) {
        val membersCount = groupMembersCollection.get().await().size()
        if (membersCount >= 10) {
            throw IllegalStateException("Group limit of 10 members has been reached.")
        }
        groupMembersCollection.document(member.uid).set(member).await()
    }

    // Observe Habits
    fun observeHabits(): Flow<List<Habit>> = callbackFlow {
        val listener = habitsCollection
            .orderBy("createdAt", Query.Direction.DESCENDING)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    close(error)
                    return@addSnapshotListener
                }
                val habits = snapshot?.mapNotNull { doc ->
                    val habit = doc.toObject(Habit::class.java)
                    habit.copy(id = doc.id)
                } ?: emptyList()
                trySend(habits)
            }
        awaitClose { listener.remove() }
    }

    // Add Habit
    suspend fun createHabit(habit: Habit): String {
        val docRef = habitsCollection.add(habit).await()
        return docRef.id
    }

    // Check-in or Log Habit Complete
    suspend fun toggleHabitCompletion(habitId: String, dateString: String, isCompleted: Boolean, userId: String) {
        val updatePath = "history.$dateString"
        habitsCollection.document(habitId).update(updatePath, if (isCompleted) true else FieldValue.delete()).await()

        // Recalculate streak and update member scorecard
        val doc = habitsCollection.document(habitId).get().await()
        val habit = doc.toObject(Habit::class.java)?.copy(id = doc.id) ?: return
        
        val calculatedStreak = getStreakCount(habit)
        val maxStreak = if (calculatedStreak > habit.maxStreak) calculatedStreak else habit.maxStreak

        habitsCollection.document(habitId).update(
            "streak", calculatedStreak,
            "maxStreak", maxStreak
        ).await()

        // Sync points and current streaks on user scorecard
        if (isCompleted) {
            groupMembersCollection.document(userId).update(
                "totalPoints", FieldValue.increment(10),
                "streak", calculatedStreak
            ).await()
        } else {
            groupMembersCollection.document(userId).update(
                "totalPoints", FieldValue.increment(-10),
                "streak", calculatedStreak
            ).await()
        }
    }

    // Helper to calculate streaks
    private fun getStreakCount(habit: Habit): Int {
        var streak = 0
        var checkDate = LocalDate.now()
        // If not completed today, check yesterday
        if (habit.history[checkDate.toString()] != true) {
            checkDate = checkDate.minusDays(1)
        }
        while (habit.history[checkDate.toString()] == true) {
            streak++
            checkDate = checkDate.minusDays(1)
        }
        return streak
    }

    // Observe group chat (last 50 messages)
    fun observeChatMessages(): Flow<List<ChatMessage>> = callbackFlow {
        val listener = chatCollection
            .orderBy("timestamp", Query.Direction.ASCENDING)
            .limitToLast(50)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    close(error)
                    return@addSnapshotListener
                }
                val messages = snapshot?.mapNotNull { doc ->
                    doc.toObject(ChatMessage::class.java).copy(id = doc.id)
                } ?: emptyList()
                trySend(messages)
            }
        awaitClose { listener.remove() }
    }

    // Send chat message
    suspend fun sendChatMessage(message: ChatMessage) {
        chatCollection.add(message).await()
    }

    // Toggle Habit Archive Status
    suspend fun toggleHabitArchive(habitId: String, isArchived: Boolean) {
        habitsCollection.document(habitId).update("isArchived", isArchived).await()
    }

    // Update Scheduled Notification Reminder Time
    suspend fun updateHabitReminder(habitId: String, reminderTime: String?) {
        habitsCollection.document(habitId).update("reminderTime", reminderTime).await()
    }

    // Standard Profile customizer (Avatar & Display Name) in Cloud Firestore
    suspend fun updateMemberProfile(userId: String, displayName: String, avatarUrl: String) {
        groupMembersCollection.document(userId).update(
            "displayName", displayName,
            "avatarUrl", avatarUrl
        ).await()
    }
}`
  },
  {
    name: "HabitViewModel.kt",
    path: "app/src/main/java/com/habitcircle/app/viewmodel/HabitViewModel.kt",
    language: "kotlin",
    content: `package com.habitcircle.app.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.google.firebase.Timestamp
import com.google.firebase.auth.FirebaseAuth
import com.habitcircle.app.model.Member
import com.habitcircle.app.model.Habit
import com.habitcircle.app.model.ChatMessage
import com.habitcircle.app.repository.FirestoreRepository
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import java.time.LocalDate

class HabitViewModel(
    private val repository: FirestoreRepository = FirestoreRepository()
) : ViewModel() {

    private val auth = FirebaseAuth.getInstance()

    val currentUser = auth.currentUser

    // Master flows
    val members: StateFlow<List<Member>> = repository.observeMembers()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val habits: StateFlow<List<Habit>> = repository.observeHabits()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val chatMessages: StateFlow<List<ChatMessage>> = repository.observeChatMessages()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    // UI state toggles
    private val _isJoining = MutableStateFlow(false)
    val isJoining = _isJoining.asStateFlow()

    private val _error = MutableStateFlow<String?>(null)
    val error = _error.asStateFlow()

    fun registerInCircle(displayName: String, colorHex: String) {
        val user = currentUser ?: return
        viewModelScope.launch {
            _isJoining.value = true
            try {
                val avatarList = listOf(
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                )
                val newMember = Member(
                    uid = user.uid,
                    displayName = displayName.ifBlank { user.displayName ?: "Circle Member" },
                    email = user.email ?: "",
                    avatarUrl = avatarList.random(),
                    colorHex = colorHex,
                    totalPoints = 0,
                    streak = 0,
                    lastActive = Timestamp.now()
                )
                repository.joinCircle(newMember)
                _error.value = null
            } catch (e: Exception) {
                _error.value = e.message ?: "Authentication or registration limit error."
            } finally {
                _isJoining.value = false
            }
        }
    }

    fun addHabit(title: String, description: String, category: String) {
        val userId = currentUser?.uid ?: return
        viewModelScope.launch {
            try {
                val newHabit = Habit(
                    title = title,
                    description = description,
                    category = category,
                    creatorId = userId,
                    createdAt = Timestamp.now()
                )
                repository.createHabit(newHabit)
            } catch (e: Exception) {
                _error.value = e.message
            }
        }
    }

    fun toggleHabit(habitId: String, isChecked: Boolean) {
        val userId = currentUser?.uid ?: return
        val dateTodayString = LocalDate.now().toString()
        viewModelScope.launch {
            try {
                repository.toggleHabitCompletion(habitId, dateTodayString, isChecked, userId)
            } catch (e: Exception) {
                _error.value = e.message
            }
        }
    }

    fun postMessage(text: String) {
        val userId = currentUser?.uid ?: return
        val member = members.value.find { it.uid == userId } ?: return
        viewModelScope.launch {
            try {
                val message = ChatMessage(
                    senderId = userId,
                    senderName = member.displayName,
                    senderAvatar = member.avatarUrl,
                    senderColor = member.colorHex,
                    text = text.trim(),
                    timestamp = Timestamp.now()
                )
                repository.sendChatMessage(message)
            } catch (e: Exception) {
                _error.value = e.message
            }
        }
    }

    fun clearError() {
        _error.value = null
    }

    fun archiveHabit(habitId: String, isArchived: Boolean) {
        viewModelScope.launch {
            try {
                repository.toggleHabitArchive(habitId, isArchived)
            } catch (e: Exception) {
                _error.value = e.message
            }
        }
    }

    fun setHabitReminder(habitId: String, time24h: String?) {
        viewModelScope.launch {
            try {
                repository.updateHabitReminder(habitId, time24h)
            } catch (e: Exception) {
                _error.value = e.message
            }
        }
    }

    fun updateProfile(displayName: String, avatarUrl: String) {
        val user = currentUser ?: return
        viewModelScope.launch {
            try {
                repository.updateMemberProfile(user.uid, displayName, avatarUrl)
            } catch (e: Exception) {
                _error.value = e.message
            }
        }
    }
}`
  },
  {
    name: "MyFirebaseMessagingService.kt",
    path: "app/src/main/java/com/habitcircle/app/service/MyFirebaseMessagingService.kt",
    language: "kotlin",
    content: `package com.habitcircle.app.service

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.media.RingtoneManager
import android.os.Build
import androidx.core.app.NotificationCompat
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage
import com.habitcircle.app.MainActivity
import com.habitcircle.app.R

class MyFirebaseMessagingService : FirebaseMessagingService() {

    override fun onMessageReceived(remoteMessage: RemoteMessage) {
        // Handle incoming push notification
        remoteMessage.notification?.let {
            sendNotification(it.title ?: "Habit Circle Update", it.body ?: "Your circle members logged a complete!")
        }
    }

    override fun onNewToken(token: String) {
        // Upload FCM Token to Firestore to target custom notification pings
        sendRegistrationToServer(token)
    }

    private fun sendRegistrationToServer(token: String) {
        // In fully deployed app, sync current user's FCM token to groups/main_circle/tokens
    }

    private fun sendNotification(title: String, body: String) {
        val intent = Intent(this, MainActivity::class.java).apply {
            addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP)
        }
        val pendingIntent = PendingIntent.getActivity(
            this, 0, intent,
            PendingIntent.FLAG_ONE_SHOT or PendingIntent.FLAG_IMMUTABLE
        )

        val channelId = "habit_circle_channels"
        val defaultSoundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION)
        
        val notificationBuilder = NotificationCompat.Builder(this, channelId)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(title)
            .setContentText(body)
            .setAutoCancel(true)
            .setSound(defaultSoundUri)
            .setContentIntent(pendingIntent)
            .setPriority(NotificationCompat.PRIORITY_HIGH)

        val notificationManager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        // Create the NotificationChannel for Oreo (API 26) and above
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES, O) {
            val channel = NotificationChannel(
                channelId,
                "Habit Logs & Reminders",
                NotificationManager.IMPORTANCE_HIGH
            )
            notificationManager.createNotificationChannel(channel)
        }

        notificationManager.notify(0, notificationBuilder.build())
    }
}`
  },
  {
    name: "MainAppScreen.kt",
    path: "app/src/main/java/com/habitcircle/app/ui/screens/MainAppScreen.kt",
    language: "kotlin",
    content: `package com.habitcircle.app.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Chat
import androidx.compose.material.icons.filled.FormatListBulleted
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.Leaderboard
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.lifecycle.viewmodel.compose.viewModel
import com.habitcircle.app.viewmodel.HabitViewModel

enum class CircleTab(val label: String, val icon: ImageVector) {
    HABITS("Habits", Icons.Default.FormatListBulleted),
    LEADERBOARD("Leaderboard", Icons.Default.Leaderboard),
    CHAT("Group Chat", Icons.Default.Chat),
    DECISION("Streaks", Icons.Default.Info)
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun MainAppScreen(
    viewModel: HabitViewModel = viewModel()
) {
    var activeTab by remember { mutableStateOf(CircleTab.HABITS) }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Habit Circle \uD83D\uDD04") },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.primaryContainer,
                    titleContentColor = MaterialTheme.colorScheme.onPrimaryContainer
                )
            )
        },
        bottomBar = {
            NavigationBar {
                CircleTab.entries.forEach { tab ->
                    NavigationBarItem(
                        selected = activeTab == tab,
                        onClick = { activeTab = tab },
                        icon = { Icon(tab.icon, contentDescription = tab.label) },
                        label = { Text(tab.label) }
                    )
                }
            }
        }
    ) { innerPadding ->
        Surface(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            color = MaterialTheme.colorScheme.background
        ) {
            when (activeTab) {
                CircleTab.HABITS -> HabitsDashboardScreen(viewModel)
                CircleTab.LEADERBOARD -> LeaderboardScreen(viewModel)
                CircleTab.CHAT -> GroupChatScreen(viewModel)
                CircleTab.DECISION -> StreakVisualsScreen(viewModel)
            }
        }
    }
}`
  }
];
