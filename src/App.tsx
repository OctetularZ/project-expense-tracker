import React, { useState } from "react"
import ExpenseForm from "./components/ExpenseForm"
import ExpenseTable from "./components/ExpenseTable"

interface ExpenseItem {
  description: string
  amount: number
  category: string
}

const App = () => {
  const [items, setItems] = useState<ExpenseItem[]>([])

  const handleAddItem = (item: any) => {
    setItems([...items, item])
  }

  const handleDeleteItem = (item: any) => {
    const index = items.indexOf(item)
    console.log(item)
    setItems(items.filter((_, i) => i !== index))
  }

  return (
    <div>
      <ExpenseForm onSubmit={handleAddItem} items={items} />
      <br />
      <br />
      <ExpenseTable onDelete={handleDeleteItem} items={items} />
    </div>
  )
}

export default App
