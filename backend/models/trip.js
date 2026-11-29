import mongoose from "mongoose"

const locationSchema = mongoose.Schema({
  id: String,
  placeName: {
    type: String,
    required: true
  },
  coordinates: {
    lat: Number,
    lon: Number
  }
}, { _id: false })
const tripSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  source: locationSchema,
  destinations: [locationSchema],
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  travelers: {
    type: Number,
    default: 1
  },
  budgetLimit: {
    type: Number,
    default: 0
  },
  travelStyle: {
    type: String,
    enum: ["budget", "mid_range", "luxury"],
    default: "mid_range"
  },
  latestVersion: {
    type: Number,
    default: 1
  },
  title: String,
  travelGroup: {
    type: {
      type: String,
      enum: ["solo", "business", "couple", "family", "friends"],
      default: "solo",
      required: true
    },
    count: {
      type: Number,
      default: 1,
      required: true
    }
  },
  status: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "pending"
  },
  lastNotice: {
    type: String,
    default: null
  },
  share:{
    token:{
      type:String,
      default:null,
      index:true
    },
    createdAt:Date
  }
})
const Trip = mongoose.model("Trip", tripSchema);
export default Trip;