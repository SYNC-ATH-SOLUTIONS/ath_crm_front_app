import { apiRequest } from ".";



export const CreateContact= async (contact) =>
  apiRequest("post", "/api/contacts/create-contact", contact);


  export const GetAllContacts = async (filters) =>
  apiRequest("post", "/api/contacts/get-all-contacts", filters);