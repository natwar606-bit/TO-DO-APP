import { useState } from "react"


const App = () => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [data, setData] = useState([])

    const handleSubmit = (e) => {
        e.preventDefault()
                if(title.trim() === '' || description.trim() === '') {
        
        return
    }

        setData([...data, {title, description}])
        setTitle('')
        setDescription('')
    }

    const deleteItem = (idx) => { 
               setData(data.filter((_, i) => i !== idx))
               
    } 
  return (
    <div>
        <form className='flex flex-col gap-4 w-[400px] mx-auto mt-10' onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder='Enter a title' 
                className='flex border-2 border-black h-10 w-full p-2' 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <input 
                type="text" 
                placeholder='Enter a description' 
                className='flex border-2 border-black h-10 w-full p-2' 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <button type='submit' className=' w-[30%] bg-black text-white py-2 px-2 rounded-md hover:bg-black-600'>Submit</button>
        </form>
        <div className='flex  flex-wrap gap-2 w-full h-screen  mt-10 p-4'>
         {data.map((item, idx) => (
        
            <div key={idx} className='flex  flex-wrap flex-col gap-2 w-[300px] h-[400px]   mt-10 p-4
            bg-[url("https://medtechkits.com/cdn/shop/files/Waterproof-Notepad-3.webp?v=1763237195&width=1445")] bg-cover bg-center '>
                <h1 className='text-2xl font-bold mx-13 my-12'>{item.title}</h1>
                <p className="mx-13">{item.description}</p>
                <br></br>
                <button onClick={() => deleteItem(idx)} className='bg-black text-white mx-13  rounded-md hover:bg-black w-fit h-fit p-2'>Delete</button>
            
        </div>
        ))}
        </div>
    </div>
  )
}

export default App