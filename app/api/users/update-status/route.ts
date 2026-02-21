import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// PATCH - อัปเดตสถานะของ user
export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json();
    
    // ตรวจสอบว่าสถานะที่ส่งมาถูกต้อง
    if (status !== 'verified' && status !== 'unverified') {
      return NextResponse.json({ error: 'สถานะไม่ถูกต้อง' }, { status: 400 });
    }
    
    const updatedUser = await prisma.user.update({
      where: { id },
      data: { status },
    });
    
    return NextResponse.json({ message: 'อัปเดตสถานะสำเร็จ', user: updatedUser });
  } catch (error) {
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดในการอัปเดตสถานะ' }, { status: 500 });
  }
}
