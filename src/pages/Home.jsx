import {useState} from 'react';
function Home() {
  const [count, setCount] = useState(0);
  return (
    <div className="grid grid-cols-7 gap-1 p-10">
    <img src = "images/ice.webp" className="w-40 rounded-full"/>
    <h3 style = {{color: 'teal', padding: '10px'}}>A picture of some ice skates</h3>
    <img src="images/dog.webp" className="w-40 rounded-full"/>
    <h3 style = {{color: 'teal', padding: '10px'}}>A cute picture of a dog (not mine)</h3>
    <img src = "images/china.webp" className="w-40 rounded-full"/>
    <h3 style = {{color: 'teal', padding: '10px'}}>A picture of the countryside Guangzhou, China</h3>
      <button onClick={() => setCount(count + 1)}>
        Clicked: {count} times
      </button>
    </div>
    
  )
}
export default Home