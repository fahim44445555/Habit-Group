package com.habitcircle.app.repository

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

    private val groupMembersCollection = firestore.collection("groups").document("main_circle").collection("members")
    private val habitsCollection = firestore.collection("groups").document("main_circle").collection("habits")
    private val chatCollection = firestore.collection("groups").document("main_circle").collection("chat")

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

    suspend fun joinCircle(member: Member) {
        val membersCount = groupMembersCollection.get().await().size()
        if (membersCount >= 10) {
            throw IllegalStateException("Group limit of 10 members has been reached.")
        }
        groupMembersCollection.document(member.uid).set(member).await()
    }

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

    suspend fun createHabit(habit: Habit): String {
        val docRef = habitsCollection.add(habit).await()
        return docRef.id
    }

    suspend fun toggleHabitCompletion(habitId: String, dateString: String, isCompleted: Boolean, userId: String) {
        val updatePath = "history.$dateString"
        habitsCollection.document(habitId).update(updatePath, if (isCompleted) true else FieldValue.delete()).await()

        val doc = habitsCollection.document(habitId).get().await()
        val habit = doc.toObject(Habit::class.java)?.copy(id = doc.id) ?: return
        
        val calculatedStreak = getStreakCount(habit)
        val maxStreak = if (calculatedStreak > habit.maxStreak) calculatedStreak else habit.maxStreak

        habitsCollection.document(habitId).update(
            "streak", calculatedStreak,
            "maxStreak", maxStreak
        ).await()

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

    private fun getStreakCount(habit: Habit): Int {
        var streak = 0
        var checkDate = LocalDate.now()
        if (habit.history[checkDate.toString()] != true) {
            checkDate = checkDate.minusDays(1)
        }
        while (habit.history[checkDate.toString()] == true) {
            streak++
            checkDate = checkDate.minusDays(1)
        }
        return streak
    }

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

    suspend fun sendChatMessage(message: ChatMessage) {
        chatCollection.add(message).await()
    }
}
