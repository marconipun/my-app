export default function RegistrationForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    
   
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    
    
    alert(`Submitted: ${name} --- ${email}`);
  };

  return (
    <div style={{ padding: "20px", flex: 1 }}>
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Name: </label>
          <input type="text" name="name" />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Email: </label>
          <input type="email" name="email" />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}