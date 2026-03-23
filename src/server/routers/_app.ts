import { router } from "@/lib/trpc/server";
import { postRouter } from "./post";
import { aiRouter } from "./ai";
import { analyticsRouter } from "./analytics";
import { contactRouter } from "./contact";
import { engagementRouter } from "./engagement";
import { inspirationRouter } from "./inspiration";
import { userRouter } from "./user";
import { teamRouter } from "./team";
import { carouselRouter } from "./carousel";

export const appRouter = router({
  post: postRouter,
  ai: aiRouter,
  analytics: analyticsRouter,
  contact: contactRouter,
  engagement: engagementRouter,
  inspiration: inspirationRouter,
  user: userRouter,
  team: teamRouter,
  carousel: carouselRouter,
});

export type AppRouter = typeof appRouter;
