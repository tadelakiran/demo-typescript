import React from 'react'
import EmployeeChild from './EmployeeChild'

function EmployeeParent() {
    const emp =  {
    name: "Rahul Sharma",
    salary: 55000,
    department: "IT",
    age: 25,
  }

  return (
    <>
      <EmployeeChild emp={emp} />
    </>
  )
}

export default EmployeeParent
