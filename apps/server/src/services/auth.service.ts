import { prisma } from '../config/db';
import { unauthorized } from '../utils/http';
import { comparePassword } from '../utils/password';
import { signToken } from '../utils/jwt';
import type { PublicUser } from '../types';

function toPublicUser(u: {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  avatarUrl: string | null;
  createdAt: Date;
}): PublicUser {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    avatarUrl: u.avatarUrl,
    createdAt: u.createdAt,
  };
}

export async function login(input: {
  email: string;
  password: string;
}): Promise<{ user: PublicUser; token: string }> {
  const email = input.email.toLowerCase().trim();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw unauthorized('Неверный email или пароль');
  }
  const ok = await comparePassword(input.password, user.password);
  if (!ok) {
    throw unauthorized('Неверный email или пароль');
  }
  const token = signToken({ sub: user.id, email: user.email, role: user.role });
  return { user: toPublicUser(user), token };
}

export async function getById(id: string): Promise<PublicUser | null> {
  const user = await prisma.user.findUnique({ where: { id } });
  return user ? toPublicUser(user) : null;
}
