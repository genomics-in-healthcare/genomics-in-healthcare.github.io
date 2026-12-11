import { memo, FC } from 'react'
import ReactMarkdown from 'react-markdown'
import { Link } from '../ui'
import { siteConfig } from '../../data/navigation'
import './NewsItem.css'

interface Post {
  filename?: string
  date: string
  content: string
  author?: string
  tags?: string[]
}

interface NewsItemProps {
  post: Post
  formatDate: (date: string) => string
}

const NewsItem: FC<NewsItemProps> = memo(function NewsItem({ post, formatDate }) {
  const getTagSlug = (tag) => {
    return tag.toLowerCase().replace(/\s+/g, '-')
  }

  return (
    <div className="news-item" data-filename={post.filename}>
      <div className="news-item__date">{formatDate(post.date)}</div>
      <div className="news-item__content">
        <ReactMarkdown
          components={{
            strong: ({ children }) => {
              const isFundingAmount = typeof children === 'string' && /^\$\d+(?:\.\d+)? million$/.test(children)
              const isAccent = children === 'HTI Research Postgraduate Outstanding Publication Award 2026 - Second Prize'
                || children === 'The 4th Conference on Medical Genomics and Bioinformatics'
              if (isAccent) {
                return <strong className="news-item__accent">{children}</strong>
              }
              return isFundingAmount ? (
                <span className="news-item__funding-amount">{children}</span>
              ) : (
                <strong>{children}</strong>
              )
            },
            p: ({ node, children }) => {
              const paragraph = post.content.slice(
                node?.position?.start.offset,
                node?.position?.end.offset,
              )
              const isCitation = /\(\d{4}\)\.|\bdoi:\s*10\.|\barXiv:\s*\d{4}\.\d+/i.test(paragraph)
              return (
                <p className={isCitation ? 'news-item__citation' : undefined}>
                  {children}
                </p>
              )
            },
          }}
        >
          {post.content}
        </ReactMarkdown>
        
        {(post.author || (post.tags && post.tags.length > 0)) && (
          <div className="news-item__meta">
            {post.author && (
              <span className="news-item__author">
                <Link to={`${siteConfig.baseurl}/members#${post.author}`}>
                  {post.author}
                </Link>
              </span>
            )}
            
            {post.tags && post.tags.length > 0 && (
              <>
                {post.author && ' | '}
                <span className="news-item__tags-label">tags:</span>
                {post.tags.map((tag, tagIndex) => (
                  <Link
                    key={tagIndex}
                    to={`${siteConfig.baseurl}/tags/${getTagSlug(tag)}/`}
                    variant="tag"
                    className="news-item__tag"
                  >
                    #{tag}
                  </Link>
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
})

NewsItem.displayName = 'NewsItem'

export default NewsItem

