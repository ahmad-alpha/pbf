'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../../context/AuthContext'

export default function JoinPage() {
  const { externalLogin } = useAuth()
  const router = useRouter()

  const handleMockGoogle = async () => {
    // This simulates an OAuth provider returning a profile
    const profile = { email: 'jane.doe@example.com', name: 'Jane Doe' }
    const res = await externalLogin('google', profile)
    if (res.exists) {
      // existing account — navigate to login without a blocking alert
      router.push('/auth/login')
    } else {
      // Redirect to register with query params to prefill
      const params = new URLSearchParams({ email: profile.email, name: profile.name })
      router.push('/auth/register?' + params.toString())
    }
  }

  const handleMockOther = async () => {
    const profile = { email: 'new.user@example.com', name: 'New User' }
    const res = await externalLogin('other', profile)
    if (res.exists) {
      // existing account — navigate to login without a blocking alert
      router.push('/auth/login')
    } else {
      const params = new URLSearchParams({ email: profile.email, name: profile.name })
      router.push('/auth/register?' + params.toString())
    }
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Join PBF</h1>
      <p className="mb-6">Use an external provider to join quickly.</p>

      <div className="flex gap-4">
        <button onClick={handleMockGoogle} className="px-4 py-2 bg-blue-600 text-white rounded">Sign in with Google (mock)</button>
        <button onClick={handleMockOther} className="px-4 py-2 bg-gray-600 text-white rounded">Sign in with Other (mock)</button>
      </div>
    </div>
  )
}
