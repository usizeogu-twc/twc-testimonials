import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Form from './pages/Form'
import ThankYou from './pages/ThankYou'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/share" element={<Form />} />
      <Route path="/thank-you" element={<ThankYou />} />
    </Routes>
  )
}
