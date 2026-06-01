package com.habitcircle.app.viewmodel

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

    val members: StateFlow<List<Member>> = repository.observeMembers()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val habits: StateFlow<List<Habit>> = repository.observeHabits()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val chatMessages: StateFlow<List<ChatMessage>> = repository.observeChatMessages()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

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
                _error.value = e.message ?: "Registration error."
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
}
