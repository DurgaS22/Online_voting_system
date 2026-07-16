const router = require("express").Router();

const Candidate = require("../models/Candidate");
const User = require("../models/User");

// Get all candidates
router.get("/", async (req, res) => {
  const candidates = await Candidate.find();
  res.json(candidates);
});

// Add candidate
router.post("/", async (req, res) => {
  const candidate = new Candidate({
    name: req.body.name,
    party: req.body.party,
  });

  await candidate.save();

  res.json({
    message: "Candidate Added Successfully",
  });
});

// Vote for candidate
router.post("/vote", async (req, res) => {
  const { userId, candidateId } = req.body;

  const user = await User.findById(userId);

  if (!user) {
    return res.json({
      message: "User Not Found",
    });
  }

  if (user.hasVoted) {
    return res.json({
      message: "You have already voted",
    });
  }

  const candidate = await Candidate.findById(candidateId);

  if (!candidate) {
    return res.json({
      message: "Candidate Not Found",
    });
  }

  candidate.votes += 1;
  await candidate.save();

  user.hasVoted = true;
  await user.save();

  res.json({
    message: "Vote Cast Successfully",
  });
});

module.exports = router;
