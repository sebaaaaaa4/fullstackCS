import { useState } from 'react'
import axios from 'axios'

var db = "http://localhost:3001/persons";

const App = (props) => {
  const [persons, setPersons] = useState(props.persons)
  const [newName, setNewName] = useState('')
  const [newNum, setNewNum] = useState('')
  const [filter, setFilter] = useState('')

  const handleTextChange = (event, stateFunc) => {
    event.preventDefault();
    stateFunc(event.target.value)
  }

  const handleDeletion = (event, objectID) => {
    event.preventDefault();
    if(confirm("Delete " + persons[objectID].name + " ?")){
        axios.delete(db + "/" + objectID);
    }
  }

  const addName = () => {
    event.preventDefault()
    var isNameDistinct = true;
    persons.map(f => {
        if(f.name == newName) isNameDistinct = false;
    })

    if(!isNameDistinct){
        alert(`${newName} is already added to the phonebook`);
    }
    else{
        const newContact = {
            id: persons.length+1,
            name: newName,
            number: newNum
        }
        axios.post(db, newContact).then(
            response =>{
                console.log(response);
                setPersons(persons.concat(newContact))
                setNewName('')
                setNewNum('')
            }
        );
    }
  }

  const Filter = (props) => {
    return (
        <form>
            filter shown with<input value={filter} onChange={() => handleTextChange(event, setFilter)}/>
        </form>
    )
  }

  const PersonForm = () => {
    return (
        <form onSubmit={() => addName()}>
            <div>name: <input value={newName} onChange={() => handleTextChange(event, setNewName)}/></div>
            <div>number: <input value={newNum} onChange={() => handleTextChange(event, setNewNum)}/></div>
            <div><button type="submit">add</button></div>
        </form>
    )
  }

  const Persons = () => {
    return (
        <div>
            {
                persons.filter(function (str) {
                    return str.name.match(filter)
                }).map((items, f) => {
                    return (
                        <span key={f}><br/>{items.name} {items.number}<button onClick={() => handleDeletion(event, f)}>delete</button></span>
                    )
                })
            }
        </div>
    )
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter/>
      <h3>add a new</h3>
      <PersonForm/>
      <h3>Numbers</h3>
      <Persons/>
    </div>
  )
}

export default App