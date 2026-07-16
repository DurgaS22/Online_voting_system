import { useEffect, useState } from "react";

function Results() {
  const [candidates, setCandidates] = useState([]);
  const [resultPublished, setResultPublished] = useState(false);

  useEffect(() => {
    checkResultStatus();
  }, []);

  const checkResultStatus = async () => {
    try {
      const response = await fetch("http://localhost:5000/results/status");

      const data = await response.json();

      setResultPublished(data.published);

      if (data.published) {
        loadResults();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const loadResults = async () => {
    try {
      const response = await fetch("http://localhost:5000/candidates");

      const data = await response.json();

      setCandidates(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="results-page">
      <style>{`

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:"Poppins",sans-serif;
}


.results-page{

    min-height:100vh;

    background:#3b3a3a;

    padding:40px;

}


/* Header */

.results-header{

    margin-bottom:30px;

}


.results-header h1{

    color:white;

    font-size:34px;

}


.results-header p{

    color:#bdbdbd;

    margin-top:8px;

}



/* Not Published */

.pending-box{


    background:#292929;


    padding:50px;


    border-radius:20px;


    text-align:center;


    border:1px solid rgba(255,255,255,0.08);


    max-width:600px;


    margin:80px auto;


}



.pending-box h2{


    color:white;


    font-size:28px;


    margin-bottom:15px;


}



.pending-box p{


    color:#bdbdbd;


    font-size:15px;


}



/* Result Cards */


.results-container{


    display:grid;


    grid-template-columns:
    repeat(auto-fit,minmax(300px,1fr));


    gap:25px;


}



.result-card{


    background:#292929;


    padding:30px;


    border-radius:20px;


    border:1px solid rgba(255,255,255,.08);


    transition:.3s;


}



.result-card:hover{


    transform:translateY(-5px);


    border-color:#3b82f6;


}



.candidate-name{


    color:white;


    font-size:22px;


    margin-bottom:10px;


}



.party{


    color:#bdbdbd;


    margin-bottom:20px;


}



.vote-box{


    background:#2563eb;


    padding:15px;


    border-radius:12px;


    text-align:center;


    color:white;


    font-weight:600;


}



@media(max-width:700px){


.results-page{

    padding:20px;

}


}



`}</style>

      {!resultPublished ? (
        <div className="pending-box">
          <h2>Results Not Published</h2>

          <p>Election results will be available after admin approval.</p>
        </div>
      ) : (
        <>
          <div className="results-header">
            <h1>Election Results</h1>

            <p>Official election results</p>
          </div>

          <div className="results-container">
            {candidates.map((candidate) => (
              <div className="result-card" key={candidate._id}>
                <h2 className="candidate-name">{candidate.name}</h2>

                <p className="party">Party : {candidate.party}</p>

                <div className="vote-box">Total Votes : {candidate.votes}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Results;
