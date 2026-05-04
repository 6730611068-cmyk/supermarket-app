# วิธีติดตั้งและรัน
# สิ่งที่ต้องมีก่อน
- Node.js (แนะนำให้โหลดเป็นฃ LTS )
- XAMPP หรือ MAMP ก็ได้

## วิธีติดตั้ง
ขั้นตอนที่ 1 ดาวน์โหลด supermarket-app แล้วแตกไฟล์ครับ เปิดโฟลเดอร์ ใน vs code
ขั้นตอนที่ 2 เปิด Terminal ติดตั้ง npm install รอจนติดตั้งเสร็จ จะได้โฟลเดอร์ node_modules มาครับ
ขั้นตอนที่ 3 สร้าง Database ผ่าน phpMyAdmin เปิด XAMPP หรือ MAMP กด Start ที่ Apache และ MySQL ให้มันขึ้นสีเขียว
คลิกแท็บ Import ด้านบน กด Choose File แล้วเลือกไฟล์ supermarket-app.sql กด Go แล้วรอจนเสร็จ
ขั้นตอนที่ 4 เปิดไฟล์ app.js แล้วแก้ตรงนี้ให้ตรงกับเครื่องของตัวเอง
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // ← ใส่ password MySQL ของตัวเอง (ถ้าไม่มีปล่อยว่างได้)
    database: 'supermarket'
});
ขั้นตอนที่ 5 รัน พิมอันนี้ลงไปใน terminal node app.js
ถ้าขึ้นแบบนี้แสดงว่าสำเร็จ
Server running on port: 3000
Connected to database
 ขั้นตอนที่ 6 เปิดเบราว์เซอร์ แล้วพิม http://localhost:3000

