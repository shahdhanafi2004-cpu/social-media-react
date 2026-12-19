import { useQuery } from '@tanstack/react-query'
import FeedItem from './feed/FeedItem'
import type { Post } from './feed/interfaces/post.interface'
import { getUserPosts } from './posts/user-post.api'
import { DecodeFunction } from '../utilities/decode-fun'
import SideBar from '../components/SideBar'
import CreatePost from './posts/CreatePost'

export default function MyPosts() {
     const userId = DecodeFunction();

  const { data: posts, isLoading, isError, error } = useQuery({
    queryKey: ['myposts', userId],
    queryFn: () => getUserPosts(userId!),
    select: (res) => res?.data?.posts,
    enabled: !!userId,
  });
  function renderPosts() {
      if (isLoading) return <p>Loading...</p>;
      if (isError) return <p>{error.message}</p>;
      if (!posts?.length) return <p>No posts yet</p>;
  
      return posts.map((post: Post) => <FeedItem key={post._id} feed={post} />);
    }



  return (
    <div className="mx-auto grid max-w-6xl gap-6 p-4 md:grid-cols-[230px_minmax(0,1fr)] lg:grid-cols-[230px_minmax(0,1fr)_230px]">
          <div className="md:sticky md:top-20 md:self-start">
            <SideBar />
          </div>
    
          <main className="mx-auto flex w-full max-w-xl flex-col gap-4">
            
            {renderPosts()}
          </main>
        </div>
  )
}
