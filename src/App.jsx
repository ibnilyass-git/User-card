import React from 'react'
import Card from './components/Card.jsx'
const App = () => {
  const cardsData = [
    {
      name: "Abubakar",
      status: "Student",
      image: "https://images.unsplash.com/photo-1768036479363-0810baba6613?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      skills: ["HTML", "CSS"],
      rating: "4.5",
      earned: "15kPKR+",
      rate: "200PKR/hr"
    },
    {
      name: "Sarah",
      status: "Developer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0",
      skills: ["JavaScript", "React", "Node.js"],
      rating: "4.8",
      earned: "25kPKR+",
      rate: "300PKR/hr"
    }
  ]

  return (
    <div className='papa'>
      {cardsData.map((card, index) => (
        <Card 
          key={index}
          name={card.name}
          status={card.status}
          image={card.image}
          skills={card.skills}
          rating={card.rating}
          earned={card.earned}
          rate={card.rate}
        />
      ))}
    </div>
  )
}

export default App