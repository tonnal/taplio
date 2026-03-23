import { Queue, Worker, Job } from "bullmq";
import redis from "./redis";
import prisma from "./prisma";
import { publishPost, publishComment } from "./linkedin";

// Post publishing queue
export const postQueue = new Queue("post-publishing", {
  connection: redis as never,
  defaultJobOptions: {
    removeOnComplete: 100,
    removeOnFail: 50,
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 5000,
    },
  },
});

interface PublishPostJob {
  postId: string;
}

export async function schedulePost(postId: string, scheduledAt: Date) {
  const delay = scheduledAt.getTime() - Date.now();
  if (delay <= 0) {
    await postQueue.add("publish", { postId } as PublishPostJob);
  } else {
    await postQueue.add("publish", { postId } as PublishPostJob, { delay });
  }
}

// Worker - only start in worker process
export function startPostWorker() {
  const worker = new Worker<PublishPostJob>(
    "post-publishing",
    async (job: Job<PublishPostJob>) => {
      const { postId } = job.data;

      const post = await prisma.post.findUnique({
        where: { id: postId },
        include: { user: true },
      });

      if (!post || !post.user.linkedinAccessToken || !post.user.linkedinProfileId) {
        throw new Error(`Cannot publish post ${postId}: missing LinkedIn credentials`);
      }

      // Publish the post
      const result = await publishPost(
        post.user.linkedinAccessToken,
        post.user.linkedinProfileId,
        {
          text: post.content,
          mediaUrls: (post.mediaUrls as string[]) || [],
        }
      );

      // Update post status
      await prisma.post.update({
        where: { id: postId },
        data: {
          status: "PUBLISHED",
          publishedAt: new Date(),
          linkedinPostId: result.postId,
          kanbanColumn: "PUBLISHED",
        },
      });

      // Post first comment if set
      if (post.firstComment) {
        // Wait 30 seconds before posting first comment
        await new Promise((resolve) => setTimeout(resolve, 30000));
        await publishComment(
          post.user.linkedinAccessToken,
          result.postId,
          post.firstComment
        );
      }

      return result;
    },
    {
      connection: redis as never,
      concurrency: 5,
    }
  );

  worker.on("completed", async (job) => {
    console.log(`Post published successfully: ${job.data.postId}`);
  });

  worker.on("failed", async (job, err) => {
    console.error(`Post publishing failed: ${job?.data.postId}`, err);
    if (job) {
      await prisma.post.update({
        where: { id: job.data.postId },
        data: { status: "FAILED" },
      });
    }
  });

  return worker;
}
