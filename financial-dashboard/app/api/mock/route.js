
import { NextResponse } from 'next/server'
export async function GET(req){ const url=new URL(req.url); const days=parseInt(url.searchParams.get('days')||'30',10); return NextResponse.json({days}); }
