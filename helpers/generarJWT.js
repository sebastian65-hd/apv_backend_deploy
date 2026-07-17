import jwt from "jsonwebtoken";

const generarJWT = (id) =>{
    // En esta parte se declara en cuanto tiempo expira el token
   return jwt.sign({id}, process.env.JWT_SECRET, {
    expiresIn: "30d",
   });

};
export default generarJWT;