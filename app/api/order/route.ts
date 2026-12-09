import { NextResponse } from 'next/server'
import { getOrder } from '@/lib/api'
import { limited, ipOf } from '@/lib/rate'
export const runtime='nodejs'
export async function POST(req:Request){
  if(limited(ipOf(req),10))return NextResponse.json({error:'Too many attempts'},{status:429})
  const b=await req.json().catch(()=>null);if(typeof b?.number!=='string'||typeof b?.email!=='string'||b.email.length>120)return NextResponse.json({error:'Not found'},{status:404})
  try{const o=await getOrder(b.number,b.email.trim());return o?NextResponse.json(o):NextResponse.json({error:'Not found'},{status:404})}catch{return NextResponse.json({error:'Not found'},{status:404})}}
