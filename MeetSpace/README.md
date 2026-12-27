# MeetSpace 🫧
### A Cozy Space for Real-Time Meetings & Collaboration

MeetSpace is a browser-based video meeting and collaboration platform designed to make virtual communication simple, interactive, and engaging.

It brings together real-time video communication, messaging, screen sharing, collaborative whiteboards, file transfers, and meeting notifications in one workspace.

---

## Overview

MeetSpace provides a shared virtual environment where participants can create or join meeting rooms, communicate in real time, collaborate visually, and share resources.

With a clean interface and interactive features, MeetSpace aims to make online meetings more engaging and productive.

## Features

### 1. Video & Audio Meetings
- Real-time audio and video communication.
- Microphone and camera controls.
- Live participant video tiles.
- Screen sharing.
- Active speaker detection.
- Meeting duration timer.

### 2. Meeting Room Management
- Generate unique meeting room codes.
- Join meetings using room codes.
- Share meeting invitation links.
- View recently accessed rooms.
- Host-controlled participant admission.
- Allow or deny participant join requests.
- Host privileges for participant management.

### 3. Real-Time Notifications 🔔
- Browser notification permission support.
- Notifications when participants join a meeting.
- Message alerts when the application is running in the background.
- Meeting join-request alerts.
- In-app notifications for important meeting activities.

**Note:** Browser notifications require user permission and are displayed when the page is in the background.

### 4. Real-Time Chat
- Exchange messages during meetings.
- Display participant names and message timestamps.
- Receive alerts for incoming messages.
- Integrated meeting chat panel.

### 5. Collaborative Whiteboard
- Shared drawing canvas.
- Real-time drawing synchronization.
- Multiple drawing tools.
- Customizable drawing colors.
- Pen and eraser functionality.
- Add text to the whiteboard.
- Clear the board.
- Export the whiteboard as a PNG image.

### 6. File Sharing
- Share files directly with meeting participants.
- Peer-to-peer file transfers using WebRTC data channels.
- Supports file transfers up to 25 MB.
- Download received files.
- File transfer notifications.

### 7. Meeting Controls & Interactions
- Raise and lower hand.
- Interactive emoji reactions.
- Toggle microphone and camera.
- Screen sharing controls.
- Meeting recording with a visible recording indicator.
- Leave meeting functionality.
- Keyboard shortcuts for microphone, camera, and hand raising.

### 8. Personalized Experience
- Light and dark theme toggle.
- Welcome messages.
- Rotating motivational quotes.
- Floating visual elements.
- Recent meeting history.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Socket.IO | Real-time communication and event synchronization |
| WebRTC | Peer-to-peer audio, video and data transfer |
| SQLite | Database support |

---

## How It Works

MeetSpace combines real-time communication technologies to support interactive meetings.

1. Participants enter a meeting room using a room code or invitation link.
2. The host manages incoming participant requests.
3. WebRTC establishes peer-to-peer connections for audio, video, and file sharing.
4. Socket.IO handles real-time signaling, chat, participant updates, and whiteboard synchronization.
5. Participants can collaborate using shared meeting tools.

---

## Project Structure

```text
MeetSpace/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── ui.js
│
├── server.js
├── core.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## Installation & Setup

Follow these steps to run MeetSpace locally.

### Prerequisites

- Node.js
- npm
- Git
- A modern web browser with camera and microphone support

### 1. Clone the Repository

```bash
git clone https://github.com/Nishath2407/MeetSpace.git
```

### 2. Navigate to the Project Directory

```bash
cd MeetSpace
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
npm start
```

### 5. Open the Application

Visit the following address in your browser:

```text
http://localhost:3000
```

Allow camera and microphone permissions when prompted.

---

## Browser Permissions

For the best experience, allow the following permissions when using MeetSpace:

- Camera access for video meetings.
- Microphone access for audio communication.
- Notification access for browser alerts.
- Screen-sharing permission when presenting your screen.

Browser notifications can be enabled using the **Meeting Alerts** button on the home screen.

---

## Screenshots

Screenshots and application demonstrations will be added here.

<!-- Add your screenshots here -->

<!--
![MeetSpace Dashboard](screenshots/dashboard.png)
![MeetSpace Meeting Room](screenshots/meeting-room.png)
![MeetSpace Whiteboard](screenshots/whiteboard.png)
-->

---

## Future Enhancements

Potential improvements include:

- Dedicated meeting scheduling.
- Enhanced participant management.
- Improved connection reliability using TURN servers.
- Additional notification preferences.
- Enhanced meeting security.
- Improved mobile experience.

---

## Author

**Nishath Md**

GitHub: [@Nishath2407](https://github.com/Nishath2407)

Project Repository: [MeetSpace](https://github.com/Nishath2407/MeetSpace)

---

## License

This project is currently developed for educational and demonstration purposes. A formal open-source license can be added separately.
