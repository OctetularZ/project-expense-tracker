import React, { useRef } from "react"
import { FieldPathValue, FieldValue, FieldValues } from "react-hook-form"

interface Props {
  items: FieldValues
  onDelete: (item: FieldValues) => void
}

const ExpenseTable = ({ items, onDelete }: Props) => {
  const handleItemDelete = (item: FieldValues) => {
    onDelete(item)
  }

  const categoryRef = useRef<HTMLSelectElement>(null)

  return (
    <div>
      <select
        ref={categoryRef}
        onChange={() => console.log(categoryRef)}
        id="category"
        className="form-select"
      >
        <option value=""></option>
        <option value="AllCategories">All Categories</option>
        <option value="Groceries">Groceries</option>
        <option value="Utilities">Utilities</option>
        <option value="Entertainment">Entertainment</option>
      </select>
      <br />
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
                <td>${Number(value["amount"]).toFixed(2)}</td>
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
    </div>
  )
}

export default ExpenseTable
