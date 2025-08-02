import React, { FormEvent, useRef, useState } from "react"
import { FieldValues, useForm } from "react-hook-form"
import { any, z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const schema = z.object({
  description: z
    .string()
    .min(3, { message: "Description should be at least 3 characters." }),
  amount: z
    .number({ invalid_type_error: "Amount is required." })
    .min(0, { message: "There must be at least one." }),
  category: z
    .string({ invalid_type_error: "Category is required" }) // Use z.enum([]) for array of options
    .min(1, { message: "Category is required." }),
})

// Same thing as defining an interface just underneath this
type FormData = z.infer<typeof schema>

interface Props {
  items: Array<FieldValues>
  onSubmit: (item: FieldValues) => void
}

const ExpenseForm = ({ items, onSubmit }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const handleFormSubmit = (data: FieldValues) => {
    onSubmit(data)
  }

  return (
    <form action="" onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="mb-3">
        <label htmlFor="Description" className="form-label">
          Description
        </label>
        <input
          {...register("description")}
          id="Description"
          type="text"
          className="form-control"
        />
        {errors.description && (
          <p className="text-danger">{errors.description.message}</p>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="Amount" className="form-label">
          Amount
        </label>
        <input
          {...register("amount", { valueAsNumber: true })}
          id="Amount"
          type="number"
          step="any"
          className="form-control"
        />
        {errors.amount && (
          <p className="text-danger">{errors.amount.message}</p>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="Category" className="form-label">
          Category
        </label>
        <select {...register("category")} id="category" className="form-select">
          <option value=""></option>
          <option value="Groceries">Groceries</option>
          <option value="Utilities">Utilities</option>
          <option value="Entertainment">Entertainment</option>
        </select>
        {errors.category && (
          <p className="text-danger">{errors.category.message}</p>
        )}
      </div>

      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  )
}

export default ExpenseForm
