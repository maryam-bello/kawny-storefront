import { NextResponse } from 'next/server'
import { discover, getSession, clearSession } from '@/lib/customer'
import { sameOrigin } from '@/lib/session'
import { siteUrl } from '@/lib/shopify'
export const runtime='nodejs'
export async function POST(req:Request){
  if(!sameOrigin(req))return NextResponse.json({error:'Forbidden'},{status:403})
  let url=siteUrl()+'/account';try{const s=await getSession(),{oidc}=await discover();if(s?.idt&&oidc.end_session_endpoint){const u=new URL(oidc.end_session_endpoint);u.searchParams.set('id_token_hint',s.idt);u.searchParams.set('post_logout_redirect_uri',siteUrl()+'/account');url=u.toString()}}catch{}
  clearSession();return NextResponse.json({url})}
