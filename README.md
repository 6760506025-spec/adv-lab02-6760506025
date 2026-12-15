# ADV LAB02 React — 6760506025

โปรเจกต์ React + Vite สำหรับปฏิบัติการครั้งที่ 2 จัดทำโดย บาฮารี มะยูโซ๊ะ

## คำสั่ง

- `npm install` ติดตั้ง dependencies
- `npm run dev` เปิดเว็บสำหรับพัฒนา
- `npm test` รัน Vitest จำนวน 7 กรณี
- `npm run build` สร้าง production build

## Deploy บน Dokploy

ใช้ Repository นี้ที่ branch `main`, Build Path `/`, Build Type `Dockerfile` และ Dockerfile Path `Dockerfile` จากนั้นตั้ง Domain ให้ส่งไปยัง Container Port `80` ภาพเว็บที่ Build แล้วเสิร์ฟด้วย Nginx และเปิดหน้า `/items` หรือ `/about` จาก URL โดยตรงได้

## Component hierarchy

```text
AppProvider
└─ App
   ├─ Header
   ├─ Routes
   │  ├─ Home
   │  ├─ Items
   │  │  ├─ ProjectCard
   │  │  └─ ItemForm → useForm → validateItem
   │  └─ About
   └─ Footer
```

โครงสร้างหลักแบ่งเป็น `components`, `pages`, `hooks`, `context`, `utils` และ `test` ตามหน้าที่
