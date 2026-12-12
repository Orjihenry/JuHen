import { useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { faqs } from '../data'
import { usePageTitle } from '../usePageTitle'

function tabId(id: string) {
  return `faq-tab-${id}`
}

function panelId(id: string) {
  return `faq-panel-${id}`
}

export function FaqPage() {
  usePageTitle(
    'FAQ | JuHen Cleaning Services',
    'Booking, weekends, what’s included, and how JuHen Cleaning Services works in St. John’s, Mount Pearl, Paradise, and nearby.',
  )
  const [activeId, setActiveId] = useState(faqs[0].id)
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    faqs[0].items[0]?.question ?? null,
  )

  function showGroup(id: string) {
    const group = faqs.find((item) => item.id === id) ?? faqs[0]
    setActiveId(id)
    setOpenQuestion(group.items[0]?.question ?? null)
  }

  function onTabsKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = faqs.findIndex((group) => group.id === activeId)

    if (currentIndex < 0) {
      return
    }

    let nextIndex = currentIndex

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % faqs.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + faqs.length) % faqs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = faqs.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextId = faqs[nextIndex].id
    showGroup(nextId)
    document.getElementById(tabId(nextId))?.focus()
  }

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">FAQ</p>
          <h1>Short answers, less hunting.</h1>
          <p className="lede">
            You don't need to be home. The quote is confirmed before we start.
            We usually reply within a day.
          </p>
        </div>
      </section>

      <section className="section faq-section">
        <div className="wrap">
          <div className="faq-layout">
            <div
              className="faq-tabs"
              role="tablist"
              aria-label="FAQ topics"
              aria-orientation="horizontal"
              onKeyDown={onTabsKeyDown}
            >
              {faqs.map((group) => {
                const selected = group.id === activeId

                return (
                  <button
                    className={selected ? 'faq-tab is-selected' : 'faq-tab'}
                    type="button"
                    role="tab"
                    id={tabId(group.id)}
                    aria-selected={selected}
                    aria-controls={panelId(group.id)}
                    tabIndex={selected ? 0 : -1}
                    key={group.id}
                    onClick={() => showGroup(group.id)}
                  >
                    {group.category}
                  </button>
                )
              })}
            </div>

            {faqs.map((group) => (
              <div
                className="faq-panel"
                role="tabpanel"
                id={panelId(group.id)}
                aria-labelledby={tabId(group.id)}
                hidden={group.id !== activeId}
                key={group.id}
              >
                {group.items.map((item) => {
                  const isOpen = openQuestion === item.question

                  return (
                    <div
                      className={isOpen ? 'faq-item is-open' : 'faq-item'}
                      key={item.question}
                    >
                      <button
                        className="faq-question"
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : item.question)
                        }
                      >
                        {item.question}
                      </button>
                      <div className="faq-answer" aria-hidden={!isOpen}>
                        <div className="faq-answer-inner">
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap cta-band">
          <div>
            <h2>Still stuck?</h2>
            <p>Ask us, or send the estimate form. We'll follow up.</p>
          </div>
          <div className="faq-cta-actions">
            <Link className="btn btn-primary" to="/estimate">
              Request a quote
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
