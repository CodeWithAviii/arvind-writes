import appwriteService from '../appwrite/config'
import {Link} from 'react-router-dom'

function PostCard({
    $id,
    title,
    featuredImage
}) {
  return (
    <Link to={`/post/${$id}`} className='block'>
      <article className='post-card group cursor-pointer'>
        {/* Image Container with fixed aspect ratio */}
        <div className='aspect-video w-full overflow-hidden'>
          <img 
            src={appwriteService.getFilePreview(featuredImage)} 
            alt={title}
            className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
          />
        </div>
        
        {/* Content */}
        <div className='p-4'>
          <h2 className='text-lg font-semibold text-theme-primary line-clamp-2 group-hover:text-indigo-500 transition-colors duration-200'>
            {title}
          </h2>
        </div>
      </article>
    </Link>
  )
}

export default PostCard