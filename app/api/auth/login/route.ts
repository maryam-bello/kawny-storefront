import { NextResponse } from 'next/server'
import { randomBytes, createHash } from 'crypto'
import { discover, clientId, redirectUri, scope, OAUTH_COOKIE } from '@/lib/customer'
import { seal, setCookie } from '@/lib/session'
import { siteUrl } from '@/lib/shopify'
export const runtime='nodejs'
export async function GET(){
  try{const {oidc}=await discover();const verifier=randomBytes(32).toString('base64url'),state=randomBytes(16).toString('base64url'),nonce=randomBytes(16).toString('base64url')
    setCookie(OAUTH_COOKIE,seal({verifier,state,nonce}),600)
    const u=new URL(oidc.authorization_endpoint);Object.entries({client_id:clientId(),scope,redirect_uri:redirectUri(),response_type:'code',state,nonce,code_challenge:createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'S256'}).forEach(([k,v])=>u.searchParams.set(k,v))
    return NextResponse.redirect(u)}
  catch(e){console.error('[auth/login]',(e as Error).message);return NextResponse.redirect(`${siteUrl()}/account?error=unavailable`)}}
