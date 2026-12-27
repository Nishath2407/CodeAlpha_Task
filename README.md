# MeetSpace

`npm install && npm start`, then open http://localhost:3000 (Node 22.13+).

Features: accounts, calls for up to 6, screen sharing, chat, reactions, raise hand, waiting room, host removal, recording, pinning, speaking highlight, night theme, shortcuts Alt+M/V/H, file sharing, whiteboard.

Encryption: WebRTC encrypts video, audio and files in transit. Chat and whiteboard go through the server, so deploy with HTTPS (SSL_KEY, SSL_CERT). Strict networks may need a TURN server.
