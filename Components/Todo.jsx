import React from 'react'
import axios from 'axios';

function Todo({todo, index, deleteTodo, completeTodo}) {


  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
              <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                {index}
              </th>
              <td className="px-6 py-4">
                {todo.title}
              </td>
              <td className="px-6 py-4">
                {todo.description}
              </td>
              <td className="px-6 py-4">
                {todo.isCompleted ? 'Completed' : 'Pending'}
              </td>
              <td className="px-6 py-4 flex gap-1">
                <button onClick={() => deleteTodo(todo._id)} className='bg-red-500 text-white px-4 py-2'>Delete</button>
                <button onClick={() => completeTodo(todo._id)} className='bg-green-500 text-white px-4 py-2'>Done</button>
              </td>
            </tr>
  )
}

export default Todo
