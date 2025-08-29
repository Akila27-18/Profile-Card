import React from "react";
import ProfileCard from "./Profilecard";   // Make sure file name matches EXACTLY
import dressesImage from "./assets/dresses.png"; // ✅ Import image properly

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <ProfileCard 
        name="Akila Barathkumar" 
        age={32} 
        location="Chennai, India" 
        image={dressesImage}   // ✅ Use imported variable here
      />
    </div>
  );
}

export default App;

