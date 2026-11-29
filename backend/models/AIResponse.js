import mongoose from "mongoose";
const activitySchema = new mongoose.Schema({
  time: {
    type: String, // "09:30 AM"
    required: true
  },
  place: {
    type: String,
    required: true
  },
  attractionId:{
    type: String,
    default: null
  },
  imageUrl:{
    type: String,
    default: null
  },
  cost: {
    type: Number,
    required: true
  },
  distance: {
    type: Number
  }
},{_id: false});

const daySchema = new mongoose.Schema({
  day: {
    type: Number,
    required: true
  },
  theme: String,
  activities: [activitySchema],
  dayCost: {
    type: Number,
    required: true
  }
},{_id: false});
const locationSchema=new mongoose.Schema({
  id:{
    type:String,
    required:true
   },
   placeName:{
    type:String,
    required:true
   },
   address:{
    type:String,
    required:true
   },
  coordinates:{
      lat:{
        type:Number,
        required:true
      },
      lon:{
        type:Number,
        required:true
      
      }
    
  }
})
const weatherSummarySchema = new mongoose.Schema({
  available: {
    type: Boolean,
    required: true
  },

  reason: {
    type: String,
    default: null
  },

  partialForecast: {
    type: Boolean,
    default: false
  },

  forecastEndDate: {
    type: Date,
    default: null
  },

  summary: [
    {
      startDate: Date,
      endDate: Date,
      advice: [String]
    }
  ]
}, { _id: false });
const hotelRecommendationSchema=new mongoose.Schema({
     location:locationSchema,
      stars:Number,

      rooms:Number,

      internetAccess:Boolean,

      smoking:Boolean,
      score:Number,
      distance:Number,
      imageUrl:String
    },{_id:false})
const attractionRecommendationSchema=new mongoose.Schema({
  location:locationSchema,
  tourism:String,
  historic:String,
  artworkType:String,
  categories:[String],
  score:Number,
  distance:Number,
  imageUrl:String
},{_id:false})
const responseSchema = new mongoose.Schema({
  trip: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Trip",
    required: true
  },
  version: {
    type: Number,
    default: 1
  },
  reason: {
    type: String,
    default: "initial_plan"
  },
  response: {
    days: [daySchema],
    costBreakdown: {
      transport: Number,
      stay: Number,
      food: Number,
      activities: Number,
      total: Number
    },
    warnings: [String],

    summary: {
      type: String,
      required: true
    }
  },

  aiModel: {
    type: String,
    default: "gemini-pro"
  },
  recommendations: {
    hotels: {
      type: Map,
      of: new mongoose.Schema({
        destinationName: { type: String, required: true },
        hotels: [hotelRecommendationSchema]
      }, { _id: false }),
      default: {}
    },
    attractions: {
      type: Map,
      of: new mongoose.Schema({
        destinationName: { type: String, required: true },
        attractions: [attractionRecommendationSchema]
      }, { _id: false }),
      default: {}
    },
    weather: {
      type: Map,
      of: new mongoose.Schema({
        destinationName: { type: String, required: true },
        weather: weatherSummarySchema
      }, { _id: false }),
      default: {}
    }
  }
}, { timestamps: true });

export default mongoose.model("AIResponse", responseSchema);
// export default mongoose.model("AIResponse", responseSchema); same as
// const AIResponse=mongoose.model("AIResponse", responseSchema);
// export default AIResponse;
