import React, { useState, useEffect, useRef, useCallback } from 'react'

// ── Conversation flow ────────────────────────────────────────────────────────
const FLOW = {
  welcome: {
    bot: [
      "Hi! I help people in the UAE make smarter financial decisions. 👋",
      "Before we launch, I'd love to understand what financial decisions are hardest for you."
    ],
    options: [
      { label: "Choosing the right credit card",    next: "cc_1" },
      { label: "Sending money abroad",              next: "remit_1" },
      { label: "Managing loans",                    next: "loan_1" },
      { label: "Saving money",                      next: "save_1" },
      { label: "Understanding financial products",  next: "quiz_1" },
      { label: "Improving credit score",            next: "credit_1" }
    ]
  },
  cc_1: {
    bot: [
      "Credit cards can be confusing. Many offers look attractive but hide important details.",
      "What matters most to you when choosing a credit card?"
    ],
    options: [
      { label: "Cashback rewards",   next: "cc_2" },
      { label: "Travel benefits",    next: "cc_2" },
      { label: "No annual fee",      next: "cc_2" },
      { label: "Low interest rates", next: "cc_2" }
    ]
  },
  cc_2: {
    bot: ["Good to know! What's the most confusing part about credit cards?"],
    options: [
      { label: "Hidden fees",              next: "cc_edu" },
      { label: "Interest rates",           next: "cc_edu" },
      { label: "Rewards structure",        next: "cc_edu" },
      { label: "Eligibility requirements", next: "cc_edu" }
    ]
  },
  cc_edu: {
    bot: [
      { type: "info", heading: "Credit Card Insight",
        text: "Many UAE credit cards advertise low annual fees but charge high foreign transaction fees.",
        list: ["Annual fee", "Interest rate (APR)", "Cashback limits", "Foreign transaction fees"] },
      "Ashii will help you compare all of these clearly — without the jargon."
    ],
    auto: "poll_1"
  },
  remit_1: {
    bot: [
      "Sending money home is one of the most frequent financial needs in the UAE.",
      "How often do you typically send money abroad?"
    ],
    options: [
      { label: "Weekly",       next: "remit_2" },
      { label: "Monthly",      next: "remit_2" },
      { label: "Occasionally", next: "remit_2" },
      { label: "Rarely",       next: "remit_2" }
    ]
  },
  remit_2: {
    bot: ["What's your biggest concern when sending money abroad?"],
    options: [
      { label: "High fees",            next: "remit_edu" },
      { label: "Poor exchange rates",  next: "remit_edu" },
      { label: "Slow transfer speed",  next: "remit_edu" },
      { label: "Safety & reliability", next: "remit_edu" }
    ]
  },
  remit_edu: {
    bot: [
      { type: "info", heading: "Remittance Insight",
        text: "Most UAE banks charge hidden fees on top of poor exchange rates. The real cost can be 3–5× the advertised fee.",
        list: ["Transfer fee", "Exchange rate margin", "Correspondent bank charges", "Transfer speed"] },
      "Ashii will find you the cheapest, fastest way to send money home."
    ],
    auto: "poll_1"
  },
  loan_1: {
    bot: [
      "Loans are one of the biggest financial commitments you can make.",
      "What type of loan are you thinking about?"
    ],
    options: [
      { label: "Personal loan", next: "loan_2" },
      { label: "Car loan",      next: "loan_2" },
      { label: "Home loan",     next: "loan_2" },
      { label: "Business loan", next: "loan_2" }
    ]
  },
  loan_2: {
    bot: ["What's your biggest concern about taking a loan?"],
    options: [
      { label: "Interest rates",       next: "loan_edu" },
      { label: "Hidden charges",       next: "loan_edu" },
      { label: "Eligibility criteria", next: "loan_edu" },
      { label: "Repayment terms",      next: "loan_edu" }
    ]
  },
  loan_edu: {
    bot: [
      { type: "info", heading: "Loan Insight",
        text: "UAE loan rates vary widely between banks. Comparing APR — not just the monthly payment — shows you the true cost.",
        list: ["Annual Percentage Rate (APR)", "Processing fees", "Early settlement charges", "Salary transfer requirements"] },
      "Ashii will make it easy to compare loans by total cost, not just instalments."
    ],
    auto: "poll_1"
  },
  save_1: {
    bot: [
      "Saving consistently is tough, especially with the cost of living in the UAE.",
      "How do you currently save money?"
    ],
    options: [
      { label: "Fixed amount each month",   next: "save_2" },
      { label: "Whatever's left over",       next: "save_2" },
      { label: "I'm trying to start saving", next: "save_2" },
      { label: "I find it hard to save",     next: "save_2" }
    ]
  },
  save_2: {
    bot: ["What's your biggest challenge when it comes to saving?"],
    options: [
      { label: "Cost of living is high",   next: "save_edu" },
      { label: "No clear savings goal",    next: "save_edu" },
      { label: "Don't know where to save", next: "save_edu" },
      { label: "Unexpected expenses",      next: "save_edu" }
    ]
  },
  save_edu: {
    bot: [
      { type: "info", heading: "Savings Insight",
        text: "A simple rule: pay yourself first. Set aside savings before spending — even a small amount builds a lasting habit.",
        list: ["Set a clear savings goal", "Use a dedicated savings account", "Automate transfers on payday", "Track your spending monthly"] },
      "Ashii will help you build a personalised savings plan for life in the UAE."
    ],
    auto: "poll_1"
  },
  quiz_1: {
    bot: ["Let's test your financial knowledge with a quick question! 🧠"],
    quiz: {
      question: "If a credit card charges 3.5% monthly interest, what is the approximate yearly interest rate?",
      options: [
        { label: "12%", correct: false },
        { label: "24%", correct: false },
        { label: "42%", correct: true }
      ],
      explanation: "3.5% × 12 months = 42% per year. This is why carrying a credit card balance is so expensive!"
    },
    auto: "poll_1"
  },
  credit_1: {
    bot: [
      "Your credit score affects loans, credit cards, and even rental agreements in the UAE.",
      "Do you know your current credit score?"
    ],
    options: [
      { label: "Yes, I check it regularly",   next: "credit_2" },
      { label: "I've checked once or twice",  next: "credit_2" },
      { label: "No, I don't know how",        next: "credit_2" },
      { label: "I didn't know this mattered", next: "credit_2" }
    ]
  },
  credit_2: {
    bot: ["What would you most like to improve about your credit?"],
    options: [
      { label: "Understand my score better",   next: "credit_edu" },
      { label: "Improve a low score",          next: "credit_edu" },
      { label: "Build credit history",         next: "credit_edu" },
      { label: "Check impact before applying", next: "credit_edu" }
    ]
  },
  credit_edu: {
    bot: [
      { type: "info", heading: "Credit Score Insight",
        text: "In the UAE, your Al Etihad Credit Bureau (AECB) score ranges from 300 to 900. Above 700 is considered good.",
        list: ["Pay bills on time", "Keep credit utilisation below 30%", "Avoid too many applications at once", "Maintain long-standing accounts"] },
      "Ashii will help you understand and improve your credit score, step by step."
    ],
    auto: "poll_1"
  },
  poll_1: {
    bot: ["Quick question — this helps us build a better product for you 👇"],
    poll: {
      question: "What financial product confuses you most?",
      options: [
        { label: "Credit cards",    pct: 34 },
        { label: "Personal loans",  pct: 28 },
        { label: "Remittances",     pct: 22 },
        { label: "Savings options", pct: 16 }
      ]
    },
    auto: "goals"
  },
  goals: {
    bot: ["One more thing — what's your biggest financial goal this year?"],
    options: [
      { label: "Save more money",               next: "features" },
      { label: "Reduce debt",                   next: "features" },
      { label: "Send money cheaper",            next: "features" },
      { label: "Improve credit score",          next: "features" },
      { label: "Understand my finances better", next: "features" }
    ]
  },
  features: {
    bot: ["We're building tools to help you. Which feature would you want first?"],
    options: [
      { label: "AI Financial Advisor",         next: "waitlist" },
      { label: "Credit card comparison",       next: "waitlist" },
      { label: "Remittance comparison",        next: "waitlist" },
      { label: "Financial insights dashboard", next: "waitlist" }
    ]
  },
  waitlist: {
    bot: [
      "Thanks for sharing your insights! 🙌",
      "We're building Ashii around exactly these challenges — to give people in the UAE clear, unbiased financial guidance.",
      "Join the waitlist and be the first to experience it."
    ],
    cta: true
  }
}

