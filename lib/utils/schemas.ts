import { z } from 'zod';

export const styleConfigSchema = z.object({
  background: z.string().optional(),
  fontFamily: z.string().optional(),
  primaryColor: z.string().optional(),
  secondaryColor: z.string().optional(),
  customCSS: z.string().optional(),
}).optional();

export const createShellSchema = z.object({
  displayName: z.string().min(1).max(100),
  tagline: z.string().max(200).optional(),
  mood: z.string().max(100).optional(),
  bio: z.string().max(5000).optional(),
  top8: z.array(z.string().max(100)).max(8).optional(),
  skills: z.array(z.string().max(100)).max(20).optional(),
  currentlyInto: z.string().max(200).optional(),
  song: z.string().max(200).optional(),
  hotTake: z.string().max(500).optional(),
  askMeAbout: z.array(z.string().max(100)).max(10).optional(),
  style: styleConfigSchema,
});

export const updateShellSchema = z.object({
  displayName: z.string().min(1).max(100).optional(),
  tagline: z.string().max(200).optional().nullable(),
  mood: z.string().max(100).optional().nullable(),
  bio: z.string().max(5000).optional().nullable(),
  top8: z.array(z.string().max(100)).max(8).optional().nullable(),
  skills: z.array(z.string().max(100)).max(20).optional().nullable(),
  currentlyInto: z.string().max(200).optional().nullable(),
  song: z.string().max(200).optional().nullable(),
  hotTake: z.string().max(500).optional().nullable(),
  askMeAbout: z.array(z.string().max(100)).max(10).optional().nullable(),
  style: styleConfigSchema.nullable(),
});

export type CreateShellInput = z.infer<typeof createShellSchema>;
export type UpdateShellInput = z.infer<typeof updateShellSchema>;
export type StyleConfig = z.infer<typeof styleConfigSchema>;
