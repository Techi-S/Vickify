import { z } from 'zod';

export const ContentTypeEnum = z.enum([
  'EDUCATIONAL',
  'PROMOTIONAL',
  'INFORMATIONAL',
  'ENGAGEMENT',
  'ANNOUNCEMENT',
  'CASE_STUDY',
  'PRODUCT',
  'INDUSTRY_NEWS',
  'CUSTOM',
]);

export const PlatformEnum = z.enum(['INSTAGRAM', 'LINKEDIN', 'WHATSAPP']);

export const CreateContentWorkflowSchema = z.object({
  campaignName: z
    .string()
    .min(2, { message: 'Campaign name must be at least 2 characters long' }),
  topic: z
    .string()
    .min(2, { message: 'Topic must be at least 2 characters long' }),
  objective: z
    .string()
    .min(2, { message: 'Objective must be at least 2 characters long' }),
  targetAudience: z
    .string()
    .min(2, { message: 'Target audience must be specified' }),
  tone: z.string().min(2, { message: 'Tone must be specified' }),
  contentType: ContentTypeEnum,
  keyPoints: z.union([
    z.string().min(3, { message: 'Key points must be provided' }),
    z.array(z.string()).min(1, { message: 'At least one key point is required' }),
  ]),
  callToAction: z
    .string()
    .min(2, { message: 'Call to action must be specified' }),
  platforms: z
    .array(PlatformEnum)
    .min(1, { message: 'At least one target platform must be selected' }),
  startDate: z
    .string()
    .min(1, { message: 'Start date is required' }),
  numberOfDays: z
    .number({ invalid_type_error: 'Number of days must be a number' })
    .int()
    .min(1, { message: 'Number of days must be at least 1' })
    .max(365, { message: 'Number of days cannot exceed 365' }),
});

export type CreateContentWorkflowInput = z.infer<typeof CreateContentWorkflowSchema>;