// ── Message types ────────────────────────────────────────────────────────────
// Each message in the `messages` array is an object:
//   { id, role: 'bot'|'user', kind: 'text'|'info'|'poll'|'quiz'|'cta'|'typing', ...props }

let msgIdCounter = 0
function nextId() { return ++msgIdCounter }

// ── Bot avatar SVG ────────────────────────────────────────────────────────────
function BotAvatar({ small = false }) {
  const size = small ? 28 : 38
  return (
    <div className={small ? 'cm__av' : 'cw__avatar'}>
      <svg viewBox="0 0 200 212" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M119.155 87.7812C132.041 89.9258 144.098 93.1945 156.436 97.4259C170.006 101.914 183.79 105.733 197.533 109.666C202.038 126.094 195.779 144.329 188.112 159.032C172.37 185.044 150.531 200.721 121.164 209.144C91.5409 216.192 63.4737 207.588 36.0039 196.958C34.7 196.453 33.3955 195.95 32.0516 195.43C22.942 191.738 22.942 191.738 20.6802 187.259C22.1414 187.087 23.6021 186.915 25.1077 186.738C54.5609 182.663 78.6736 171.025 97.794 148.144C110.797 129.653 115.675 109.627 119.155 87.7812Z" fill="#9EF5F5"/>
        <path d="M136.012 6.36313C138.527 7.04506 138.527 7.04506 141.092 7.74102C153.489 11.1274 164.483 16.2092 175.782 22.3044C175.782 22.9615 175.782 23.6191 175.782 24.2967C173.906 24.5894 172.029 24.8825 170.096 25.1838C140.943 30.2877 115.776 40.9237 98.0913 66.0015C86.7394 84.7066 81.8259 102.501 78.3461 123.927C62.0925 121.075 46.4255 116.686 30.6228 111.972C28.1848 111.263 25.7472 110.554 23.2356 109.823C20.9159 109.135 18.5962 108.447 16.2062 107.737C14.1044 107.116 12.0026 106.494 9.83696 105.854C4.77212 104.001 4.77212 104.001 0.795497 100.016C-2.37131 81.4941 4.30342 62.5649 13.9693 46.9627C31.6024 22.6224 52.7537 7.78746 82.1832 1.31971C101.297 -1.60452 117.766 0.441246 136.012 6.36313Z" fill="#9EF5F5"/>
      </svg>
    </div>
  )
}

