import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import {useEffect, useState} from 'react';


type User = {
  id: number;
  avatar: string
  name: string
  email: string

}


export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState<string>('')


  const filteredUsers = users.filter((user) => {
      if (user.email.toLocaleLowerCase().indexOf(search) !== -1) return true
      if (user.name.toLocaleLowerCase().indexOf(search) !== -1) return true


      return false
    })

    const hasUsers = filteredUsers.length >0 


  const fetchUsers = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
  
    const users = await response.json() as User[]

    setUsers(users)
  }


useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className = 'search'>
    <input type="text" placeholder="Поиск по адресу" onChange={(event) => setSearch(event.target.value) } value={search} />

    {filteredUsers.map((user) => {

      return (
        <div>
        <b>
          {user.name}
        </b>
        <br/>
        <a href={`"mailto:${user.email}"`}>
          {user.email}

        </a>
      </div>
      )
    })}
<br/>

    {hasUsers === false ? <span className="error">Пользователь не найден</span> : ''}
  
  

    </div>


  );
}
