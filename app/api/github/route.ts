import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const token = process.env.GITHUB_TOKEN
  if(!token) return NextResponse.json({ error: 'GITHUB_TOKEN not configured' }, { status: 500 })

  const res = await fetch('https://api.github.com/users/nathaniel/repos?per_page=50', {
    headers: {
      Authorization: `token ${token}`,
      Accept: 'application/vnd.github.v3+json'
    }
  })

  if(!res.ok) return NextResponse.json({ error: 'GitHub API error' }, { status: res.status })
  const data = await res.json()
  return NextResponse.json(data)
}
