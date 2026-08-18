import { articles } from '../../data/home'
import './Articles.css'

/**
 * The long-form editorial band. On the reference this sits on a light
 * background with generous line-height (line-height: 2 in its own CSS).
 */
export default function Articles() {
  return (
    <section className="section articles" aria-labelledby="articles-title">
      <div className="container container--narrow">
        <h2 className="sr-only" id="articles-title">
          About My Brazilian Doctor
        </h2>

        {articles.map((article) => (
          <article className="articles__item" key={article.id} id={article.id}>
            <h3 className="articles__title">{article.title}</h3>
            <p className="articles__body">{article.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
