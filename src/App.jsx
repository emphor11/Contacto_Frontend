import { useEffect, useState } from 'react'
const Backend_URI =  import.meta.env.VITE_Backend_URI
import './App.css'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import BG_IMG from "./assets/BG_IMG.jpg"

function App() {
  const [contacts,setContacts] = useState([])
  const [sortOrder, setSortOrder] = useState("desc")

  useEffect(()=>{
    fetch(import.meta.env.VITE_Backend_URI)
    .then(res => res.json())
    .then(setContacts)
  },[])

  const createContact = (contact) => {
    setContacts(prev => [contact, ...prev]);
  };

  const deleteContact = async (email)=>{
    fetch(`${Backend_URI}/${email}`,{
      method:"DELETE",
    })
    setContacts(prev => prev.filter(c => c.email !== email));
  }
  const sortedContacts = [...contacts].sort((a, b) => {
    return sortOrder === "asc"
      ? new Date(a.createdAt) - new Date(b.createdAt)
      : new Date(b.createdAt) - new Date(a.createdAt);
  });

  
  return (
    <div
      className="min-h-screen bg-fixed bg-cover bg-center "
      style={{
        backgroundImage: `url(${BG_IMG})`,
      }}
    >
      
      <div className="min-h-screen flex flex-col items-center gap-10 py-10 ">
      <h1 className='font-[Avenir] font-bold text-3xl'>Contacto</h1>
      <ContactForm onAdd={createContact} />
      <div className="w-full max-w-4xl flex justify-end">
          <button
            onClick={() =>
              setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
            }
            className="text-sm px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 transition"
          >
            Sort by Date: {sortOrder === "asc" ? "Oldest ↑" : "Newest ↓"}
          </button>
        </div>
      <ContactList contacts={sortedContacts} onDelete={deleteContact}/>
      </div>
      </div>
  )
}

export default App
