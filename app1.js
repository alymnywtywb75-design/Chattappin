import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getDatabase, ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCWE9mJdMoIHD3D10mqHMLS-8JugY5qnLU",
  authDomain: "chatt-live.firebaseapp.com",
  databaseURL: "https://chatt-live-default-rtdb.firebaseio.com",
  projectId: "chatt-live",
  storageBucket: "chatt-live.appspot.com",
  messagingSenderId: "19701994910",
  appId: "1:19701994910:web:30600c924feadff1f1328f"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// توليد رقم المستخدم لكل جوال
if (!localStorage.getItem('userNumber')) {
  const randomId = Math.floor(Math.random() * 1000000);
  localStorage.setItem('userNumber', randomId);
}
const userNumber = localStorage.getItem('userNumber');

// توليد رقم الجلسة إذا لم يكن موجود
if (!localStorage.getItem('sessionNumber')) {
  const sessionId = Math.floor(Math.random() * 1000000);
  localStorage.setItem('sessionNumber', sessionId);
}
const sessionNumber = localStorage.getItem('sessionNumber');

// عرض الأرقام
document.getElementById('userNumberDisplay').textContent = userNumber;
document.getElementById('sessionNumberDisplay').textContent = sessionNumber;

// إرسال رسالة عند الضغط على الزر أو Enter
const sendBtn = document.getElementById('sendBtn');
const messageInput = document.getElementById('messageInput');

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  push(ref(db, 'sessions/' + sessionNumber + '/messages'), {
    sender: userNumber,
    text: text,
    timestamp: Date.now()
  });

  messageInput.value = '';
}

// استقبال الرسائل مباشرة
function listenMessages() {
  const messagesRef = ref(db, 'sessions/' + sessionNumber + '/messages');
  onChildAdded(messagesRef, (snapshot) => {
    const msg = snapshot.val();
    displayMessage(msg);
  });
}

function displayMessage(msg) {
  const div = document.createElement('div');
  div.classList.add('message');
  div.textContent = msg.sender + ": " + msg.text;
  document.getElementById('messages').appendChild(div);
  document.getElementById('messages').scrollTop = document.getElementById('messages').scrollHeight;
}

listenMessages();