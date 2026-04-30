# StudyAssist AI

เว็บช่วยเรียนแบบง่าย ๆ สำหรับส่งการบ้าน ผู้ใช้ใส่โจทย์การบ้านแล้วให้ AI ช่วยอธิบายวิธีคิดผ่าน OpenRouter API โดยเรียก API ผ่าน Next.js API Route เพื่อซ่อน API key

## ฟีเจอร์

- ใส่โจทย์การบ้านในกล่องข้อความ
- เลือกโหมด `Hint`, `Step-by-step`, หรือ `Check my answer`
- แสดงคำอธิบาย วิธีทำ คำตอบสุดท้าย และสิ่งที่ควรจำ
- ปุ่มต่อยอดคำตอบ: `Explain easier`, `Give me another example`, `Create practice question`
- เก็บประวัติคำถามล่าสุดด้วย `localStorage`

## การรันบนเครื่อง

```bash
npm install
npm run dev
```

เปิดเว็บที่ `http://localhost:3000`

## Environment Variables

สร้างไฟล์ `.env.local` จาก `.env.example`

```bash
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=openai/gpt-4o-mini
```

## Deploy บน Vercel

1. Push โปรเจกต์ขึ้น GitHub
2. Import repository ใน Vercel
3. เพิ่ม Environment Variable:
   - `OPENROUTER_API_KEY`
   - `OPENROUTER_MODEL` เช่น `openai/gpt-4o-mini`
4. กด Deploy

## จุดขายตอนนำเสนอ

- ใช้ OpenRouter API เพื่อเรียก AI model
- ใช้ Vercel Serverless API Route เพื่อซ่อน API key
- ช่วยให้นักเรียนเข้าใจวิธีทำ ไม่ใช่แค่ได้คำตอบ
- UI ใช้ง่าย เหมาะกับนักเรียน
