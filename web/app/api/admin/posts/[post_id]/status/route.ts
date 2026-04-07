import { supabaseAdmin } from '@/src/lib/supabaseAdmin'
import { NextResponse } from 'next/server'
import { getSession } from '@/src/lib/auth'

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ post_id: string }> }
) {
  const session = await getSession()
  if (!session || session.role !== 1) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { post_id } = await params

  if (!post_id) return NextResponse.json({ error: 'Missing post_id' }, { status: 400 })

  const { error } = await supabaseAdmin
    .from('posts')
    .update({ status: 0 })
    .eq('post_id', post_id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ ok: true, post_id, status: 0 })
}

