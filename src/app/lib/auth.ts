import 'server-only'
import { cookies } from 'next/headers'
import { User } from './definitions'

// A simple, insecure session implementation.
// In a real-world application, use a library like next-auth or a robust session management solution.

const sessionKey = 'session'

export async function createSession(user: Omit<User, 'password'>) {
  const sessionData = { user, loginTimestamp: Date.now() };
  
  // In a real app, you would encrypt the session data.
  // For this demo, we'll store it as a JSON string.
  const stringifiedData = JSON.stringify(sessionData);

  cookies().set(sessionKey, stringifiedData, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
  })
}

export async function getSession(): Promise<{ user: Omit<User, 'password'> } | null> {
  const cookie = cookies().get(sessionKey)
  if (!cookie) {
    return null
  }

  try {
    // In a real app, you would decrypt the session data.
    const parsedData = JSON.parse(cookie.value);
    return parsedData;
  } catch (error) {
    console.error('Failed to parse session cookie:', error)
    return null
  }
}

export async function deleteSession() {
  cookies().delete(sessionKey)
}
