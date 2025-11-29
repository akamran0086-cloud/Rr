import ABGCalculator from './components/ABGCalculator'
import AnionGapCalculator from './components/AnionGapCalculator'
import NEWS2Calculator from './components/NEWS2Calculator'

export default function App(){
  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Rapid Resus Tools</h1>
      <ABGCalculator />
      <AnionGapCalculator />
      <NEWS2Calculator />
    </div>
  )
}
