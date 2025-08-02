import React from "react"
import { FieldValues } from "react-hook-form"

interface Props {
  items: FieldValues
  onDelete: (item: FieldValues) => void
}

const ExpenseTable = ({ items, onDelete }: Props) => {
  const handleItemDelete = (item: FieldValues) => {
    onDelete(item)
  }

  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th scope="col">Description</th>
          <th scope="col">Amount</th>
          <th scope="col">Category</th>
          <th scope="col"></th>
        </tr>
      </thead>
      <tbody>
        {items.map(
          (
            value: FieldValues,
            index: number // Square brackets are used. This is an implicit return. Returning the expression directly. Whereas with curly braces, you have to specify the "return" keyword.
          ) => (
            <tr key={index}>
              <td scope="row">{value["description"]}</td>
              <td>{value["amount"]}</td>
              <td>{value["category"]}</td>
              <td>
                <button
                  type="button"
                  onClick={() => handleItemDelete(value)}
                  className="btn btn-outline-danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          )
        )}
      </tbody>
    </table>
  )
}

export default ExpenseTable
