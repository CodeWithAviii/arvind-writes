import React, {useEffect, useState, useMemo} from 'react'
import appwriteService from "../appwrite/config";
import {Container, PostCard, SearchBar} from '../components'

function Home() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')

    useEffect(() => {
        appwriteService.getAllPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
            setLoading(false)
        })
    }, [])

    // Filter posts based on search query
    const filteredPosts = useMemo(() => {
        if (!searchQuery.trim()) return posts;
        
        const query = searchQuery.toLowerCase();
        return posts.filter(post => 
            post.title?.toLowerCase().includes(query) ||
            post.content?.toLowerCase().includes(query)
        );
    }, [posts, searchQuery]);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
            </div>
        )
    }
  
    if (posts.length === 0) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <Container>
                    <div className="text-center">
                        <div className="w-20 h-20 mx-auto mb-6 accent-gradient rounded-2xl flex items-center justify-center">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-theme-primary mb-3">
                            Welcome to ArvindWrites
                        </h1>
                        <p className="text-theme-secondary text-lg mb-6">
                            Login to read and create amazing posts
                        </p>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className='py-8'>
            <Container>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-theme-primary">Latest Posts</h1>
                    <p className="text-theme-secondary mt-2">Discover amazing content from our community</p>
                </div>
                
                {/* Search Bar */}
                <div className="mb-8">
                    <SearchBar 
                        onSearch={setSearchQuery} 
                        placeholder="Search posts by title or content..."
                    />
                </div>

                {/* Posts Grid or No Results */}
                {filteredPosts.length > 0 ? (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                        {filteredPosts.map((post) => (
                            <PostCard key={post.$id} {...post} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <div className="w-16 h-16 mx-auto mb-4 bg-theme-tertiary rounded-full flex items-center justify-center">
                            <svg className="w-8 h-8 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-theme-primary mb-2">No posts found</h3>
                        <p className="text-theme-secondary">
                            Try a different search term or browse all posts
                        </p>
                    </div>
                )}
            </Container>
        </div>
    )
}

export default Home