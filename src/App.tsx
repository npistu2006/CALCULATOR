import './App.css'
import Calculator from './components/Calculator';

function App() {


  return (
    <>
      <header className=' py-10 text-center shadow-lg shadow-indigo-500/50'>
        <h1 className='text-5xl text-shadow-md'>Egyszerű számológép</h1>
      </header>
      <main className='flex justify-center items-center h-[40vh]'>
        <Calculator />
      </main>
      
    </>
  )
}

export default App
