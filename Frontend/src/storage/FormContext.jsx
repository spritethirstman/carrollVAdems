import { createContext, useContext, useState } from "react";

const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [adminData, setAdminData] = useState({
    member: {
      memberid: 0,
      fname: "",
      lname: "",
      street: "",
      city: "",
      zip: "",
      email: "",
      phone: "",
      officer: 0,
      otitle: ""
    },
    details: {
      editing: 0,
      deletion: 0,
      detailsPage: 0
    },
    request: {
      memberid: 0,
      requested: "",
      fname: "",
      lname: "",
      street: "",
      city: "",
      zip: "",
      hood: "",
      email: "",
      phone: "",
      mailinglist: 0,
      queued: 0,
      queuedby: "",
      filled: 0,
      filledby: "",
      canceled: 0,
      canceledby: "",
      usernotes: "",
      adminnotes: "",
      createdon: ""
    }
  });

  const initialMember = {
    memberid: 0,
    fname: "",
    lname: "",
    street: "",
    city: "",
    zip: "",
    email: "",
    phone: "",
    officer: 0,
    otitle: null
  };

  const initialRequest = {
    memberid: 0,
    requested: "",
    fname: "",
    lname: "",
    street: "",
    city: "",
    zip: "",
    hood: "",
    email: "",
    phone: "",
    mailinglist: 0,
    queued: 0,
    queuedby: "",
    filled: 0,
    filledby: "",
    canceled: 0,
    canceledby: "",
    usernotes: "",
    adminnotes: "",
    createdon: ""
  };

  const handleAppChange = (e, section, newValue) => {
    const { name, value, type } = e.target;

    setAdminData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [name]: newValue !== undefined ? newValue : type === "radio" ? value === "true" : value
      }
    }));
  };

  const resetMember = () => {
    setAdminData(prev => ({
      ...prev,
      member: initialMember
    }));
  };
  const resetRequest = () => {
    setAdminData(prev => ({
      ...prev,
      request: initialRequest
    }));
  };

  return (
    <FormContext.Provider
      value={{ adminData, handleAppChange, setAdminData, resetMember, resetRequest }}
    >
      {children}
    </FormContext.Provider>
  );
}

export default function useForm() {
  return useContext(FormContext);
}
