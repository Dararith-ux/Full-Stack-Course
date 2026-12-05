# Social Network API

From this directory, run `npm ci`, set `MONGODB_URI` in a local `.env` file, and run `npm start`. The default base URL is `http://localhost:3000/api`. Use JSON request bodies. IDs are MongoDB ObjectId strings. This course exercise identifies actors through request fields and stores passwords as plaintext per the brief. User responses omit passwords.

| Method | Path relative to /api | Request or result |
| --- | --- | --- |
| POST | /users | Register with name, username, email, password. Returns 201. |
| GET | /users/:id | Profile with followerCount, followingCount, postCount |
| PUT | /users/:id | Send profile fields to update |
| GET | /users/:id/posts | Posts by this author, newest first |
| POST | /users/:id/follow | Send followerId. The URL identifies the account to follow. Returns 201. |
| DELETE | /users/:id/unfollow | Send followerId |
| GET | /users/:id/followers | Relationships with populated follower profiles |
| GET | /users/:id/following | Relationships with populated following profiles |
| GET | /users/:id/is-following/:targetId | Returns isFollowing |
| POST | /posts | Send author and content, optionally image and visibility. Returns 201. |
| GET | /posts/:id | Post with author and interaction counts |
| DELETE | /posts/:id | Delete post |
| GET | /posts/feed/:userId | Latest 50 public or followers-only posts from followed authors, newest first |
| GET | /posts/user/:userId | Posts by this author, newest first |
| POST | /posts/:id/like | Send userId. Returns likeCount. Repeating the request counts once. |
| DELETE | /posts/:id/unlike | Send userId. Returns likeCount. |
| POST | /posts/:id/comments | Send authorId and text. Returns the new embedded comment and its ID with 201. |
| DELETE | /posts/:postId/comments/:commentId | Remove one embedded comment |

## Verify the assignment

With a local MongoDB server running, run `npm test`. For another test server, set `TEST_MONGODB_URI`. The suite creates a uniquely named temporary database on that server and removes it after the run. It registers three users and exercises all 18 required endpoints, including duplicate follows, feed ordering, profile counts, and comment removal.
