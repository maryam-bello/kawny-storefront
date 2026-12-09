import { NextResponse } from 'next/server'
import { getSession, customerGql } from '@/lib/customer'
import { sameOrigin } from '@/lib/session'
import { limited, ipOf } from '@/lib/rate'
export const runtime='nodejs'
const nameOk=(v:any)=>typeof v==='string'&&/^[\p{L}][\p{L}\s'.-]{0,39}$/u.test(v.trim())
export async function GET(req:Request){
  if(limited(ipOf(req),40))return NextResponse.json({error:'Too many requests'},{status:429})
  const s=await getSession();if(!s)return NextResponse.json({error:'Not signed in'},{status:401})
  try{const d=await customerGql(s.at,`{customer{firstName lastName emailAddress{emailAddress} phoneNumber{phoneNumber} orders(first:10,reverse:true){nodes{id name processedAt financialStatus totalPrice{amount currencyCode}}}}}`)
    const c=d.customer;return NextResponse.json({firstName:c.firstName||'',lastName:c.lastName||'',email:c.emailAddress?.emailAddress||'',phone:c.phoneNumber?.phoneNumber||'',orders:c.orders.nodes})}
  catch{return NextResponse.json({error:'Could not load your account'},{status:502})}}
export async function PATCH(req:Request){
  if(!sameOrigin(req)||!req.headers.get('content-type')?.includes('application/json'))return NextResponse.json({error:'Forbidden'},{status:403})
  if(limited(ipOf(req),10))return NextResponse.json({error:'Too many requests'},{status:429})
  const s=await getSession();if(!s)return NextResponse.json({error:'Not signed in'},{status:401})
  const b=await req.json().catch(()=>null);if(!nameOk(b?.firstName)||!nameOk(b?.lastName))return NextResponse.json({error:'Please enter a valid first and last name'},{status:400})
  try{const d=await customerGql(s.at,`mutation($i:CustomerUpdateInput!){customerUpdate(input:$i){customer{firstName lastName}userErrors{field message}}}`,{i:{firstName:b.firstName.trim(),lastName:b.lastName.trim()}})
    if(d.customerUpdate.userErrors?.length)return NextResponse.json({error:d.customerUpdate.userErrors[0].message},{status:400})
    return NextResponse.json({ok:true})}
  catch{return NextResponse.json({error:'Could not update your profile'},{status:502})}}
