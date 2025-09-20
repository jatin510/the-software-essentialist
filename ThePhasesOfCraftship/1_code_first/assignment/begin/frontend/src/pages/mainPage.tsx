import React, { useEffect, useState } from "react";
import { Layout } from "../components/layout";
import { PostsList, type Post } from "../components/postList";
import { api } from "../api/api";
import { useSpinner } from "../context/spinnerContext";

export const MainPage = () => {
  const [posts, setPosts] = useState<Array<Post>>([]);
  const { setIsLoading } = useSpinner();
  
   useEffect(() => {
    setIsLoading(true);
    try {
     api.posts.getPosts()
        .then(payload => 
          {
           return payload.data.data.posts;
          })
        .then((response: Array<Post>) => {
          setIsLoading(false);
          setPosts(response);
    });
  } catch (err){
    setIsLoading(false);
    console.log(err);
  }
    return () => setIsLoading(false);
  }, []);

 // <PostsViewSwitcher />
  return (
    <Layout>
      <PostsList
        posts={posts}
      />
      
    </Layout>
  );
};
