const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);
const path = require('path');

// تحديد المجلد الذي يحتوي على ملفات الواجهة
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    console.log('مستخدم متصل الآن');

    socket.on('join-room', (roomId) => {
        socket.join(roomId);
        console.log(`مستخدم انضم للغرفة رقم: ${roomId}`);
        
        // إبلاغ الآخرين في الغرفة بوجود شخص جديد
        socket.to(roomId).emit('user-connected');
    });

    // تمرير إشارات الفيديو (Offer, Answer, Candidates)
    socket.on('signal', (data) => {
        socket.to(data.roomId).emit('signal', data.signal);
    });

    socket.on('disconnect', () => {
        console.log('مستخدم قطع الاتصال');
    });
});

// استخدام المنفذ الذي توفره منصة الاستضافة أو 3000 محلياً
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`السيرفر يعمل على المنفذ: ${PORT}`);
});
