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

  // const props = {
  //   name: {
  //     first: { name: "first", temp: "Uncle", auto: "given-name" },
  //     last: { name: "last", temp: "Sam", auto: "family-name" }
  //   },
  //   address: {
  //     street: { name: "street", temp: "1600 Pennsylvania", auto: "street-address" },
  //     city: { name: "city", temp: "Washington", auto: "address-level2" },
  //     zip: { name: "ZIP Code", temp: "20500", auto: "postal-code" }
  //   },
  //   contact: {
  //     phone: { name: "phone", temp: "(###)###-####", auto: "tel", type: "tel" },
  //     email: { name: "email", temp: "user@domain.ext", auto: "email", type: "email" }
  //   }
  // };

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
