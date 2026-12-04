# Tiny House 0.04 — REA

สำรวจเมื่อ 2 ธันวาคม 2569 โดยใช้ภาพหน้าจอที่แนบเป็นจุดอ้างอิงของหน้าจอ editor

## การเปิด demo

หน้า itch.io โหลดเกมจาก iframe ของ public build `Build_0.04` ตัว iframe ใช้ GDevelop HTML5 กับ PixiJS โดย `index.html` โหลด `code0.js` และ `data.js` แล้วสร้าง `gdjs.RuntimeGame` [หน้า itch.io](https://pixel-salvaje.itch.io/tinyhouse) · [ตัวเกม](https://html-classic.itch.zone/html/7593982/Build_0.04/index.html)

REA เปิด URL ของ iframe ใน browser profile ชั่วคราว พบว่า `code0.js` และ `data.js` ตอบ HTTP 200 และ canvas แสดงผล รอบที่สำเร็จไม่มี page error ในช่วงสังเกต และ REA ปิด browser ที่เปิดเองหลังจบ [ตัวเกม](https://html-classic.itch.zone/html/7593982/Build_0.04/index.html)

- Evidence รอบสำเร็จ `ev_6c8dcd483e97268f9517d2a6df0248fb37534ab545016539d901eef0eead3934`
- Evidence รอบแรก `ev_7e68307dfba231e57f1c7a3734f532193c955d291482083ff64d7735e6d07a24` พบ `ERR_CERT_VERIFIER_CHANGED` ระหว่างโหลด และรอ canvas จนครบ 20 วินาที

## โครงสร้าง editor

`data.js` มีฉากเดียวชื่อ `Pixel_it` ขนาดออกแบบ 1920×1080 โหมด `adaptWidth` มี 3 layers คือ base (ชื่อว่าง), `Elements` และ `UI` รวม 220 object definitions และ 133 instances เริ่มต้น ภาพที่แนบแสดงแค็ตตาล็อก 5 หมวด ได้แก่ Floor, Walls, Furniture, Appliances และ Deco [ข้อมูลฉาก](https://html-classic.itch.zone/html/7593982/Build_0.04/data.js)

| พฤติกรรม | หลักฐานจาก public build |
|---|---|
| วางชิ้นงาน | Event code เรียก `SnapObjectToVirtualGrid` ที่บรรทัด 3124 |
| แพน | Event code ขยับกล้อง layer `Elements` ทั้งสองแกนตามการลากเมาส์ซ้ายที่บรรทัด 3864 และจัดการ Space ที่บรรทัด 3956–3996 |
| ซูม | Event code เรียกปรับ camera zoom ที่บรรทัด 2248 |
| หมุนและกลับด้าน | มีปุ่ม Turn และ Mirror ในข้อมูลฉาก ผู้สร้างระบุว่าหมุนได้ในวัตถุที่รองรับ |
| ลบ | Event code ใช้ Backspace ลบชิ้นที่ระบบเลือกจากการชนกับ pointer ที่บรรทัด 19011–19132 |
| ถ่ายภาพ | Event code เรียก Screenshot extension ที่บรรทัด 6796 โดยเส้นทางที่ตรวจพบพึ่ง desktop filesystem ผ่าน `require('fs')` |

[Event code](https://html-classic.itch.zone/html/7593982/Build_0.04/code0.js) · [ข้อมูลฉาก](https://html-classic.itch.zone/html/7593982/Build_0.04/data.js) · [Screenshot extension](https://html-classic.itch.zone/html/7593982/Build_0.04/Extensions/Screenshot/screenshottools.js) · [คำอธิบายของผู้สร้าง](https://pixel-salvaje.itch.io/tinyhouse)

การจับ runtime ยืนยันการโหลดและการแสดง canvas พฤติกรรมในตารางมาจากการอ่านไฟล์ที่ browser โหลดและอ้างอิงภาพที่แนบ การใช้งานแต่ละปุ่ม การ export ภาพจริง และการควบคุมบนจอสัมผัสยังไม่ได้ทดสอบ

## จุดเทียบกับ Hell Factory

Hell Factory มี Decorate Mode, isometric renderer และ camera อยู่ที่ `src/client/decorate.ts`, `src/client/iso-renderer.ts` และ `src/client/camera.ts` ตามลำดับ การแยกแค็ตตาล็อกออกจากชั้นวัตถุที่กล้องแพนหรือซูม และการใช้ grid snapping เป็นพฤติกรรมที่นำมาเทียบกับระบบเดิมได้
