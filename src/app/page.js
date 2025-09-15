"use client";

import React, { useState } from "react";
import { FaSackDollar } from "react-icons/fa6";
import { CreditCard, Banknote, Plus, ClipboardList, ClipboardPenLine, ChartColumnBig, ChartLine } from "lucide-react";

const Home = () => {
  const [budget, setBudget] = useState(2000);
  const [expenses, setExpenses] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = budget - totalSpent;

  
  const addExpense = () => {
    if (!description || !amount || !category) return;

    const newExpense = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      category,
    };

    setExpenses([...expenses, newExpense]);
    setDescription("");
    setAmount("");
    setCategory("");
  };

  
  const clearExpenses = () => {
    setExpenses([]);
  };

  return (
    <div className="h-screen bg-blue-100 flex flex-col items-center p-6 overflow-y-auto">
      <div className="flex flex-col gap-2 items-center">
        <div className="flex gap-2 items-center">
          <FaSackDollar size={40} className="text-amber-900" />
          <h1 className="font-bold text-black text-xl sm:text-2xl md:text-3xl lg:text-4xl">
            EXPENSE TRACKER
          </h1>
        </div>
        <p className="text-gray-700 sm:text-sm md:text-lg lg:text-xl">
          Keep track of your spending and stay on budget
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 w-full max-w-5xl">
        <div className="bg-white flex items-center justify-between rounded-xl p-6 shadow-md border-l-[6px] border-green-700">
          <div className="flex flex-col">
            <h1 className="text-gray-400 text-sm">Total Budget</h1>
            <p className="text-2xl text-black font-bold">
              ${budget.toFixed(2)}
            </p>
          </div>
          <div className="bg-green-200 p-3 rounded-full flex items-center justify-center">
            <CreditCard size={24} className="text-orange-700" />
          </div>
        </div>

        
        <div className="bg-white flex items-center justify-between rounded-xl p-6 shadow-md border-l-[6px] border-red-700">
          <div className="flex flex-col">
            <h1 className="text-gray-400 text-sm">Total Spent</h1>
            <p className="text-2xl text-red-600 font-bold">
              ${totalSpent.toFixed(2)}
            </p>
          </div>
          <div className="bg-red-100 p-3 rounded-full flex items-center justify-center">
            <Banknote size={24} className="text-green-300" />
          </div>
        </div>

        <div className="bg-white flex items-center justify-between rounded-xl p-6 shadow-md border-l-[6px] border-blue-700">
          <div className="flex flex-col">
            <h1 className="text-gray-400 text-sm">Remaining</h1>
            <p className="text-2xl text-blue-500 font-bold">
              ${remaining.toFixed(2)}
            </p>
          </div>
          <div className="bg-blue-100 p-3 rounded-full flex items-center justify-center">
            <FaSackDollar size={24} className="text-amber-700" />
          </div>
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 w-full max-w-5xl">
        <div className="bg-white rounded-xl p-6 shadow-md w-full">
          <div className="flex gap-4 items-center mb-4">
            <Plus size={28} className="text-black" />
            <h1 className="text-black font-bold text-2xl sm:text-xl">
              Add New Expense
            </h1>
          </div>

          <label className="text-black">Description</label>
          <input
            type="text"
            placeholder="e.g. grocery"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 p-2 rounded-md w-full mb-4 border border-gray-700"
          />

          <label className="text-black">Amount</label>
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 p-2 rounded-md w-full mb-4 border border-gray-700"
          />

          <label className="text-black">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 p-2 rounded-md w-full mb-4 border border-gray-700 text-sm"
          >
            <option value="">Select a category</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="shopping">Shopping</option>
            <option value="bills">Bills</option>
            <option value="entertainment">Entertainment</option>
          </select>

          <button
            onClick={addExpense}
            className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow-md w-full hover:cursor-pointer"
          >
            Add Expense
          </button>
        </div>


        <div className="bg-white rounded-xl p-6 shadow-md w-full">
          <div className="flex gap-2 items-center">
            <ClipboardList className="text-black" />
            <h1 className="text-black font-bold text-2xl sm:text-xl">
              Recent Expenses
            </h1>
          </div>

          <div className="mt-6 space-y-4">
            {expenses.length === 0 ? (
              <div className="flex flex-col items-center justify-center space-y-4">
                <ClipboardPenLine size={48} className="text-black" />
                <h1 className="text-gray-400">
                  No expenses yet. Add your first expense!
                </h1>
              </div>
            ) : (
              expenses.map((exp) => (
                <div
                  key={exp.id}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <p className="text-black">
                    {exp.description} ({exp.category})
                  </p>
                  <p className="text-red-600 font-semibold">
                    -${exp.amount.toFixed(2)}
                  </p>
                </div>
              ))
            )}

            {expenses.length > 0 && (
              <button
                onClick={clearExpenses}
                className="mt-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md w-full hover:cursor-pointer"
              >
                Clear All Expenses
              </button>
            )}
          </div>
        </div>
      </div>


      <div className="bg-white shadow-md rounded-xl p-6 mt-6 w-full max-w-5xl mx-auto flex flex-col">
        <div className="flex gap-2 items-center">
          <ChartColumnBig size={24} className="text-black" />
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Spending by Category
          </h2>
        </div>

        <div className="flex flex-col items-center justify-center space-y-4 mt-6">
          <ChartLine size={40} className="text-black" />
          <h1 className="text-gray-400 pb-16">
            Add expenses to see your spending breakdown
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Home;
