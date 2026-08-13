import prisma from '@/lib/prisma';
import { CreateContentWorkflowInput } from '../validators/content.validator';
import { PLATFORM, POST_STATUS, CONTENT_TYPE } from '@prisma/client';

export class ContentService {
  /**
   * Executes the Content Creation Workflow:
   * 1. Create/Find Campaign
   * 2. Create ContentItem (Master Content)
   * 3. Create individual ChannelPost records for EACH selected platform (Initial status = DRAFT)
   */
  public static async executeContentWorkflow(
    input: CreateContentWorkflowInput,
    authorId: string,
  ) {
    const keyPointsArray = typeof input.keyPoints === 'string'
      ? input.keyPoints.split('\n').filter((k) => k.trim().length > 0)
      : input.keyPoints;

    // Compose master body
    const masterBody = `Topic: ${input.topic}
Objective: ${input.objective}
Target Audience: ${input.targetAudience}
Tone: ${input.tone}

Key Highlights:
${keyPointsArray.map((point) => `• ${point.trim()}`).join('\n')}

Call to Action: ${input.callToAction}`;

    const campaignSlug = input.campaignName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    // Transaction to guarantee database integrity
    return await prisma.$transaction(async (tx) => {
      // Step 1: Create or find Team (using default team)
      let team = await tx.team.findFirst();
      if (!team) {
        team = await tx.team.create({
          data: {
            name: 'Default Content Team',
            slug: 'default-content-team',
          },
        });
      }

      // Ensure author user exists
      let author = await tx.user.findUnique({ where: { id: authorId } });
      if (!author) {
        author = await tx.user.findFirst() || await tx.user.create({
          data: {
            email: 'editor@local.cms',
            name: 'Local Content Editor',
            passwordHash: 'dummy-hash',
            role: 'EDITOR',
          },
        });
      }

      // Step 2: Create Campaign
      const campaign = await tx.campaign.create({
        data: {
          teamId: team.id,
          name: input.campaignName,
          description: `Campaign for ${input.topic} (${input.contentType})`,
          startDate: new Date(input.startDate),
          tags: [input.contentType.toLowerCase()],
        },
      });

      // Step 3: Create ContentItem (Master Content)
      const contentItem = await tx.contentItem.create({
        data: {
          teamId: team.id,
          campaignId: campaign.id,
          authorId: author.id,
          title: `${input.campaignName}: ${input.topic}`,
          masterBody: masterBody,
          contentType: input.contentType as CONTENT_TYPE,
          topic: input.topic,
          objective: input.objective,
          targetAudience: input.targetAudience,
          tone: input.tone,
          keyPoints: keyPointsArray,
          callToAction: input.callToAction,
          startDate: new Date(input.startDate),
          numberOfDays: input.numberOfDays,
          tags: [input.contentType.toLowerCase(), input.tone.toLowerCase()],
        },
      });

      // Step 4: Create separate ChannelPost records for EACH selected platform
      const createdChannelPosts = [];
      const startDateObj = new Date(input.startDate);

      for (let i = 0; i < input.platforms.length; i++) {
        const platform = input.platforms[i] as PLATFORM;
        
        // Calculate spread schedule date
        const scheduledDate = new Date(startDateObj);
        scheduledDate.setDate(scheduledDate.getDate() + (i % input.numberOfDays));

        // Format platform-tailored caption draft
        let caption = masterBody;
        let hashtags: string[] = [];

        if (platform === 'LINKEDIN') {
          hashtags = ['#Professional', '#Business', `#${input.contentType}`];
          caption = `${input.topic}\n\n${input.objective}\n\nKey Takeaways:\n${keyPointsArray.map(p => `▪ ${p}`).join('\n')}\n\n👉 ${input.callToAction}\n\n${hashtags.join(' ')}`;
        } else if (platform === 'INSTAGRAM') {
          hashtags = ['#InstaDaily', '#ContentStrategy', `#${input.topic.replace(/\s+/g, '')}`];
          caption = `✨ ${input.topic} ✨\n\n${input.callToAction}\n\n.\n.\n.\n${hashtags.join(' ')}`;
        } else if (platform === 'WHATSAPP') {
          caption = `*${input.topic}*\n\n${input.callToAction}\n\nReply for details.`;
        }

        // Create INDIVIDUAL ChannelPost record with initial DRAFT status
        const channelPost = await tx.channelPost.create({
          data: {
            contentItemId: contentItem.id,
            platform: platform,
            title: `${input.topic} [${platform}]`,
            caption: caption,
            hashtags: hashtags,
            scheduledAt: scheduledDate,
            timezone: 'Asia/Kolkata',
            status: POST_STATUS.DRAFT, // MUST be initial DRAFT status
          },
        });

        createdChannelPosts.push(channelPost);
      }

      return {
        campaign,
        contentItem,
        channelPosts: createdChannelPosts,
      };
    });
  }
}
