import { createContext, useContext, useState } from "react";

const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [adminData, setAdminData] = useState({
    member: {
      memberid: false,
      fname: "",
      lname: "",
      street: "",
      city: "",
      zip: "",
      email: "",
      phone: "",
      officer: false,
      otitle: ""
    },
    details: {
      editing: false,
      deletion: false,
      detailsPage: false,
      changes: false
    },
    request: {
      memberid: false,
      requested: "",
      fname: "",
      lname: "",
      street: "",
      city: "",
      zip: "",
      hood: "",
      email: "",
      phone: "",
      mailinglist: false,
      queued: false,
      queuedby: "",
      filled: false,
      filledby: "",
      canceled: false,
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
    officer: false,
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
    mailinglist: false,
    queued: false,
    queuedby: "",
    filled: false,
    filledby: "",
    canceled: false,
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
