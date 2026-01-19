import React, {useEffect, useState} from 'react'
import appwriteService from "../appwrite/config";
import {Container, PostCard} from '../components'

function Home() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        appwriteService.getAllPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
            setLoading(false)
        })
    }, [])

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
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                    {posts.map((post) => (
                        <PostCard key={post.$id} {...post} />
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home