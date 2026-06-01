import { defineStore } from "pinia";
import { useAuthStore } from "./auth";
import { useNotificationsStore } from "./notifications";

function getDefaultPosts() {
    return [
        {
            id: 101,
            authorId: 1,
            authorName: "Demo User",
            authorUsername: "demo",
            authorAvatar: "D",
            title: "First build log",
            content: "Just launched the first version of SocialHub. Routing, auth, and feed are finally connected.",
            image: "🚀",
            likes: 12,
            shares: 3,
            comments: [
                {
                    id: 5001,
                    authorId: 2,
                    authorName: "Jane Smith",
                    authorUsername: "jane",
                    authorAvatar: "J",
                    text: "Clean start. The dashboard layout feels solid already.",
                    createdAt: "2026-05-29T08:00:00.000Z"
                }
            ],
            likedBy: [2, 3],
            createdAt: "2026-05-30T10:00:00.000Z"
        },
        {
            id: 102,
            authorId: 2,
            authorName: "Jane Smith",
            authorUsername: "jane",
            authorAvatar: "J",
            title: "Design pass",
            content: "Pushed a lighter visual system today. Less noise, better spacing, clearer hierarchy.",
            image: "🎨",
            likes: 18,
            shares: 6,
            comments: [],
            likedBy: [1],
            createdAt: "2026-05-31T13:30:00.000Z"
        },
        {
            id: 103,
            authorId: 3,
            authorName: "John Doe",
            authorUsername: "johndoe",
            authorAvatar: "J",
            title: "Weekend ship",
            content: "Built a reusable post card component today. Next step is comments and notifications.",
            image: "🧩",
            likes: 7,
            shares: 2,
            comments: [],
            likedBy: [],
            createdAt: "2026-06-01T06:15:00.000Z"
        }
    ];
}

export const usePostsStore = defineStore("posts", {
    state: () => ({
        posts: [],
        isLoading: false,
        feed: "all"
    }),
    getters: {
        filteredPosts() {
            const authStore = useAuthStore();

            if (this.feed === "following") {
                const followingIds = authStore.currentUser?.following || [];
                return [...this.posts]
                    .filter((post) => followingIds.includes(post.authorId))
                    .sort(
                        (left, right) =>
                            new Date(right.createdAt) - new Date(left.createdAt)
                    );
            }

            if (this.feed === "trending") {
                return [...this.posts].sort(
                    (left, right) =>
                        right.likes +
                        right.shares * 2 -
                        (left.likes + left.shares * 2)
                );
            }

            return [...this.posts].sort(
                (left, right) =>
                    new Date(right.createdAt) - new Date(left.createdAt)
            );
        },
        getPostById: (state) => (postId) =>
            state.posts.find((post) => String(post.id) === String(postId)),
        getUserPosts: (state) => (userId) =>
            [...state.posts]
                .filter((post) => post.authorId === userId)
                .sort(
                    (left, right) =>
                        new Date(right.createdAt) - new Date(left.createdAt)
                )
    },
    actions: {
        loadPosts() {
            const savedPosts = localStorage.getItem("social-posts");
            if (!savedPosts) {
                this.posts = getDefaultPosts();
                this.savePosts();
                return;
            }

            try {
                this.posts = JSON.parse(savedPosts);
            } catch {
                localStorage.removeItem("social-posts");
                this.posts = getDefaultPosts();
                this.savePosts();
            }
        },
        savePosts() {
            localStorage.setItem("social-posts", JSON.stringify(this.posts));
        },
        setFeed(feed) {
            this.feed = feed;
        },
        async createPost(postData) {
            const authStore = useAuthStore();

            if (!authStore.currentUser) {
                throw new Error("User must be logged in to create a post.");
            }

            const newPost = {
                id: Date.now(),
                authorId: authStore.currentUser.id,
                authorName: authStore.currentUser.name,
                authorUsername: authStore.currentUser.username,
                authorAvatar: authStore.currentUser.avatar,
                title: postData.title.trim(),
                content: postData.content.trim(),
                image: postData.image || "📝",
                likes: 0,
                shares: 0,
                comments: [],
                likedBy: [],
                createdAt: new Date().toISOString()
            };

            this.isLoading = true;
            await new Promise((resolve) => setTimeout(resolve, 600));
            this.posts.unshift(newPost);
            this.savePosts();
            this.isLoading = false;
            return newPost;
        },
        async deletePost(postId) {
            this.isLoading = true;
            await new Promise((resolve) => setTimeout(resolve, 300));
            this.posts = this.posts.filter((post) => post.id !== postId);
            this.savePosts();
            this.isLoading = false;
        },
        likePost(postId) {
            const authStore = useAuthStore();
            const notificationsStore = useNotificationsStore();
            const post = this.posts.find((item) => item.id === postId);

            if (!post || !authStore.currentUser) {
                return;
            }

            const currentUserId = authStore.currentUser.id;
            const alreadyLiked = post.likedBy.includes(currentUserId);

            if (alreadyLiked) {
                post.likes -= 1;
                post.likedBy = post.likedBy.filter((id) => id !== currentUserId);
            } else {
                post.likes += 1;
                post.likedBy.push(currentUserId);

                if (post.authorId !== currentUserId) {
                    notificationsStore.add(
                        `${authStore.currentUser.name} liked your post`,
                        "like",
                        post.id,
                        currentUserId
                    );
                }
            }

            this.savePosts();
        },
        sharePost(postId) {
            const authStore = useAuthStore();
            const notificationsStore = useNotificationsStore();
            const post = this.posts.find((item) => item.id === postId);

            if (!post || !authStore.currentUser) {
                return;
            }

            post.shares += 1;
            this.savePosts();

            if (post.authorId !== authStore.currentUser.id) {
                notificationsStore.add(
                    `${authStore.currentUser.name} shared your post`,
                    "share",
                    post.id,
                    authStore.currentUser.id
                );
            }
        },
        addComment(postId, commentText) {
            const authStore = useAuthStore();
            const notificationsStore = useNotificationsStore();
            const post = this.posts.find((item) => item.id === postId);

            if (!post || !authStore.currentUser || !commentText.trim()) {
                return;
            }

            post.comments.push({
                id: Date.now(),
                authorId: authStore.currentUser.id,
                authorName: authStore.currentUser.name,
                authorUsername: authStore.currentUser.username,
                authorAvatar: authStore.currentUser.avatar,
                text: commentText.trim(),
                createdAt: new Date().toISOString()
            });

            this.savePosts();

            if (post.authorId !== authStore.currentUser.id) {
                notificationsStore.add(
                    `${authStore.currentUser.name} commented on your post`,
                    "comment",
                    post.id,
                    authStore.currentUser.id
                );
            }
        },
        searchPosts(query) {
            if (!query) {
                return this.filteredPosts;
            }

            const loweredQuery = query.toLowerCase();
            return this.filteredPosts.filter(
                (post) =>
                    post.title.toLowerCase().includes(loweredQuery) ||
                    post.content.toLowerCase().includes(loweredQuery) ||
                    post.authorName.toLowerCase().includes(loweredQuery) ||
                    post.authorUsername.toLowerCase().includes(loweredQuery)
            );
        }
    }
});
