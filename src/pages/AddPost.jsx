import React from 'react'
import { Container, PostForm } from '../components'

function AddPost() {
  return (
    <div className='py-8'>
      <Container>
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-theme-primary">Create New Post</h1>
          <p className="text-theme-secondary mt-2">Share your thoughts with the world</p>
        </div>
        <PostForm />
      </Container>
    </div>
  )
}

export default AddPost