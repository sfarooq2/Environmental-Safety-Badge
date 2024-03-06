const express = require("express")
const {createWorkout,
     getWorkouts,
      getWorkout
} = require("../controllers/workoutControllers")
const router = express.Router()

router.get('/', getWorkouts)
 
// GET a single workout
router.get('/:id', getWorkout)
// Post a new workout
router.post('/', createWorkout)
// Delete a workout
router.delete('/:id', (req, res)=>{
    res.json({message: "DELETE a workout"})
})
// Update a workout
router.patch('/:id', (req, res)=>{
    res.json({message: "PATCH a workout"})
})

module.exports = router