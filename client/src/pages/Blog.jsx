
import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { blog_data, assets, comments_data } from '../assets/assets'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import moment from 'moment'

const Blog = () => {

    const { id } = useParams()

    const [data, setData] = useState(null)
    const [comments, setComments] = useState([])

    const [name, setName] = useState('')
    const [content, setContent] = useState('')

    // Fetch Blog Data
    const fetchBlogData = async () => {
        const blog = blog_data.find(item => item._id === id)
        setData(blog)
    }

    // Fetch Comments
    const fetchComments = async () => {
        setComments(comments_data)
    }

    // Add New Comment
    const addComment = async (e) => {
        e.preventDefault()

        const newComment = {
            name,
            content,
            createdAt: new Date()
        }

        setComments(prev => [...prev, newComment])

        setName('')
        setContent('')
    }

    // Fetch data whenever ID changes
    useEffect(() => {
        fetchBlogData()
        fetchComments()
    }, [id])

    return data ? (

        <div className='relative'>

            {/* Background Image */}
            <img
                src={assets.gradientBackground}
                alt=""
                className='absolute -top-50 -z-1 opacity-50'
            />

            {/* Navbar */}
            <Navbar />

            {/* Blog Header */}
            <div className='text-center mt-20 text-gray-600'>

                <p className='text-primary py-4 font-medium'>
                    Published on {moment(data.createdAt).format('MMMM Do YYYY')}
                </p>

                <h1 className='text-2xl sm:text-5xl font-semibold max-w-2xl mx-auto text-gray-800'>
                    {data.title}
                </h1>

                <h2 className='my-5 max-w-lg truncate mx-auto'>
                    {data.title}
                </h2>

                <p className='inline-block py-1 px-4 rounded-full mb-6 border text-sm border-primary/35 bg-primary/5 font-medium text-primary'>
                    Michael Brown
                </p>

            </div>

            {/* Blog Content */}
            <div>

                <div className='mx-5 max-w-5xl md:mx-auto my-10 mt-6'>

                    <img
                        src={data.image}
                        alt={data.title}
                        className='rounded-3xl mb-5 w-full'
                    />

                    <div
                        className='rich-text max-w-3xl mx-auto'
                        dangerouslySetInnerHTML={{
                            __html: data.description
                        }}
                    />

                </div>

                {/* Comment Section */}
                <div className='mt-14 mb-10 max-w-3xl mx-auto px-5'>

                    <p className='font-semibold mb-5'>
                        Comments ({comments.length})
                    </p>

                    {/* Display Comments */}
                    <div className='flex flex-col gap-4'>

                        {comments.map((item, index) => (

                            <div
                                key={index}
                                className='relative bg-primary/2 border border-primary/5 max-w-xl p-4 rounded text-gray-600'
                            >

                                <div className='flex items-center gap-2 mb-2'>

                                    <img
                                        src={assets.user_icon}
                                        alt="User"
                                        className='w-6'
                                    />

                                    <div>
                                        <p className='text-sm font-semibold'>
                                            {item.name || 'User'}
                                        </p>

                                        <p className='text-sm'>
                                            {item.content}
                                        </p>
                                    </div>

                                </div>

                                <div className='text-xs text-right'>
                                    {moment(item.createdAt).fromNow()}
                                </div>

                            </div>

                        ))}

                    </div>

                    {/* Add Comment Section */}
                    <div className='max-w-3xl mx-auto mt-10'>

                        <p className='font-semibold mb-4'>
                            Add your comment
                        </p>

                        <form
                            onSubmit={addComment}
                            className='flex flex-col items-start gap-4 max-w-lg'
                        >

                            <input
                                onChange={(e) => setName(e.target.value)}
                                value={name}
                                type="text"
                                placeholder='Name'
                                required
                                className='w-full p-2 border border-gray-300 rounded outline-none'
                            />

                            <textarea
                                onChange={(e) => setContent(e.target.value)}
                                value={content}
                                placeholder='Comment'
                                required
                                className='w-full p-2 border border-gray-300 rounded outline-none h-48'
                            />

                            <button
                                type="submit"
                                className='bg-primary text-white rounded px-8 py-2 hover:scale-102 transition-all cursor-pointer'
                            >
                                Submit
                            </button>

                        </form>

                    </div>

                </div>

                {/* Share Buttons */}
                <div className='my-24 max-w-3xl mx-auto px-5'>

                    <p className='font-semibold my-4'>
                        Share this article on social media
                    </p>

                    <div className='flex items-center gap-4'>

                        <img
                            src={assets.facebook_icon}
                            width={50}
                            alt="Facebook"
                            className='cursor-pointer'
                        />

                        <img
                            src={assets.twitter_icon}
                            width={50}
                            alt="Twitter"
                            className='cursor-pointer'
                        />

                        <img
                            src={assets.googleplus_icon}
                            width={50}
                            alt="Google Plus"
                            className='cursor-pointer'
                        />

                    </div>

                </div>

            </div>

            {/* Footer */}
            <Footer />

        </div>

    ) : (

        <div className='text-center mt-20'>
            Loading...
        </div>

    )
}

export default Blog
