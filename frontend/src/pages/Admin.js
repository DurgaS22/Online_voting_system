import { useEffect, useState } from "react";

function Admin() {
  const [name, setName] = useState("");
  const [party, setParty] = useState("");
  const [candidates, setCandidates] = useState([]);

  const loadCandidates = () => {
    fetch("http://localhost:5000/candidates")
      .then((res) => res.json())
      .then((data) => setCandidates(data));
  };
  useEffect(() => {
    loadCandidates();
  }, []);
  const addCandidate = async () => {
    if (!name || !party) {
      alert("Please fill all fields");
      return;
    }
    const response = await fetch("http://localhost:5000/candidates", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        party,
      }),
    });
    const data = await response.json();
    alert(data.message);
    setName("");
    setParty("");
    loadCandidates();
  };
  return (
    <div className="admin-page">
      <style>{`
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:"Poppins",sans-serif;
}
.admin-page{

    min-height:100vh;

    background:#3b3a3a;

    padding:35px;

    color:white;

}



/* Header */


.admin-header{

    margin-bottom:35px;

}


.admin-header h1{

    font-size:34px;

    font-weight:700;

}


.admin-header p{

    color:#bdbdbd;

    margin-top:8px;

}



/* Dashboard Grid */


.admin-container{

    display:grid;

    grid-template-columns:350px 1fr;

    gap:30px;

}



/* Add Candidate */


.add-card{

    background:#292929;

    padding:30px;

    border-radius:20px;

    border:1px solid rgba(255,255,255,.08);

}



.add-card h2{

    margin-bottom:25px;

}



.input-box{

    width:100%;

    padding:14px;

    margin-bottom:15px;

    background:#3b3b3b;

    border:none;

    outline:none;

    border-radius:12px;

    color:white;

    font-size:15px;

}


.input-box::placeholder{

    color:#999;

}



.add-btn{

    width:100%;

    padding:14px;

    border:none;

    border-radius:12px;

    background:#2563eb;

    color:white;

    font-weight:600;

    font-size:16px;

    cursor:pointer;

    transition:.3s;

}



.add-btn:hover{

    background:#1d4ed8;

}



/* Candidate Area */


.list-card{

    background:#292929;

    padding:30px;

    border-radius:20px;

    border:1px solid rgba(255,255,255,.08);

}



.list-header{

    display:flex;

    justify-content:space-between;

    align-items:center;

    margin-bottom:25px;

}



.count{

    background:#2563eb;

    padding:8px 15px;

    border-radius:20px;

    font-size:14px;

}



/* Candidate Cards */


.candidate-card{

    background:#333333;

    padding:20px;

    border-radius:15px;

    margin-bottom:15px;

    display:flex;

    justify-content:space-between;

    align-items:center;

    transition:.3s;

}



.candidate-card:hover{

    transform:translateY(-3px);

    border:1px solid #2563eb;

}



.candidate-name{

    font-size:18px;

    font-weight:600;

}



.party{

    color:#aaa;

    margin-top:5px;

}



.vote-box{

    text-align:center;

    background:#1f2937;

    padding:10px 18px;

    border-radius:12px;

}



.vote-box span{

    display:block;

    color:#aaa;

    font-size:12px;

}



.vote-box strong{

    color:#60a5fa;

    font-size:22px;

}




@media(max-width:900px){


.admin-container{

    grid-template-columns:1fr;

}


}

`}</style>

      <div className="admin-header">
        <h1>Admin Dashboard</h1>
      </div>

      <div className="admin-container">
        <div className="add-card">
          <h2>Add Candidate</h2>

          <input
            className="input-box"
            type="text"
            placeholder="Candidate Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="input-box"
            type="text"
            placeholder="Party Name"
            value={party}
            onChange={(e) => setParty(e.target.value)}
          />

          <button className="add-btn" onClick={addCandidate}>
            Add Candidate
          </button>
        </div>

        <div className="list-card">
          <div className="list-header">
            <h2>Candidate List</h2>

            <div className="count">{candidates.length} Candidates</div>
          </div>

          {candidates.map((candidate) => (
            <div className="candidate-card" key={candidate._id}>
              <div>
                <div className="candidate-name">{candidate.name}</div>

                <div className="party">{candidate.party}</div>
              </div>

              <div className="vote-box">
                <span>Votes</span>

                <strong>{candidate.votes}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Admin;
