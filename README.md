# ADV LAB02 React — 6760506025

โปรเจกต์ React + Vite สำหรับปฏิบัติการครั้งที่ 2 จัดทำโดย บาฮารี มะยูโซ๊ะ

## คำสั่ง

- `npm install` ติดตั้ง dependencies
- `npm run dev` เปิดเว็บสำหรับพัฒนา
- `npm test` รัน Vitest จำนวน 7 กรณี
- `npm run build` สร้าง production build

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
