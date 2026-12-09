import { NextResponse } from 'next/server'
import { exchange, saveSession, OAUTH_COOKIE } from '@/lib/customer'
import { unseal, getCookie, delCookie } from '@/lib/session'
import { siteUrl } from '@/lib/shopify'
export const runtime='nodejs'
export async function GET(req:Request){
  const q=new URL(req.url).searchParams,o=unseal<{verifier:string;state:string;nonce:string}>(getCookie(OAUTH_COOKIE));delCookie(OAUTH_COOKIE)
  const fail=NextResponse.redirect(`${siteUrl()}/account?error=signin`)
  if(!o||!q.get('code')||q.get('state')!==o.state)return fail // state check blocks login CSRF
  try{const t=await exchange(q.get('code')!,o.verifier)
    const claims=JSON.parse(Buffer.from(String(t.id_token).split('.')[1],'base64url').toString());if(claims.nonce!==o.nonce)return fail // nonce check blocks token replay
    saveSession(t);return NextResponse.redirect(`${siteUrl()}/account`)}
  catch(e){console.error('[auth/callback]',(e as Error).message);return fail}}
