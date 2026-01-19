import appwriteService from '../appwrite/config'
import {Link} from 'react-router-dom'
import { calculateReadingTime, formatReadingTime } from '../utils/readingTime'

function PostCard({
    $id,
    title,
    featuredImage,
    content
}) {
  const readingTime = calculateReadingTime(content);
  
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
          
          {/* Reading Time */}
          <div className='flex items-center gap-1.5 mt-2 text-theme-muted text-sm'>
            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' />
            </svg>
            <span>{formatReadingTime(readingTime)}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default PostCard