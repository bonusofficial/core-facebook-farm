import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET - ดึงข้อมูล users ที่ rank = Member เท่านั้น
export async function GET() {
  try {
    const users = await prisma.user.findMany({
      where: {
        rank: 'Member',
      },
      orderBy: { id: 'asc' },
    });
    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดในการดึงข้อมูล' }, { status: 500 });
  }
}

// DELETE - ลบ user ตาม id
export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    
    await prisma.user.delete({
      where: { id },
    });
    
    return NextResponse.json({ message: 'ลบสำเร็จ' });
  } catch (error) {
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดในการลบข้อมูล' }, { status: 500 });
  }
}
