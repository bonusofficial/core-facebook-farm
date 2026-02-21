require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function checkSchema() {
  try {
    console.log('กำลังตรวจสอบโครงสร้าง database...\n');
    
    // Query เพื่อดูตารางทั้งหมด
    const tables = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_type = 'BASE TABLE'
      ORDER BY table_name;
    `;
    
    console.log('ตารางทั้งหมดใน database:');
    console.log('================================');
    
    for (const table of tables) {
      console.log(`\n📋 ตาราง: ${table.table_name}`);
      
      // Query เพื่อดูคอลัมน์ของแต่ละตาราง
      const columns = await prisma.$queryRaw`
        SELECT 
          column_name, 
          data_type, 
          is_nullable,
          column_default
        FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = ${table.table_name}
        ORDER BY ordinal_position;
      `;
      
      console.log('   คอลัมน์:');
      columns.forEach(col => {
        const nullable = col.is_nullable === 'YES' ? '(nullable)' : '(required)';
        const defaultVal = col.column_default ? ` [default: ${col.column_default}]` : '';
        console.log(`   - ${col.column_name}: ${col.data_type} ${nullable}${defaultVal}`);
      });
    }
    
    console.log('\n================================');
    console.log(`รวมทั้งหมด ${tables.length} ตาราง`);
    
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

checkSchema();
