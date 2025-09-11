import React, { useEffect, useState } from "react";
import { Layout } from "../components/layout";
import { PostsList, type Post } from "../components/postList";

export const MainPage = () => {
  // We'll load posts and all of that here later.
    const posts: Array<Post> = [
        {
            title: 'abstraction',
            dateCreated: '10.02.2024',
            memberPostedBy: {
                user: {
                    username: 'ben'
                },
            },
            comments: [],
            votes: [
                {
                    id: 0,
                    postId: 12,
                    voteType: 'Upvote',
                }
            ],
        }
    ];

 // <PostsViewSwitcher />
  return (
    <Layout>
      <PostsList
        posts={posts}
      />
      
    </Layout>
  );
};
