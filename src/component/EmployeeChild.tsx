import React from 'react'

interface Employee {
  name: string;
  salary: number;
  department: string;
  age: number;
}

type empType = {
  emp:Employee
}


function EmployeeChild({emp}:empType) {
  return (
    <>
      <h1>Name : {emp.name}</h1>
      <h1>Age : {emp.age}</h1>
      <h1>Salary : {emp.salary}</h1>
      <h1>Department : {emp.department}</h1>
    </>
  )
}

export default EmployeeChild