// ── Message renderers ─────────────────────────────────────────────────────────
function BotMessage({ text }) {
  return (
    <div className="cm">
      <BotAvatar small />
      <div className="cm__bub" dangerouslySetInnerHTML={{ __html: text.replace(/\n/g, '<br>') }} />
    </div>
  )
}

function UserMessage({ text }) {
  return (
    <div className="cm cm--user">
      <div className="cm__bub">{text}</div>
    </div>
  )
}

function InfoCard({ heading, text, list = [] }) {
  return (
    <div className="cw__info">
      <strong>{heading}</strong>
      {text}
      {list.length > 0 && (
        <ul>
          {list.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      )}
    </div>
  )
}

function PollCard({ question, options, onVote, voted }) {
  return (
    <div className="cw__poll">
      <div className="cw__poll-title">{question}</div>
      {options.map((opt, i) => (
        <div
          key={i}
          className="cw__poll-opt"
          style={{
            pointerEvents: voted ? 'none' : 'auto',
            borderColor: voted && i === voted.idx ? '#055C5C' : undefined
          }}
          onClick={() => !voted && onVote(i)}
        >
          <div
            className="cw__poll-bar"
            style={{ width: voted ? `${opt.pct}%` : '0%' }}
          />
          <span className="cw__poll-lbl">{opt.label}</span>
          {voted && (
            <span className="cw__poll-pct" style={{ display: 'inline' }}>{opt.pct}%</span>
          )}
        </div>
      ))}
    </div>
  )
}

function QuizCard({ question, options, onAnswer, answered }) {
  return (
    <div className="cw__quiz">
      <div className="cw__quiz-tag">Quick Quiz</div>
      <div className="cw__quiz-q">{question}</div>
      {options.map((opt, i) => (
        <div
          key={i}
          className={`cw__quiz-opt${answered ? (opt.correct ? ' correct' : ' wrong') : ''}`}
          style={{ pointerEvents: answered ? 'none' : 'auto' }}
          onClick={() => !answered && onAnswer(i)}
        >
          {opt.label}
        </div>
      ))}
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="cw__typing">
      <BotAvatar small />
      <div className="cw__typing-dots">
        <div className="cw__dot"></div>
        <div className="cw__dot"></div>
        <div className="cw__dot"></div>
      </div>
    </div>
  )
}

function CTARow({ onClose }) {
  return (
    <div className="cw__ctas">
      <a
        href="#early-access"
        className="cw__cta cw__cta--primary"
        onClick={() => setTimeout(onClose, 300)}
      >
        Join the community
      </a>
      <a
        href="#early-access"
        className="cw__cta cw__cta--ghost"
        onClick={() => setTimeout(onClose, 300)}
      >
        Get early access
      </a>
    </div>
  )
}

// ── Main ChatBot component ────────────────────────────────────────────────────
export default function ChatBot() {
  const [isOpen, setIsOpen]       = useState(false)
  const [started, setStarted]     = useState(false)
  const [messages, setMessages]   = useState([])
  const [options, setOptions]     = useState([])
  const [isTyping, setIsTyping]   = useState(false)
  // Track poll/quiz state by message id
  const [pollVotes, setPollVotes]   = useState({})
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizExplanations, setQuizExplanations] = useState({})

  const msgsRef = useRef(null)

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      if (msgsRef.current) {
        msgsRef.current.scrollTop = msgsRef.current.scrollHeight
      }
    }, 60)
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping, options, scrollToBottom])

  const addMessage = useCallback((msg) => {
    setMessages(prev => [...prev, { id: nextId(), ...msg }])
  }, [])

  const runNode = useCallback((key) => {
    const node = FLOW[key]
    if (!node) return

    const msgs = node.bot || []
    let delay = 0

    setIsTyping(true)
    setOptions([])

    msgs.forEach((msg, i) => {
      delay += i === 0 ? 500 : 750

      setTimeout(() => {
        setIsTyping(false)

        if (typeof msg === 'string') {
          addMessage({ role: 'bot', kind: 'text', text: msg })
        } else if (msg.type === 'info') {
          addMessage({ role: 'bot', kind: 'info', heading: msg.heading, text: msg.text, list: msg.list || [] })
        }

        if (i < msgs.length - 1) {
          setTimeout(() => setIsTyping(true), 180)
        }

        scrollToBottom()
      }, delay)

      delay += 180
    })

    const after = delay + 500

    setTimeout(() => {
      setIsTyping(false)

      if (node.quiz) {
        const quizId = nextId()
        addMessage({ role: 'bot', kind: 'quiz', quizId, ...node.quiz })
        // After quiz is answered, advance. We do this via handler.
        // Store auto target for quiz
        if (node.auto) {
          // Will be triggered in quiz answer handler via quizExplanations
        }
      } else if (node.poll) {
        const pollId = nextId()
        addMessage({ role: 'bot', kind: 'poll', pollId, ...node.poll })
        // Will advance after vote via poll handler
      } else if (node.cta) {
        addMessage({ role: 'bot', kind: 'cta' })
      } else if (node.options) {
        setOptions(node.options)
      } else if (node.auto) {
        setTimeout(() => runNode(node.auto), 600)
      }

      scrollToBottom()
    }, after)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addMessage, scrollToBottom])

  const openChat = useCallback(() => {
    setIsOpen(true)
    if (!started) {
      setStarted(true)
      setTimeout(() => runNode('welcome'), 500)
    }
  }, [started, runNode])

  const closeChat = useCallback(() => {
    setIsOpen(false)
  }, [])

  const handleOption = useCallback((opt) => {
    addMessage({ role: 'user', kind: 'text', text: opt.label })
    setOptions([])
    setTimeout(() => runNode(opt.next), 400)
  }, [addMessage, runNode])

  const handlePollVote = useCallback((msgId, optIdx, node) => {
    setPollVotes(prev => ({ ...prev, [msgId]: { idx: optIdx } }))
    // Advance after vote animation
    setTimeout(() => {
      runNode(FLOW['poll_1'].auto || 'goals')
    }, 1800)
  }, [runNode])

  const handleQuizAnswer = useCallback((msgId, optIdx, explanation) => {
    setQuizAnswers(prev => ({ ...prev, [msgId]: optIdx }))
    setTimeout(() => {
      setQuizExplanations(prev => ({ ...prev, [msgId]: explanation }))
      scrollToBottom()
      setTimeout(() => runNode(FLOW['quiz_1'].auto || 'poll_1'), 600)
    }, 600)
  }, [scrollToBottom, runNode])

  return (
    <div className="cw" id="cw" role="complementary" aria-label="Ask Ashii chat">

      {/* Chat panel */}
      <div
        className={`cw__panel${isOpen ? ' open' : ''}`}
        id="cwPanel"
        role="dialog"
        aria-label="Ask Ashii"
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="cw__head">
          <div className="cw__head-info">
            <div className="cw__avatar">
              <svg viewBox="0 0 200 212" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M119.155 87.7812C132.041 89.9258 144.098 93.1945 156.436 97.4259C170.006 101.914 183.79 105.733 197.533 109.666C202.038 126.094 195.779 144.329 188.112 159.032C172.37 185.044 150.531 200.721 121.164 209.144C91.5409 216.192 63.4737 207.588 36.0039 196.958C34.7 196.453 33.3955 195.95 32.0516 195.43C22.942 191.738 22.942 191.738 20.6802 187.259C22.1414 187.087 23.6021 186.915 25.1077 186.738C54.5609 182.663 78.6736 171.025 97.794 148.144C110.797 129.653 115.675 109.627 119.155 87.7812Z" fill="#ffffff"/>
                <path d="M136.012 6.36313C138.527 7.04506 138.527 7.04506 141.092 7.74102C153.489 11.1274 164.483 16.2092 175.782 22.3044C175.782 22.9615 175.782 23.6191 175.782 24.2967C173.906 24.5894 172.029 24.8825 170.096 25.1838C140.943 30.2877 115.776 40.9237 98.0913 66.0015C86.7394 84.7066 81.8259 102.501 78.3461 123.927C62.0925 121.075 46.4255 116.686 30.6228 111.972C28.1848 111.263 25.7472 110.554 23.2356 109.823C20.9159 109.135 18.5962 108.447 16.2062 107.737C14.1044 107.116 12.0026 106.494 9.83696 105.854C4.77212 104.001 4.77212 104.001 0.795497 100.016C-2.37131 81.4941 4.30342 62.5649 13.9693 46.9627C31.6024 22.6224 52.7537 7.78746 82.1832 1.31971C101.297 -1.60452 117.766 0.441246 136.012 6.36313Z" fill="#ffffff"/>
              </svg>
            </div>
            <div>
              <div className="cw__head-name">Ask Ashii</div>
              <div className="cw__head-sub">Your financial clarity assistant</div>
            </div>
          </div>
          <button className="cw__close" onClick={closeChat} aria-label="Close">✕</button>
        </div>

        {/* Status bar */}
        <div className="cw__status">Online · Waitlist mode</div>

        {/* Messages */}
        <div className="cw__msgs" ref={msgsRef} aria-live="polite">
          {messages.map((msg) => {
            if (msg.kind === 'text' && msg.role === 'bot') {
              return <BotMessage key={msg.id} text={msg.text} />
            }
            if (msg.kind === 'text' && msg.role === 'user') {
              return <UserMessage key={msg.id} text={msg.text} />
            }
            if (msg.kind === 'info') {
              return <InfoCard key={msg.id} heading={msg.heading} text={msg.text} list={msg.list} />
            }
            if (msg.kind === 'poll') {
              return (
                <PollCard
                  key={msg.id}
                  question={msg.question}
                  options={msg.options}
                  voted={pollVotes[msg.id]}
                  onVote={(idx) => handlePollVote(msg.id, idx)}
                />
              )
            }
            if (msg.kind === 'quiz') {
              return (
                <React.Fragment key={msg.id}>
                  <QuizCard
                    question={msg.question}
                    options={msg.options}
                    answered={quizAnswers[msg.id] !== undefined}
                    onAnswer={(idx) => handleQuizAnswer(msg.id, idx, msg.explanation)}
                  />
                  {quizExplanations[msg.id] && (
                    <InfoCard heading="Explanation" text={quizExplanations[msg.id]} />
                  )}
                </React.Fragment>
              )
            }
            if (msg.kind === 'cta') {
              return <CTARow key={msg.id} onClose={closeChat} />
            }
            return null
          })}

          {isTyping && <TypingIndicator />}
        </div>

        {/* Quick-reply options */}
        <div className="cw__replies">
          {options.map((opt, i) => (
            <button
              key={i}
              className="cw__reply"
              onClick={() => handleOption(opt)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Floating label */}
      <div className={`cw__label${isOpen ? ' hidden' : ''}`} id="cwLabel">
        Ask Ashii
      </div>

      {/* Toggle button */}
      <button
        className="cw__btn"
        id="cwBtn"
        onClick={() => isOpen ? closeChat() : openChat()}
        aria-label="Chat with Ask Ashii"
        aria-expanded={isOpen}
      >
        <svg width="28" height="28" viewBox="0 0 200 212" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M119.155 87.7812C132.041 89.9258 144.098 93.1945 156.436 97.4259C170.006 101.914 183.79 105.733 197.533 109.666C202.038 126.094 195.779 144.329 188.112 159.032C172.37 185.044 150.531 200.721 121.164 209.144C91.5409 216.192 63.4737 207.588 36.0039 196.958C34.7 196.453 33.3955 195.95 32.0516 195.43C22.942 191.738 22.942 191.738 20.6802 187.259C22.1414 187.087 23.6021 186.915 25.1077 186.738C54.5609 182.663 78.6736 171.025 97.794 148.144C110.797 129.653 115.675 109.627 119.155 87.7812Z" fill="#ffffff"/>
          <path d="M136.012 6.36313C138.527 7.04506 138.527 7.04506 141.092 7.74102C153.489 11.1274 164.483 16.2092 175.782 22.3044C175.782 22.9615 175.782 23.6191 175.782 24.2967C173.906 24.5894 172.029 24.8825 170.096 25.1838C140.943 30.2877 115.776 40.9237 98.0913 66.0015C86.7394 84.7066 81.8259 102.501 78.3461 123.927C62.0925 121.075 46.4255 116.686 30.6228 111.972C28.1848 111.263 25.7472 110.554 23.2356 109.823C20.9159 109.135 18.5962 108.447 16.2062 107.737C14.1044 107.116 12.0026 106.494 9.83696 105.854C4.77212 104.001 4.77212 104.001 0.795497 100.016C-2.37131 81.4941 4.30342 62.5649 13.9693 46.9627C31.6024 22.6224 52.7537 7.78746 82.1832 1.31971C101.297 -1.60452 117.766 0.441246 136.012 6.36313Z" fill="#ffffff"/>
        </svg>
        {!isOpen && (
          <span className="cw__badge" id="cwBadge">1</span>
        )}
      </button>

    </div>
  )
}
