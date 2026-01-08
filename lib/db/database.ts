import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { User } from '@/types';

const dbPath = path.join(process.cwd(), 'lib', 'db', 'users.json');

interface StoredUser extends User {
  passwordHash: string;
}

// Read users from database
export function getUsers(): StoredUser[] {
  try {
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Write users to database
function saveUsers(users: StoredUser[]): void {
  fs.writeFileSync(dbPath, JSON.stringify(users, null, 2));
}

// Find user by email
export function findUserByEmail(email: string): StoredUser | undefined {
  const users = getUsers();
  return users.find(user => user.email.toLowerCase() === email.toLowerCase());
}

// Create new user
export async function createUser(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const users = getUsers();

  // Check if user already exists
  if (findUserByEmail(email)) {
    throw new Error('User with this email already exists');
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, 10);

  // Create user object
  const newUser: StoredUser = {
    id: Date.now().toString(),
    name,
    email: email.toLowerCase(),
    passwordHash,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
    bio: 'New to Inkwell. Excited to share my thoughts!',
    createdAt: new Date().toISOString(),
  };

  // Save to database
  users.push(newUser);
  saveUsers(users);

  // Return user without password hash
  const { passwordHash: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
}

// Verify user credentials
export async function verifyCredentials(
  email: string,
  password: string
): Promise<User | null> {
  const user = findUserByEmail(email);

  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    return null;
  }

  // Return user without password hash
  const { passwordHash: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

// Get user by ID
export function getUserById(id: string): User | null {
  const users = getUsers();
  const user = users.find(u => u.id === id);

  if (!user) {
    return null;
  }

  const { passwordHash: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}
