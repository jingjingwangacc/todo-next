'use client'
import Todo from "@/Components/Todo";
import axios from "axios";
import { useState, useEffect } from "react";
import React from 'react';
import { ToastContainer, toast } from 'react-toastify';


export default function Home() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });

  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const response = await axios.get('/api');
    setTodos(response.data.todo);
  }

  const deleteTodo= async (id) => {
    const response = await axios.delete(`/api`, {
      params: {
        id: id,
      }
    });
    toast.success(response.data.message);
    fetchTodos();
  }

  const completeTodo = async (id) => {
    const response = await axios.put(`/api/?id=${id}`);
    toast.success(response.data.message);
    fetchTodos();
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  const onChangeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    //console.log(formData);
  };
  const onSubmitHandler = async (e) => {
    //console.log('here',formData);
    e.preventDefault();
    try {
      //api request in axios
      const response = await axios.post('/api', formData);
      toast.success(response.data.message);
      setFormData({
        title: '',
        description: '',
      });
      fetchTodos();
    } catch (error) {
      toast.error('Error');
    }
  };
  return (
    <>
      <ToastContainer theme="dark" />
      <form onSubmit={onSubmitHandler} className="flex items-start flex-col gap-2 w-[80%] max-w-[600px] mt-24 px-2 mx-auto">
        <input 
          type="text" 
          name="title" 
          value={formData.title}
          placeholder="Enter title" 
          className="px-3 py-2 border-2 w-full" 
          onChange={onChangeHandler}
        />
        <textarea 
          name="description" 
          placeholder="Enter description" 
          value={formData.description}
          className="px-3 py-2 border-2 w-full" 
          onChange={onChangeHandler}
        />
        <button 
          type="submit" 
          className="bg-orange-600 py-3 px-11 text-white"
        >
          Add Todo
        </button>
      </form>

      <div className="relative overflow-x-auto mt-24 w-[60%] mx-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">
                ID
              </th>
              <th scope="col" className="px-6 py-3">
                Title
              </th>
              <th scope="col" className="px-6 py-3">
                Description
              </th>
              <th scope="col" className="px-6 py-3">
                Status
              </th>
              <th scope="col" className="px-6 py-3">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {todos.map((todo, index) => (
              <Todo key={todo._id} todo={todo} index={index + 1} deleteTodo={deleteTodo} completeTodo={completeTodo} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
