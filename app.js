// IMPORTS
import { saveData, getUsersByRoom, getDeviceId } from "./api.js";

// SAVE ELEMENTS
const roomId    = document.getElementById("roomId");
const userId    = document.getElementById("userId");
const message   = document.getElementById("message");
const save_info = document.getElementById("save_info");
const deviceTag = document.getElementById("deviceTag");

// RETRIEVE ELEMENTS
const retrieve_roomId = document.getElementById("retrieve_roomId");
const retrieve_btn    = document.getElementById("retrieve_btn");
const chat_messages   = document.getElementById("chat_messages");
const room_label      = document.getElementById("room_label");

// SHOW DEVICE ID ON PAGE LOAD
deviceTag.textContent = getDeviceId();

// ── SAVE ──────────────────────────────────────────────────────
save_info.addEventListener("click", () => {
    const room_id = roomId.value.trim();
    const user_id = userId.value.trim();
    const msg     = message.value.trim();

    if (!room_id) { alert("Please enter a Room ID."); return; }
    if (!user_id) { alert("Please enter a User ID."); return; }
    if (!msg)     { alert("Please enter a message."); return; }

    saveData(room_id, user_id, msg)
        .then(() => {
            alert("Saved! Room: " + room_id + " | User: " + user_id);
            roomId.value  = "";
            userId.value  = "";
            message.value = "";
        })
        .catch((error) => alert("Save failed: " + error.message));
});

// ── RETRIEVE: show ALL messages at once ───────────────────────
retrieve_btn.addEventListener("click", () => {
    const room_id = retrieve_roomId.value.trim();
    if (!room_id) { alert("Please enter a Room ID."); return; }

    // Show loading
    chat_messages.innerHTML = "<p class='hint'>Loading messages...</p>";
    room_label.textContent  = "Room: " + room_id;

    // Query Firestore WHERE roomId == room_id
    getUsersByRoom(room_id)
        .then((users) => {
            // Clear screen
            chat_messages.innerHTML = "";

            if (users.length === 0) {
                chat_messages.innerHTML = "<p class='hint'>No messages found for Room: " + room_id + "</p>";
                return;
            }

            // Show ALL messages at once — no click needed
            users.forEach((user) => {
                const bubble = document.createElement("div");
                bubble.className = "message-bubble";
                bubble.innerHTML = `
                    <div class="bubble-user">${user.userId}</div>
                    <div class="bubble-text">${user.message}</div>
                    <div class="bubble-meta">
                        <span class="bubble-device">${user.deviceId}</span>
                        <span class="bubble-time">${user.timestamp}</span>
                    </div>
                `;
                chat_messages.appendChild(bubble);
            });
        })
        .catch((error) => alert("Retrieve failed: " + error.message));
});
