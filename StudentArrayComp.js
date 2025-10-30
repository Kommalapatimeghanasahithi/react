const StudentArrayComp = () => {
  const names = ["John", "Sara", "Mike"];
  const marks = [75, 88, 92];
  const students = [
    { id: 1, branch: "CSE" },
    { id: 2, branch: "ECE" },
    { id: 3, branch: "MECH" },
  ];

  const table = [
    ["Row1-Col1", "Row1-Col2"],
    ["Row2-Col1", "Row2-Col2"],
  ];

  return (
    <>
      <h1>{names[2]}</h1>
      <h1>{marks[1]}</h1>
      <h1>{students[0].branch}</h1>
      <h1>{table[0][1]}</h1>
    </>
  );
};

export default StudentArrayComp;
