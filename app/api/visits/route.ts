import {NextResponse} from 'next/server';
import pool from '@/libs/database';

export async function GET() {
  try {
    // QUERY A SER INFORMADA: Consulta de acessos
    // Substitua a query abaixo pela sua query real. Exemplo: 'SELECT total FROM acessos WHERE id = 1'
    const [rows]: any = await pool.query('SELECT total_count as count FROM visits WHERE id = 1');
    
    // Fallback caso a tabela esteja vazia
    const count = rows.length > 0 ? rows[0].count : 0;
    
    return NextResponse.json({count});
  } catch (error) {
    console.error('Erro ao buscar visitas:', error);
    return NextResponse.json({error: 'Erro ao buscar visitas'}, {status: 500});
  }
}

export async function POST() {
  try {
    // QUERY A SER PASSADA: Atualização com o acesso atual
    // Substitua a query abaixo pela sua query real. Exemplo: 'UPDATE acessos SET total = total + 1 WHERE id = 1'
    await pool.query('UPDATE visits SET total_count = total_count + 1 WHERE id = 1');
    
    // Buscar o novo total
    const [rows]: any = await pool.query('SELECT total_count as count FROM visits WHERE id = 1');
    const count = rows.length > 0 ? rows[0].count : 0;
    
    return NextResponse.json({count});
  } catch (error) {
    console.error('Erro ao registrar visita:', error);
    return NextResponse.json({error: 'Erro ao registrar visita'}, {status: 500});
  }
}
