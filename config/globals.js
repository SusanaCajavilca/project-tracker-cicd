require("dotenv").config();
//Global configuration objects 
const configurations = {
    ConnectionStrings: {
        MongoDB: process.env.CONNECTION_STRINGS_MONGODB
    }

};

//Export the configurations objects for use in other modules
module.exports= configurations;
