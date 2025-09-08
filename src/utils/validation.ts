import { z } from 'zod';

export const blogSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  image: z.string(),
  createdAt: z.string().optional(),
});

export type BlogFormData = z.infer<typeof blogSchema>;
