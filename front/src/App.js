import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const API_BASE = 'http://localhost:4000';
function App() {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState('');
    useEffect(() => {
        fetchTodos();
    }, []);
    useEffect(() => {
        if (!toast)
            return;
        const timer = window.setTimeout(() => setToast(''), 3200);
        return () => window.clearTimeout(timer);
    }, [toast]);
    const fetchTodos = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/todos`);
            if (!res.ok)
                throw new Error('할 일 목록을 불러오지 못했습니다.');
            const result = (await res.json());
            setTodos(result);
        }
        catch (error) {
            setToast('서버와 연결할 수 없습니다. 잠시 후 다시 시도해주세요.');
        }
        finally {
            setLoading(false);
        }
    };
    const addTodo = async () => {
        const trimmed = text.trim();
        if (!trimmed)
            return;
        try {
            const res = await fetch(`${API_BASE}/todos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: trimmed })
            });
            if (!res.ok)
                throw new Error('추가 실패');
            const newTodo = (await res.json());
            setTodos([newTodo, ...todos]);
            setText('');
        }
        catch (error) {
            setToast('할 일 추가에 실패했습니다.');
        }
    };
    const toggleTodo = async (id) => {
        try {
            const res = await fetch(`${API_BASE}/todos/${id}`, { method: 'PATCH' });
            if (!res.ok)
                throw new Error('업데이트 실패');
            const updated = (await res.json());
            setTodos((current) => current.map((todo) => (todo.id === id ? updated : todo)));
        }
        catch (error) {
            setToast('상태 변경에 실패했습니다.');
        }
    };
    const removeTodo = async (id) => {
        try {
            const res = await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' });
            if (!res.ok)
                throw new Error('삭제 실패');
            setTodos((current) => current.filter((todo) => todo.id !== id));
        }
        catch (error) {
            setToast('삭제에 실패했습니다.');
        }
    };
    return (_jsxs("div", { className: "min-h-screen bg-background px-4 py-8", children: [_jsxs("div", { className: "mx-auto w-full max-w-md", children: [_jsxs("header", { className: "mb-6 rounded-[28px] bg-white/90 p-6 shadow-[0_28px_60px_-40px_rgba(15,23,42,0.2)] backdrop-blur-sm", children: [_jsx("h1", { className: "text-3xl font-semibold text-slate-950", children: "\uC624\uB298\uC758 \uD560 \uC77C" }), _jsx("p", { className: "mt-3 text-sm leading-6 text-slate-600", children: "\uAE54\uB054\uD55C \uC778\uD130\uD398\uC774\uC2A4\uB85C \uD560 \uC77C\uC744 \uCD94\uAC00\uD558\uACE0, \uC644\uB8CC\uD558\uBA74 \uCCB4\uD06C \uD45C\uC2DC\uC640 \uD568\uAED8 \uBD80\uB4DC\uB7FD\uAC8C \uC0AC\uB77C\uC9D1\uB2C8\uB2E4." })] }), _jsx("section", { className: "mb-5 rounded-[28px] bg-white p-5 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.15)]", children: _jsxs("div", { className: "flex gap-3", children: [_jsx("label", { className: "sr-only", htmlFor: "todo-input", children: "\uD560 \uC77C \uC785\uB825" }), _jsx("input", { id: "todo-input", type: "text", value: text, onChange: (event) => setText(event.target.value), onKeyDown: (event) => {
                                        if (event.key === 'Enter')
                                            addTodo();
                                    }, placeholder: "\uD560 \uC77C\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694", className: "w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100" }), _jsx("button", { type: "button", onClick: addTodo, disabled: !text.trim(), className: "inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950 text-white transition disabled:cursor-not-allowed disabled:bg-slate-300", "aria-label": "\uD560 \uC77C \uCD94\uAC00", children: _jsx(Plus, { size: 20 }) })] }) }), _jsxs("div", { className: "rounded-[28px] bg-white px-5 py-6 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.15)]", children: [_jsxs("div", { className: "mb-5 flex items-center justify-between text-sm text-slate-500", children: [_jsxs("span", { children: [todos.length, "\uAC1C\uC758 \uD560 \uC77C"] }), _jsx("span", { children: loading ? '불러오는 중...' : '상태 저장됨' })] }), _jsx(AnimatePresence, { mode: "popLayout", children: todos.length === 0 ? (_jsxs(motion.div, { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -16 }, className: "flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-6 py-14 text-center", children: [_jsx("span", { className: "text-3xl", children: "\u2728" }), _jsx("p", { className: "text-base font-medium text-slate-900", children: "\uC624\uB298 \uD560 \uC77C\uC774 \uC5C6\uC5B4\uC694." }), _jsx("p", { className: "max-w-xs text-sm leading-6 text-slate-500", children: "\uC0C8\uB85C\uC6B4 \uC77C\uC744 \uCD94\uAC00\uD574\uBCF4\uC138\uC694! \uAE54\uB054\uD558\uAC8C \uC815\uB9AC\uB41C \uD654\uBA74\uC5D0\uC11C \uBAB0\uC785\uAC10\uC744 \uB290\uAEF4\uBCF4\uC138\uC694." })] }, "empty")) : (_jsx(motion.ul, { layout: true, className: "space-y-3", children: todos.map((todo) => (_jsxs(motion.li, { layout: true, initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -16, scale: 0.98 }, className: "flex items-center justify-between gap-4 rounded-[26px] border border-slate-200 bg-slate-50 px-4 py-4 shadow-sm", children: [_jsx("button", { type: "button", onClick: () => toggleTodo(todo.id), className: `flex h-12 w-12 items-center justify-center rounded-3xl border transition ${todo.completed ? 'border-emerald-400 bg-emerald-50 text-emerald-600' : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300'}`, "aria-label": todo.completed ? '완료 취소' : '완료', children: _jsx(CheckCircle2, { size: 20 }) }), _jsx("div", { className: "min-w-0 flex-1", children: _jsx("p", { className: `text-sm leading-6 ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`, children: todo.text }) }), _jsx("button", { type: "button", onClick: () => removeTodo(todo.id), className: "inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-slate-200 bg-white text-slate-500 transition hover:border-rose-300 hover:text-rose-500", "aria-label": "\uC0AD\uC81C", children: _jsx(Trash2, { size: 18 }) })] }, todo.id))) })) })] })] }), _jsx("div", { className: "pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4", children: _jsx(motion.div, { initial: { opacity: 0, y: -16 }, animate: { opacity: toast ? 1 : 0, y: toast ? 0 : -16 }, transition: { duration: 0.2 }, className: "max-w-md rounded-3xl bg-slate-950 px-5 py-3 text-sm text-white shadow-lg", children: toast }) })] }));
}
export default App;
//# sourceMappingURL=App.js.map