import { useEffect, useState } from "react";
import "./Vote.css";

function Vote() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/candidates")
      .then((res) => res.json())
      .then((data) => setCandidates(data))
      .catch((err) => console.log(err));
  }, []);

  const voteCandidate = async (candidateId) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please Login First");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/candidates/vote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user._id,
          candidateId: candidateId,
        }),
      });

      const data = await response.json();

      alert(data.message);
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };

  return (
    <div className="vote-page">
      <div className="page-header">
        <div>
          <h1>Candidates</h1>
          <p>Select a candidate and cast your vote securely</p>
        </div>
      </div>

      <div className="candidate-grid">
        {candidates.length > 0 ? (
          candidates.map((candidate) => (
            <div className="candidate-card" key={candidate._id}>
              <div className="candidate-top">
                <div className="candidate-avatar">
                  {candidate.name.charAt(0).toUpperCase()}
                </div>

                <span className="status">Active</span>
              </div>

              <h2>{candidate.name}</h2>

              <p className="party-name">{candidate.party}</p>

              <button
                className="vote-btn"
                onClick={() => voteCandidate(candidate._id)}
              >
                Cast Vote
              </button>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <h2>No Candidates Available</h2>

            <p>Candidates will appear here after being added by the admin.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Vote;
