import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// DELETE - ลบ users ทั้งหมดที่ rank = Member
export async function DELETE() {
  try {
    const result = await prisma.user.deleteMany({
      where: {
        rank: 'Member',
      },
    });
    
    return NextResponse.json({ 
      message: `ลบสำเร็จ ${result.count} รายการ`,
      count: result.count 
    });
  } catch (error) {
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดในการลบข้อมูล' }, { status: 500 });
  }
}
