import { createContext, useContext, useState } from "react";

const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [formData, setFormData] = useState({
    first: "",
    last: "",
    street: "",
    city: "",
    zip: "",
    email: "",
    phone: ""
  });

  const [members, setMembers] = useState([]);

  const handleMemberFormChange = e => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <FormContext.Provider value={{ formData, handleMemberFormChange }}>
      {children}
    </FormContext.Provider>
  );
}

export default function useForm() {
  return useContext(FormContext);
}
