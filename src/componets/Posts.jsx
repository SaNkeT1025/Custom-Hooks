
import useFetch from '../customhooks/useFetch'

const Posts = () => {
    const {data , loading, error} = useFetch('https://jsonplaceholder.typicode.com/posts')

    if(loading) return <div>Loading...</div>;
    if(error) return <div>Error: {error}</div>;
  return (
    <div>
      <ul>
            {data && data?.map(post => {
                return (
                    <li key ={post.id}> 
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </li>
                )
            })}
      </ul>
    </div>
  )
}

export default Posts
