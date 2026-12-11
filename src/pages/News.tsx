import { FC, useMemo } from 'react'
import { NewsItem } from '../components/common'
import './News.css'
import postsData from '../data/posts.json'

interface NewsPost {
  group: string
  published?: boolean
  date: string
  filename?: string
  title?: string
  link_title?: string
  layout?: string
  content?: string
  author?: string
  tags?: string[]
  [key: string]: any
}

const News: FC = () => {
  const newsPosts = useMemo(() => {
    let allPosts: NewsPost[] = [...(postsData as NewsPost[])]
    
    // Remove duplicates by filename
    const seen = new Set<string>()
    allPosts = allPosts.filter(p => {
      if (seen.has(p.filename || '')) return false
      seen.add(p.filename || '')
      return true
    })
    
    // Filter news posts and sort by date
    return allPosts
      .filter((post: NewsPost) => post.group === 'news' && post.published !== false)
      .sort((a: NewsPost, b: NewsPost) => {
        if (a.date < b.date) return 1
        if (a.date > b.date) return -1
        return 0
      })
  }, [])

  const formatDate = (dateString: string): string => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(date)
  }

  return (
    <div className="md-main-content">
      <div className="news-container">
        {newsPosts.map((post, index) => (
          <NewsItem key={index} post={post} formatDate={formatDate} />
        ))}
      </div>
    </div>
  )
}

export default News
