import {NextResponse} from 'next/server';
import pool from '@/libs/database';
import moment, {Moment} from 'moment';

moment.locale('pt-BR');

function actionIsFinish() {
  const datetimeFinishAction = (process.env.NEXT_PUBLIC_DATETIME_FINISH_ACTION || "2026-11-30T00:00:00");
  return moment(datetimeFinishAction).diff(moment(), "seconds") <= 0;
}

function returnUCount() {
  return {count: (Number(process.env.ACCESS_COUNT) || 100)};
}

export async function GET() {
  try {
    // Se ação já estiver finalizada, retorna valor fixo
    if (actionIsFinish()) return NextResponse.json(returnUCount());
    
    // Consulta de acessos
    const [rows]: any = await pool.query('SELECT totalCount as count FROM visits WHERE id = 1');
    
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
    // Se ação já estiver finalizada, retorna valor fixo
    if (actionIsFinish()) return NextResponse.json(returnUCount());
    
    // Atualização com o acesso atual
    await pool.query('UPDATE visits SET totalCount = totalCount + 1 WHERE id = 1');
    
    // Buscar o novo total
    const [rows]: any = await pool.query('SELECT totalCount as count FROM visits WHERE id = 1');
    const count = rows.length > 0 ? rows[0].count : 0;
    
    return NextResponse.json({count});
  } catch (error) {
    console.error('Erro ao registrar visita:', error);
    return NextResponse.json({error: 'Erro ao registrar visita'}, {status: 500});
  }
}
