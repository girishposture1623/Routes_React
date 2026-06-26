const Navbar = (props) => {
  function Change() {
    props.setThem("dark"); 
  }
  return (
    <div>
      <button onClick={Change}>Change Theme</button>
    </div>
  );
};

export default Navbar;
