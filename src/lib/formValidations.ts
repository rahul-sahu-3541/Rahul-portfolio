import { z } from 'zod';

export const contactFormSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters long').max(50, 'Name must be at most 50 characters long'),
    email: z.email('Invalid email address'),
    message: z.string().min(5, 'Message must be at least 5 characters long').max(500, 'Message must be at most 500 characters long'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;