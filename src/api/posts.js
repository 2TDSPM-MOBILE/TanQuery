import axios from "axios";

//Função que será usada pelo Tanstack Query
export const fetchPosts = async () =>{
    const response = await axios.get("https://68920b4e447ff4f11fbeed6b.mockapi.io/users");
    return response.data;//Retorna os dados
}

//Função para criar um novo usuário
export const createUser = async(newUser)=>{
    const response = await axios.post("https://68920b4e447ff4f11fbeed6b.mockapi.io/users",newUser)
    return response.data
}