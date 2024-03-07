const express = require("express")
const {createWorkout,
     getWorkouts,
      getWorkout,
      deleteWorkout,
      updateWorkout
} = require("../controllers/workoutControllers")
const router = express.Router()

router.get('/', getWorkouts)
 
// GET a single workout
router.get('/:id', getWorkout)
// Post a new workout
router.post('/', createWorkout)
// Delete a workout
router.delete('/:id', deleteWorkout)
// Update a workout
router.patch('/:id', updateWorkout)

module.exports = router