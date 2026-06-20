import { clerkClient } from "@clerk/express";

// Middleware to check userId and hasPremiumPlan
export const auth = async (req, res, next) => {
  try {
    const { userId } = req.auth();

    if (!userId) {
      return res.json({ success: false, message: "Unauthorized" });
    }

    const user = await clerkClient.users.getUser(userId);
    const hasPremiumPlan = user.publicMetadata?.plan === "premium";

    if (hasPremiumPlan) {
      req.free_usage = 0;
      req.plan = "premium";
      return next();
    }

    const freeUsage = user.privateMetadata?.free_usage;

    if (typeof freeUsage === "number") {
      req.free_usage = freeUsage;
    } else {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: 0,
        },
      });
      req.free_usage = 0;
    }

    req.plan = "free";
    next();
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
