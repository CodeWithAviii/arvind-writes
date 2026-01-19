import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container, ReadingProgress } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import { calculateReadingTime, formatReadingTime } from "../utils/readingTime";

export default function Post() {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;
    const readingTime = post ? calculateReadingTime(post.content) : 0;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
                setLoading(false);
            });
        } else {
            navigate("/");
        }
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage);
                navigate("/");
            }
        });
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
            </div>
        );
    }

    return post ? (
        <>
            <ReadingProgress />
            <div className="py-8">
                <Container>
                    <article className="max-w-4xl mx-auto">
                        {/* Featured Image */}
                        <div className="relative rounded-2xl overflow-hidden mb-8">
                            <img
                                src={appwriteService.getFilePreview(post.featuredImage)}
                                alt={post.title}
                                className="w-full h-auto max-h-[500px] object-cover"
                            />

                            {isAuthor && (
                                <div className="absolute right-4 top-4 flex gap-2">
                                    <Link to={`/edit-post/${post.$id}`}>
                                        <button className="flex items-center gap-2 px-4 py-2 bg-theme-secondary/90 backdrop-blur-sm text-theme-primary border border-theme rounded-xl hover:bg-green-500 hover:text-white hover:border-green-500 transition-all duration-300 font-medium shadow-lg cursor-pointer">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                            Edit
                                        </button>
                                    </Link>
                                    <button 
                                        onClick={deletePost}
                                        className="flex items-center gap-2 px-4 py-2 bg-theme-secondary/90 backdrop-blur-sm text-theme-primary border border-theme rounded-xl hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-300 font-medium shadow-lg cursor-pointer"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                        
                        {/* Title & Reading Time */}
                        <div className="mb-6">
                            <h1 className="text-3xl md:text-4xl font-bold text-theme-primary mb-3">
                                {post.title}
                            </h1>
                            <div className="flex items-center gap-2 text-theme-muted">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{formatReadingTime(readingTime)}</span>
                            </div>
                        </div>
                        
                        {/* Content */}
                        <div className="prose prose-lg max-w-none text-theme-secondary 
                            prose-headings:text-theme-primary 
                            prose-p:text-theme-secondary 
                            prose-strong:text-theme-primary
                            prose-a:text-indigo-500 prose-a:no-underline hover:prose-a:underline
                        ">
                            {parse(post.content)}
                        </div>
                    </article>
                </Container>
            </div>
        </>
    ) : null;
}