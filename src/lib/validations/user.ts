import { z } from 'zod';

export const inviteUserSchema = z.object({
  email: z.string().email(),
  role: z.enum(['ADMIN', 'RECRUITER', 'CONTRACTOR', 'INTERNAL', 'CLIENT']),
});

export type InviteUserInput = z.infer<typeof inviteUserSchema>;

export const registerUserSchema = z.object({
  token: z.string().min(1),
  name: z.string().min(1).max(100).optional(),
  password: z.string().min(8).max(100),
});

export type RegisterUserInput = z.infer<typeof registerUserSchema>;




