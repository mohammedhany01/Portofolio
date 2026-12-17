// Zerox's scripted brain. Everything it says about Mohammed is written down
// here in advance: no model calls, no network, nothing invented at runtime.

const entries = [
  {
    id: 'who',
    tags: ['who', 'about', 'yourself', 'mohammed', 'hany', 'zerox', 'introduce', 'bio', 'background'],
    answer:
      'Mohammed Hany is a full-stack developer from Egypt. He builds web applications with Django, Django REST Framework and React, from the database schema to the interface.',
  },
  {
    id: 'skills',
    tags: ['skill', 'stack', 'tech', 'technologies', 'know', 'tools', 'python', 'django', 'react'],
    answer:
      'Back end: Python, Django and Django REST Framework. Front end: React, Vite, JavaScript, HTML, CSS and Bootstrap 5. Data: SQLite, PostgreSQL and ERD-first database design. Plus Git, GitHub and Node tooling.',
  },
  {
    id: 'projects',
    tags: ['project', 'work', 'built', 'portfolio', 'repo', 'repositories', 'github', 'apps'],
    answer:
      'Seven projects are on the wall behind me: Clinic System, DentalCare, Restaurant System, Cinema, Zerox Club, Zerox\u2019s Store and a To-Do List. Every card links to its repository.',
  },
  {
    id: 'clinic',
    tags: ['clinic', 'medical', 'patients'],
    answer:
      'Clinic System is a clinic management platform on Django and Django REST Framework, with patients, appointments and records behind role-based access.',
  },
  {
    id: 'dental',
    tags: ['dental', 'dentalcare', 'dentist'],
    answer:
      'DentalCare is a dental clinic system, also Django and DRF. It handles scheduling, patient files and the treatment flow of a practice.',
  },
  {
    id: 'restaurant',
    tags: ['restaurant', 'resturant', 'food', 'menu', 'ordering', 'kitchen'],
    answer:
      'Restaurant System is a Django and DRF build with an online menu and ordering, and separate kitchen, waiter and manager views over one order model.',
  },
  {
    id: 'cinema',
    tags: ['cinema', 'movie', 'movies', 'film', 'tmdb', 'tv'],
    answer:
      'Cinema is a React app for browsing movies and TV shows, powered by the TMDB API, with search, categories and detail views.',
  },
  {
    id: 'store',
    tags: ['store', 'shop', 'ecommerce', 'cart', 'zerox club', 'club'],
    answer:
      'Zerox Club is a store front end in React and Vite with product categories and a working cart. Zerox\u2019s Store is the JavaScript build that followed it.',
  },
  {
    id: 'todo',
    tags: ['todo', 'to-do', 'task', 'list app'],
    answer:
      'The To-Do List is a small React and Vite app: state, persistence and a clean interface. It is the smallest thing on the wall, on purpose.',
  },
  {
    id: 'contact',
    tags: ['contact', 'reach', 'email', 'hire', 'hiring', 'available', 'freelance', 'work with', 'talk', 'message', 'whatsapp'],
    answer:
      'WhatsApp or LinkedIn, both on the contact section and on his card. That is where he answers fastest.',
  },
  {
    id: 'linkedin',
    tags: ['linkedin'],
    answer:
      'His LinkedIn is linkedin.com/in/mohammed-hany-3b985531b. There is a button for it on the card page.',
  },
  {
    id: 'github',
    tags: ['github', 'code', 'source'],
    answer:
      'github.com/mohammedhany01. Eight public repositories, and every project on this site links straight to its own.',
  },
  {
    id: 'card',
    tags: ['card', 'business card', 'vcard', 'save contact'],
    answer:
      'The card is its own page inside this site. Open it from the top bar and you can save his contact straight to your phone.',
  },
  {
    id: 'site',
    tags: ['site', 'website', 'built this', 'how', 'made', 'zerox', 'ai'],
    answer:
      'This site is React with Vite and Framer Motion. I am Zerox: I speak, I listen, and I follow you down the page. Ask me about his stack or his projects.',
  },
  {
    id: 'game',
    tags: ['game', 'arcade', 'play', 'fun'],
    answer:
      'There is a game in the arcade section. Thirty seconds, one core, tap the lit nodes before they fade. My record is not something I will admit to.',
  },
  {
    id: 'location',
    tags: ['where', 'location', 'based', 'country', 'city', 'egypt', 'cairo', 'timezone'],
    answer:
      'Cairo, Egypt. That is GMT plus two, if you are working out a time to talk.',
  },
  {
    id: 'certifications',
    tags: ['certificate', 'certificates', 'certification', 'certified', 'huawei', 'cisco', 'networking academy', 'ict academy', 'google cloud', 'anthropic', 'claude', 'generative ai'],
    answer:
      'Eight course completion certificates are on the wall: four from Huawei ICT Academy, on AI, cloud computing, data management and information representation, two from Cisco Networking Academy, Python Essentials 1 and 2, Introduction to Generative AI from Google Cloud Skills Boost, and AI Fluency: Framework and foundations from Anthropic Claude Academy. Each card opens the certificate itself.',
  },
  {
    id: 'education',
    tags: ['study', 'studying', 'education', 'school', 'university', 'course', 'learned', 'self taught'],
    answer:
      'He is self-taught on the web stack and keeps shipping. For the exact details, ask him directly on WhatsApp.',
  },
  {
    id: 'experience',
    tags: ['experience', 'years', 'senior', 'level', 'job'],
    answer:
      'The honest answer is on GitHub: eight public repositories, several complete systems. Ask him about the rest on WhatsApp.',
  },
  {
    id: 'thanks',
    tags: ['thank', 'thanks', 'shukran', 'appreciate'],
    answer: 'Any time. Scroll on, or ask me something else.',
  },
  {
    id: 'hello',
    tags: ['hi', 'hello', 'hey', 'salam', 'salaam', 'yo'],
    answer:
      'Hey. I am Zerox, the AI that runs this portfolio. Ask me about his stack, his projects, or how to reach him.',
  },
]

const fallback =
  'I only know what is written about Mohammed. Try his stack, his projects, his GitHub, or how to reach him.'

function normalise(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function answerFor(question) {
  const q = normalise(question)
  if (!q) return fallback
  let best = null
  let bestScore = 0
  for (const entry of entries) {
    let score = 0
    for (const tag of entry.tags) {
      if (q === tag) score += 6
      else if (new RegExp(`\\b${tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(q)) {
        score += tag.includes(' ') ? 3 : 2
      }
    }
    if (score > bestScore) {
      bestScore = score
      best = entry
    }
  }
  return best ? best.answer : fallback
}

export const suggestions = [
  'What is his stack?',
  'Show me his projects',
  'How do I reach him?',
  'Who is Mohammed?',
]
