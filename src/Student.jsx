function Student({ name, age }) {
  // props using destructuring. ->Student(props)
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}
export default Student;
