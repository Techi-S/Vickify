import { NextResponse } from 'next/server';
import { CreateContentWorkflowSchema } from '@/server/validators/content.validator';
import { ContentService } from '@/server/services/content.service';
import { ZodError } from 'zod';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Server-side Zod Validation
    const validatedData = CreateContentWorkflowSchema.parse(body);

    // Default author ID for workflow execution
    const authorId = 'default-editor';

    // Execute workflow: Campaign -> ContentItem -> Separate ChannelPosts (status = DRAFT)
    const result = await ContentService.executeContentWorkflow(validatedData, authorId);

    return NextResponse.json(
      {
        message: 'Content creation workflow completed successfully. Channel posts saved as DRAFT.',
        data: result,
      },
      { status: 201 },
    );
  } catch (error: any) {
    if (error instanceof ZodError) {
      const fieldErrors: Record<string, string[]> = {};
      error.errors.forEach((err) => {
        const path = err.path.join('.');
        if (!fieldErrors[path]) {
          fieldErrors[path] = [];
        }
        fieldErrors[path].push(err.message);
      });

      return NextResponse.json(
        {
          error: 'Validation failed',
          fieldErrors,
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: error?.message || 'Content workflow creation failed' },
      { status: 500 },
    );
  }
}
