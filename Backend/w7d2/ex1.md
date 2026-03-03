# Blog Post
- POST : To create posts.                                   end-point /posts
- GET : To get (list) all posts.                            end-point /posts
- GET : To get (display) a specific post.                   end-point /posts/{postId}
- PUT : To replace (update entirely) the entire post.       end-point /posts/{postId}
- PATCH : To edit (update specifically) a specific post.    end-point /posts/{postId}
- DELETE : To delete a specific post.                       end-point /posts/{postId}

# Comments
- POST : To post a comment                                  end-point /posts/{postId}/comments
- GET : To list all comment                                 end-point /posts/{postId}/comments
- GET : To list a comment                                   end-point /posts/{postId}/comments/{commentId}
- PUT : To replace a comment                                end-point /posts/{postId}/comments
- PATCH : To edit (update specifically) a specific comment. end-point /posts/{postId}/comments/{commentId}
- DELETE : To delete a specific comment.                    end-point /posts/{postId}/comments/{commentId}

# Categories
- POST : To create a category                               end-point /categories
- GET : To list all categories                              end-point /categories
- GET : To list a category                                  end-point /categories/{categoryId}
- PUT : To replace a category                               end-point /categories/
- PATCH : To edit (update specifically) a specific category.end-point /categories/{categoryId}
- DELETE : To delete a specific comment.                    end-point /categories/{categoryId}

# Post Likes
- POST : To create a like count on a specific post          end-point /posts/{postId}/likes
- GET : To list all likes                                   end-point /posts/{postId}/likes
- DELETE : To unlike a specific post.                       end-point /posts/{postId}/likes

