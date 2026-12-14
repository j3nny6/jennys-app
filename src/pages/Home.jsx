import {useState} from 'react';
function Home() {
  const [count, setCount] = useState(0);
  return (
    <div className="p-8">
    <img src="images/dog.webp" className="w-40 rounded-full"/>
      <h1 className="text-5xl font-bold">Jenny</h1>
      <button onClick={() => setCount(count + 1)}>
        Clicked: {count} times
      </button>
    </div>
    
  )
}
export default Home