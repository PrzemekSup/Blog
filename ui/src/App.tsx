import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ProblemDecomposition from './pages/ProblemDecomposition'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts/problem-decomposition" element={<ProblemDecomposition />} />
      </Routes>
    </BrowserRouter>
  )
}
