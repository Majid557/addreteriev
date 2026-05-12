import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyDy9sxkHyX_svg20q0NdMisi30r-PXSaz8",
  authDomain: "addreterieve.firebaseapp.com",
  projectId: "addreterieve",
  storageBucket: "addreterieve.firebasestorage.app",
  messagingSenderId: "468682104761",
  appId: "1:468682104761:web:a41593e214aa41b3162068"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

export function getDeviceId() {
    let deviceId = localStorage.getItem("deviceId");
    if (!deviceId) {
        deviceId = "xx:xx:xx:xx:xx:xx".replace(/x/g, () => {
            return Math.floor(Math.random() * 16).toString(16).toUpperCase();
        });
        localStorage.setItem("deviceId", deviceId);
    }
    return deviceId;
}

export function saveData(room_id,user_id,msg){
    const users_ref=collection(db,"users");
    const deviceId=getDeviceId();
    const timestamp=new Date().toLocaleString();

    return addDoc(users_ref,{
        roomId: room_id,
        userId: user_id,
        message:msg,
        deviceId:deviceId,
        timestamp:timestamp
    });

}

export function getUsersByRoom(room_id){
    const users_ref=collection(db,"users");
    const room_query=query(users_ref,where("roomId","==",room_id));
    
     return getDocs(room_query).then((snapshot) => {
        const users = [];
        snapshot.forEach((doc) => {
            users.push(doc.data()); // { roomId, userId, message, deviceId, timestamp }
        });
        return users;
    });
}