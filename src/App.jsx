import Navbar from './components/Navbar'


function App() {

  const handleAdd = () =>{
    alert("Add")
  }

  const handleDelete = () =>{
    alert("Delete")
  }

  const handleEdit = () =>{
    alert("Edit")
  }

  return (
    <>
    <Navbar/>
    <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh]">
      <div className="addTodo">
        <h2 className='text-x1 font-bold'>Add a ToDo</h2>
        <input type="text" placeholder='Enter a task here' className='my-2 px-3 py-1 rounded-md w-80'/>
        <button onClick = {handleAdd} className='bg-violet-800 hover:bg-violet-900 text-white rounded-md px-3 py-1 mx-2'>Add Task  </button>
      </div>
      <hr className='my-2 border-violet-800'/>
      <h2 className='text-x1 font-bold'>Your ToDos</h2>
      <hr className='my-2 border-violet-800'/>
      <div className="todos">
        <div className="todo flex ">
        <div className="text border border-black my-2 p-2 rounded-md">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Debitis in iure sint.</div>
        <button onClick={handleDelete} className='bg-red-500 hover:bg-red-700 text-white rounded-md px-2 py-1 mx-2 cursor-pointer'>Delete</button>
        <button onClick={handleEdit} className='bg-blue-500 hover:bg-blue-700 text-white rounded-md px-2 py-1 mx-2 cursor-pointer'>Edit</button>  
      </div>
      </div>
    </div>
    </>
  )
}

export default App
