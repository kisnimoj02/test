import { useEffect, useState } from 'react'
import { CheckCircle2, Plus, Trash2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type Todo = {
  id: string
  text: string
  completed: boolean
}

const API_BASE = 'http://localhost:4000'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    fetchTodos()
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const fetchTodos = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/todos`)
      if (!res.ok) throw new Error('할 일 목록을 불러오지 못했습니다.')
      const result = (await res.json()) as Todo[]
      setTodos(result)
    } catch (error) {
      setToast('서버와 연결할 수 없습니다. 잠시 후 다시 시도해주세요.')
    } finally {
      setLoading(false)
    }
  }

  const addTodo = async () => {
    const trimmed = text.trim()
    if (!trimmed) return

    try {
      const res = await fetch(`${API_BASE}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed })
      })
      if (!res.ok) throw new Error('추가 실패')
      const newTodo = (await res.json()) as Todo
      setTodos([newTodo, ...todos])
      setText('')
    } catch (error) {
      setToast('할 일 추가에 실패했습니다.')
    }
  }

  const toggleTodo = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/todos/${id}`, { method: 'PATCH' })
      if (!res.ok) throw new Error('업데이트 실패')
      const updated = (await res.json()) as Todo
      setTodos((current) => current.map((todo) => (todo.id === id ? updated : todo)))
    } catch (error) {
      setToast('상태 변경에 실패했습니다.')
    }
  }

  const removeTodo = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('삭제 실패')
      setTodos((current) => current.filter((todo) => todo.id !== id))
    } catch (error) {
      setToast('삭제에 실패했습니다.')
    }
  }

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto w-full max-w-md">
        <header className="mb-6 rounded-[28px] bg-white/90 p-6 shadow-[0_28px_60px_-40px_rgba(15,23,42,0.2)] backdrop-blur-sm">
          <h1 className="text-3xl font-semibold text-slate-950">오늘의 할 일</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            깔끔한 인터페이스로 할 일을 추가하고, 완료하면 체크 표시와 함께 부드럽게 사라집니다.
          </p>
        </header>

        <section className="mb-5 rounded-[28px] bg-white p-5 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.15)]">
          <div className="flex gap-3">
            <label className="sr-only" htmlFor="todo-input">
              할 일 입력
            </label>
            <input
              id="todo-input"
              type="text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') addTodo()
              }}
              placeholder="할 일을 입력해주세요"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
            />
            <button
              type="button"
              onClick={addTodo}
              disabled={!text.trim()}
              className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950 text-white transition disabled:cursor-not-allowed disabled:bg-slate-300"
              aria-label="할 일 추가"
            >
              <Plus size={20} />
            </button>
          </div>
        </section>

        <div className="rounded-[28px] bg-white px-5 py-6 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.15)]">
          <div className="mb-5 flex items-center justify-between text-sm text-slate-500">
            <span>{todos.length}개의 할 일</span>
            <span>{loading ? '불러오는 중...' : '상태 저장됨'}</span>
          </div>

          <AnimatePresence mode="popLayout">
            {todos.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-6 py-14 text-center"
              >
                <span className="text-3xl">✨</span>
                <p className="text-base font-medium text-slate-900">오늘 할 일이 없어요.</p>
                <p className="max-w-xs text-sm leading-6 text-slate-500">
                  새로운 일을 추가해보세요! 깔끔하게 정리된 화면에서 몰입감을 느껴보세요.
                </p>
              </motion.div>
            ) : (
              <motion.ul layout className="space-y-3">
                {todos.map((todo) => (
                  <motion.li
                    key={todo.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16, scale: 0.98 }}
                    className="flex items-center justify-between gap-4 rounded-[26px] border border-slate-200 bg-slate-50 px-4 py-4 shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTodo(todo.id)}
                      className={`flex h-12 w-12 items-center justify-center rounded-3xl border transition ${
                        todo.completed ? 'border-emerald-400 bg-emerald-50 text-emerald-600' : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300'
                      }`}
                      aria-label={todo.completed ? '완료 취소' : '완료'}
                    >
                      <CheckCircle2 size={20} />
                    </button>

                    <div className="min-w-0 flex-1">
                      <p className={`text-sm leading-6 ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                        {todo.text}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeTodo(todo.id)}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-slate-200 bg-white text-slate-500 transition hover:border-rose-300 hover:text-rose-500"
                      aria-label="삭제"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: toast ? 1 : 0, y: toast ? 0 : -16 }}
          transition={{ duration: 0.2 }}
          className="max-w-md rounded-3xl bg-slate-950 px-5 py-3 text-sm text-white shadow-lg"
        >
          {toast}
        </motion.div>
      </div>
    </div>
  )
}

export default App
