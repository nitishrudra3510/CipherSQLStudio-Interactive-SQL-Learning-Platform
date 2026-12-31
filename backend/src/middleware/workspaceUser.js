// Each browser sends its own random ID. The ID picks the PostgreSQL schema that
// holds that learner's tables. It is not a login: it only keeps workspaces apart.
const USER_ID_PATTERN = /^[a-z0-9-]{8,50}$/;

export const workspaceUser = (req, res, next) => {
  const userId = req.get('user-id');

  if (!userId || !USER_ID_PATTERN.test(userId)) {
    return res.status(400).json({
      success: false,
      error: 'A valid user-id header is required'
    });
  }

  req.userId = userId;
  next();
};
